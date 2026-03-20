'use client';
import { useState } from 'react';

export default function TaskForm({ onSubmit, onClose }) {
  const [formData, setFormData] = useState({
    title: '',
    priority: 'Thường',
    assignee: '',
    deadline: '',
    status: 'Todo',
    subtasks: []
  });

  const [newSubtask, setNewSubtask] = useState('');

  const addSubtask = () => {
    if (!newSubtask) return;
    setFormData({
      ...formData,
      subtasks: [...formData.subtasks, { text: newSubtask, done: false }]
    });
    setNewSubtask('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.assignee) {
      return alert('Vui lòng nhập tên công việc và nghệ nhân!');
    }
    onSubmit({
      ...formData,
      id: `TASK-${Math.floor(Math.random() * 9000) + 1000}`
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-2">Tên công đoạn / Công việc</label>
        <input 
          type="text" 
          placeholder="Ví dụ: Cắt laser mẫu Tháp Bút"
          className="w-full p-4 rounded-paper border border-paper-ash bg-paper-ivory text-ink-charcoal font-semibold focus:ring-2 focus:ring-accent-mint/50 outline-none"
          value={formData.title}
          onChange={(e) => setFormData({ ...formData, title: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-2">Mức ưu tiên</label>
          <select 
            className="w-full p-4 rounded-paper border border-paper-ash bg-paper-ivory text-ink-charcoal font-semibold focus:ring-2 focus:ring-accent-mint/50 outline-none"
            value={formData.priority}
            onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
          >
            <option value="Thường">Thường</option>
            <option value="Cao">Cao</option>
            <option value="Khẩn cấp">Khẩn cấp</option>
          </select>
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
        <label className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-2">Nghệ nhân phụ trách</label>
        <input 
          type="text" 
          placeholder="Tên nghệ nhân"
          className="w-full p-4 rounded-paper border border-paper-ash bg-paper-ivory text-ink-charcoal font-semibold focus:ring-2 focus:ring-accent-mint/50 outline-none"
          value={formData.assignee}
          onChange={(e) => setFormData({ ...formData, assignee: e.target.value })}
        />
      </div>

      <div>
        <label className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-2">Danh sách kiểm tra (Subtasks)</label>
        <div className="flex gap-2">
          <input 
            type="text" 
            placeholder="Thêm bước thực hiện..."
            className="flex-1 p-3 rounded-paper border border-paper-ash bg-paper-ivory text-ink-charcoal text-sm outline-none"
            value={newSubtask}
            onChange={(e) => setNewSubtask(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSubtask())}
          />
          <button 
            type="button" 
            onClick={addSubtask}
            className="w-12 bg-paper-oatmeal rounded-paper flex items-center justify-center hover:bg-paper-ash/50 transition-all text-ink-slate"
          >
            +
          </button>
        </div>
        <div className="mt-3 space-y-1">
          {formData.subtasks.map((st, i) => (
            <div key={i} className="text-xs font-bold text-ink-slate flex items-center gap-2 px-3 py-1 bg-paper-ivory rounded-full inline-block mr-2">
               <span className="w-1.5 h-1.5 rounded-full bg-accent-mint"></span>
               {st.text}
            </div>
          ))}
        </div>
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
          TẠO CÔNG VIỆC
        </button>
      </div>
    </form>
  );
}
