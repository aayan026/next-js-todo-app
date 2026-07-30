"use client"
import { useState } from "react"

const Register = () => {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")

  const handleRegister = () => {
    console.log({ name, email, password, confirmPassword })
  }

  return (
    <div className="w-full min-h-screen h-fit flex justify-center items-center">
      <div className="w-[350px] flex flex-col gap-3 border p-5 rounded-2xl">
        <h1 className="text-2xl font-bold mb-2">Register</h1>

        <input
          className="border px-3 py-2"
          type="text"
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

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

        <input
          className="border px-3 py-2"
          type="password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button
          onClick={handleRegister}
          className="bg-blue-900 mt-3 text-white text-center w-full px-5 py-2"
        >
          Register
        </button>
      </div>
    </div>
  )
}

export default Register