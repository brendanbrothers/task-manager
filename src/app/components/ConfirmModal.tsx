interface ConfirmModalProps {
    isOpen: boolean;
    title: string;
    message: string;
    onConfirm: () => void;
    onCancel: () => void;
  }
  
  export default function ConfirmModal({
    isOpen,
    title,
    message,
    onConfirm,
    onCancel,
  }: ConfirmModalProps) {
    if (!isOpen) return null;
  
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        {/* Backdrop - the dark overlay behind the modal */}
        <div 
          className="absolute inset-0 bg-black opacity-50" 
          onClick={onCancel}
        />
        
        {/* Modal box */}
        <div className="relative bg-white rounded-lg shadow-lg p-6 max-w-sm w-full mx-4">
          <h2 className="text-lg font-semibold mb-2">{title}</h2>
          <p className="text-gray-600 mb-6">{message}</p>
          
          <div className="flex justify-end gap-3">
            <button
              onClick={onCancel}
              className="px-4 py-2 border rounded hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    );
  }