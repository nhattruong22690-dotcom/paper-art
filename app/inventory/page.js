'use client';
import { useState, useMemo } from 'react';
import { useHydratedStore, useStore } from '../../lib/store';
import Modal from '../../components/Modal';
import InventoryForm from '../../components/forms/InventoryForm';
import MaterialCatalogForm from '../../components/forms/MaterialCatalogForm';
import ConfirmModal from '../../components/ConfirmModal';

export default function InventoryPage() {
  const inventory = useHydratedStore((state) => state.inventory) || [];
  const materials = useHydratedStore((state) => state.materials) || [];
  
  const addInventory = useStore((state) => state.addInventory);
  const deleteInventory = useStore((state) => state.deleteInventory);
  const addMaterialCatalog = useStore((state) => state.addMaterialCatalog);
  const deleteMaterialCatalog = useStore((state) => state.deleteMaterialCatalog);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isCatalogModalOpen, setIsCatalogModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [deleteMatConfirm, setDeleteMatConfirm] = useState(null);

  // Search & Filter State
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredInventory = useMemo(() => {
    return inventory.filter(item => {
      const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           item.id.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [inventory, searchTerm, statusFilter]);

  const handleAdd = (item) => {
    addInventory(item);
    setIsAddModalOpen(false);
  };

  return (
    <div className="inventory-page max-w-7xl mx-auto pb-20">
      <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-3xl font-bold text-ink-slate mb-2">Kho & Vật Tư</h1>
          <p className="opacity-60 text-lg">Quản lý tồn kho theo chuẩn FIFO / FEFO và danh mục vật tư</p>
        </div>
        <div className="flex gap-4">
          <button 
            onClick={() => setIsCatalogModalOpen(true)}
            className="px-6 py-3.5 rounded-paper bg-paper-ivory text-ink-slate font-bold shadow-paper-sm hover:shadow-paper-md transition-all border border-paper-ash/30 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            CẤU HÌNH VẬT TƯ
          </button>
          <button 
            onClick={() => setIsAddModalOpen(true)}
            className="px-8 py-3.5 rounded-paper bg-accent-lavender text-white font-bold shadow-paper-md hover:shadow-paper-lg transition-all active:scale-95 flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path></svg>
            NHẬP KHO MỚI
          </button>
        </div>
      </header>

      {/* Table Section */}
      <div className="bg-white rounded-paper shadow-paper-lg overflow-hidden border border-white/50">
        {/* Search & Filter Bar */}
        <div className="bg-paper-ivory/30 p-6 border-b border-paper-ash/30 flex flex-col md:flex-row gap-4 items-center">
           <div className="relative flex-1 group">
             <svg className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-ink-slate opacity-20 group-focus-within:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path></svg>
             <input 
               type="text" 
               placeholder="Tìm theo ID hoặc tên vật tư..."
               className="w-full pl-12 pr-6 py-3.5 rounded-paper border border-paper-ash bg-white text-ink-slate font-bold focus:ring-2 focus:ring-accent-mint outline-none"
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
             />
           </div>
           <div className="flex gap-3">
             {['All', 'InStock', 'ExpiringSoon', 'OldStock'].map(s => (
               <button 
                 key={s}
                 onClick={() => setStatusFilter(s)}
                 className={`px-6 py-3.5 rounded-paper text-[10px] font-black uppercase tracking-widest transition-all ${statusFilter === s ? 'bg-ink-slate text-white shadow-paper-md' : 'bg-white text-ink-slate opacity-40 hover:opacity-100 border border-paper-ash/30'}`}
               >
                 {s}
               </button>
             ))}
           </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-paper-oatmeal/50 text-[10px] font-black text-ink-slate uppercase tracking-[0.2em] border-b border-paper-ash">
              <tr>
                <th className="px-8 py-5">ID & Vật Tư</th>
                <th className="px-8 py-5">Số Lượng</th>
                <th className="px-8 py-5">Trạng Thái</th>
                <th className="px-8 py-5">Hạn Sử Dụng</th>
                <th className="px-8 py-5">Ngày Nhập</th>
                <th className="px-8 py-5 text-right w-20"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-paper-ash/30 font-bold">
              {filteredInventory.map((item) => (
                <tr key={item.id} className="hover:bg-paper-ivory/20 transition-all group">
                  <td className="px-8 py-6">
                    <span className="text-[10px] font-black opacity-30 block mb-1">{item.id}</span>
                    <span className="text-ink-slate">{item.name}</span>
                  </td>
                  <td className="px-8 py-6 text-ink-charcoal">
                    {item.quantity} <small className="opacity-40 uppercase ml-1 italic">{item.unit}</small>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-tighter ${getStatusBg(item.status)} ${item.status === 'ExpiringSoon' ? 'animate-pulse' : ''} bg-opacity-10 border border-current`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-sm opacity-60">{item.expiryDate || 'N/A'}</td>
                  <td className="px-8 py-6 text-sm opacity-40 font-mono">{item.entryDate}</td>
                  <td className="px-8 py-6 text-right">
                    <button 
                      onClick={() => setDeleteConfirm(item)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity p-2 text-accent-coral hover:bg-paper-ivory rounded-full"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                  </td>
                </tr>
              ))}
              {filteredInventory.length === 0 && (
                <tr>
                  <td colSpan="6" className="py-20 text-center opacity-30 italic text-xl">
                    Không tìm thấy vật tư nào phù hợp
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Nhập Kho Vật Tư Mới">
        <InventoryForm materials={materials} onSubmit={handleAdd} onClose={() => setIsAddModalOpen(false)} />
      </Modal>

      <Modal isOpen={isCatalogModalOpen} onClose={() => setIsCatalogModalOpen(false)} title="Cấu hình Danh mục Vật tư">
        <div className="space-y-8">
           <MaterialCatalogForm 
             onSubmit={(mat) => addMaterialCatalog(mat)} 
             onClose={() => setIsCatalogModalOpen(false)} 
           />
           <div>
              <h3 className="text-[10px] font-black opacity-30 uppercase tracking-[0.2em] mb-4">Danh mục hiện tại</h3>
              <div className="grid grid-cols-1 gap-2 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {materials.map(m => (
                  <div key={m.id} className="p-3 bg-paper-ivory rounded-paper flex justify-between items-center group">
                    <div>
                      <span className="font-bold text-ink-slate">{m.name}</span>
                      <span className="ml-2 text-[10px] opacity-40 font-black uppercase">({m.unit})</span>
                    </div>
                    <button 
                      onClick={() => setDeleteMatConfirm(m)}
                      className="opacity-20 group-hover:opacity-100 p-2 text-accent-coral hover:bg-white rounded-full transition-all"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                    </button>
                  </div>
                ))}
              </div>
           </div>
        </div>
      </Modal>

      <ConfirmModal 
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={() => deleteInventory(deleteConfirm.id)}
        title="Xác nhận Xóa Lô hàng"
        message={`Bạn có chắc muốn xóa lô hàng "${deleteConfirm?.name}" (${deleteConfirm?.id}) khỏi hệ thống?`}
      />

      <ConfirmModal 
        isOpen={!!deleteMatConfirm}
        onClose={() => setDeleteMatConfirm(null)}
        onConfirm={() => { deleteMaterialCatalog(deleteMatConfirm.id); setDeleteMatConfirm(null); }}
        title="Xóa khỏi Danh mục"
        message={`Bạn có chắc muốn xóa "${deleteMatConfirm?.name}"?`}
      />
    </div>
  );
}

function getStatusBg(status) {
  switch (status) {
    case 'ExpiringSoon': return 'bg-accent-coral text-accent-coral';
    case 'OldStock': return 'bg-accent-mustard text-accent-mustard';
    default: return 'bg-accent-mint text-accent-mint';
  }
}
