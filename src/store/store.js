import { configureStore } from '@reduxjs/toolkit'
import todosReducer from './todosSlice'

const PERSIST_KEY = 'todos_v1'

function loadState() {
  try {
    const raw = localStorage.getItem(PERSIST_KEY)
    if (!raw) return undefined
    const parsed = JSON.parse(raw)
    return { todos: parsed }
  } catch (e) {
    return undefined
  }
}

function saveState(state) {
  try {
    localStorage.setItem(PERSIST_KEY, JSON.stringify(state))
  } catch (e) {
    // ignore write errors
  }
}

const preloadedState = loadState()

const store = configureStore({
  reducer: {
    todos: todosReducer
  },
  preloadedState
})

store.subscribe(() => {
  const s = store.getState().todos
  saveState(s)
})

export default store
