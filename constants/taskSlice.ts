import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface TasksState {
  tasks: string[]
}

const initialState: TasksState = {
  tasks: [],
}

const tasksSlice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    addTask: (state, action: PayloadAction<string>) => {
      state.tasks.push(action.payload)
    },
    removeTask: (state, action: PayloadAction<string>) => {
      state.tasks = state.tasks.filter(t => t !== action.payload)
    },
    clearTasks: (state) => {
      state.tasks = []
    },
    setTasks: (state, action: PayloadAction<string[]>) => {
      state.tasks = action.payload
    },
  },
})

export const {
  addTask,
  removeTask,
  clearTasks,
  setTasks,
} = tasksSlice.actions

export default tasksSlice.reducer
