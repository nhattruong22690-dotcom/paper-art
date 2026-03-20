'use client';
import { useState } from 'react';
import { useHydratedStore, useStore } from '../../lib/store';
import { generateMaterialIssuePlan } from '../../lib/inventory-logic';
import Modal from '../../components/Modal';
import OrderForm from '../../components/forms/OrderForm';
import ConfirmModal from '../../components/ConfirmModal';

export default function OrdersPage() {
  const orders = useHydratedStore((state) => state.orders) || [];
  const inventory = useHydratedStore((state) => state.inventory) || [];
  const bom = useHydratedStore((state) => state.bom) || {};
  
  const addOrder = useStore((state) => state.addOrder);
  const deleteOrder = useStore((state) => state.deleteOrder);
  const updateOrderStatus = useStore((state) => state.updateOrderStatus);
  const deductInventory = useStore((state) => state.deductInventory);

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);
  const [productionSlip, setProductionSlip] = useState(null);

  const handleStartProduction = (order) => {
    const plan = generateMaterialIssuePlan(order.product, { inventory, bom }, order.quantity);
    if (!plan) {
      alert(`Không tìm thấy định mức vật tư (BOM) cho sản phẩm "${order.product}". Vui lòng kiểm tra lại cấu hình.`);
      return;
    }
    setProductionSlip({ order, plan });
  };

  const confirmProduction = () => {
    if (!productionSlip) return;
    
    // 1. Deduct all allocated materials from inventory atomically
    const allAllocations = productionSlip.plan.flatMap(item => item.allocations);
    deductInventory(allAllocations);

    // 2. Update order status
    updateOrderStatus(productionSlip.order.id, 'Processing');
    setProductionSlip(null);
  };

  return (
    <div className="orders-page max-w-7xl mx-auto pb-20">
      <header className="mb-10 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-ink-slate mb-2">Theo dõi Đơn hàng</h1>
          <p className="opacity-60 text-lg">Giám sát tiến độ gia công và hạn định xuất xưởng</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="px-8 py-3.5 rounded-paper bg-accent-lavender text-white font-bold shadow-paper-md hover:shadow-paper-lg transition-all active:scale-95 flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path></svg>
          TẠO ĐƠN HÀNG MỚI
        </button>
      </header>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {orders.map((order) => {
          const isOverdue = new Date(order.deadline) < new Date(); 
          return (
            <div key={order.id} className="bg-white p-8 rounded-paper shadow-paper-md flex flex-col gap-6 border border-white/50 hover:shadow-paper-lg transition-all group relative">
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-[10px] font-black opacity-30 uppercase tracking-widest">{order.id}</span>
                  <h3 className="text-xl font-bold text-ink-slate mt-1">{order.product}</h3>
                  <span className="text-sm opacity-60 font-semibold">{order.customer}</span>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <div className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-tighter ${isOverdue ? 'bg-accent-coral text-white' : 'bg-paper-oatmeal text-ink-slate shadow-paper-inner'}`}>
                    {order.status}
                  </div>
                  <button 
                    onClick={() => setDeleteConfirm(order)}
                    className="opacity-0 group-hover:opacity-40 hover:!opacity-100 transition-opacity text-accent-coral p-2"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-paper-ivory/50 p-4 rounded-paper border border-paper-ash/30">
                <div>
                  <div className="text-[9px] font-black uppercase opacity-40 mb-1">Số lượng</div>
                  <div className="text-sm font-bold text-ink-charcoal">{order.quantity} sản phẩm</div>
                </div>
                <div>
                  <div className="text-[9px] font-black uppercase opacity-40 mb-1">Hạn chót</div>
                  <div className={`text-sm font-bold ${isOverdue ? 'text-accent-coral' : 'text-ink-charcoal'}`}>{order.deadline}</div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-black mb-3 text-ink-slate uppercase tracking-wide">
                  <span>Tiến độ hoàn thiện</span>
                  <span>{order.progress}%</span>
                </div>
                <div className="h-2.5 bg-paper-oatmeal rounded-full relative overflow-visible shadow-paper-inner">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${isOverdue ? 'bg-accent-coral' : 'bg-accent-mint'}`} 
                    style={{ width: `${order.progress}%` }}
                  ></div>
                  <div 
                    className="absolute top-1/2 -translate-y-1/2 w-0.5 h-6 bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)] transition-all duration-1000 z-10" 
                    style={{ left: `${order.progress}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="flex justify-between items-center pt-2 border-t border-paper-ash/20">
                <span className="text-[10px] opacity-40 font-bold uppercase">Bắt đầu: {order.startDate}</span>
                {order.status === 'Preparation' && (
                  <button 
                    onClick={() => handleStartProduction(order)}
                    className="px-6 py-2 bg-accent-mint text-white text-[10px] font-black uppercase tracking-widest rounded-paper shadow-paper-sm hover:shadow-paper-md transition-all active:scale-95"
                  >
                    Bắt đầu Sản Xuất
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modals */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Tạo Đơn Hàng Mới">
        <OrderForm onSubmit={(o) => { addOrder(o); setIsAddModalOpen(false); }} onClose={() => setIsAddModalOpen(false)} />
      </Modal>

      <ConfirmModal 
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={() => deleteOrder(deleteConfirm.id)}
        title="Hủy Đơn Hàng"
        message={`Bạn có chắc muốn hủy đơn "${deleteConfirm?.product}"? Dữ liệu này sẽ không thể khôi phục.`}
      />

      <Modal isOpen={!!productionSlip} onClose={() => setProductionSlip(null)} title="Phiếu Yêu Cầu Xuất Kho">
        {productionSlip && (
          <div className="space-y-6">
            <div className="p-4 bg-paper-ivory rounded-paper border border-paper-ash/30">
               <div className="text-[10px] font-black opacity-30 uppercase mb-1">Dành cho đơn hàng</div>
               <div className="font-bold text-ink-slate">{productionSlip.order.id} - {productionSlip.order.product}</div>
            </div>

            <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
              {productionSlip.plan.map((item, idx) => (
                <div key={idx} className="border-b border-paper-ash pb-3 last:border-0 last:pb-0">
                  <div className="font-bold text-sm text-ink-slate flex items-center gap-2 mb-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-mint"></span>
                    {item.material}
                  </div>
                  <div className="pl-4 space-y-1">
                    {item.allocations.map((a, i) => (
                      <div key={i} className="text-xs flex justify-between">
                        <span className="opacity-60">Lô {a.batchId}</span>
                        <span className="font-bold">{a.quantity} {a.unit}</span>
                      </div>
                    ))}
                  </div>
                  {item.shortage > 0 && <div className="text-[10px] text-accent-coral font-black uppercase mt-1">⚠️ THIẾU: {item.shortage}</div>}
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 pt-4">
              <button 
                onClick={() => setProductionSlip(null)}
                className="px-6 py-3 rounded-paper bg-paper-ivory text-ink-slate font-bold"
              >
                HỦY
              </button>
              <button 
                onClick={confirmProduction}
                className="px-8 py-3 rounded-paper bg-accent-mint text-white font-bold shadow-paper-md"
              >
                XÁC NHẬN & TRỪ KHO
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}


