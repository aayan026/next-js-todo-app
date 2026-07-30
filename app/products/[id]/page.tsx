const ProductDetails = async ({ params }) => {
  const { id } = await params
  const res = await fetch(`https://dummyjson.com/products/${id}`)
  const product = await res.json()

  return (
    <div>
      <img src={product.thumbnail} alt="" />
      <h1>{product.title}</h1>
      <p>{product.description}</p>
      <p>{product.price}$</p>
    </div>
  )
}

export default ProductDetails