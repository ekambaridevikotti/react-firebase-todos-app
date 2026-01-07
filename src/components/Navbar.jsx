import { useAuth } from "../context/AuthContext"
import { Button } from "@/ui/button"

const Navbar = ({ filter, setFilter }) => {
  const { user, logout } = useAuth()

  return (
    <nav className="flex justify-between items-center px-6 py-4 border-b">
      <h1 className="text-xl font-bold">Todos App</h1>

      {user && (
        <div className="flex gap-3">
          <Button
            variant={filter === "all" ? "default" : "outline"}
            onClick={() => setFilter("all")}
          >
            All
          </Button>
          <Button
            variant={filter === "completed" ? "default" : "outline"}
            onClick={() => setFilter("completed")}
          >
            Completed
          </Button>
          <Button
            variant={filter === "pending" ? "default" : "outline"}
            onClick={() => setFilter("pending")}
          >
            Pending
          </Button>
        </div>
      )}

      {user && (
        <Button variant="destructive" onClick={logout}>
          Logout
        </Button>
      )}
    </nav>
  )
}

export default Navbar
