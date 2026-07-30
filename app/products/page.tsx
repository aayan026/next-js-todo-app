import Link from "next/link"

const Products = async () => {
    const res = await fetch('https://dummyjson.com/products')
    const { products } = await res.json()

    return (
        <div className="w-full min-h-screen h-fit grid grid-cols-3 gap-5 p-5">
            {products.map(item => <Link key={item.id} className="w-full h-full border p-5" href={`/products/${item.id}`}>
                <img className="mx-auto" src={item.thumbnail} alt="" />
                <h1 className="font-bold text-2xl mb-3">{item.title}</h1>
                <p>{item.description}</p>
            </Link>)}
        </div>
    )
}

export default Products