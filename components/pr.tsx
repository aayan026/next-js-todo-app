"use client"
import { useState, useEffect } from "react"

import Link from "next/link"

const Products = () => {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(false)
    const [products, setProducts] = useState([])


    const getProducts = async () => {
        try {
            setLoading(true)
            const res = await fetch('https://dummyjson.com/products')
            if (!res.ok) {
                setError(true)
                return
            }
            const { products } = await res.json()
            setProducts(products)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getProducts()
    }, [])

    if (loading) {
        return <div>Loading</div>
    }

    if (error) {
        <div>Error</div>
    }

    return (
        <div className="w-full min-h-screen h-fit grid grid-cols-3 gap-5 p-5">
            {products.map(item => <Link className="w-full h-full border p-5" href={`/products/${item.id}`}>
                <img className="mx-auto" src={item.thumbnail} alt="" />
                <h1 className="font-bold text-2xl mb-3">{item.title}</h1>
                <p>{item.description}</p>
            </Link>)
            }
        </div >
    )
}

export default Products