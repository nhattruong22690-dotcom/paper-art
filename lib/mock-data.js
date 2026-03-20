export const MOCK_DATA = {
    inventory: [
        { id: 'LÔ-001', name: 'Giấy Mỹ Thuật 250gsm (Đỏ)', quantity: 500, unit: 'tờ', entryDate: '2023-10-01', expiryDate: '2025-10-01', status: 'Good' },
        { id: 'LÔ-002', name: 'Giấy Coucher 150gsm (Trắng)', quantity: 2000, unit: 'tờ', entryDate: '2023-11-15', expiryDate: '2025-11-15', status: 'Good' },
        { id: 'LÔ-003', name: 'Keo sữa chuyên dụng (Loại A)', quantity: 15, unit: 'can', entryDate: '2023-09-20', expiryDate: '2024-04-10', status: 'ExpiringSoon' },
        { id: 'LÔ-004', name: 'Lưỡi dao cắt máy CNC', quantity: 100, unit: 'cái', entryDate: '2023-05-01', expiryDate: null, status: 'OldStock' },
    ],
    bom: {
        'Thiệp Hoa Sen': [
            { material: 'Giấy Mỹ Thuật 250gsm (Đỏ)', quantity: 2, unit: 'tờ' },
            { material: 'Keo sữa chuyên dụng (Loại A)', quantity: 0.05, unit: 'can' },
            { material: 'Lưỡi dao cắt máy CNC', quantity: 0.01, unit: 'cái' }
        ],
        'Thiệp Phố Cổ': [
            { material: 'Giấy Coucher 150gsm (Trắng)', quantity: 1.5, unit: 'tờ' },
            { material: 'Keo sữa chuyên dụng (Loại A)', quantity: 0.03, unit: 'can' }
        ]
    },
    orders: [
        { id: 'ĐH-202', customer: 'Nhà sách Kim Đồng', product: 'Thiệp Hoa Sen', quantity: 1000, startDate: '2024-03-15', deadline: '2024-03-28', status: 'Processing', progress: 45 },
        { id: 'ĐH-203', customer: 'Fahasa Quận 1', product: 'Thiệp Phố Cổ', quantity: 500, startDate: '2024-03-18', deadline: '2024-04-10', status: 'Preparation', progress: 15 },
        { id: 'ĐH-199', customer: 'Vietravel', product: 'Thiệp Bản Đồ VN', quantity: 200, startDate: '2024-03-10', deadline: '2024-03-20', status: 'QC', progress: 95 },
    ],
    tasks: [
        { id: 'T1', title: 'Cắt laser chi tiết ĐH-202', priority: 'Cao', status: 'Done', assignee: 'Nguyễn Văn Nam', deadline: '2024-03-18', subtasks: [{ text: 'Kiểm tra file AI', done: true }, { text: 'Nạp giấy LÔ-001', done: true }] },
        { id: 'T2', title: 'Dán tay chi tiết Hoa Sen', priority: 'Trung bình', status: 'Doing', assignee: 'Lê Thị Hồng', deadline: '2024-03-25', subtasks: [{ text: 'Bôi keo mép 1', done: true }, { text: 'Gấp nếp popup', done: false }] },
        { id: 'T3', title: 'Kiểm tra độ gập mở ĐH-199', priority: 'Khẩn cấp', status: 'Todo', assignee: 'Phạm Minh Hải', deadline: '2024-03-21', subtasks: [{ text: 'Kiểm tra độ nảy', done: false }, { text: 'Đóng bao nilon', done: false }] },
    ]
};
