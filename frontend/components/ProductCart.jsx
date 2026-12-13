
import { Link } from "react-router-dom"

function ProductCard({ product }) {

    return (
        <Link to={`/product/${product.id}`}>
            <div className="bg-white rounded-xl shadow-md hover:shadow-lg border-2 w-52 p-3">

                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-56 object-cover rounded mb-4"
                />

                <h2 className="text-lg font-semibold">
                    {product.name}
                </h2>

                <p className="text-gray-700 font-medium">
                    ₹{product.price}
                </p>

            </div>
        </Link>
    )
}

export default ProductCard
