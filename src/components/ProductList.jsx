import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Navbar from './Navbar'
import { fetchProducts } from '../features/ShopCart/productSlice'
import { addToCart } from '../features/ShopCart/cartSlice'

const ProductList = () => {
  const dispatch = useDispatch()
  const { items: products, status } = useSelector((state) => state.products)

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts())
    }
  }, [status, dispatch])

  return (
    <div className='min-h-screen bg-neutral-100'>
      <Navbar />

      {status === 'loading' && (
        <p className='text-center py-10 text-neutral-600'>Loading products...</p>
      )}

      {status === 'failed' && (
        <p className='text-center py-10 text-red-600'>Failed to load products.</p>
      )}

      {status === 'succeeded' && (
        <div className='product-list max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6'>
          {products.map((product) => (
            <div
              key={product.id}
              className='product-cart bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden flex flex-col'
            >
              <img
                src={product.image}
                alt={product.title}
                className='w-full h-48 object-contain p-4 bg-neutral-200'
              />
              <div className='p-4 flex flex-col gap-2 flex-1'>
                <h2 className='text-lg font-semibold text-neutral-800 truncate'>
                  {product.title.length > 20
                    ? `${product.title.slice(0, 20)}...`
                    : product.title}
                </h2>
                <p className='text-amber-600 font-bold text-base'>
                  Price : ${product.price}
                </p>
                <button
                  onClick={() => dispatch(addToCart(product))}
                  className='mt-auto bg-neutral-900 text-amber-400 font-medium py-2 rounded-lg hover:bg-neutral-800 transition-colors duration-200'
                >
                  Add to cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default ProductList