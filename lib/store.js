'use client';
import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { MOCK_DATA } from './mock-data';

export const useStore = create(
  persist(
    (set, get) => ({
      inventory: MOCK_DATA.inventory,
      orders: MOCK_DATA.orders,
      tasks: MOCK_DATA.tasks,
      bom: MOCK_DATA.bom,
      materials: [
        { id: 'MAT-001', name: 'Giấy Ivory 300gsm', unit: 'Tấm' },
        { id: 'MAT-002', name: 'Giấy Mỹ Thuật Đỏ', unit: 'Tấm' },
        { id: 'MAT-003', name: 'Keo sữa chuyên dụng', unit: 'Chai' },
        { id: 'MAT-004', name: 'Hồ dán thủ công', unit: 'Hũ' },
      ],

      // Material Catalog Actions
      addMaterialCatalog: (mat) => set((state) => ({ 
        materials: [...state.materials, mat] 
      })),
      deleteMaterialCatalog: (id) => set((state) => ({ 
        materials: state.materials.filter(m => m.id !== id) 
      })),
      updateMaterialCatalog: (id, mat) => set((state) => ({
        materials: state.materials.map(m => m.id === id ? { ...m, ...mat } : m)
      })),

      // Inventory Actions
      addInventory: (item) => set((state) => ({ 
        inventory: [item, ...state.inventory] 
      })),
      deleteInventory: (id) => set((state) => ({ 
        inventory: state.inventory.filter((i) => i.id !== id) 
      })),
      updateInventoryQuantity: (id, newQuantity) => set((state) => ({
        inventory: state.inventory.map((i) => 
          i.id === id ? { ...i, quantity: newQuantity } : i
        )
      })),

      // Order Actions
      addOrder: (order) => set((state) => ({ 
        orders: [order, ...state.orders] 
      })),
      deleteOrder: (id) => set((state) => ({ 
        orders: state.orders.filter((o) => o.id !== id) 
      })),
      updateOrderStatus: (id, status) => set((state) => ({
        orders: state.orders.map((o) => 
          o.id === id ? { ...o, status } : o
        )
      })),

      // Task Actions
      addTask: (task) => set((state) => ({ 
        tasks: [task, ...state.tasks] 
      })),
      deleteTask: (id) => set((state) => ({ 
        tasks: state.tasks.filter((t) => t.id !== id) 
      })),
      updateTaskStatus: (taskId, newStatus) => set((state) => ({
        tasks: state.tasks.map((t) => 
          t.id === taskId ? { ...t, status: newStatus } : t
        )
      })),
      toggleSubtask: (taskId, subtaskIndex) => set((state) => ({
        tasks: state.tasks.map((t) => {
          if (t.id === taskId) {
            const newSubtasks = [...t.subtasks];
            newSubtasks[subtaskIndex] = { ...newSubtasks[subtaskIndex], done: !newSubtasks[subtaskIndex].done };
            
            // Auto-status logic
            const total = newSubtasks.length;
            const doneCount = newSubtasks.filter(s => s.done).length;
            
            let newStatus = t.status;
            if (total > 0) {
              if (doneCount === total) newStatus = 'Done';
              else if (doneCount > 0) newStatus = 'Doing';
              else newStatus = 'Todo';
            }

            return { ...t, subtasks: newSubtasks, status: newStatus };
          }
          return t;
        })
      })),

      // Logic Actions
      addProduct: (name, initialBOM = []) => set((state) => ({
        bom: { ...state.bom, [name]: initialBOM }
      })),
      deleteProduct: (name) => set((state) => {
        const newBOM = { ...state.bom };
        delete newBOM[name];
        return { bom: newBOM };
      }),
      updateProductBOM: (name, newBOM) => set((state) => ({
        bom: { ...state.bom, [name]: newBOM }
      })),

      deductInventory: (allAllocations) => {
        set((state) => {
          const newInventory = state.inventory.map(item => {
            const allocation = allAllocations.find(a => a.batchId === item.id);
            if (allocation) {
              return { ...item, quantity: Math.max(0, item.quantity - allocation.quantity) };
            }
            return item;
          });
          return { inventory: newInventory };
        });
      }
    }),
    {
      name: 'popcraft-storage',
    }
  )
);

// Custom hook to handle Next.js hydration mismatch
import { useState, useEffect } from 'react';

export const useHydratedStore = (selector) => {
  const store = useStore(selector);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setHydrated(true);
  }, []);

  return hydrated ? store : (typeof selector === 'function' ? selector({}) : {});
};
