'use client';
import { useHydratedStore } from '../lib/store';

export default function Dashboard() {
  const inventory = useHydratedStore((state) => state.inventory) || [];
  const orders = useHydratedStore((state) => state.orders) || [];
  const tasks = useHydratedStore((state) => state.tasks) || [];

  // Derived stats
  const activeLasers = 2; // Fixed mock for now
  const workers = tasks.filter(t => t.status === 'Doing').length + 8;
  const lowStockCount = inventory.filter(i => i.quantity < 20).length;
  const priorityOrders = orders.filter(o => o.status !== 'Done').slice(0, 2);
  const today = new Date().toLocaleDateString('vi-VN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="dashboard max-w-7xl mx-auto">
      <header className="mb-10">
        <h1 className="text-3xl font-bold text-ink-slate mb-2">Chào buổi sáng, Nghệ nhân!</h1>
        <p className="opacity-60 text-lg">Hôm nay là {today}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <StatCard 
          badge="Hoạt động" 
          badgeColor="bg-accent-mint" 
          title="Máy Cắt Laser" 
          value={activeLasers.toString().padStart(2, '0')} 
          desc="Mẫu đang hoàn thiện..." 
        />
        <StatCard 
          badge="Chuẩn bị" 
          badgeColor="bg-accent-mustard" 
          title="Lắp Ráp Thủ Công" 
          value={workers.toString().padStart(2, '0')} 
          desc="Nghệ nhân đang làm việc" 
        />
        <StatCard 
          badge="Cảnh báo" 
          badgeColor="bg-accent-coral" 
          title="Vật Tư Sắp Hết" 
          value={lowStockCount.toString().padStart(2, '0')} 
          desc="Cần nhập thêm vật tư" 
        />
      </div>

      <section>
        <h2 className="text-xl font-bold text-ink-slate mb-6">Đơn hàng Ưu tiên</h2>
        <div className="flex flex-col gap-4">
          {priorityOrders.map((order) => (
            <div key={order.id} className="bg-white p-6 rounded-paper shadow-paper-md flex justify-between items-center transition-all hover:shadow-paper-lg hover:-translate-y-1">
              <div>
                <strong className="block text-lg text-ink-slate">{order.product}</strong>
                <span className="text-sm opacity-60 font-medium">{order.customer}</span>
              </div>
              <div className="w-64">
                <div className="flex justify-between text-xs font-bold mb-2">
                  <span>Tiến độ: {order.progress}%</span>
                  <span className="text-accent-mint">{order.status}</span>
                </div>
                <div className="h-2 bg-paper-oatmeal rounded-full overflow-hidden">
                  <div className="h-full bg-accent-mint transition-all duration-1000" style={{ width: `${order.progress}%` }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function StatCard({ badge, badgeColor, title, value, desc }) {
  return (
    <div className="bg-white p-6 rounded-paper shadow-paper-md transition-all hover:shadow-paper-lg hover:-translate-y-1 border border-white/50">
      <div className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider mb-4 ${badgeColor} text-ink-charcoal/80`}>
        {badge}
      </div>
      <h3 className="text-sm font-semibold opacity-60 mb-2">{title}</h3>
      <div className="text-5xl font-extrabold text-ink-slate mb-2 tracking-tighter">{value}</div>
      <p className="text-xs opacity-50 font-medium">{desc}</p>
    </div>
  );
}

