import { useEffect, useState } from "react"
import { useAuth } from "../context/AuthContext"
import Navbar from "../components/Navbar"
import Sidebar from "../components/Sidebar"
import TodoModal from "../components/TodoModal"
import {
  addTodo,
  getTodos,
  updateTodo,
  deleteTodo,
} from "../services/todo.service"

const Todos = () => {
  const { user } = useAuth()

  const [todos, setTodos] = useState([])
  const [filter, setFilter] = useState("all")
  const [newTodo, setNewTodo] = useState("")
  const [selectedTodo, setSelectedTodo] = useState(null)
  const [open, setOpen] = useState(false)

  const fetchTodos = async () => {
    const snapshot = await getTodos(user.uid)
    const list = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))
    setTodos(list)
  }

  useEffect(() => {
    fetchTodos()
  }, [])

  const filteredTodos = todos.filter((todo) => {
    if (filter === "completed") return todo.completed
    if (filter === "pending") return !todo.completed
    return true
  })

  const handleAdd = async () => {
    if (!newTodo) return
    await addTodo(user.uid, newTodo)
    setNewTodo("")
    fetchTodos()
  }

  const handleToggle = async (todo) => {
    await updateTodo(todo.id, { completed: !todo.completed })
    fetchTodos()
  }

  const handleDelete = async (id) => {
    await deleteTodo(id)
    setSelectedTodo(null)
    fetchTodos()
  }

  const handleSave = async () => {
    await updateTodo(selectedTodo.id, {
      title: selectedTodo.title,
    })
    setOpen(false)
    fetchTodos()
  }

  return (
    <>
      <Navbar filter={filter} setFilter={setFilter} />

      <div className="flex max-w-6xl mx-auto mt-6 border">
        <Sidebar
          todos={filteredTodos}
          selectedTodo={selectedTodo}
          setSelectedTodo={setSelectedTodo}
        />

        <main className="flex-1 p-6">
          <div className="flex gap-2 mb-4">
            <input
              className="border p-2 flex-1"
              placeholder="New Todo"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
            />
            <button
              className="bg-black text-white px-4"
              onClick={handleAdd}
            >
              Add
            </button>
          </div>

          {selectedTodo && (
            <>
              <p className="mb-2">
                Status:{" "}
                <b>
                  {selectedTodo.completed
                    ? "Completed"
                    : "Pending"}
                </b>
              </p>

              <div className="flex gap-2">
                <button
                  className="bg-blue-600 text-white px-3 py-1"
                  onClick={() => setOpen(true)}
                >
                  Edit
                </button>

                <button
                  className="bg-green-600 text-white px-3 py-1"
                  onClick={() => handleToggle(selectedTodo)}
                >
                  Toggle
                </button>

                <button
                  className="bg-red-600 text-white px-3 py-1"
                  onClick={() => handleDelete(selectedTodo.id)}
                >
                  Delete
                </button>
              </div>
            </>
          )}
        </main>
      </div>

      <TodoModal
        open={open}
        setOpen={setOpen}
        todo={selectedTodo}
        setTodo={setSelectedTodo}
        onSave={handleSave}
      />
    </>
  )
}

export default Todos
