"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  Building2, 
  Users, 
  LogOut, 
  LayoutDashboard, 
  Folder,          
  MessageCircle,   
  Bot,             
  Grid             
} from "lucide-react"; 
import { createClient } from "@/utils/supabase/client";

export function Menu() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  if (pathname === "/") {
    return null;
  }

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/"); 
    router.refresh();
  };

  const isActive = (path: string) => pathname === path;

  const linkStyle = (path: string) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
    isActive(path)
      ? "bg-blue-50 text-blue-600 font-medium"
      : "text-gray-600 hover:bg-gray-50"
  }`;

  return (
    <aside className="w-64 bg-white h-screen border-r border-gray-200 flex flex-col fixed left-0 top-0 z-50">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-800">Viva Condo</h1>
      </div>

      <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
        <Link href="/dashboard" className={linkStyle("/dashboard")}>
          <LayoutDashboard size={20} />
          Dashboard
        </Link>

        <Link href="/condominios" className={linkStyle("/condominios")}>
          <Building2 size={20} />
          Condomínios
        </Link>

        <Link href="/unidades" className={linkStyle("/unidades")}>
          <Grid size={20} />
          Unidades
        </Link>

        <Link href="/moradores" className={linkStyle("/moradores")}>
          <Users size={20} />
          Moradores
        </Link>

        <Link href="/documentos" className={linkStyle("/documentos")}>
          <Folder size={20} />
          Documentos
        </Link>

        <Link href="/chat" className={linkStyle("/chat")}>
          <MessageCircle size={20} />
          Chat
        </Link>

        <Link href="/ia-config" className={linkStyle("/ia-config")}>
          <Bot size={20} />
          IA Config
        </Link>
        
        <Link href="/usuarios" className={linkStyle("/usuarios")}>
          <Users size={20} />
          Usuários
        </Link>
      </nav>

      {/* AQUI: Mudei de mb-6 para mb-16. Isso vai subir o botão consideravelmente. */}
      <div className="p-4 border-t border-gray-200 mb-16 bg-white">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 w-full text-gray-600 hover:bg-red-50 hover:text-red-600 rounded-lg transition-colors"
        >
          <LogOut size={20} />
          Sair
        </button>
      </div>
    </aside>
  );
}