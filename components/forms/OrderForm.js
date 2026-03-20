'use client';
import { useState } from 'react';

export default function OrderForm({ onSubmit, onClose }) {
  const [formData, setFormData] = useState({
    product: '',
    quantity: '',
    customer: '',
    deadline: '',
    status: 'Preparation',
    progress: 0,
    startDate: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.product || !formData.quantity || !formData.customer || !formData.deadline) {
      return alert('Vui lòng điền đầy đủ thông tin!');
    }
    onSubmit({
      ...formData,
      id: `ORD-${Math.floor(Math.random() * 9000) + 1000}`,
      quantity: parseInt(formData.quantity)
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-2">Tên mẫu thiệp</label>
        <input 
          type="text" 
          placeholder="Ví dụ: Thiệp Hoa Sen"
          className="w-full p-4 rounded-paper border border-paper-ash bg-paper-ivory text-ink-charcoal font-semibold focus:ring-2 focus:ring-accent-mint/50 outline-none"
          value={formData.product}
          onChange={(e) => setFormData({ ...formData, product: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-2">Số lượng</label>
          <input 
            type="number" 
            placeholder="Số lượng"
            className="w-full p-4 rounded-paper border border-paper-ash bg-paper-ivory text-ink-charcoal font-semibold focus:ring-2 focus:ring-accent-mint/50 outline-none"
            value={formData.quantity}
            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
          />
        </div>
        <div>
          <label className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-2">Hạn chót</label>
          <input 
            type="date" 
            className="w-full p-4 rounded-paper border border-paper-ash bg-paper-ivory text-ink-charcoal font-semibold focus:ring-2 focus:ring-accent-mint/50 outline-none"
            value={formData.deadline}
            onChange={(e) => setFormData({ ...formData, deadline: e.target.value })}
          />
        </div>
      </div>

      <div>
        <label className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-2">Khách hàng</label>
        <input 
          type="text" 
          placeholder="Tên khách hàng/đại lý"
          className="w-full p-4 rounded-paper border border-paper-ash bg-paper-ivory text-ink-charcoal font-semibold focus:ring-2 focus:ring-accent-mint/50 outline-none"
          value={formData.customer}
          onChange={(e) => setFormData({ ...formData, customer: e.target.value })}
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
          TẠO ĐƠN HÀNG
        </button>
      </div>
    </form>
  );
}
