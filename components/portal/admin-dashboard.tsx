"use client";

import React from "react"

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  LayoutDashboard,
  Users,
  FolderKanban,
  Plus,
  LogOut,
  Menu,
  Clock,
  CheckCircle,
  TrendingUp,
  Edit,
  X,
  Loader2,
  UserPlus,
} from "lucide-react";
import { logout, createUser, type PortalUser } from "@/lib/portal-auth";
import { createClient } from "@/lib/supabase/client";

interface PortalUserFull extends PortalUser {
  created_at: string;
}

interface ProjectUpdate {
  id: string;
  title: string;
  description: string | null;
  created_at: string;
}

interface Project {
  id: string;
  client_id: string;
  title: string;
  description: string | null;
  type: string;
  status: string;
  progress: number;
  start_date: string | null;
  estimated_end_date: string | null;
  created_at: string;
  portal_users?: {
    id: string;
    username: string;
    full_name: string | null;
    company_name: string | null;
  };
  project_updates?: ProjectUpdate[];
}

interface AdminDashboardProps {
  user: PortalUser;
}

const statusConfig: Record<string, { label: string; color: string; bg: string }> = {
  pending: { label: "Pendente", color: "text-yellow-400", bg: "bg-yellow-400/20" },
  in_progress: { label: "Em Andamento", color: "text-blue-400", bg: "bg-blue-400/20" },
  review: { label: "Em Revisao", color: "text-purple-400", bg: "bg-purple-400/20" },
  completed: { label: "Concluido", color: "text-green-400", bg: "bg-green-400/20" },
};

const projectTypes = [
  "Automacao WhatsApp",
  "Site Institucional",
  "Landing Page",
  "E-commerce",
  "Sistema Web",
  "Marketing Digital",
];

