import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTodo } from '../store/todosSlice'

function AddTask(){
  const [text, setText] = useState('')
  const dispatch = useDispatch()
  const submit = (e) => {
    e.preventDefault()
    const v = text.trim()
    if (!v) return
    dispatch(addTodo(v))
    setText('')
  }
  return (
    <form onSubmit={submit} style={{display:'flex', gap:8}}>
      <input value={text} onChange={e=>setText(e.target.value)} placeholder="Add new todo" style={{flex:1, padding:8}} />
      <button type="submit">Add</button>
    </form>
  )
}

export default AddTask
