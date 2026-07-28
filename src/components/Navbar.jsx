import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

const Navbar = () => {
  const cartItems = useSelector((state) => state.cart.items)
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <nav className='w-full bg-neutral-900 shadow-lg sticky top-0 z-50 border-b border-amber-500/20'>
      <div className='max-w-6xl mx-auto flex justify-between items-center px-6 py-4'>
        <h1 className='text-2xl font-bold uppercase tracking-wide text-amber-400'>
          Shopping Cart
        </h1>
        <div className='flex gap-8'>
          <Link
            to='/'
            className='text-neutral-200 font-medium hover:text-amber-400 transition-colors duration-200'
          >
            Home
          </Link>
          <Link
            to='/cart'
            className='relative text-neutral-200 font-medium hover:text-amber-400 transition-colors duration-200'
          >
            Cart
            {totalQuantity > 0 && (
              <span className='absolute -top-2 -right-4 bg-amber-400 text-neutral-900 text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full'>
                {totalQuantity}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar