'use client';
import { useState } from 'react';
import { useHydratedStore } from '../../lib/store';
import { generateMaterialIssuePlan } from '../../lib/inventory-logic';
import { exportPlanToExcel } from '../../lib/export-excel';
import { useStore } from '../../lib/store';

export default function PlanningPage() {
  const inventory = useHydratedStore((state) => state.inventory) || [];
  const bom = useHydratedStore((state) => state.bom) || {};
  const materials = useHydratedStore((state) => state.materials) || [];
  
  const [selectedProduct, setSelectedProduct] = useState('');
  const [targetQty, setTargetQty] = useState(1);
  const [plan, setPlan] = useState(null);

  const handleCalculate = () => {
    if (!selectedProduct) return alert('Vui lòng chọn mẫu thiệp!');
    const qty = parseInt(targetQty);
    if (!qty || qty <= 0) return alert('Vui lòng nhập số lượng hợp lệ (lớn hơn 0)!');
    setPlan(generateMaterialIssuePlan(selectedProduct, { inventory, bom, materials }, qty));
  };

  const handleExport = () => {
    if (!plan || plan.length === 0) return alert('Vui lòng tính toán trước khi xuất bản!');
    exportPlanToExcel(selectedProduct, targetQty, plan);
  };

  return (
    <div className="planning-page max-w-7xl mx-auto pb-20">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-ink-slate mb-2">Lập Kế Hoạch Cấp Phát</h1>
        <p className="opacity-60 text-lg">Tính toán vật tư cần xuất kho cho các lô sản xuất dự kiến</p>
      </header>

      <section className="bg-white p-10 rounded-paper shadow-paper-lg border border-white/50">
        <div className="max-w-3xl">
          <h2 className="text-xl font-bold text-ink-slate mb-6 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-accent-mint animate-pulse"></span>
            Mô phỏng Xuất Kho
          </h2>
          
          <div className="flex flex-col md:flex-row gap-4 items-end mb-10">
            <div className="flex-1">
              <label className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-2">Mẫu thiệp sản xuất</label>
              <select 
                value={selectedProduct} 
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="w-full p-4 rounded-paper border border-paper-ash bg-paper-ivory text-ink-charcoal font-bold focus:ring-2 focus:ring-accent-mint outline-none"
              >
                <option value="">-- Chọn mẫu thiệp --</option>
                {Object.keys(bom).map(p => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="w-full md:w-32">
              <label className="text-[10px] font-black opacity-30 uppercase tracking-widest block mb-2">Số lượng</label>
              <input 
                type="number" 
                min="1"
                className="w-full p-4 rounded-paper border border-paper-ash bg-paper-ivory text-ink-charcoal font-bold focus:ring-2 focus:ring-accent-mint outline-none"
                value={targetQty}
                onChange={(e) => setTargetQty(e.target.value === '' ? '' : parseInt(e.target.value))}
              />
            </div>
            <button 
              onClick={handleCalculate} 
              className="w-full md:w-auto px-10 py-4 rounded-paper bg-accent-mint text-white font-black shadow-paper-md hover:shadow-paper-lg transition-all active:scale-95 text-sm uppercase tracking-widest"
            >
              TÍNH TOÁN
            </button>
          </div>
        </div>

        {plan ? (
          <div className="mt-12 p-10 border-2 border-dashed border-paper-ash rounded-paper bg-paper-ivory/30 animate-in slide-in-from-bottom-4 duration-500">
             <div className="flex justify-between items-center mb-12">
                <div className="flex flex-col flex-1">
                   <h3 className="font-black text-ink-slate text-xs uppercase tracking-[0.5em] mb-2">PHIẾU YÊU CẦU XUẤT VẬT TƯ CHUẨN</h3>
                   <div className="h-0.5 w-20 bg-paper-ash"></div>
                </div>
                <button 
                  onClick={handleExport}
                  className="flex items-center gap-2 px-6 py-3 rounded-paper bg-ink-slate text-white text-[10px] font-black uppercase tracking-widest shadow-paper-md hover:bg-black transition-all active:scale-95"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                  XUẤT BIÊN BẢN (EXCEL)
                </button>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
               {plan.map((item, idx) => {
                 const isShort = item.shortage > 0;
                 return (
                   <div key={idx} className={`p-6 bg-white rounded-paper shadow-paper-sm border-l-4 ${isShort ? 'border-accent-coral' : 'border-accent-mint'}`}>
                     <div className="flex justify-between items-start mb-4">
                        <span className="font-black text-ink-slate uppercase tracking-wider text-sm">{item.material}</span>
                        <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-full ${isShort ? 'bg-accent-coral/10 text-accent-coral' : 'bg-accent-mint/10 text-accent-mint'}`}>
                          {isShort ? 'Thiếu hụt' : 'Sẵn sàng'}
                        </span>
                     </div>
                     
                     <div className="space-y-3 mb-6">
                       {item.allocations.map((a, i) => (
                         <div key={i} className="flex justify-between text-xs font-bold p-2 bg-paper-ivory/50 rounded-paper">
                           <span className="opacity-40">Lô: {a.batchId}</span>
                           <span className="text-ink-charcoal">{a.quantity} {a.unit}</span>
                         </div>
                       ))}
                       {item.allocations.length === 0 && !isShort && (
                         <div className="text-xs opacity-30 italic">Không yêu cầu vật tư</div>
                       )}
                     </div>

                     {isShort && (
                       <div className="pt-4 border-t border-accent-coral/20 flex justify-between items-center">
                         <span className="text-[10px] font-black text-accent-coral uppercase">⚠️ Cần nhập thêm:</span>
                         <span className="font-black text-accent-coral">{item.shortage} {item.unit}</span>
                       </div>
                     )}
                   </div>
                 );
               })}
             </div>

             <div className="mt-12 pt-8 border-t border-paper-ash/30 flex justify-between items-center italic text-xs opacity-40 font-bold uppercase tracking-widest">
                <span>Mô phỏng dựa trên tồn kho thực tế: {new Date().toLocaleString()}</span>
                <span>PopCraft Production System</span>
             </div>
          </div>
        ) : (
          <div className="py-20 flex flex-col items-center opacity-20">
            <svg className="w-20 h-20 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            <p className="text-xl font-bold italic uppercase tracking-widest">Vui lòng chọn sản phẩm để bắt đầu lập kế hoạch</p>
          </div>
        )}
      </section>
    </div>
  );
}
