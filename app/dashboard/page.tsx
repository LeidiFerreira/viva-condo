"use client";

import { useEffect, useState } from "react";
import { Building2, Users, PieChart, Home, Activity } from "lucide-react";
import { createClient } from "@/utils/supabase/client";

export default function DashboardPage() {
  const [metrics, setMetrics] = useState({
    totalCondominios: 0,
    totalMoradores: 0,
    taxaOcupacao: 0,
    totalUnidades: 0,
    unidadesOcupadas: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMetrics() {
      const supabase = createClient();

      try {
        // 1. Total de Condomínios
        const { count: condominiosCount } = await supabase
          .from("condominio")
          .select("*", { count: "exact", head: true });

        // 2. Total de Moradores (Ignorando Visitantes)
        const { count: moradoresCount } = await supabase
          .from("moradores")
          .select("*", { count: "exact", head: true })
          .neq("tipo", "Visitante"); // Filtra quem NÃO é visitante

        // 3. Taxa de Ocupação (Unidades)
        const { data: unidades } = await supabase
          .from("unidades")
          .select("status");

        let ocupadas = 0;
        let totalUnidades = 0;

        if (unidades) {
          totalUnidades = unidades.length;
          // Consideramos ocupadas as que têm status 'Ocupado' ou 'Alugado'
          ocupadas = unidades.filter(u => u.status === 'Ocupado' || u.status === 'Alugado').length;
        }

        const taxa = totalUnidades > 0 ? (ocupadas / totalUnidades) * 100 : 0;

        setMetrics({
          totalCondominios: condominiosCount || 0,
          totalMoradores: moradoresCount || 0,
          taxaOcupacao: Math.round(taxa), // Arredonda para não ficar decimal quebrado
          totalUnidades,
          unidadesOcupadas: ocupadas
        });

      } catch (error) {
        console.error("Erro ao carregar métricas:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchMetrics();
  }, []);

  return (
    <div className="p-8 ml-64 bg-gray-50 min-h-screen font-sans text-gray-900">
      <h1 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Activity className="text-blue-600" /> Dashboard Geral
      </h1>

      {loading ? (
        <div className="text-gray-500">Carregando métricas...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          
          {/* Card 1: Condomínios */}
          <div className="bg-white p-6 rounded-lg shadow border-l-4 border-blue-500 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Condomínios</p>
              <p className="text-4xl font-bold text-gray-800 mt-2">{metrics.totalCondominios}</p>
              <p className="text-xs text-gray-400 mt-1">Cadastrados no sistema</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-full text-blue-600">
              <Building2 size={32} />
            </div>
          </div>

          {/* Card 2: Moradores (Sem Visitantes) */}
          <div className="bg-white p-6 rounded-lg shadow border-l-4 border-green-500 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Moradores Ativos</p>
              <p className="text-4xl font-bold text-gray-800 mt-2">{metrics.totalMoradores}</p>
              <p className="text-xs text-gray-400 mt-1">Proprietários e Inquilinos</p>
            </div>
            <div className="p-4 bg-green-50 rounded-full text-green-600">
              <Users size={32} />
            </div>
          </div>

          {/* Card 3: Taxa de Ocupação */}
          <div className="bg-white p-6 rounded-lg shadow border-l-4 border-purple-500 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 font-medium uppercase tracking-wide">Taxa de Ocupação</p>
              <div className="flex items-baseline gap-2 mt-2">
                <p className="text-4xl font-bold text-gray-800">{metrics.taxaOcupacao}%</p>
                <span className="text-sm text-gray-500">({metrics.unidadesOcupadas}/{metrics.totalUnidades})</span>
              </div>
              <p className="text-xs text-gray-400 mt-1">Unidades ocupadas ou alugadas</p>
            </div>
            <div className="p-4 bg-purple-50 rounded-full text-purple-600">
              <PieChart size={32} />
            </div>
          </div>

        </div>
      )}

      {/* Exemplo de Gráfico ou Lista (Placeholder visual) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow border border-gray-200">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Resumo Rápido</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
              <span className="text-gray-600 flex items-center gap-2"><Home size={16}/> Total de Unidades</span>
              <span className="font-bold text-gray-900">{metrics.totalUnidades}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
              <span className="text-gray-600 flex items-center gap-2"><Users size={16}/> Média de Moradores/Condomínio</span>
              <span className="font-bold text-gray-900">
                {metrics.totalCondominios > 0 ? (metrics.totalMoradores / metrics.totalCondominios).toFixed(1) : 0}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}