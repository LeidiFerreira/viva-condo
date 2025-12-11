export default function IAConfigPage() {
  return (
    <div className="p-8 ml-64 bg-gray-50 min-h-screen font-sans text-gray-900">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Configuração de IA</h1>
      <div className="bg-white rounded-lg shadow border border-gray-200 p-6 max-w-2xl">
        <div className="space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div>
              <p className="font-medium text-gray-800">Assistente Virtual (Chatbot)</p>
              <p className="text-sm text-gray-500">Permitir que a IA responda dúvidas básicas dos moradores</p>
            </div>
            <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out">
              <input type="checkbox" className="peer absolute w-12 h-6 opacity-0 z-10 cursor-pointer" />
              <div className="w-12 h-6 bg-gray-200 peer-checked:bg-green-500 rounded-full transition-colors"></div>
              <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 peer-checked:translate-x-6 transition-transform"></div>
            </div>
          </div>

          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <div>
              <p className="font-medium text-gray-800">Análise de Sentimento</p>
              <p className="text-sm text-gray-500">Monitorar o tom das mensagens no chat</p>
            </div>
            <div className="relative inline-block w-12 h-6 transition duration-200 ease-in-out">
              <input type="checkbox" className="peer absolute w-12 h-6 opacity-0 z-10 cursor-pointer" />
              <div className="w-12 h-6 bg-gray-200 peer-checked:bg-green-500 rounded-full transition-colors"></div>
              <div className="w-4 h-4 bg-white rounded-full absolute top-1 left-1 peer-checked:translate-x-6 transition-transform"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}