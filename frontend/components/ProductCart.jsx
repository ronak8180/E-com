function ProductCard({product}){

    const BASEURL=import.meta.env.VITE_DJANGO_BASE_URL

    return (
        <div className=" bg-white rounded-xl  shadow-md hover:shadow-lg">
            <img src={`${BASEURL}${product.image}` } alt={product.name}className="w-full h-56 object-cover rounded mb-4"/>
            <h2> {product.name}</h2>
            <p>${product.price}</p>
        </div>
    )
  
}


export default ProductCard