interface ConfirmModalProps {
  isOpen: boolean;        // Se o modal está aberto ou fechado
  onClose: () => void;    // Função para fechar
  onConfirm: () => void;  // Função para executar a exclusão
  title: string;
  message: string;
  isLoading?: boolean;    // Para travar o botão enquanto exclui
}

export function ConfirmModal({ isOpen, onClose, onConfirm, title, message, isLoading }: ConfirmModalProps) {
  // Se não estiver aberto, não mostra nada
  if (!isOpen) return null;

  return (
    // Fundo escuro transparente
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      
      {/* A janela branca do modal */}
      <div className="bg-white p-6 rounded-lg shadow-lg max-w-md w-full">
        
        {/* Título e Mensagem */}
        <h2 className="text-lg font-bold text-red-600 mb-2">{title}</h2>
        <p className="text-gray-700 mb-6">{message}</p>
        
        {/* Botões de Ação */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            disabled={isLoading}
            className="px-4 py-2 text-gray-600 border border-gray-300 rounded hover:bg-gray-100"
          >
            Cancelar
          </button>
          
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 flex items-center"
          >
            {isLoading ? "Excluindo..." : "Excluir"}
          </button>
        </div>
      </div>
    </div>
  );
}