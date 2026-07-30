const ProductDetails = async ({ params }) => {
  const { id } = await params
  const res = await fetch(`https://dummyjson.com/products/${id}`)

  if (!res.ok) {
    throw new Error("Product not found")
  }

  const product = await res.json()

  return (
    <div className="w-full min-h-screen h-fit p-5 flex flex-col gap-5">
      <div className="w-full grid grid-cols-2 gap-5">
        <img className="w-full h-[400px] object-contain border" src={product.thumbnail} alt={product.title} />

        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold">{product.title}</h1>
          <p className="text-zinc-500">{product.brand} • {product.category}</p>
          <p>{product.description}</p>

          <p className="text-2xl font-bold mt-2">{product.price}$</p>
          <p>Discount: {product.discountPercentage}%</p>
          <p>Rating: {product.rating}</p>
          <p>Stock: {product.stock}</p>
          <p>Availability: {product.availabilityStatus}</p>
          <p>SKU: {product.sku}</p>
          <p>Weight: {product.weight}</p>
          <p>Dimensions: {product.dimensions?.width} x {product.dimensions?.height} x {product.dimensions?.depth}</p>
          <p>Warranty: {product.warrantyInformation}</p>
          <p>Shipping: {product.shippingInformation}</p>
          <p>Return policy: {product.returnPolicy}</p>
          <p>Min order qty: {product.minimumOrderQuantity}</p>

          <div className="flex gap-2 flex-wrap mt-2">
            {product.tags?.map(tag => (
              <span key={tag} className="border px-2 py-1 text-sm">{tag}</span>
            ))}
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-3">Images</h2>
        <div className="flex gap-3 flex-wrap">
          {product.images?.map(img => (
            <img key={img} className="w-[150px] h-[150px] object-cover border" src={img} alt={product.title} />
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-3">Reviews</h2>
        <div className="flex flex-col gap-3">
          {product.reviews?.map((r, i) => (
            <div key={i} className="border p-3">
              <p className="font-semibold">{r.reviewerName} — {r.rating}★</p>
              <p>{r.comment}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ProductDetails