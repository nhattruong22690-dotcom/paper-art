'use client';
import { useState } from 'react';
import { useHydratedStore, useStore } from '../../lib/store';
import { generateMaterialIssuePlan } from '../../lib/inventory-logic';
import Modal from '../../components/Modal';
import BOMForm from '../../components/forms/BOMForm';
import ConfirmModal from '../../components/ConfirmModal';

export default function ConfigPage() {
  const bom = useHydratedStore((state) => state.bom) || {};
  const inventory = useHydratedStore((state) => state.inventory) || [];
  const materials = useHydratedStore((state) => state.materials) || [];
  
  const addProduct = useStore((state) => state.addProduct);
  const updateProductBOM = useStore((state) => state.updateProductBOM);
  const deleteProduct = useStore((state) => state.deleteProduct);

  const [selectedProduct, setSelectedProduct] = useState('');
  const [targetQty, setTargetQty] = useState(1);
  const [simulation, setSimulation] = useState(null);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const handleSimulate = () => {
    if (!selectedProduct) return;
    const plan = generateMaterialIssuePlan(selectedProduct, { inventory, bom }, targetQty);
    setSimulation(plan);
  };

  const handleAddProduct = (name, items) => {
    addProduct(name, items);
    setIsAddModalOpen(false);
    setSelectedProduct(name);
  };

  const handleUpdateBOM = (name, items) => {
    updateProductBOM(name, items);
    setIsEditModalOpen(false);
  };

  const handleDeleteProduct = () => {
    deleteProduct(deleteConfirm);
    if (selectedProduct === deleteConfirm) setSelectedProduct('');
    setDeleteConfirm(null);
  };

  return (
    <div className="config-page max-w-7xl mx-auto pb-20">
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-ink-slate mb-2">Cấu hình Sản phẩm</h1>
          <p className="opacity-60 text-lg">Quản lý định mức vật tư (BOM) và mô phỏng sản xuất</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="px-8 py-3.5 rounded-paper bg-accent-lavender text-white font-bold shadow-paper-md hover:shadow-paper-lg transition-all active:scale-95 flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path></svg>
          THÊM MẪU THIỆP
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left: Product List & BOM Info */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 rounded-paper shadow-paper-md border border-white/50">
            <h2 className="text-lg font-bold text-ink-slate mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-lavender"></span>
              Danh sách Sản phẩm
            </h2>
            <div className="space-y-3">
              {Object.entries(bom).map(([product, reqs]) => (
                <div key={product} className="group relative">
                  <button 
                    onClick={() => {
                      setSelectedProduct(product);
                      setSimulation(null);
                    }}
                    className={`w-full text-left p-4 rounded-paper border transition-all ${selectedProduct === product ? 'bg-paper-ivory border-accent-mint shadow-paper-inner' : 'bg-white border-paper-ash/30 hover:border-accent-mint/50'}`}
                  >
                    <div className="font-bold text-ink-slate">{product}</div>
                    <div className="text-[10px] opacity-40 font-black uppercase mt-1">{reqs.length} loại vật tư</div>
                  </button>
                  <button 
                    onClick={(e) => { e.stopPropagation(); setDeleteConfirm(product); }}
                    className="absolute top-2 right-2 opacity-0 group-hover:opacity-40 hover:!opacity-100 transition-opacity text-accent-coral p-1"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: BOM Detail & Simulation */}
        <div className="lg:col-span-2 space-y-6">
          {selectedProduct ? (
            <>
              {/* BOM Detail */}
              <div className="bg-white p-8 rounded-paper shadow-paper-md border border-white/50">
                <div className="flex justify-between items-start mb-8">
                   <div>
                     <h2 className="text-2xl font-black text-ink-slate mb-1">{selectedProduct}</h2>
                     <p className="opacity-40 text-sm font-bold uppercase tracking-widest">Định mức cho 1 đơn vị sản phẩm</p>
                   </div>
                   <button 
                    onClick={() => setIsEditModalOpen(true)}
                    className="p-3 bg-paper-ivory rounded-full text-accent-lavender shadow-paper-sm hover:shadow-paper-md"
                   >
                     <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>
                   </button>
                </div>

                <div className="space-y-4 mb-10">
                  {bom[selectedProduct]?.map((req, idx) => (
                    <div key={idx} className="flex justify-between items-center p-4 bg-paper-ivory/30 rounded-paper border border-paper-ash/20">
                      <span className="font-bold text-ink-slate">{req.material}</span>
                      <span className="bg-white px-3 py-1 rounded-full text-sm font-black text-ink-charcoal border border-paper-ash/30">
                        {req.quantity} {inventory.find(i => i.name === req.material)?.unit || 'Tấm'}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Simulation Trigger */}
                <div className="bg-paper-ivory/50 p-6 rounded-paper border border-accent-mint/20 flex flex-col md:flex-row gap-6 items-end">
                  <div className="flex-1">
                    <label className="text-[10px] font-black opacity-40 uppercase tracking-[0.2em] block mb-3">Số lượng mô phỏng (Sản xuất thử)</label>
                    <input 
                      type="number" 
                      min="1"
                      className="w-full p-4 rounded-paper border border-paper-ash bg-white text-ink-slate font-black focus:ring-2 focus:ring-accent-mint outline-none"
                      value={targetQty}
                      onChange={(e) => setTargetQty(parseInt(e.target.value) || 1)}
                    />
                  </div>
                  <button 
                    onClick={handleSimulate}
                    className="px-10 py-4 bg-accent-mint text-white font-black rounded-paper shadow-paper-md hover:shadow-paper-lg transition-all active:scale-95 text-sm uppercase tracking-widest"
                  >
                    TÍNH TOÁN VẬT TƯ
                  </button>
                </div>
              </div>

              {/* Simulation Result */}
              {simulation && (
                <div className="bg-white p-8 rounded-paper shadow-paper-lg border-2 border-dashed border-paper-ash animate-in slide-in-from-top-4 duration-500">
                  <h3 className="text-center font-black text-ink-slate text-xs uppercase tracking-[0.5em] mb-10">KẾT QUẢ MÔ PHỎNG SẢN XUẤT ({targetQty} SP)</h3>
                  
                  <div className="space-y-8">
                    {simulation.map((item, idx) => {
                      const totalAllocated = item.allocations.reduce((sum, a) => sum + a.quantity, 0);
                      const unit = item.allocations[0]?.unit || 'Tấm';
                      const isShort = item.shortage > 0;

                      return (
                        <div key={idx} className="border-b border-paper-ash/30 pb-6 last:border-0 last:pb-0">
                          <div className="flex justify-between items-center mb-4">
                            <span className="font-black text-ink-slate uppercase tracking-wider text-sm">{item.material}</span>
                            <span className="text-lg font-black text-ink-charcoal">{item.allocations.reduce((sum, a) => sum + a.quantity, 0) + item.shortage} <small className="text-[10px] opacity-40 uppercase">{unit}</small></span>
                          </div>

                          <div className="flex h-3 bg-paper-oatmeal rounded-full overflow-hidden shadow-paper-inner mb-3">
                            <div className="h-full bg-accent-mint opacity-80" style={{ width: `${(totalAllocated / (totalAllocated + item.shortage)) * 100}%` }}></div>
                            {isShort && <div className="h-full bg-accent-coral" style={{ width: `${(item.shortage / (totalAllocated + item.shortage)) * 100}%` }}></div>}
                          </div>

                          <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                            <span className="text-accent-mint">Tồn kho khả dụng: {totalAllocated} {unit}</span>
                            {isShort ? (
                              <span className="text-accent-coral animate-pulse">THIẾU HỤT: {item.shortage} {unit}</span>
                            ) : (
                              <span className="opacity-40">Đã đảm bảo vật tư</span>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}
            </>
          ) : (
            <div className="h-full flex items-center justify-center p-20 border-2 border-dashed border-paper-ash rounded-paper opacity-30 italic text-xl">
              Chọn một sản phẩm để xem định mức và tính toán vật tư
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Thêm Sản Phẩm Mới">
        <BOMForm 
          materials={materials} 
          onSubmit={handleAddProduct} 
          onClose={() => setIsAddModalOpen(false)} 
        />
      </Modal>

      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title={`Sửa BOM: ${selectedProduct}`}>
        <BOMForm 
          initialData={{ name: selectedProduct, items: bom[selectedProduct] }}
          materials={materials} 
          onSubmit={handleUpdateBOM} 
          onClose={() => setIsEditModalOpen(false)} 
        />
      </Modal>

      <ConfirmModal 
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={handleDeleteProduct}
        title="Xóa Sản Phẩm"
        message={`Bạn có chắc muốn xóa mẫu "${deleteConfirm}"? Mọi thiết lập định mức sẽ mất sạch.`}
      />
    </div>
  );
}
