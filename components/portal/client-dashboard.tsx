"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  LayoutDashboard,
  FolderKanban,
  MessageSquare,
  Settings,
  LogOut,
  Menu,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  Calendar,
  ChevronRight,
  Loader2,
} from "lucide-react";
import { logout, type PortalUser } from "@/lib/portal-auth";
import { createClient } from "@/lib/supabase/client";

interface ProjectUpdate {
  id: string;
  title: string;
  description: string | null;
  created_at: string;
}

interface Project {
  id: string;
  title: string;
  description: string | null;
  type: string;
  status: string;
  progress: number;
  start_date: string | null;
  estimated_end_date: string | null;
  created_at: string;
  project_updates?: ProjectUpdate[];
}

interface ClientDashboardProps {
  user: PortalUser;
}

const statusConfig: Record<string, { label: string; color: string; icon: typeof Clock }> = {
  pending: { label: "Pendente", color: "text-yellow-400", icon: Clock },
  in_progress: { label: "Em Andamento", color: "text-blue-400", icon: TrendingUp },
  review: { label: "Em Revisao", color: "text-purple-400", icon: AlertCircle },
  completed: { label: "Concluido", color: "text-green-400", icon: CheckCircle },
};

export function ClientDashboard({ user }: ClientDashboardProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("overview");
  const [projects, setProjects] = useState<Project[]>([]);
  const [dataLoading, setDataLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const fetchProjects = async () => {
      setDataLoading(true);
      const { data } = await supabase
        .from("projects")
        .select(`
          *,
          project_updates (id, title, description, created_at)
        `)
        .eq("client_id", user.id)
        .order("created_at", { ascending: false });
      
      setProjects(data || []);
      setDataLoading(false);
    };

    fetchProjects();
  }, [user.id, supabase]);

  const handleLogout = async () => {
    await logout();
    router.push("/portal/login");
  };

  const activeProjects = projects.filter((p) => p.status !== "completed");
  const completedProjects = projects.filter((p) => p.status === "completed");

  const navItems = [
    { id: "overview", label: "Visao Geral", icon: LayoutDashboard },
    { id: "projects", label: "Projetos", icon: FolderKanban },
    { id: "messages", label: "Mensagens", icon: MessageSquare },
    { id: "settings", label: "Configuracoes", icon: Settings },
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

          {/* User Info */}
          <div className="p-6 border-b border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] flex items-center justify-center text-[#050505] font-bold">
                {user.full_name?.charAt(0) || user.username.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium truncate">
                  {user.full_name || user.username}
                </p>
                <p className="text-white/40 text-sm truncate">{user.company_name || "Cliente"}</p>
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
            <div className="w-10" />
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
                      <FolderKanban className="w-6 h-6 text-[#00F2FE]" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Total de Projetos</p>
                      <p className="text-2xl font-bold text-white">{projects.length}</p>
                    </div>
                  </div>
                </div>
                <div className="glass rounded-2xl p-6 border border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                      <TrendingUp className="w-6 h-6 text-blue-400" />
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
                <div className="glass rounded-2xl p-6 border border-white/5">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                      <MessageSquare className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Atualizacoes</p>
                      <p className="text-2xl font-bold text-white">
                        {projects.reduce((acc, p) => acc + (p.project_updates?.length || 0), 0)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Active Projects */}
              <div className="glass rounded-2xl p-6 border border-white/5">
                <h2 className="text-lg font-bold text-white mb-4">Projetos Ativos</h2>
                {activeProjects.length === 0 ? (
                  <p className="text-white/40 text-center py-8">
                    Nenhum projeto ativo no momento
                  </p>
                ) : (
                  <div className="space-y-4">
                    {activeProjects.map((project) => {
                      const status = statusConfig[project.status] || statusConfig.pending;
                      const StatusIcon = status.icon;
                      return (
                        <div
                          key={project.id}
                          className="p-4 rounded-xl bg-white/5 border border-white/5 hover:border-[#00F2FE]/30 transition-all cursor-pointer"
                          onClick={() => setActiveTab("projects")}
                        >
                          <div className="flex items-center justify-between mb-3">
                            <h3 className="font-semibold text-white">{project.title}</h3>
                            <span className={`flex items-center gap-1 text-sm ${status.color}`}>
                              <StatusIcon className="w-4 h-4" />
                              {status.label}
                            </span>
                          </div>
                          <p className="text-white/40 text-sm mb-3 line-clamp-2">
                            {project.description || "Sem descricao"}
                          </p>
                          <div className="flex items-center justify-between">
                            <div className="flex-1 mr-4">
                              <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] rounded-full transition-all"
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

              {/* Recent Updates */}
              <div className="glass rounded-2xl p-6 border border-white/5">
                <h2 className="text-lg font-bold text-white mb-4">Atualizacoes Recentes</h2>
                {projects.flatMap((p) => p.project_updates || []).length === 0 ? (
                  <p className="text-white/40 text-center py-8">
                    Nenhuma atualizacao ainda
                  </p>
                ) : (
                  <div className="space-y-4">
                    {projects
                      .flatMap((p) =>
                        (p.project_updates || []).map((u) => ({
                          ...u,
                          projectTitle: p.title,
                        }))
                      )
                      .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                      .slice(0, 5)
                      .map((update) => (
                        <div
                          key={update.id}
                          className="flex items-start gap-4 p-4 rounded-xl bg-white/5"
                        >
                          <div className="w-10 h-10 rounded-xl bg-[#00F2FE]/20 flex items-center justify-center flex-shrink-0">
                            <Calendar className="w-5 h-5 text-[#00F2FE]" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-white font-medium">{update.title}</p>
                            <p className="text-white/40 text-sm mt-1">{update.projectTitle}</p>
                            <p className="text-white/60 text-sm mt-2">{update.description}</p>
                          </div>
                          <span className="text-white/40 text-xs">
                            {new Date(update.created_at).toLocaleDateString("pt-BR")}
                          </span>
                        </div>
                      ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === "projects" && (
            <div className="space-y-6">
              {projects.length === 0 ? (
                <div className="glass rounded-2xl p-12 border border-white/5 text-center">
                  <FolderKanban className="w-16 h-16 mx-auto text-white/20 mb-4" />
                  <h3 className="text-xl font-bold text-white mb-2">Nenhum projeto ainda</h3>
                  <p className="text-white/40 mb-6">
                    Entre em contato conosco para iniciar seu primeiro projeto
                  </p>
                  <a
                    href="https://wa.me/5511976087714"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-[#050505] font-bold rounded-xl"
                  >
                    Solicitar projeto
                    <ChevronRight className="w-5 h-5" />
                  </a>
                </div>
              ) : (
                <div className="grid gap-6">
                  {projects.map((project) => {
                    const status = statusConfig[project.status] || statusConfig.pending;
                    const StatusIcon = status.icon;
                    return (
                      <div
                        key={project.id}
                        className="glass rounded-2xl p-6 border border-white/5"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-white">{project.title}</h3>
                            <p className="text-white/40 text-sm mt-1">{project.type}</p>
                          </div>
                          <span
                            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${status.color} bg-white/5`}
                          >
                            <StatusIcon className="w-4 h-4" />
                            {status.label}
                          </span>
                        </div>
                        <p className="text-white/60 mb-6">
                          {project.description || "Sem descricao"}
                        </p>

                        {/* Progress */}
                        <div className="mb-6">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-white/60 text-sm">Progresso</span>
                            <span className="text-white font-medium">{project.progress}%</span>
                          </div>
                          <div className="h-3 bg-white/10 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] rounded-full transition-all"
                              style={{ width: `${project.progress}%` }}
                            />
                          </div>
                        </div>

                        {/* Dates */}
                        <div className="grid sm:grid-cols-2 gap-4 mb-6">
                          {project.start_date && (
                            <div className="flex items-center gap-3 text-white/60">
                              <Calendar className="w-5 h-5" />
                              <span>
                                Inicio: {new Date(project.start_date).toLocaleDateString("pt-BR")}
                              </span>
                            </div>
                          )}
                          {project.estimated_end_date && (
                            <div className="flex items-center gap-3 text-white/60">
                              <Clock className="w-5 h-5" />
                              <span>
                                Previsao:{" "}
                                {new Date(project.estimated_end_date).toLocaleDateString("pt-BR")}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Updates */}
                        {project.project_updates && project.project_updates.length > 0 && (
                          <div className="border-t border-white/5 pt-4">
                            <h4 className="text-white font-medium mb-3">Atualizacoes</h4>
                            <div className="space-y-3">
                              {project.project_updates
                                .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                                .slice(0, 3)
                                .map((update) => (
                                  <div
                                    key={update.id}
                                    className="flex items-start gap-3 p-3 rounded-lg bg-white/5"
                                  >
                                    <div className="w-2 h-2 mt-2 rounded-full bg-[#00F2FE]" />
                                    <div className="flex-1">
                                      <p className="text-white text-sm">{update.title}</p>
                                      {update.description && (
                                        <p className="text-white/40 text-xs mt-1">
                                          {update.description}
                                        </p>
                                      )}
                                    </div>
                                    <span className="text-white/40 text-xs">
                                      {new Date(update.created_at).toLocaleDateString("pt-BR")}
                                    </span>
                                  </div>
                                ))}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === "messages" && (
            <div className="glass rounded-2xl p-12 border border-white/5 text-center">
              <MessageSquare className="w-16 h-16 mx-auto text-white/20 mb-4" />
              <h3 className="text-xl font-bold text-white mb-2">Sistema de mensagens</h3>
              <p className="text-white/40 mb-6">
                Em breve voce podera enviar mensagens diretamente para nossa equipe
              </p>
              <a
                href="https://wa.me/5511976087714"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#00F2FE] to-[#4FACFE] text-[#050505] font-bold rounded-xl"
              >
                Falar pelo WhatsApp
                <ChevronRight className="w-5 h-5" />
              </a>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="glass rounded-2xl p-6 border border-white/5">
              <h2 className="text-lg font-bold text-white mb-6">Suas Informacoes</h2>
              <div className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Usuario</label>
                    <div className="px-4 py-3 bg-white/5 rounded-xl text-white">
                      {user.username}
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Nome Completo</label>
                    <div className="px-4 py-3 bg-white/5 rounded-xl text-white">
                      {user.full_name || "-"}
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Empresa</label>
                    <div className="px-4 py-3 bg-white/5 rounded-xl text-white">
                      {user.company_name || "-"}
                    </div>
                  </div>
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Telefone</label>
                    <div className="px-4 py-3 bg-white/5 rounded-xl text-white">
                      {user.phone || "-"}
                    </div>
                  </div>
                </div>
                <p className="text-white/40 text-sm mt-4">
                  Para alterar suas informacoes, entre em contato com a ElevenUP.
                </p>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
