
import { useEffect, useState } from 'react'
import ProductCard from '../components/ProductCart'

function ProductList() {

    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    const BASEURL = import.meta.env.VITE_DJANGO_BASE_URL

    useEffect(() => {

        fetch(`${BASEURL}/api/product/`)
            .then((response) => {

                if (!response.ok) {
                    throw new Error('Failed to fetch products')
                }

                return response.json()
            })

            .then((data) => {
                setProducts(data)
                setLoading(false)
            })

            .catch((error) => {
                setError(error.message)
                setLoading(false)
            })

    }, [BASEURL])

    if (loading) {
        return <div>Loading...</div>
    }

    if (error) {
        return <div>Error: {error}</div>
    }

    return (
        <div className="p-6">

            <h1 className="text-3xl font-bold mb-6">
                Product List
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                {products.length > 0 ? (

                    products.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                        />
                    ))

                ) : (
                    <p>Product Not Found</p>
                )}

            </div>

        </div>
    )
}

export default ProductList
