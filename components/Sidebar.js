'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();

  const navLinks = [
    { name: 'BẢNG ĐIỀU KHIỂN', path: '/', id: 'dashboard' },
    { name: 'KHO VẬT LIỆU', path: '/inventory', id: 'inventory' },
    { name: 'KẾ HOẠCH CẤP PHÁT', path: '/planning', id: 'planning' },
    { name: 'ĐƠN HÀNG MỚI', path: '/orders', id: 'orders' },
    { name: 'BẢN ĐỒ CÔNG VIỆC', path: '/kanban', id: 'kanban' },
    { name: 'CẤU HÌNH SẢN PHẨM', path: '/config', id: 'config' },
  ];

  return (
    <nav className="w-64 bg-paper-oatmeal border-r border-paper-ash p-8 flex flex-col shadow-paper-sm z-10 sticky top-0 h-screen">
      <div className="text-xl font-extrabold text-ink-slate mb-10 tracking-tight">
        POPCRAFT NEXT
      </div>
      <ul className="list-none space-y-2">
        {navLinks.map((link) => {
          const isActive = pathname === link.path;
          return (
            <li key={link.id}>
              <Link 
                href={link.path} 
                className={`
                  block py-3.5 px-5 rounded-paper font-semibold transition-all duration-300
                  ${isActive 
                    ? 'bg-white text-ink-slate shadow-paper-md opacity-100' 
                    : 'text-ink-charcoal opacity-70 hover:opacity-100 hover:bg-white/50'}
                `}
              >
                {link.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

