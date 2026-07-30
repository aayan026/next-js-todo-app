"use client"
import { useEffect, useState } from "react"

const Todos = () => {
    const [todos, setTodos] = useState([])
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)
    const [deletingId, setDeletingId] = useState(null)
    const [error, setError] = useState(false)

    const getTodos = async () => {
        try {
            const res = await fetch('/api/todo')
            if (!res.ok) {
                setError(true)
                return
            }
            const data = await res.json()
            setTodos(data)
            setError(false)
        } catch (err) {
            console.error(err)
            setError(true)
        } finally {
            setLoading(false)
        }
    }

    const addTodo = async () => {
        if (!title.trim()) return

        setSubmitting(true)
        try {
            await fetch('/api/todo', {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ title, description })
            })
            setTitle("")
            setDescription("")
            await getTodos()
        } finally {
            setSubmitting(false)
        }
    }

    const removeTodo = async (id) => {
        setDeletingId(id)
        try {
            await fetch(`/api/todo/${id}`, { method: "DELETE" })
            await getTodos()
        } finally {
            setDeletingId(null)
        }
    }

    const handleKeyDown = (e) => {
        if (e.key === "Enter") addTodo()
    }

    useEffect(() => {
        getTodos()
    }, [])

    return (
        <div className="w-full min-h-screen h-fit bg-[#F2F4EF] px-4 py-10 sm:px-10">
            <div className="max-w-3xl mx-auto">

                {/* Header */}
                <div className="flex items-end justify-between mb-8 border-b border-[#DADFD7] pb-6">
                    <div>
                        <p className="font-[family-name:var(--font-geist-mono)] text-xs tracking-[0.2em] text-[#1F6F54] uppercase mb-2">Ledger</p>
                        <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl font-medium text-[#1C2620]">Task Ledger</h1>
                        <p className="text-[#6B7269] mt-1 text-sm">Every entry, in the order it was written.</p>
                    </div>
                    <div className="font-[family-name:var(--font-geist-mono)] text-right hidden sm:block">
                        <p className="text-3xl font-semibold text-[#1C2620]">{String(todos.length).padStart(3, "0")}</p>
                        <p className="text-xs text-[#6B7269] uppercase tracking-wide">open entries</p>
                    </div>
                </div>

                {/* Composer */}
                <div className="bg-white border border-[#DADFD7] rounded-lg p-5 mb-10 shadow-[0_1px_2px_rgba(28,38,32,0.04)]">
                    <p className="font-[family-name:var(--font-geist-mono)] text-xs tracking-[0.15em] text-[#6B7269] uppercase mb-3">New entry</p>
                    <div className="flex flex-col gap-3">
                        <input
                            className="w-full border-b border-[#DADFD7] pb-2 text-lg font-[family-name:var(--font-space-grotesk)] text-[#1C2620] placeholder:text-[#A9AFA5] focus:outline-none focus:border-[#1F6F54] transition-colors"
                            type="text"
                            placeholder="What needs doing?"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            onKeyDown={handleKeyDown}
                        />
                        <textarea
                            className="w-full text-sm text-[#3A423C] placeholder:text-[#A9AFA5] focus:outline-none resize-none"
                            rows={2}
                            placeholder="Add a note (optional)"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        />
                        <div className="flex justify-end">
                            <button
                                onClick={addTodo}
                                disabled={submitting || !title.trim()}
                                className="bg-[#1F6F54] text-white text-sm font-medium px-5 py-2 rounded-md hover:bg-[#195A44] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6F54] focus-visible:ring-offset-2 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                            >
                                {submitting ? "Adding…" : "Add entry"}
                            </button>
                        </div>
                    </div>
                </div>

                {/* List */}
                {loading ? (
                    <div className="flex flex-col gap-3">
                        {[0, 1, 2].map(i => (
                            <div key={i} className="h-16 rounded-lg bg-white border border-[#DADFD7] animate-pulse" />
                        ))}
                    </div>
                ) : error ? (
                    <p className="text-sm text-[#B5482F]">Couldn&apos;t load the ledger. Try refreshing.</p>
                ) : todos.length === 0 ? (
                    <div className="text-center py-16 border border-dashed border-[#DADFD7] rounded-lg">
                        <p className="font-[family-name:var(--font-space-grotesk)] text-[#1C2620] text-lg mb-1">The ledger is empty</p>
                        <p className="text-sm text-[#6B7269]">Write your first entry above.</p>
                    </div>
                ) : (
                    <div className="flex flex-col">
                        {todos.map((item, index) => (
                            <div key={item.id} className="flex items-start gap-4 py-4 border-b border-[#DADFD7] last:border-b-0">
                                <span className="font-[family-name:var(--font-geist-mono)] text-xs text-[#1F6F54] bg-[#E4EFE9] rounded px-1.5 py-1 mt-0.5 shrink-0">
                                    {String(index + 1).padStart(3, "0")}
                                </span>
                                <div className="flex-1 min-w-0">
                                    <h2 className="font-[family-name:var(--font-space-grotesk)] text-[#1C2620] font-medium leading-snug break-words">{item.title}</h2>
                                    {item.description && (
                                        <p className="text-sm text-[#6B7269] mt-0.5 break-words">{item.description}</p>
                                    )}
                                </div>
                                <button
                                    onClick={() => removeTodo(item.id)}
                                    disabled={deletingId === item.id}
                                    className="text-xs text-[#A9AFA5] hover:text-[#B5482F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F6F54] focus-visible:ring-offset-2 rounded transition-colors shrink-0 mt-1"
                                >
                                    {deletingId === item.id ? "…" : "Remove"}
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default Todos