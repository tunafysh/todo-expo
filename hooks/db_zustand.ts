import AsyncStorage from '@react-native-async-storage/async-storage'
import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

interface TaskStore {
  tasks: string[];
  addTask: (task: string) => void;
  removeTask: (task: string) => void;
  clearTasks: () => void;
  setTasks: (newTasks: string[]) => void;
}

const useStorage = create<TaskStore>()(
  persist(
    (set) => ({
      tasks: [],

      addTask: (task: string) =>
        set((state) => ({
          tasks: [...state.tasks, task],
        })),

      removeTask: (task: string) =>
        set((state) => ({
          tasks: state.tasks.filter((t) => t !== task),
        })),

      clearTasks: () =>
        set({ tasks: [] }),

      setTasks: (newTasks: string[]) =>
        set({ tasks: newTasks }),
    }),
    {
      name: 'task-storage',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
)

export default useStorage
