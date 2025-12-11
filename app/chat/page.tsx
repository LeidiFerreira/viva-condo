export default function ChatPage() {
  return (
    <div className="p-8 ml-64 bg-gray-50 min-h-screen font-sans text-gray-900">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Chat Integrado</h1>
      <div className="bg-white rounded-lg shadow border border-gray-200 h-[500px] flex items-center justify-center">
        <div className="text-center p-8">
          <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">💬</span>
          </div>
          <h2 className="text-lg font-semibold text-gray-700">Selecione uma conversa</h2>
          <p className="text-gray-500 mt-2">O chat para comunicação entre moradores e portaria aparecerá aqui.</p>
        </div>
      </div>
    </div>
  );
}