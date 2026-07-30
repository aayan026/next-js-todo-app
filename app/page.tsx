import Link from "next/link"

const Home = async () => {
  const res = await fetch('https://dummyjson.com/products')
  const { products } = await res.json()

  return (
    <div className="w-full min-h-screen h-fit p-5">
      <h1 className="text-3xl font-bold mb-5">Products</h1>
      <div className="w-full grid grid-cols-3 gap-5">
        {products.map(item => (
          <Link key={item.id} className="w-full h-full border p-5" href={`/products/${item.id}`}>
            <img className="mx-auto" src={item.thumbnail} alt={item.title} />
            <h1 className="font-bold text-2xl mb-3">{item.title}</h1>
            <p>{item.description}</p>
            <p className="mt-2 font-semibold">{item.price}$</p>
          </Link>
        ))}
      </div>
    </div>
  )
}

export default Home