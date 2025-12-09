import React from 'react'
import AddTask from './components/AddTask'
import ListTask from './components/ListTask'
import { useDispatch, useSelector } from 'react-redux'
import { setFilter } from './store/todosSlice'

function App(){
  const dispatch = useDispatch()
  const filter = useSelector(s=>s.todos.filter)
  return (
    <div style={{maxWidth:700, margin:'40px auto', fontFamily:'Segoe UI, Roboto, Arial'}}>
      <h1>Todo App (Redux)</h1>
      <AddTask />
      <div style={{marginTop:12}}>
        <button onClick={()=>dispatch(setFilter('all'))} disabled={filter==='all'}>All</button>
        <button onClick={()=>dispatch(setFilter('done'))} disabled={filter==='done'} style={{marginLeft:8}}>Done</button>
        <button onClick={()=>dispatch(setFilter('not'))} disabled={filter==='not'} style={{marginLeft:8}}>Not Done</button>
      </div>
      <ListTask />
    </div>
  )
}

export default App
