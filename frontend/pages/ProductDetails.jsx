
import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

function ProductDetails() {

    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL;

    useEffect(() => {

        fetch(`${BASEURL}/api/product/${id}/`)

            .then((response) => {
                if (!response.ok) {
                    throw new Error("Failed to fetch product");
                }

                return response.json();
            })

            .then((data) => {
                setProduct(data);
                setLoading(false);
            })

            .catch((error) => {
                setError(error.message);
                setLoading(false);
            });

    }, [id, BASEURL]);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>Error: {error}</div>;
    }

    if (!product) {
        return <div>No product found</div>;
    }

    return (
        <div className="flex gap-8 p-8">

            <img
                src={product.image}
                alt={product.name}
                className="w-80 h-80 object-contain"
            />

            <div>
                <h1 className="text-2xl font-bold">
                    {product.name}
                </h1>

                <p className="text-xl">
                    ₹{product.price}
                </p>

                <p>{product.description}</p>

                <button className="bg-blue-500 text-white px-4 py-2 rounded">
                    Add To Cart
                </button>
            </div>

        </div>
    );
}

export default ProductDetails;
