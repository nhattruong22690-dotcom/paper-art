'use client';
import { useState } from 'react';

export default function InventoryForm({ materials, onSubmit, onClose }) {
  const [formData, setFormData] = useState({
    name: materials[0]?.name || '',
    quantity: '',
    unit: materials[0]?.unit || 'Tấm',
    expiryDate: '',
    status: 'InStock',
    entryDate: new Date().toISOString().split('T')[0]
  });

  const handleMaterialChange = (materialName) => {
    const selected = materials.find(m => m.name === materialName);
    if (!selected) return;
    setFormData({ ...formData, name: selected.name, unit: selected.unit });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.quantity) {
      return alert('Vui lòng chọn vật tư và nhập số lượng!');
    }
    onSubmit({
      ...formData,
      id: `BATCH-${Math.floor(Math.random() * 9000) + 1000}`,
      quantity: parseFloat(formData.quantity)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-2">Chọn Loại vật tư</label>
        <select 
          className="w-full p-4 rounded-paper border border-paper-ash bg-paper-ivory text-ink-charcoal font-bold focus:ring-2 focus:ring-accent-mint outline-none"
          value={formData.name}
          onChange={(e) => handleMaterialChange(e.target.value)}
        >
          {materials.map(m => (
            <option key={m.id} value={m.name}>{m.name} ({m.unit})</option>
          ))}
        </select>
        <p className="mt-2 text-[9px] opacity-40 font-bold uppercase tracking-wider italic">* Để thêm loại vật tư mới, hãy vào phần Cấu hình Vật tư</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-1">Số lượng Nhập</label>
          <div className="relative">
            <input 
              type="number" 
              placeholder="0"
              step="0.001"
              className="w-full p-4 rounded-paper border border-paper-ash bg-paper-ivory text-ink-charcoal font-bold focus:ring-2 focus:ring-accent-mint outline-none pr-16"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 font-bold text-xs opacity-40">{formData.unit}</span>
          </div>
        </div>
        <div>
          <label className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-1">Ngày nhập kho</label>
          <input 
             type="date"
             className="w-full p-4 rounded-paper border border-paper-ash bg-paper-ivory text-ink-charcoal font-bold outline-none"
             value={formData.entryDate}
             onChange={(e) => setFormData({ ...formData, entryDate: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-2">Hạn sử dụng (Nếu có)</label>
        <input 
          type="date" 
          className="w-full p-4 rounded-paper border border-paper-ash bg-paper-ivory text-ink-charcoal font-semibold focus:ring-2 focus:ring-accent-mint/50 outline-none"
          value={formData.expiryDate}
          onChange={(e) => setFormData({ ...formData, expiryDate: e.target.value })}
        />
      </div>

      <div className="flex justify-end gap-3 pt-4">
        <button 
          type="button"
          onClick={onClose}
          className="px-6 py-3 rounded-paper bg-paper-ivory text-ink-slate font-bold hover:bg-paper-ash/30 transition-all border border-paper-ash/30"
        >
          HỦY BỎ
        </button>
        <button 
          type="submit"
          className="px-8 py-3 rounded-paper bg-accent-mint text-white font-bold shadow-paper-md hover:shadow-paper-lg active:scale-95 transition-all text-sm uppercase tracking-widest"
        >
          NHẬP KHO VẬT TƯ
        </button>
      </div>
    </form>
  );
}
