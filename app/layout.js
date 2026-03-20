import './globals.css';
import Sidebar from '../components/Sidebar';

export const metadata = {
  title: 'Popcraft Studio - Next.js',
  description: 'Quản lý sản xuất thiệp Pop-up',
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="true" />
        <link href="https://fonts.googleapis.com/css2?family=Quicksand:wght@300..700&family=Nunito:ital,wght@0,200..1000;1,200..1000&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div style={{ display: 'flex', minHeight: '100vh' }}>
          <Sidebar />
          <main style={{ flex: 1, padding: '2.5rem', background: 'radial-gradient(circle at 1px 1px, var(--border-soft) 1px, transparent 0)', backgroundSize: '40px 40px', overflowY: 'auto' }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
