import { NextRequest } from "next/server";

import { todos } from "../data"

export async function GET(req: NextRequest, { params }) {
    const { id } = await params

    const todo = todos.filter(item => item.id === Number(id))

    return Response.json(todo)
}

export async function PUT(req: NextRequest, { params }) {
    const body = await req.json()
    const { id } = await params

    const index = todos.findIndex(item => item.id === Number(id))

    if (index === -1) {
        return Response.json({ message: "Todo not found" }, { status: 404 })
    }

    const updatedTodo = { ...todos[index], ...body }
    todos.splice(index, 1, updatedTodo)

    return Response.json(updatedTodo)
}

export async function DELETE(req: NextRequest, { params }) {
    const { id } = await params

    const index = todos.findIndex(item => item.id === Number(id))

    if (index === -1) {
        return Response.json({ message: "Todo not found" }, { status: 404 })
    }

    todos.splice(index, 1)

    return Response.json({ message: "Todo deleted successfuly" })
}