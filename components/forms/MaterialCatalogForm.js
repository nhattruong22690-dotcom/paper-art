'use client';
import { useState } from 'react';

export default function MaterialCatalogForm({ onSubmit, onClose }) {
  const [formData, setFormData] = useState({ name: '', unit: 'Tấm' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return alert('Vui lòng nhập tên vật tư!');
    onSubmit({ ...formData, id: `MAT-${Math.floor(Math.random() * 9000) + 1000}` });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-1">Tên Vật Tư</label>
        <input 
          type="text" 
          placeholder="Ví dụ: Giấy Canson dày"
          className="w-full p-4 rounded-paper border border-paper-ash bg-paper-ivory text-ink-charcoal font-bold outline-none focus:ring-2 focus:ring-accent-mint"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>
      <div>
        <label className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-1">Đơn vị Tính</label>
        <select 
          className="w-full p-4 rounded-paper border border-paper-ash bg-paper-ivory text-ink-charcoal font-bold outline-none focus:ring-2 focus:ring-accent-mint"
          value={formData.unit}
          onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
        >
          <option value="Tấm">Tấm</option>
          <option value="Chai">Chai</option>
          <option value="Hũ">Hũ</option>
          <option value="Cuộn">Cuộn</option>
          <option value="Kg">Kg</option>
        </select>
      </div>
      
      <div className="flex justify-end gap-3 pt-6 border-t border-paper-ash/20">
        <button type="button" onClick={onClose} className="px-6 py-3 rounded-paper bg-paper-ivory text-ink-slate font-bold">HỦY</button>
        <button type="submit" className="px-10 py-3 rounded-paper bg-accent-mint text-white font-bold shadow-paper-md">LƯU VÀO DANH MỤC</button>
      </div>
    </form>
  );
}
