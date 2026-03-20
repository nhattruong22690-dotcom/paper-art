'use client';
import { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { useHydratedStore, useStore } from '../../lib/store';
import Modal from '../../components/Modal';
import TaskForm from '../../components/forms/TaskForm';
import ConfirmModal from '../../components/ConfirmModal';

export default function KanbanPage() {
  const tasks = useHydratedStore((state) => state.tasks) || [];
  const updateTaskStatus = useStore((state) => state.updateTaskStatus);
  const addTask = useStore((state) => state.addTask);
  const deleteTask = useStore((state) => state.deleteTask);
  const toggleSubtask = useStore((state) => state.toggleSubtask);

  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const columns = ['Todo', 'Doing', 'Done'];

  const getTasksByStatus = (status) => tasks.filter(t => t.status === status);
  const selectedTask = tasks.find(t => t.id === selectedTaskId);

  const onDragEnd = (result) => {
    if (!result.destination) return;
    const taskId = result.draggableId;
    const newStatus = result.destination.droppableId;
    updateTaskStatus(taskId, newStatus);
  };

  return (
    <div className="kanban-page h-[calc(100vh-8rem)] flex flex-col pb-10">
      <header className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-ink-slate mb-2">Bản đồ Công việc</h1>
          <p className="opacity-60 text-lg">Quản lý các bước gia công tay và kiểm thử</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="px-8 py-3.5 rounded-paper bg-accent-lavender text-white font-bold shadow-paper-md hover:shadow-paper-lg transition-all active:scale-95 flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 4v16m8-8H4"></path></svg>
          TẠO CÔNG VIỆC
        </button>
      </header>

      <DragDropContext onDragEnd={onDragEnd}>
        <div className="flex gap-6 flex-1 overflow-x-auto pb-6">
          {columns.map(col => (
            <Droppable key={col} droppableId={col}>
              {(provided) => (
                <div 
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                  className="min-w-[340px] bg-paper-oatmeal rounded-paper flex flex-col p-4 shadow-paper-inner border border-paper-ash/20"
                >
                  <h3 className="text-[11px] font-black text-ink-slate uppercase tracking-[0.2em] px-3 pb-6 opacity-50 flex justify-between items-center">
                    <span>{col}</span>
                    <span className="bg-white/50 px-2 py-0.5 rounded-full text-[10px]">{getTasksByStatus(col).length}</span>
                  </h3>
                  
                  <div className="flex flex-col gap-4 overflow-y-auto pr-1 custom-scrollbar min-h-[200px]">
                    {getTasksByStatus(col).map((task, index) => (
                      <Draggable key={task.id} draggableId={task.id} index={index}>
                        {(provided, snapshot) => (
                          <div 
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            className={`bg-white p-5 rounded-paper shadow-paper-md transition-all border border-white/50 group ${snapshot.isDragging ? 'shadow-paper-lg ring-2 ring-accent-mint/30 rotate-2' : 'hover:shadow-paper-lg'}`}
                            onClick={() => setSelectedTaskId(task.id)}
                          >
                            <div className="flex justify-between items-start mb-4">
                              <div 
                                {...provided.dragHandleProps}
                                className="cursor-grab active:cursor-grabbing p-1 -m-1 hover:bg-paper-ivory rounded"
                              >
                                <svg className="w-4 h-4 text-ink-slate/30" fill="currentColor" viewBox="0 0 20 20">
                                  <path d="M7 2a2 2 0 100 4h2a2 2 0 100-4H7zm0 6a2 2 0 100 4h2a2 2 0 100-4H7zm0 6a2 2 0 100 4h2a2 2 0 100-4H7zM11 2a2 2 0 100 4h2a2 2 0 100-4h-2zm0 6a2 2 0 100 4h2a2 2 0 100-4h-2zm0 6a2 2 0 100 4h2a2 2 0 100-4h-2z" />
                                </svg>
                              </div>
                              
                              <div className="flex gap-2 items-center">
                                <div className={`inline-block px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-wider ${getPriorityColor(task.priority)} text-white`}>
                                  {task.priority}
                                </div>
                                <button 
                                  onClick={(e) => { e.stopPropagation(); setDeleteConfirm(task); }}
                                  className="opacity-0 group-hover:opacity-40 hover:!opacity-100 transition-opacity text-accent-coral p-1"
                                >
                                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                                </button>
                              </div>
                            </div>
                            <h4 className="text-base font-bold text-ink-slate leading-snug group-hover:text-ink-charcoal transition-colors">{task.title}</h4>
                            <div className="mt-5 flex justify-between items-center text-[10px] font-bold text-ink-charcoal/40 uppercase tracking-widest">
                              <span className="flex items-center gap-1.5 font-black text-ink-slate/60 px-2 py-1 bg-paper-ivory rounded-full">
                                <span className="w-1.5 h-1.5 rounded-full bg-accent-lavender"></span>
                                {task.assignee}
                              </span>
                              <span className="bg-paper-ivory px-2 py-1 rounded-full">
                                {task.subtasks.filter(s => s.done).length}/{task.subtasks.length}
                              </span>
                            </div>
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                  </div>
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>

      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        title="Tạo Công Việc Mới"
      >
        <TaskForm onSubmit={(t) => { addTask(t); setIsAddModalOpen(false); }} onClose={() => setIsAddModalOpen(false)} />
      </Modal>

      <ConfirmModal 
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        onConfirm={() => deleteTask(deleteConfirm.id)}
        title="Xóa Công Việc"
        message={`Bạn có chắc muốn xóa công việc "${deleteConfirm?.title}"?`}
      />

      {/* Task Detail Modal */}
      {selectedTaskId && selectedTask && (
        <Modal 
          isOpen={!!selectedTaskId} 
          onClose={() => setSelectedTaskId(null)} 
          title="Chi tiết Công việc"
        >
          <div className="space-y-8 animate-in slide-in-from-bottom-2 duration-300">
            <h2 className="text-2xl font-black text-ink-slate leading-tight">{selectedTask.title}</h2>
            
            <div className="bg-paper-ivory/50 p-6 rounded-paper border border-paper-ash/30">
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <span className="text-[9px] font-black opacity-30 uppercase tracking-widest block mb-2">Nghệ nhân</span>
                  <div className="font-bold flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-accent-lavender flex items-center justify-center text-[10px] text-white">
                      {selectedTask.assignee.split(' ').pop()[0]}
                    </div>
                    {selectedTask.assignee}
                  </div>
                </div>
                <div>
                   <span className="text-[9px] font-black opacity-30 uppercase tracking-widest block mb-2">Hạn chót</span>
                   <div className="font-bold text-accent-coral">{selectedTask.deadline}</div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-[10px] font-black text-ink-slate/40 uppercase tracking-[0.2em] mb-4">Danh sách Kiểm tra</h4>
              <div className="space-y-3">
                {selectedTask.subtasks.map((st, idx) => (
                  <div 
                    key={idx} 
                    onClick={() => toggleSubtask(selectedTask.id, idx)}
                    className="flex items-center gap-4 p-4 bg-paper-ivory/30 rounded-paper border border-paper-ash/20 group hover:border-accent-mint hover:bg-paper-ivory/50 transition-all cursor-pointer"
                  >
                    <div className={`w-5 h-5 rounded border-2 border-accent-mint flex items-center justify-center transition-all ${st.done ? 'bg-accent-mint' : 'bg-white group-hover:scale-110'}`}>
                      {st.done && <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>}
                    </div>
                    <span className={`text-sm font-semibold transition-all ${st.done ? 'line-through opacity-30 italic' : 'text-ink-charcoal'}`}>{st.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end pt-4">
               <button 
                onClick={() => setSelectedTaskId(null)}
                className="px-10 py-4 bg-accent-mint text-white font-black rounded-paper shadow-paper-md hover:shadow-paper-lg active:scale-95 transition-all text-sm uppercase tracking-widest"
               >
                 ĐÃ XEM XONG
               </button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}

function getPriorityColor(p) {
  switch (p) {
    case 'Khẩn cấp': return 'bg-accent-coral';
    case 'Cao': return 'bg-accent-mustard';
    default: return 'bg-accent-lavender';
  }
}