export function AdminDashboard({ user }: AdminDashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [showNewProject, setShowNewProject] = useState(false);
  const [showNewClient, setShowNewClient] = useState(false);
  const [showNewUpdate, setShowNewUpdate] = useState<string | null>(null);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [clients, setClients] = useState<PortalUserFull[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  // Fetch data on mount
  useEffect(() => {
    const fetchData = async () => {
      setDataLoading(true);
      
      // Fetch clients (non-admin users)
      const { data: clientsData } = await supabase
        .from("portal_users")
        .select("*")
        .eq("is_admin", false)
        .order("created_at", { ascending: false });
      
      // Fetch projects with client info
      const { data: projectsData } = await supabase
        .from("projects")
        .select(`
          *,
          portal_users:client_id (id, username, full_name, company_name),
          project_updates (id, title, description, created_at)
        `)
        .order("created_at", { ascending: false });
      
      setClients(clientsData || []);
      setProjects(projectsData || []);
      setDataLoading(false);
    };

    fetchData();
  }, [supabase]);

  const refreshData = async () => {
    const { data: clientsData } = await supabase
      .from("portal_users")
      .select("*")
      .eq("is_admin", false)
      .order("created_at", { ascending: false });
    
    const { data: projectsData } = await supabase
      .from("projects")
      .select(`
        *,
        portal_users:client_id (id, username, full_name, company_name),
        project_updates (id, title, description, created_at)
      `)
      .order("created_at", { ascending: false });
    
    setClients(clientsData || []);
    setProjects(projectsData || []);
  };

  const [newProject, setNewProject] = useState({
    client_id: "",
    title: "",
    description: "",
    type: projectTypes[0],
    status: "pending",
    progress: 0,
    start_date: "",
    estimated_end_date: "",
  });

  const [newClient, setNewClient] = useState({
    username: "",
    password: "",
    full_name: "",
    company_name: "",
    phone: "",
  });

  const [newUpdate, setNewUpdate] = useState({
    title: "",
    description: "",
  });

  const handleLogout = async () => {
    await logout();
    router.push("/portal/login");
  };

  const handleCreateClient = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const result = await createUser(
      newClient.username,
      newClient.password,
      newClient.full_name,
      newClient.company_name,
      newClient.phone
    );

    if (result.success) {
      setShowNewClient(false);
      setNewClient({
        username: "",
        password: "",
        full_name: "",
        company_name: "",
        phone: "",
      });
      refreshData();
    } else {
      setError(result.error || "Erro ao criar cliente");
    }

    setLoading(false);
  };

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.from("projects").insert({
      ...newProject,
      start_date: newProject.start_date || null,
      estimated_end_date: newProject.estimated_end_date || null,
    });

    if (!error) {
      setShowNewProject(false);
      setNewProject({
        client_id: "",
        title: "",
        description: "",
        type: projectTypes[0],
        status: "pending",
        progress: 0,
        start_date: "",
        estimated_end_date: "",
      });
      refreshData();
    }

    setLoading(false);
  };

  const handleUpdateProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    setLoading(true);

    const { error } = await supabase
      .from("projects")
      .update({
        title: editingProject.title,
        description: editingProject.description,
        type: editingProject.type,
        status: editingProject.status,
        progress: editingProject.progress,
        start_date: editingProject.start_date || null,
        estimated_end_date: editingProject.estimated_end_date || null,
      })
      .eq("id", editingProject.id);

    if (!error) {
      setEditingProject(null);
      refreshData();
    }

    setLoading(false);
  };

  const handleAddUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!showNewUpdate) return;
    setLoading(true);

    const { error } = await supabase.from("project_updates").insert({
      project_id: showNewUpdate,
      title: newUpdate.title,
      description: newUpdate.description || null,
      created_by: user.id,
    });

    if (!error) {
      setShowNewUpdate(null);
      setNewUpdate({ title: "", description: "" });
      refreshData();
    }

    setLoading(false);
  };

  const activeProjects = projects.filter((p) => p.status !== "completed");
  const completedProjects = projects.filter((p) => p.status === "completed");

  const navItems = [
    { id: "overview", label: "Visao Geral", icon: LayoutDashboard },
    { id: "clients", label: "Clientes", icon: Users },
    { id: "projects", label: "Projetos", icon: FolderKanban },
  ];

  return (
    <div className="min-h-screen bg-[#050505] flex">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-[#0A0A0A] border-r border-white/5 transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-white/5">
            <Link href="/">
              <Image
                src="/logo-elevenup.png"
                alt="ElevenUP"
                width={140}
                height={40}
                className="h-8 w-auto"
              />
            </Link>
          </div>

          {/* Admin Badge */}
          <div className="p-6 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] flex items-center justify-center text-[#050505] font-bold">
                A
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium truncate">{user.username}</p>
                <p className="text-[#00F2FE] text-sm">Administrador</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      setActiveTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      activeTab === item.id
                        ? "bg-gradient-to-r from-[#00F2FE]/20 to-[#4FACFE]/20 text-white border border-[#00F2FE]/30"
                        : "text-white/60 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Logout */}
          <div className="p-4 border-t border-white/5">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/60 hover:bg-red-500/10 hover:text-red-400 transition-all"
            >
              <LogOut className="w-5 h-5" />
              Sair
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-[#050505]/80 backdrop-blur-lg border-b border-white/5">
          <div className="flex items-center justify-between px-6 py-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-white/60 hover:text-white"
            >
              <Menu className="w-6 h-6" />
            </button>
            <h1 className="text-xl font-bold text-white">
              {navItems.find((item) => item.id === activeTab)?.label}
            </h1>
            <div className="flex gap-2">
              {activeTab === "clients" && (
                <button
                  onClick={() => setShowNewClient(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-[#050505] font-bold rounded-xl text-sm"
                >
                  <UserPlus className="w-4 h-4" />
                  Novo Cliente
                </button>
              )}
              {activeTab === "projects" && (
                <button
                  onClick={() => setShowNewProject(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-[#050505] font-bold rounded-xl text-sm"
                >
                  <Plus className="w-4 h-4" />
                  Novo Projeto
                </button>
              )}
              {activeTab === "overview" && <div className="w-10" />}
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="p-6">
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* Stats */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="glass rounded-2xl p-6 border border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-[#00F2FE]/20 flex items-center justify-center">
                      <Users className="w-6 h-6 text-[#00F2FE]" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Total Clientes</p>
                      <p className="text-2xl font-bold text-white">{clients.length}</p>
                    </div>
                  </div>
                </div>
                <div className="glass rounded-2xl p-6 border border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                      <FolderKanban className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Total Projetos</p>
                      <p className="text-2xl font-bold text-white">{projects.length}</p>
                    </div>
                  </div>
                </div>
                <div className="glass rounded-2xl p-6 border border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-yellow-500/20 flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-yellow-400" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Em Andamento</p>
                      <p className="text-2xl font-bold text-white">{activeProjects.length}</p>
                    </div>
                  </div>
                </div>
                <div className="glass rounded-2xl p-6 border border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Concluidos</p>
                      <p className="text-2xl font-bold text-white">{completedProjects.length}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Clients */}
              <div className="glass rounded-2xl p-6 border border-white/5">
                <h2 className="text-lg font-bold text-white mb-4">Clientes Recentes</h2>
                {clients.length === 0 ? (
                  <p className="text-white/40 text-center py-8">Nenhum cliente cadastrado</p>
                ) : (
                  <div className="space-y-3">
                    {clients.slice(0, 5).map((client) => (
                      <div
                        key={client.id}
                        className="flex items-center gap-4 p-4 rounded-xl bg-white/5"
                      >
                        <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] flex items-center justify-center text-[#050505] font-bold">
                          {client.full_name?.charAt(0) || client.username.charAt(0).toUpperCase()}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-white font-medium truncate">
                            {client.full_name || client.username}
                          </p>
                          <p className="text-white/40 text-sm truncate">
                            @{client.username} - {client.company_name || "Sem empresa"}
                          </p>
                        </div>
                        <span className="text-white/40 text-sm">
                          {new Date(client.created_at).toLocaleDateString("pt-BR")}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Active Projects */}
              <div className="glass rounded-2xl p-6 border border-white/5">
                <h2 className="text-lg font-bold text-white mb-4">Projetos Ativos</h2>
                {activeProjects.length === 0 ? (
                  <p className="text-white/40 text-center py-8">Nenhum projeto ativo</p>
                ) : (
                  <div className="space-y-4">
                    {activeProjects.slice(0, 5).map((project) => {
                      const status = statusConfig[project.status] || statusConfig.pending;
                      return (
                        <div
                          key={project.id}
                          className="p-4 rounded-xl bg-white/5 border border-white/5"
                        >
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-semibold text-white">{project.title}</h3>
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-medium ${status.color} ${status.bg}`}
                            >
                              {status.label}
                            </span>
                          </div>
                          <p className="text-white/40 text-sm mb-3">
                            Cliente: {project.portal_users?.full_name || project.portal_users?.username || "Sem nome"}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex-1 mr-4">
                              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] rounded-full"
                                  style={{ width: `${project.progress}%` }}
                                />
                              </div>
                            </div>
                            <span className="text-white/60 text-sm">{project.progress}%</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "clients" && (
            <div className="space-y-6">
              {clients.length === 0 ? (
                <div className="glass rounded-2xl p-12 border border-white/5 text-center">
                  <Users className="w-16 h-16 mx-auto text-white/20 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Nenhum cliente</h3>
                  <p className="text-white/40 mb-6">Crie o primeiro cliente</p>
                  <button
                    onClick={() => setShowNewClient(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-[#050505] font-bold rounded-xl"
                  >
                    <UserPlus className="w-5 h-5" />
                    Novo Cliente
                  </button>
                </div>
              ) : (
                <div className="glass rounded-2xl border border-white/5 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-white/5">
                          <th className="text-left p-4 text-white/60 font-medium">Cliente</th>
                          <th className="text-left p-4 text-white/60 font-medium">Usuario</th>
                          <th className="text-left p-4 text-white/60 font-medium">Empresa</th>
                          <th className="text-left p-4 text-white/60 font-medium">Telefone</th>
                          <th className="text-left p-4 text-white/60 font-medium">Projetos</th>
                          <th className="text-left p-4 text-white/60 font-medium">Cadastro</th>
                        </tr>
                      </thead>
                      <tbody>
                        {clients.map((client) => (
                          <tr key={client.id} className="border-b border-white/5">
                            <td className="p-4">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] flex items-center justify-center text-[#050505] font-bold text-sm">
                                  {client.full_name?.charAt(0) || client.username.charAt(0).toUpperCase()}
                                </div>
                                <span className="text-white">{client.full_name || "-"}</span>
                              </div>
                            </td>
                            <td className="p-4 text-white/60">@{client.username}</td>
                            <td className="p-4 text-white/60">{client.company_name || "-"}</td>
                            <td className="p-4 text-white/60">{client.phone || "-"}</td>
                            <td className="p-4 text-white/60">
                              {projects.filter((p) => p.client_id === client.id).length}
                            </td>
                            <td className="p-4 text-white/60">
                              {new Date(client.created_at).toLocaleDateString("pt-BR")}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "projects" && (
            <div className="space-y-6">
              {projects.length === 0 ? (
                <div className="glass rounded-2xl p-12 border border-white/5 text-center">
                  <FolderKanban className="w-16 h-16 mx-auto text-white/20 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Nenhum projeto</h3>
                  <p className="text-white/40 mb-6">Crie o primeiro projeto</p>
                  <button
                    onClick={() => setShowNewProject(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-[#050505] font-bold rounded-xl"
                  >
                    <Plus className="w-5 h-5" />
                    Novo Projeto
                  </button>
                </div>
              ) : (
                <div className="grid gap-6">
                  {projects.map((project) => {
                    const status = statusConfig[project.status] || statusConfig.pending;
                    return (
                      <div
                        key={project.id}
                        className="glass rounded-2xl p-6 border border-white/5"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-white">{project.title}</h3>
                            <p className="text-white/40 text-sm mt-1">
                              {project.type} - Cliente: {project.portal_users?.full_name || project.portal_users?.username}
                            </p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-4 py-2 rounded-full text-sm font-medium ${status.color} ${status.bg}`}
                            >
                              {status.label}
                            </span>
                            <button
                              onClick={() => setEditingProject(project)}
                              className="p-2 text-white/40 hover:text-white rounded-lg hover:bg-white/5"
                            >
                              <Edit className="w-5 h-5" />
                            </button>
                          </div>
                        </div>

                        <p className="text-white/60 mb-4">{project.description || "Sem descricao"}</p>

                        <div className="flex items-center justify-between mb-4">
                          <div className="flex-1 mr-4">
                            <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] rounded-full"
                                style={{ width: `${project.progress}%` }}
                              />
                            </div>
                          </div>
                          <span className="text-white font-medium">{project.progress}%</span>
                        </div>

                        <div className="flex items-center justify-between border-t border-white/5 pt-4">
                          <span className="text-white/40 text-sm">
                            {project.project_updates?.length || 0} atualizacoes
                          </span>
                          <button
                            onClick={() => setShowNewUpdate(project.id)}
                            className="flex items-center gap-2 px-4 py-2 text-sm text-[#00F2FE] hover:bg-[#00F2FE]/10 rounded-lg transition-all"
                          >
                            <Plus className="w-4 h-4" />
                            Adicionar atualizacao
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* New Client Modal */}
      {showNewClient && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="glass rounded-2xl p-6 border border-white/10 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Novo Cliente</h2>
              <button
                onClick={() => setShowNewClient(false)}
                className="p-2 text-white/40 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {error && (
              <div className="mb-4 p-4 bg-red-500/10 border border-red-500/30 rounded-xl text-red-400 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleCreateClient} className="space-y-4">
              <div>
                <label className="block text-white/70 text-sm mb-2">Usuario *</label>
                <input
                  type="text"
                  value={newClient.username}
                  onChange={(e) => setNewClient({ ...newClient, username: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#00F2FE]/50"
                  required
                />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Senha *</label>
                <input
                  type="password"
                  value={newClient.password}
                  onChange={(e) => setNewClient({ ...newClient, password: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#00F2FE]/50"
                  required
                />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Nome Completo</label>
                <input
                  type="text"
                  value={newClient.full_name}
                  onChange={(e) => setNewClient({ ...newClient, full_name: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#00F2FE]/50"
                />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Empresa</label>
                <input
                  type="text"
                  value={newClient.company_name}
                  onChange={(e) => setNewClient({ ...newClient, company_name: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#00F2FE]/50"
                />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Telefone</label>
                <input
                  type="text"
                  value={newClient.phone}
                  onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#00F2FE]/50"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-[#050505] font-bold rounded-xl flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Criar Cliente"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* New Project Modal */}
      {showNewProject && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="glass rounded-2xl p-6 border border-white/10 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Novo Projeto</h2>
              <button
                onClick={() => setShowNewProject(false)}
                className="p-2 text-white/40 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleCreateProject} className="space-y-4">
              <div>
                <label className="block text-white/70 text-sm mb-2">Cliente *</label>
                <select
                  value={newProject.client_id}
                  onChange={(e) => setNewProject({ ...newProject, client_id: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#00F2FE]/50"
                  required
                >
                  <option value="">Selecione um cliente</option>
                  {clients.map((client) => (
                    <option key={client.id} value={client.id} className="bg-[#0A0A0A]">
                      {client.full_name || client.username} ({client.company_name || "Sem empresa"})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Titulo *</label>
                <input
                  type="text"
                  value={newProject.title}
                  onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#00F2FE]/50"
                  required
                />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Tipo</label>
                <select
                  value={newProject.type}
                  onChange={(e) => setNewProject({ ...newProject, type: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#00F2FE]/50"
                >
                  {projectTypes.map((type) => (
                    <option key={type} value={type} className="bg-[#0A0A0A]">
                      {type}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Descricao</label>
                <textarea
                  value={newProject.description}
                  onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#00F2FE]/50"
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-white/70 text-sm mb-2">Inicio</label>
                  <input
                    type="date"
                    value={newProject.start_date}
                    onChange={(e) => setNewProject({ ...newProject, start_date: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#00F2FE]/50"
                  />
                </div>
                <div>
                  <label className="block text-white/70 text-sm mb-2">Previsao</label>
                  <input
                    type="date"
                    value={newProject.estimated_end_date}
                    onChange={(e) => setNewProject({ ...newProject, estimated_end_date: e.target.value })}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#00F2FE]/50"
                  />
                </div>
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-[#050505] font-bold rounded-xl flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Criar Projeto"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Edit Project Modal */}
      {editingProject && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="glass rounded-2xl p-6 border border-white/10 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Editar Projeto</h2>
              <button
                onClick={() => setEditingProject(null)}
                className="p-2 text-white/40 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleUpdateProject} className="space-y-4">
              <div>
                <label className="block text-white/70 text-sm mb-2">Titulo</label>
                <input
                  type="text"
                  value={editingProject.title}
                  onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#00F2FE]/50"
                />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Status</label>
                <select
                  value={editingProject.status}
                  onChange={(e) => setEditingProject({ ...editingProject, status: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#00F2FE]/50"
                >
                  <option value="pending" className="bg-[#0A0A0A]">Pendente</option>
                  <option value="in_progress" className="bg-[#0A0A0A]">Em Andamento</option>
                  <option value="review" className="bg-[#0A0A0A]">Em Revisao</option>
                  <option value="completed" className="bg-[#0A0A0A]">Concluido</option>
                </select>
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Progresso: {editingProject.progress}%</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={editingProject.progress}
                  onChange={(e) => setEditingProject({ ...editingProject, progress: parseInt(e.target.value) })}
                  className="w-full"
                />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Descricao</label>
                <textarea
                  value={editingProject.description || ""}
                  onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#00F2FE]/50"
                  rows={3}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-[#050505] font-bold rounded-xl flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Salvar Alteracoes"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Add Update Modal */}
      {showNewUpdate && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="glass rounded-2xl p-6 border border-white/10 w-full max-w-md">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white">Nova Atualizacao</h2>
              <button
                onClick={() => setShowNewUpdate(null)}
                className="p-2 text-white/40 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddUpdate} className="space-y-4">
              <div>
                <label className="block text-white/70 text-sm mb-2">Titulo *</label>
                <input
                  type="text"
                  value={newUpdate.title}
                  onChange={(e) => setNewUpdate({ ...newUpdate, title: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#00F2FE]/50"
                  required
                />
              </div>
              <div>
                <label className="block text-white/70 text-sm mb-2">Descricao</label>
                <textarea
                  value={newUpdate.description}
                  onChange={(e) => setNewUpdate({ ...newUpdate, description: e.target.value })}
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#00F2FE]/50"
                  rows={3}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-[#050505] font-bold rounded-xl flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Adicionar"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
