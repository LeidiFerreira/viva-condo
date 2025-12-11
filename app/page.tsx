"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { useRouter } from "next/navigation";
import { Lock, Mail, UserPlus, LogIn, KeyRound, User } from "lucide-react";

type AuthMode = "login" | "register" | "forgot_password";

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [nome, setNome] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: 'error' | 'success' } | null>(null);

  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      if (mode === "login") {
        await handleLogin();
      } else if (mode === "register") {
        await handleRegister();
      } else if (mode === "forgot_password") {
        await handleResetPassword();
      }
    } catch (error: any) {
      setMessage({ text: error.message || "Ocorreu um erro.", type: "error" });
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw new Error("E-mail ou senha inválidos.");
    router.push("/condominios");
  };

  const handleRegister = async () => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: nome, 
        },
      },
    });

    if (error) throw new Error(error.message);

    if (data.user && data.user.identities && data.user.identities.length === 0) {
      throw new Error("Este e-mail já está cadastrado. Tente fazer login.");
    }
    
    setMessage({ 
      text: "Cadastro realizado! Verifique seu e-mail para confirmar a conta.", 
      type: "success" 
    });
  };

  const handleResetPassword = async () => {
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/auth/update-password`,
    });

    if (error) throw new Error("Erro ao enviar e-mail de recuperação.");

    setMessage({ 
      text: "Se este e-mail estiver cadastrado, você receberá um link de recuperação.", 
      type: "success" 
    });
  };

  const config = {
    login: {
      title: "Olá 👋",
      subtitle: "Insira as informações que você usou ao se registrar.",
      button: "Entrar",
      icon: <LogIn className="text-blue-600 w-8 h-8" />
    },
    register: {
      title: "Criar Conta",
      subtitle: "Preencha os dados abaixo para se registrar.",
      button: "Cadastrar",
      icon: <UserPlus className="text-blue-600 w-8 h-8" />
    },
    forgot_password: {
      title: "Recuperar Senha",
      subtitle: "Digite seu e-mail para receber o link de redefinição.",
      button: "Enviar Link",
      icon: <KeyRound className="text-blue-600 w-8 h-8" />
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      {/* Removidos estilos de imagem de fundo e overlay */}
      
      <div className="max-w-md w-full bg-white p-8 rounded-lg shadow-md border border-gray-100">
        
        <div className="text-center mb-8">
          {mode !== 'login' && (
            <div className="flex justify-center mb-4">
              <div className="bg-blue-50 p-3 rounded-full">
                {config[mode].icon}
              </div>
            </div>
          )}
          
          <h1 className="text-2xl font-bold text-gray-900">{config[mode].title}</h1>
          <p className="text-gray-500 text-sm mt-2">{config[mode].subtitle}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {mode === "register" && (
            <div className="relative">
               <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                required
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
                placeholder="Nome Completo"
              />
            </div>
          )}

          <div className="relative">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Mail className="h-5 w-5 text-gray-400" />
              </div>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
              placeholder="E-mail"
            />
          </div>

          {mode !== "forgot_password" && (
            <div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-colors"
                  placeholder="Senha"
                />
              </div>
              
              {mode === "login" && (
                <div className="flex justify-end mt-2">
                  <button
                    type="button"
                    onClick={() => { setMode("forgot_password"); setMessage(null); }}
                    className="text-xs text-blue-600 hover:text-blue-800 font-medium hover:underline"
                  >
                    Esqueceu a senha?
                  </button>
                </div>
              )}
            </div>
          )}

          {message && (
            <div className={`text-sm p-3 rounded-md ${
              message.type === 'error' ? 'bg-red-50 text-red-600' : 'bg-green-50 text-green-600'
            }`}>
              {message.text}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full text-white font-semibold py-3 rounded-md transition-colors disabled:opacity-50
              ${mode === 'login' ? 'bg-green-500 hover:bg-green-600' : 'bg-blue-600 hover:bg-blue-700'}
            `}
          >
            {loading ? "Processando..." : config[mode].button}
          </button>
        </form>

        <div className="mt-6 text-center text-sm">
          {mode === "login" ? (
            <p className="text-gray-600">
              Não tem uma conta?{" "}
              <button
                onClick={() => { setMode("register"); setMessage(null); }}
                className="text-blue-600 hover:underline font-medium"
              >
                Cadastre-se
              </button>
            </p>
          ) : (
            <p className="text-gray-600">
              Já tem uma conta?{" "}
              <button
                onClick={() => { setMode("login"); setMessage(null); }}
                className="text-blue-600 hover:underline font-medium"
              >
                Faça login
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
}