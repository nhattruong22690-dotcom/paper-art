export function generateMaterialIssuePlan(productId, data, targetQty = 1) {
    const bom = data.bom[productId];
    if (!bom) return null;

    const plan = [];

    bom.forEach(req => {
        const requiredQty = req.quantity * targetQty;
        let remaining = requiredQty;
        
        // Connect with Material Catalog (Config) to get the authoritative unit
        const configMaterial = (data.materials || []).find(m => m.name === req.material);
        const finalUnit = configMaterial ? configMaterial.unit : req.unit;
        
        let batches = data.inventory.filter(i => i.name === req.material);
        
        // FEFO/FIFO Logic
        if (req.material.includes('Keo') || req.material.includes('Hồ')) {
            batches.sort((a, b) => new Date(a.expiryDate || '9999-12-31') - new Date(b.expiryDate || '9999-12-31'));
        } else {
            batches.sort((a, b) => new Date(a.entryDate) - new Date(b.entryDate));
        }

        const allocations = [];
        for (const batch of batches) {
            if (remaining <= 0) break;
            const allocated = Math.min(batch.quantity, remaining);
            if (allocated > 0) {
                allocations.push({ batchId: batch.id, quantity: allocated, unit: batch.unit });
                remaining -= allocated;
            }
        }

        plan.push({ 
            material: req.material, 
            unit: finalUnit,
            bomQuantity: req.quantity,
            allocations, 
            shortage: remaining > 0 ? remaining : 0 
        });
    });

    return plan;
}
