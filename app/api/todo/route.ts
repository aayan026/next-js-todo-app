import { NextRequest } from "next/server";

import { todos } from "./data"

export async function GET() {
    return Response.json(todos)
}

export async function POST(req: NextRequest) {
    const body = await req.json()

    const newTodo = {
        id: todos.length ? todos[todos.length - 1].id + 1 : 1,
        title: body.title,
        description: body.description
    }

    console.log(newTodo)

    todos.push(newTodo)

    return Response.json(newTodo, { status: 201 })
}