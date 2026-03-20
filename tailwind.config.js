/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx,mdx}',
    './components/**/*.{js,jsx,mdx}',
    './app/**/*.{js,jsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        paper: {
          ivory: '#F9F8F3',    // Nền web chính 
          oatmeal: '#EFECE5',  // Nền vùng chứa/Kanban
          ash: '#E5E4E2',      // Đường chia ô, viền mờ
        },
        accent: {
          mint: '#A5D6B7',     // Hoàn thành/Nút chính
          mustard: '#E8C37A',  // Đang làm/Cảnh báo
          coral: '#F2A6A6',    // Trễ hạn/Lỗi
          lavender: '#C4B7CB', // Tag phụ/Avatar
        },
        ink: {
          charcoal: '#3A3B3C', // Chữ văn bản chính
          slate: '#4A5568',    // Chữ tiêu đề
        }
      },
      boxShadow: {
        'paper-sm': '0 2px 4px rgba(58, 59, 60, 0.04), 0 1px 2px rgba(58, 59, 60, 0.08)', 
        'paper-md': '0 4px 6px rgba(58, 59, 60, 0.04), 0 2px 4px rgba(58, 59, 60, 0.08)', 
        'paper-lg': '0 10px 15px rgba(58, 59, 60, 0.04), 0 4px 6px rgba(58, 59, 60, 0.08)', 
        'paper-inner': 'inset 0 2px 4px rgba(58, 59, 60, 0.06)', 
      },
      borderRadius: {
        'paper': '0.75rem', 
      }
    },
  },
  plugins: [],
}
