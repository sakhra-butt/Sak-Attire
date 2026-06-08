import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const PlaceOrder = () => {
  const navigate = useNavigate()
  const [method, setMethod] = useState('stripe')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zipcode: '',
    country: '',
    phone: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // Sample cart items - replace with actual context data
  const [cartItems] = useState([
    { _id: '1', name: 'Women Round Neck Cotton Top', price: 100, quantity: 1, image: 'p_img1' },
    { _id: '2', name: 'Men Round Neck Pure Cotton T-shirt', price: 200, quantity: 2, image: 'p_img2' }
  ])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const subtotal = calculateSubtotal()
  const shippingFee = subtotal > 100 ? 0 : 10
  const tax = subtotal * 0.1
  const total = subtotal + shippingFee + tax

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    // Validation
    if (!formData.firstName || !formData.lastName || !formData.email || !formData.street || 
        !formData.city || !formData.state || !formData.zipcode || !formData.country || !formData.phone) {
      setError('Please fill in all fields')
      return
    }

    setLoading(true)

    try {
      // Simulated order placement
      setTimeout(() => {
        console.log('Order placed:', { formData, method, total })
        // Navigate to orders page
        navigate('/orders')
        setLoading(false)
      }, 2000)
    } catch (err) {
      setError('Failed to place order. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen bg-gray-50'>
      
      {/* Header */}
      <div className='bg-white border-b border-gray-200'>
        <div className='max-w-7xl mx-auto px-4 py-6'>
          <h1 className='text-3xl font-bold text-gray-900'>Checkout</h1>
        </div>
      </div>

      <div className='max-w-7xl mx-auto px-4 py-12'>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>

          {/* Left Column - Forms */}
          <div className='lg:col-span-2'>

            {/* Delivery Information */}
            <div className='bg-white rounded-lg border border-gray-200 p-8 mb-6'>
              <h2 className='text-2xl font-bold text-gray-900 mb-6'>Delivery Information</h2>

              {error && (
                <div className='p-4 bg-red-50 border border-red-200 rounded-lg mb-6'>
                  <p className='text-red-800 text-sm font-semibold'>⚠️ {error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className='space-y-6'>

                {/* Name Fields */}
                <div className='grid grid-cols-2 gap-4'>
                  <div>
                    <label className='block text-sm font-semibold text-gray-900 mb-2'>
                      First Name *
                    </label>
                    <input
                      type='text'
                      name='firstName'
                      value={formData.firstName}
                      onChange={handleChange}
                      placeholder='Sak'
                      className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition'
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-semibold text-gray-900 mb-2'>
                      Last Name *
                    </label>
                    <input
                      type='text'
                      name='lastName'
                      value={formData.lastName}
                      onChange={handleChange}
                      placeholder='noor'
                      className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition'
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className='block text-sm font-semibold text-gray-900 mb-2'>
                    Email Address *
                  </label>
                  <input
                    type='email'
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    placeholder='user@example.com'
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition'
                  />
                </div>

                {/* Street Address */}
                <div >
                  <label className='block text-sm font-semibold text-gray-900 mb-2'>
                    Street Address *
                  </label>
                  <input
                    type='text'
                    name='street'
                    value={formData.street}
                    onChange={handleChange}
                    placeholder='123 Main Street'
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition'
                  />
                </div>

                {/* City, State, Zip */}
                <div className='grid grid-cols-2 gap-4'>
                  <div>
                    <label className='block text-sm font-semibold text-gray-900 mb-2'>
                      City *
                    </label>
                    <input
                      type='text'
                      name='city'
                      value={formData.city}
                      onChange={handleChange}
                      placeholder='Lahore'
                      className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition'
                    />
                  </div>
                  
                </div>

                {/* Zipcode, Country */}
                <div className='grid grid-cols-2 gap-4'>
                  <div>
                    <label className='block text-sm font-semibold text-gray-900 mb-2'>
                      Zip Code *
                    </label>
                    <input
                      type='text'
                      name='zipcode'
                      value={formData.zipcode}
                      onChange={handleChange}
                      placeholder='10001'
                      className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition'
                    />
                  </div>
                  <div>
                    <label className='block text-sm font-semibold text-gray-900 mb-2'>
                      Country *
                    </label>
                    <input
                      type='text'
                      name='country'
                      value={formData.country}
                      onChange={handleChange}
                      placeholder='Pakistan'
                      className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition'
                    />
                  </div>
                </div>

                {/* Phone */}
                <div>
                  <label className='block text-sm font-semibold text-gray-900 mb-2'>
                    Phone Number *
                  </label>
                  <input
                    type='tel'
                    name='phone'
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder='+1 (555) 000-0000'
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition'
                  />
                </div>

              </form>
            </div>

            {/* Payment Method */}
            <div className='bg-white rounded-lg border border-gray-200 p-8'>
              <h2 className='text-2xl font-bold text-gray-900 mb-6'>Payment Method</h2>

              <div className='space-y-4'>

                {/* Stripe */}
                <label className='flex items-center p-4 border-2 rounded-lg cursor-pointer transition' 
                  style={{ borderColor: method === 'stripe' ? '#2563eb' : '#e5e7eb', backgroundColor: method === 'stripe' ? '#eff6ff' : '#ffffff' }}>
                  <input
                    type='radio'
                    name='payment'
                    value='stripe'
                    checked={method === 'stripe'}
                    onChange={(e) => setMethod(e.target.value)}
                    className='w-5 h-5 accent-blue-600'
                  />
                  <div className='ml-4 flex-1'>
                    <p className='font-semibold text-gray-900'>Credit/Debit Card</p>
                    <p className='text-sm text-gray-600'>Visa, Mastercard, American Express</p>
                  </div>
                  <span className='text-2xl'>💳</span>
                </label>

                {/* Razorpay */}
                <label className='flex items-center p-4 border-2 rounded-lg cursor-pointer transition' 
                  style={{ borderColor: method === 'razorpay' ? '#2563eb' : '#e5e7eb', backgroundColor: method === 'razorpay' ? '#eff6ff' : '#ffffff' }}>
                  <input
                    type='radio'
                    name='payment'
                    value='razorpay'
                    checked={method === 'razorpay'}
                    onChange={(e) => setMethod(e.target.value)}
                    className='w-5 h-5 accent-blue-600'
                  />
                  <div className='ml-4 flex-1'>
                    <p className='font-semibold text-gray-900'>Razorpay</p>
                    <p className='text-sm text-gray-600'>UPI, Netbanking, Wallets</p>
                  </div>
                  <span className='text-2xl'>🏦</span>
                </label>

                {/* PayPal */}
                <label className='flex items-center p-4 border-2 rounded-lg cursor-pointer transition' 
                  style={{ borderColor: method === 'paypal' ? '#2563eb' : '#e5e7eb', backgroundColor: method === 'paypal' ? '#eff6ff' : '#ffffff' }}>
                  <input
                    type='radio'
                    name='payment'
                    value='paypal'
                    checked={method === 'paypal'}
                    onChange={(e) => setMethod(e.target.value)}
                    className='w-5 h-5 accent-blue-600'
                  />
                  <div className='ml-4 flex-1'>
                    <p className='font-semibold text-gray-900'>PayPal</p>
                    <p className='text-sm text-gray-600'>Fast and secure payment</p>
                  </div>
                  <span className='text-2xl'>🅿️</span>
                </label>

                {/* Cash on Delivery */}
                <label className='flex items-center p-4 border-2 rounded-lg cursor-pointer transition' 
                  style={{ borderColor: method === 'cod' ? '#2563eb' : '#e5e7eb', backgroundColor: method === 'cod' ? '#eff6ff' : '#ffffff' }}>
                  <input
                    type='radio'
                    name='payment'
                    value='cod'
                    checked={method === 'cod'}
                    onChange={(e) => setMethod(e.target.value)}
                    className='w-5 h-5 accent-blue-600'
                  />
                  <div className='ml-4 flex-1'>
                    <p className='font-semibold text-gray-900'>Cash on Delivery</p>
                    <p className='text-sm text-gray-600'>Pay when you receive your order</p>
                  </div>
                  <span className='text-2xl'>💵</span>
                </label>

              </div>

              {/* Place Order Button */}
              <button
                onClick={handleSubmit}
                disabled={loading}
                className='w-full mt-8 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-bold py-4 rounded-lg transition text-lg'
              >
                {loading ? 'Placing Order...' : 'Place Order'}
              </button>

            </div>

          </div>

          {/* Right Column - Order Summary */}
          <div className='lg:col-span-1'>
            <div className='bg-white rounded-lg border border-gray-200 p-8 sticky top-4'>
              <h2 className='text-2xl font-bold text-gray-900 mb-6'>Order Summary</h2>

              {/* Cart Items */}
              <div className='space-y-4 mb-6 max-h-64 overflow-y-auto'>
                {cartItems.map((item) => (
                  <div key={item._id} className='flex justify-between items-center'>
                    <div>
                      <p className='text-gray-900 font-semibold'>{item.name}</p>
                      <p className='text-sm text-gray-600'>Qty: {item.quantity}</p>
                    </div>
                    <p className='text-gray-900 font-semibold'>${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className='border-t border-gray-200 my-6'></div>

              {/* Price Breakdown */}
              <div className='space-y-3 mb-6'>
                <div className='flex justify-between'>
                  <span className='text-gray-600'>Subtotal</span>
                  <span className='text-gray-900 font-semibold'>${subtotal.toFixed(2)}</span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-gray-600'>Shipping</span>
                  <span className='text-gray-900 font-semibold'>
                    {shippingFee === 0 ? (
                      <span className='text-green-600'>FREE</span>
                    ) : (
                      `$${shippingFee.toFixed(2)}`
                    )}
                  </span>
                </div>
                <div className='flex justify-between'>
                  <span className='text-gray-600'>Tax (10%)</span>
                  <span className='text-gray-900 font-semibold'>${tax.toFixed(2)}</span>
                </div>
              </div>

              {/* Free Shipping Info */}
              {shippingFee > 0 && (
                <div className='bg-blue-50 p-3 rounded-lg mb-6 text-sm text-blue-800'>
                  Free shipping on orders over $100
                </div>
              )}

              {/* Total */}
              <div className='border-t border-gray-200 pt-6'>
                <div className='flex justify-between items-center'>
                  <span className='text-lg font-bold text-gray-900'>Total</span>
                  <span className='text-3xl font-bold text-blue-600'>${total.toFixed(2)}</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default PlaceOrder
