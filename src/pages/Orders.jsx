import React, { useState } from 'react'
import { Link } from 'react-router-dom'

const Orders = () => {
  // Sample orders data - replace with actual API data
  const [orders] = useState([
    {
      _id: 'ORD001',
      date: '2024-06-08',
      items: [
        { name: 'Women Round Neck Cotton Top', quantity: 1, price: 100 },
        { name: 'Men Round Neck Pure Cotton T-shirt', quantity: 2, price: 200 }
      ],
      total: 500,
      status: 'delivered',
      trackingNumber: 'TRK123456789',
      estimatedDelivery: '2024-06-15'
    },
    {
      _id: 'ORD002',
      date: '2024-06-05',
      items: [
        { name: 'Girls Round Neck Cotton Top', quantity: 1, price: 220 }
      ],
      total: 220,
      status: 'in_transit',
      trackingNumber: 'TRK987654321',
      estimatedDelivery: '2024-06-12'
    },
    {
      _id: 'ORD003',
      date: '2024-06-01',
      items: [
        { name: 'Men Tapered Fit Flat-Front Trousers', quantity: 1, price: 190 },
        { name: 'Women Palazzo Pants with Waist Belt', quantity: 1, price: 200 }
      ],
      total: 390,
      status: 'pending',
      trackingNumber: null,
      estimatedDelivery: '2024-06-10'
    }
  ])

  const [expandedOrder, setExpandedOrder] = useState(null)

  const getStatusColor = (status) => {
    switch(status) {
      case 'delivered':
        return 'bg-green-100 text-green-800'
      case 'in_transit':
        return 'bg-blue-100 text-blue-800'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800'
      case 'cancelled':
        return 'bg-red-100 text-red-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusLabel = (status) => {
    switch(status) {
      case 'delivered':
        return '✓ Delivered'
      case 'in_transit':
        return '📦 In Transit'
      case 'pending':
        return '⏳ Pending'
      case 'cancelled':
        return '✕ Cancelled'
      default:
        return status
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <div className='min-h-screen bg-gray-50'>
      
      {/* Header */}
      <div className='bg-white border-b border-gray-200'>
        <div className='max-w-6xl mx-auto px-4 py-8'>
          <h1 className='text-3xl font-bold text-gray-900'>My Orders</h1>
          <p className='text-gray-600 mt-1'>View and track your orders</p>
        </div>
      </div>

      <div className='max-w-6xl mx-auto px-4 py-12'>
        
        {orders.length === 0 ? (
          // Empty State
          <div className='text-center py-16'>
            <div className='text-6xl mb-4'>📦</div>
            <h2 className='text-2xl font-bold text-gray-900 mb-2'>No orders yet</h2>
            <p className='text-gray-600 mb-6'>You haven't placed any orders yet. Start shopping to get your first order!</p>
            <Link 
              to='/collection'
              className='inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition'
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          // Orders List
          <div className='space-y-6'>
            {orders.map((order) => (
              <div key={order._id} className='bg-white rounded-lg border border-gray-200 overflow-hidden'>
                
                {/* Order Header */}
                <div 
                  className='p-6 cursor-pointer hover:bg-gray-50 transition flex items-center justify-between'
                  onClick={() => setExpandedOrder(expandedOrder === order._id ? null : order._id)}
                >
                  <div className='flex-1'>
                    <div className='flex items-center gap-6 mb-3'>
                      <div>
                        <p className='text-sm text-gray-600'>Order ID</p>
                        <p className='font-semibold text-gray-900'>{order._id}</p>
                      </div>
                      <div>
                        <p className='text-sm text-gray-600'>Order Date</p>
                        <p className='font-semibold text-gray-900'>{formatDate(order.date)}</p>
                      </div>
                      <div>
                        <p className='text-sm text-gray-600'>Total</p>
                        <p className='font-semibold text-gray-900'>${order.total.toFixed(2)}</p>
                      </div>
                      <div>
                        <span className={`px-4 py-2 rounded-full text-sm font-semibold ${getStatusColor(order.status)}`}>
                          {getStatusLabel(order.status)}
                        </span>
                      </div>
                    </div>
                    <p className='text-sm text-gray-600'>{order.items.length} item(s)</p>
                  </div>
                  <div className='text-2xl text-gray-400'>
                    {expandedOrder === order._id ? '▲' : '▼'}
                  </div>
                </div>

                {/* Order Details - Expandable */}
                {expandedOrder === order._id && (
                  <>
                    <div className='border-t border-gray-200 p-6 bg-gray-50'>
                      
                      {/* Items */}
                      <h3 className='font-semibold text-gray-900 mb-4'>Items</h3>
                      <div className='space-y-3 mb-6'>
                        {order.items.map((item, idx) => (
                          <div key={idx} className='flex justify-between items-center'>
                            <div>
                              <p className='text-gray-900'>{item.name}</p>
                              <p className='text-sm text-gray-600'>Quantity: {item.quantity}</p>
                            </div>
                            <p className='text-gray-900 font-semibold'>${item.price.toFixed(2)}</p>
                          </div>
                        ))}
                      </div>

                      {/* Divider */}
                      <div className='border-t border-gray-200 my-6'></div>

                      {/* Order Summary */}
                      <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-6'>
                        <div>
                          <p className='text-sm text-gray-600 mb-1'>Estimated Delivery</p>
                          <p className='font-semibold text-gray-900'>{formatDate(order.estimatedDelivery)}</p>
                        </div>
                        <div>
                          <p className='text-sm text-gray-600 mb-1'>Tracking Number</p>
                          <p className='font-semibold text-gray-900'>
                            {order.trackingNumber || 'Not available yet'}
                          </p>
                        </div>
                      </div>

                      {/* Order Total */}
                      <div className='bg-white p-4 rounded-lg border border-gray-200'>
                        <div className='flex justify-between items-center'>
                          <span className='text-gray-900 font-semibold'>Order Total:</span>
                          <span className='text-2xl font-bold text-gray-900'>${order.total.toFixed(2)}</span>
                        </div>
                      </div>

                    </div>

                    {/* Action Buttons */}
                    <div className='p-6 bg-white border-t border-gray-200 flex gap-4'>
                      {order.trackingNumber && (
                        <button className='flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition'>
                          📍 Track Order
                        </button>
                      )}
                      <button className='flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold py-3 rounded-lg transition'>
                        🔄 Reorder
                      </button>
                      <button className='flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold py-3 rounded-lg transition'>
                        📞 Help
                      </button>
                    </div>
                  </>
                )}

              </div>
            ))}
          </div>
        )}

      </div>

      {/* Help Section */}
      {orders.length > 0 && (
        <div className='bg-gray-50 py-12 px-4 border-t border-gray-200 mt-12'>
          <div className='max-w-6xl mx-auto'>
            <h2 className='text-2xl font-bold text-gray-900 text-center mb-8'>Need Help?</h2>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
              
              <Link to='/contact' className='bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition'>
                <div className='text-3xl mb-3'>📧</div>
                <h3 className='font-semibold text-gray-900 mb-2'>Contact Support</h3>
                <p className='text-gray-600 text-sm'>Get help with your order or account</p>
              </Link>

              <Link to='/faq' className='bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition'>
                <div className='text-3xl mb-3'>❓</div>
                <h3 className='font-semibold text-gray-900 mb-2'>FAQs</h3>
                <p className='text-gray-600 text-sm'>Find answers to common questions</p>
              </Link>

              <Link to='/returns' className='bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition'>
                <div className='text-3xl mb-3'>↩️</div>
                <h3 className='font-semibold text-gray-900 mb-2'>Returns</h3>
                <p className='text-gray-600 text-sm'>Learn about our return policy</p>
              </Link>

            </div>
          </div>
        </div>
      )}

    </div>
  )
}

export default Orders
