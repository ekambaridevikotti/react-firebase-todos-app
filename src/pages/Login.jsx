import { useState } from "react"
import { useAuth } from "../context/AuthContext"
import { useNavigate } from "react-router-dom"

const Login = () => {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()
    await login(email, password)
    navigate("/todos")
  }

  return (
    <form onSubmit={handleSubmit} className="p-6 max-w-md mx-auto">
      <input className="border p-2 w-full" placeholder="Email"
        onChange={(e) => setEmail(e.target.value)} />
      <input className="border p-2 w-full mt-2" type="password"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)} />
      <button className="bg-black text-white w-full mt-4 p-2">Login</button>
    </form>
  )
}

export default Login
