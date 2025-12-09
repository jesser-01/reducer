import React from 'react'
import { useSelector } from 'react-redux'
import Task from './Task'

function ListTask(){
  const { items, filter } = useSelector(s => s.todos)
  let list = items
  if (filter === 'done') list = items.filter(t => t.isDone)
  if (filter === 'not') list = items.filter(t => !t.isDone)
  return (
    <div style={{marginTop:20}}>
      {list.length === 0 ? <div>No tasks</div> : list.map(t => <Task key={t.id} task={t} />)}
    </div>
  )
}

export default ListTask
