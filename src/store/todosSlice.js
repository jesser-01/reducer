import { createSlice, nanoid } from '@reduxjs/toolkit'

const todosSlice = createSlice({
  name: 'todos',
  initialState: { items: [], filter: 'all' },
  reducers: {
    addTodo: {
      reducer(state, action) {
        state.items.push(action.payload)
      },
      prepare(description) {
        return { payload: { id: nanoid(), description, isDone: false } }
      }
    },
    toggleTodo(state, action) {
      const t = state.items.find(x => x.id === action.payload)
      if (t) t.isDone = !t.isDone
    },
    editTodo(state, action) {
      const { id, description } = action.payload
      const t = state.items.find(x => x.id === id)
      if (t) t.description = description
    },
    removeTodo(state, action) {
      state.items = state.items.filter(x => x.id !== action.payload)
    },
    setFilter(state, action) {
      state.filter = action.payload
    }
  }
})

export const { addTodo, toggleTodo, editTodo, removeTodo, setFilter } = todosSlice.actions
export default todosSlice.reducer
