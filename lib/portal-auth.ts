"use server";

import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";
import bcrypt from "bcryptjs";

export interface PortalUser {
  id: string;
  username: string;
  full_name: string | null;
  company_name: string | null;
  phone: string | null;
  is_admin: boolean;
}

const ADMIN_USERNAME = "ElevenUP";
const ADMIN_PASSWORD = "borapracima";
const SESSION_COOKIE = "portal_session";

export async function login(username: string, password: string): Promise<{ success: boolean; user?: PortalUser; error?: string }> {
  // Check for hardcoded admin
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    const supabase = await createClient();
    
    // Check if admin exists in DB, if not create it
    const { data: existingAdmin } = await supabase
      .from("portal_users")
      .select("*")
      .eq("username", ADMIN_USERNAME)
      .single();
    
    let adminUser = existingAdmin;
    
    if (!adminUser) {
      const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 10);
      const { data: newAdmin, error } = await supabase
        .from("portal_users")
        .insert({
          username: ADMIN_USERNAME,
          password_hash: hashedPassword,
          full_name: "Administrador ElevenUP",
          is_admin: true,
        })
        .select()
        .single();
      
      if (error) {
        return { success: false, error: "Erro ao criar admin" };
      }
      adminUser = newAdmin;
    }
    
    // Set session cookie
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE, JSON.stringify({
      id: adminUser.id,
      username: adminUser.username,
      full_name: adminUser.full_name,
      company_name: adminUser.company_name,
      phone: adminUser.phone,
      is_admin: true,
    }), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });
    
    return {
      success: true,
      user: {
        id: adminUser.id,
        username: adminUser.username,
        full_name: adminUser.full_name,
        company_name: adminUser.company_name,
        phone: adminUser.phone,
        is_admin: true,
      },
    };
  }
  
  // Regular user login
  const supabase = await createClient();
  const { data: user, error } = await supabase
    .from("portal_users")
    .select("*")
    .eq("username", username)
    .single();
  
  if (error || !user) {
    return { success: false, error: "Usuario nao encontrado" };
  }
  
  const isValidPassword = await bcrypt.compare(password, user.password_hash);
  
  if (!isValidPassword) {
    return { success: false, error: "Senha incorreta" };
  }
  
  // Set session cookie
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, JSON.stringify({
    id: user.id,
    username: user.username,
    full_name: user.full_name,
    company_name: user.company_name,
    phone: user.phone,
    is_admin: user.is_admin,
  }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
  });
  
  return {
    success: true,
    user: {
      id: user.id,
      username: user.username,
      full_name: user.full_name,
      company_name: user.company_name,
      phone: user.phone,
      is_admin: user.is_admin,
    },
  };
}

export async function logout(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function getSession(): Promise<PortalUser | null> {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE);
  
  if (!session) {
    return null;
  }
  
  try {
    return JSON.parse(session.value) as PortalUser;
  } catch {
    return null;
  }
}

// Alias for backward compatibility
export const getCurrentUser = getSession;

export async function createUser(
  username: string,
  password: string,
  fullName: string,
  companyName?: string,
  phone?: string
): Promise<{ success: boolean; user?: PortalUser; error?: string }> {
  const supabase = await createClient();
  
  // Check if username already exists
  const { data: existing } = await supabase
    .from("portal_users")
    .select("id")
    .eq("username", username)
    .single();
  
  if (existing) {
    return { success: false, error: "Usuario ja existe" };
  }
  
  const hashedPassword = await bcrypt.hash(password, 10);
  
  const { data: newUser, error } = await supabase
    .from("portal_users")
    .insert({
      username,
      password_hash: hashedPassword,
      full_name: fullName,
      company_name: companyName || null,
      phone: phone || null,
      is_admin: false,
    })
    .select()
    .single();
  
  if (error) {
    return { success: false, error: "Erro ao criar usuario" };
  }
  
  return {
    success: true,
    user: {
      id: newUser.id,
      username: newUser.username,
      full_name: newUser.full_name,
      company_name: newUser.company_name,
      phone: newUser.phone,
      is_admin: false,
    },
  };
}
