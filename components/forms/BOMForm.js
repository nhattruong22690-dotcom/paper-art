'use client';
import { useState } from 'react';

export default function BOMForm({ initialData, materials, onSubmit, onClose }) {
  const [productName, setProductName] = useState(initialData?.name || '');
  const [bomItems, setBomItems] = useState(initialData?.items || []);
  
  const addMaterial = () => {
    setBomItems([...bomItems, { material: materials[0]?.name || '', quantity: 1 }]);
  };

  const updateMaterial = (idx, field, value) => {
    const newList = [...bomItems];
    newList[idx] = { ...newList[idx], [field]: value };
    setBomItems(newList);
  };

  const removeMaterial = (idx) => {
    setBomItems(bomItems.filter((_, i) => i !== idx));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!productName) return alert('Vui lòng nhập tên sản phẩm!');
    onSubmit(productName, bomItems);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-2">Tên Mẫu Thiệp</label>
        <input 
          type="text" 
          placeholder="Ví dụ: Thiệp Pop-up Cây Đời"
          className="w-full p-4 rounded-paper border border-paper-ash bg-paper-ivory text-ink-charcoal font-bold focus:ring-2 focus:ring-accent-mint outline-none"
          value={productName}
          onChange={(e) => setProductName(e.target.value)}
          disabled={!!initialData?.name} // Don't allow renaming for now to avoid ID issues
        />
      </div>

      <div>
        <div className="flex justify-between items-center mb-4">
          <label className="text-[10px] font-black opacity-30 uppercase tracking-widest">Định mức vật tư (BOM)</label>
          <button 
            type="button"
            onClick={addMaterial}
            className="text-[10px] font-black p-2 bg-paper-ash/30 rounded-paper hover:bg-paper-ash transition-all"
          >
            + THÊM VẬT TƯ
          </button>
        </div>
        
        <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
          {bomItems.map((item, idx) => (
            <div key={idx} className="flex gap-2 items-center animate-in slide-in-from-right-4 duration-200">
              <select 
                className="flex-1 p-3 rounded-paper border border-paper-ash bg-white text-sm font-semibold outline-none focus:ring-1 focus:ring-accent-mint"
                value={item.material}
                onChange={(e) => updateMaterial(idx, 'material', e.target.value)}
              >
                {materials.map(m => (
                  <option key={m.id} value={m.name}>{m.name} ({m.unit})</option>
                ))}
              </select>
              <div className="relative">
                <input 
                  type="number" 
                  min="0.001" 
                  step="0.001"
                  className="w-32 p-3 rounded-paper border border-paper-ash bg-white text-sm font-bold outline-none focus:ring-1 focus:ring-accent-mint pr-12"
                  value={item.quantity}
                  onChange={(e) => updateMaterial(idx, 'quantity', parseFloat(e.target.value) || 0)}
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[9px] font-black opacity-30 uppercase">
                  {materials.find(m => m.name === item.material)?.unit || '...'}
                </span>
              </div>
              <button 
                type="button"
                onClick={() => removeMaterial(idx)}
                className="p-3 text-accent-coral hover:bg-paper-ivory rounded-paper transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
              </button>
            </div>
          ))}
          {bomItems.length === 0 && (
            <div className="p-8 border-2 border-dashed border-paper-ash rounded-paper text-center opacity-30 text-xs italic">
              Chưa có vật tư nào được cấu hình
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-6 border-t border-paper-ash/20">
        <button 
          type="button"
          onClick={onClose}
          className="px-6 py-3 rounded-paper bg-paper-ivory text-ink-slate font-bold"
        >
          HỦY
        </button>
        <button 
          type="submit"
          className="px-8 py-3 rounded-paper bg-accent-mint text-white font-bold shadow-paper-md hover:shadow-paper-lg transition-all"
        >
          LƯU CẤU HÌNH
        </button>
      </div>
    </form>
  );
}
