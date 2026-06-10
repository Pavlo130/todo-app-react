import { useState } from "react"
import "./App.css"

function App() {
  const [task, setTask] = useState("")
  const [tasks, setTasks] = useState([])

  const addTask = () => {
    if (!task.trim()) return

    setTasks([
      ...tasks,
      {
        text: task,
        done: false
      }
    ])

    setTask("")
  }

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index))
  }

  const toggleTask = (index) => {
    setTasks(
      tasks.map((taskItem, i) => {
        if (i === index) {
          return {
            ...taskItem,
            done: !taskItem.done
          }
        }
        return taskItem
      })
    )
  }

  return (
    <div className="container">
      <h1 className="title">Todo List</h1>

      <div className="input-block">
        <input
          className="input"
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Введи задачу"
        />

        <button className="button" onClick={addTask}>
          Додати
        </button>
      </div>

      <div className="tasks">
        {tasks.map((taskItem, index) => (
          <div className="task" key={index}>
            <span
              className={`task-text ${taskItem.done ? "done" : ""}`}
              onClick={() => toggleTask(index)}
            >
              {taskItem.text}
            </span>

            <button
              className="delete-btn"
              onClick={() => deleteTask(index)}
            >
              Видалити
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App