import { generateMaterialIssuePlan } from './lib/inventory-logic.js';
import { MOCK_DATA } from './lib/mock-data.js';

const product = 'Thiệp Hoa Sen';
const qty = 10000; // Large quantity to cause shortage

console.log('--- Verification: Material Issue Plan ---');
const plan = generateMaterialIssuePlan(product, MOCK_DATA, qty);

if (plan) {
    plan.forEach(item => {
        console.log(`Material: ${item.material}`);
        console.log(`- Unit in Result: ${item.unit}`);
        console.log(`- Shortage: ${item.shortage}`);
        
        const bomItem = MOCK_DATA.bom[product].find(b => b.material === item.material);
        if (item.unit === bomItem.unit) {
            console.log('✅ Unit matches BOM');
        } else {
            console.log(`❌ Unit MISMATCH! Expected ${bomItem.unit}, got ${item.unit}`);
        }
    });
} else {
    console.log('❌ Failed to generate plan');
}
