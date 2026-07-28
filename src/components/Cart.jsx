import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { updateQuantity, removeFromCart } from '../features/ShopCart/cartSlice'

const Cart = () => {
  const dispatch = useDispatch()
  const cartItems = useSelector((state) => state.cart.items)

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <div className='cart-page-container min-h-screen bg-neutral-100 px-6 py-10'>
      <div className='cart-container max-w-3xl mx-auto bg-white rounded-xl shadow-md p-6 flex flex-col gap-6'>
        <h2 className='text-2xl font-bold text-neutral-800 border-b border-neutral-200 pb-4'>
          Your Cart
        </h2>

        {cartItems.length === 0 && (
          <p className='text-neutral-500 text-center py-6'>Your cart is empty.</p>
        )}

        {cartItems.map((item) => (
          <div
            key={item.id}
            className='cart-item flex items-center gap-4 border-b border-neutral-200 pb-4'
          >
            <img
              src={item.image}
              alt={item.title}
              className='w-24 h-24 object-contain rounded-lg bg-neutral-200 shrink-0 p-2'
            />
            <div className='cart-item-details flex-1 flex flex-col gap-1'>
              <h3 className='text-lg font-semibold text-neutral-800'>
                {item.title}
              </h3>
              <p className='text-amber-600 font-bold'>Price: ${item.price}</p>
              <div className='flex items-center gap-3 mt-2'>
                <input
                  type='number'
                  min='1'
                  value={item.quantity}
                  onChange={(e) =>
                    dispatch(
                      updateQuantity({
                        id: item.id,
                        quantity: Number(e.target.value),
                      })
                    )
                  }
                  className='w-16 border border-neutral-300 rounded-lg px-2 py-1 text-center focus:outline-none focus:ring-2 focus:ring-amber-400'
                />
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className='bg-red-50 text-red-600 font-medium px-4 py-1.5 rounded-lg hover:bg-red-100 transition-colors duration-200'
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}

        <div className='cart-total flex justify-end'>
          <p className='text-xl font-bold text-neutral-800'>
            Total: ${total.toFixed(2)}
          </p>
        </div>

        <Link to='/'>
          <button className='back-button w-full sm:w-auto bg-neutral-900 text-amber-400 font-medium px-6 py-2.5 rounded-lg hover:bg-neutral-800 transition-colors duration-200'>
            Back to Shopping
          </button>
        </Link>
      </div>
    </div>
  )
}

export default Cart