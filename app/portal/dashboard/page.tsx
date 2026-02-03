"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { getSession, type PortalUser, getCurrentUser } from "@/lib/portal-auth";
import { ClientDashboard } from "@/components/portal/client-dashboard";
import { Loader2 } from "lucide-react";

export default function DashboardPage() {
  const [user, setUser] = useState<PortalUser | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const currentUser = await getSession();
      
      if (!currentUser) {
        router.push("/portal/login");
        return;
      }

      if (currentUser.is_admin) {
        router.push("/portal/admin");
        return;
      }

      setUser(currentUser);
      setLoading(false);
    };

    checkAuth();
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-[#00F2FE] animate-spin mx-auto" />
          <p className="mt-4 text-white/60">Carregando...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return <ClientDashboard user={user} />;
}
