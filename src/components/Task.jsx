import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { toggleTodo, editTodo, removeTodo } from '../store/todosSlice'

function Task({ task }){
  const dispatch = useDispatch()
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState(task.description)
  const save = () => {
    const v = text.trim()
    if (!v) return
    dispatch(editTodo({ id: task.id, description: v }))
    setEditing(false)
  }
  return (
    <div style={{display:'flex', alignItems:'center', gap:8, padding:8, borderBottom:'1px solid #eee'}}>
      <input type="checkbox" checked={task.isDone} onChange={() => dispatch(toggleTodo(task.id))} />
      {editing ? (
        <>
          <input value={text} onChange={e => setText(e.target.value)} style={{flex:1, padding:6}} />
          <button onClick={save}>Save</button>
          <button onClick={() => { setEditing(false); setText(task.description); }}>Cancel</button>
        </>
      ) : (
        <>
          <div style={{flex:1, textDecoration: task.isDone ? 'line-through' : 'none'}}>{task.description}</div>
          <button onClick={() => { setEditing(true); }}>Edit</button>
          <button onClick={() => dispatch(removeTodo(task.id))}>Delete</button>
        </>
      )}
    </div>
  )
}

export default Task
