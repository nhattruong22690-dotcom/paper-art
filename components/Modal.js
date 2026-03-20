'use client';

export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-ink-charcoal/30 backdrop-blur-md flex justify-center items-center z-[200] p-4 animate-in fade-in duration-300"
      onClick={onClose}
    >
      <div 
        className="bg-white w-full max-w-xl rounded-paper shadow-paper-lg overflow-hidden relative animate-in zoom-in-95 duration-300" 
        onClick={e => e.stopPropagation()}
      >
        <div className="absolute top-0 left-0 w-full h-1.5 bg-accent-mint opacity-50"></div>
        
        <div className="p-8">
          <div className="flex justify-between items-start mb-6">
             <div>
               <span className="text-[10px] font-black opacity-30 uppercase tracking-[0.4em] block mb-1">Thủ tục Nghệ nhân</span>
               <h2 className="text-2xl font-black text-ink-slate leading-tight">{title}</h2>
             </div>
             <button 
              onClick={onClose} 
              className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-paper-ivory transition-colors text-ink-slate"
             >
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
             </button>
          </div>
          
          <div className="modal-content">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
