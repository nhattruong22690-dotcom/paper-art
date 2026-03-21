import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';

export async function exportPlanToExcel(selectedProduct, targetQty, plan) {
    if (!plan || plan.length === 0) return;

    const workbook = new ExcelJS.Workbook();
    
    try {
        // 1. Load the template using fetch (client-side compatible)
        const response = await fetch('/kehoach.xlsx');
        if (!response.ok) throw new Error('Không thể tìm thấy tệp template /kehoach.xlsx');
        
        const buffer = await response.arrayBuffer();
        await workbook.xlsx.load(buffer);
        
        const worksheet = workbook.getWorksheet(1) || workbook.worksheets[0];

        // --- 2. Fill Metadata ---
        worksheet.getCell('B4').value = selectedProduct;
        worksheet.getCell('B5').value = `${targetQty} sản phẩm`;

        // --- 3. Fill Data Table (Starting from row 7) ---
        let currentRow = 7;
        let sttCounter = 1;

        plan.forEach((item) => {
            const totalRequired = item.allocations.reduce((sum, a) => sum + a.quantity, 0) + item.shortage;
            
            const row = worksheet.getRow(currentRow);
            row.getCell(1).value = sttCounter++; 
            row.getCell(2).value = item.material; 
            row.getCell(3).value = `${item.bomQuantity} ${item.unit}`; 
            row.getCell(4).value = `${totalRequired} ${item.unit}`; 

            // Styling for new rows (matching template style if needed)
            row.eachCell((cell) => {
                cell.border = {
                    top: { style: 'thin' },
                    left: { style: 'thin' },
                    bottom: { style: 'thin' },
                    right: { style: 'thin' }
                };
            });
            
            currentRow++;
        });

        // --- 4. Footer Note (Tổng ở cột A) ---
        worksheet.addRow([]);
        const footerRow = worksheet.addRow(['Tổng']);
        footerRow.getCell(1).font = { bold: true };
        footerRow.getCell(1).alignment = { horizontal: 'center' };

        // --- 5. Export ---
        const outBuffer = await workbook.xlsx.writeBuffer();
        const fileName = `Ke_Hoach_San_Xuat_${selectedProduct.replace(/\s+/g, '_')}_${new Date().toISOString().split('T')[0]}.xlsx`;
        saveAs(new Blob([outBuffer]), fileName);

    } catch (error) {
        console.error('Lỗi khi nạp template:', error);
        alert(`Lỗi khi xuất file: ${error.message}. Bạn hãy kiểm tra lại file /public/kehoach.xlsx`);
    }
}
