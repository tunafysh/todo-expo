import { useSelector, useDispatch } from 'react-redux';
import { RootState } from './db_redux';
import { addTask, removeTask, clearTasks, setTasks } from '../constants/taskSlice';
import useZustandStore from './db_zustand';
import { getStoreBackend, StoreBackend } from './storeConfig';

export interface TaskStore {
  tasks: string[];
  addTask: (task: string) => void;
  removeTask: (task: string) => void;
  clearTasks: () => void;
  setTasks: (tasks: string[]) => void;
  backend: StoreBackend;
}

export const useTaskStore = (): TaskStore => {
  const backend = getStoreBackend();

  // Always call all hooks (hooks rules)
  const reduxTasks = useSelector((state: RootState) => state.tasks.tasks);
  const dispatch = useDispatch();
  const zustandStore = useZustandStore();

  // Return the appropriate backend
  if (backend === 'zustand') {
    return {
      tasks: zustandStore.tasks,
      addTask: zustandStore.addTask,
      removeTask: zustandStore.removeTask,
      clearTasks: zustandStore.clearTasks,
      setTasks: zustandStore.setTasks,
      backend: 'zustand',
    };
  }

  return {
    tasks: reduxTasks,
    addTask: (task: string) => dispatch(addTask(task)),
    removeTask: (task: string) => dispatch(removeTask(task)),
    clearTasks: () => dispatch(clearTasks()),
    setTasks: (tasks: string[]) => dispatch(setTasks(tasks)),
    backend: 'redux',
  };
};
