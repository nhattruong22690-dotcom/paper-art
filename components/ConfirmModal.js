'use client';
import Modal from './Modal';

export default function ConfirmModal({ isOpen, onClose, onConfirm, title, message, confirmText = "Xác nhận", type = "danger" }) {
  const getButtonColor = () => {
    switch (type) {
      case 'danger': return 'bg-accent-coral';
      case 'warning': return 'bg-accent-mustard';
      default: return 'bg-accent-mint';
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <div className="p-2">
        <p className="text-ink-slate font-medium mb-8 leading-relaxed">
          {message}
        </p>
        
        <div className="flex justify-end gap-3">
          <button 
            onClick={onClose}
            className="px-6 py-3 rounded-paper bg-paper-ivory text-ink-slate font-bold hover:bg-paper-ash/30 transition-all border border-paper-ash/30"
          >
            HỦY BỎ
          </button>
          <button 
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`px-8 py-3 rounded-paper ${getButtonColor()} text-white font-bold shadow-paper-md hover:shadow-paper-lg active:scale-95 transition-all text-sm uppercase tracking-widest`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </Modal>
  );
}
