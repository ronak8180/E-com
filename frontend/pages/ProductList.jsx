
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

    }, [])

    if (loading) {
        return <div>Loading...</div>
    }

    if (error) {
        return <div>Error: {error}</div>
    }

    return (
        <div>
            <h1>Product List</h1>

            <div>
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
