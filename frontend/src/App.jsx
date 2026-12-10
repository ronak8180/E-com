
import { useEffect, useState } from 'react';

function App() {
  const [product, setproduct] = useState([]);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/product/')
      .then(response => response.json())
      .then(data => setproduct(data))
      .catch(error => console.error(error));
  }, []);

  return (
    <div className='min-h-screen bg-gray-100 text-gray-800'>

      <h1 className='text-3xl font-bold underline'>
        Product List
      </h1>

      <div className='container mx-auto p-4'>

        {product.map(item => (
          <div
            key={item.id}
            className='bg-white p-4 rounded shadow mb-4'
          >
            <h2 className='text-xl font-semibold'>
              {item.name}
            </h2>

            <p className='text-gray-600'>
              {item.description}
            </p>

            <p className='text-gray-800 font-bold'>
              ₹{item.price}
            </p>
          </div>
        ))}

      </div>
    </div>
  );
}

export default App;
