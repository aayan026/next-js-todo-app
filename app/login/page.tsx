"use client"
import { useState } from "react"

const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = () => {
    console.log({ email, password })
  }

  return (
    <div className="w-full min-h-screen h-fit flex justify-center items-center">
      <div className="w-[350px] flex flex-col gap-3 border p-5 rounded-2xl">
        <h1 className="text-2xl font-bold mb-2">Login</h1>

        <input
          className="border px-3 py-2"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className="border px-3 py-2"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="bg-blue-900 mt-3 text-white text-center w-full px-5 py-2"
        >
          Login
        </button>
      </div>
    </div>
  )
}

export default Login