const Sidebar = ({ todos, selectedTodo, setSelectedTodo }) => {
  return (
    <aside className="w-1/3 border-r p-4">
      <h2 className="font-bold mb-3">Todos</h2>

      {todos.map((todo) => (
        <div
          key={todo.id}
          onClick={() => setSelectedTodo(todo)}
          className={`p-2 mb-2 cursor-pointer rounded ${
            selectedTodo?.id === todo.id
              ? "bg-gray-200"
              : "hover:bg-gray-100"
          }`}
        >
          {todo.title}
        </div>
      ))}
    </aside>
  )
}

export default Sidebar
