import React, { useContext, useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';
import Title from '../components/Title';
import { assets } from '../assets/assets';

const Cart = () => {
  const { products, currency, cartItems, updateQuantity } = useContext(ShopContext);
  const [cartData, setCartData] = useState([]);
  const [quantities, setQuantities] = useState({});

  // Build cart data from context
  useEffect(() => {
    const tempData = [];
    const tempQuantities = {};
    
    for (const items in cartItems) {
      for (const item in cartItems[items]) {
        if (cartItems[items][item] > 0) {
          tempData.push({
            _id: items,
            size: item,
            quantity: cartItems[items][item]
          });
          tempQuantities[`${items}-${item}`] = cartItems[items][item];
        }
      }
    }
    
    setCartData(tempData);
    setQuantities(tempQuantities);
  }, [cartItems]);

  // Handle quantity change
  const handleQuantityChange = (productId, size, newQuantity) => {
    const key = `${productId}-${size}`;
    
    if (newQuantity < 1) {
      newQuantity = 1;
    }
    
    setQuantities(prev => ({
      ...prev,
      [key]: newQuantity
    }));
    
    updateQuantity(productId, size, newQuantity);
  };

  // Handle remove from cart
  const handleRemoveItem = (productId, size) => {
    updateQuantity(productId, size, 0);
  };

  // Calculate totals
  const calculateSubtotal = () => {
    return cartData.reduce((total, item) => {
      const product = products.find(p => p._id === item._id);
      return total + (product.price * item.quantity);
    }, 0);
  };

  const subtotal = calculateSubtotal();
  const shippingFee = subtotal > 100 ? 0 : 10;
  const tax = subtotal * 0.1;
  const total = subtotal + shippingFee + tax;

  // Empty cart state
  if (cartData.length === 0) {
    return (
      <div className='border-t pt-14 min-h-[70vh] flex items-center justify-center'>
        <div className='text-center'>
          <div className='text-6xl mb-4'>🛒</div>
          <h2 className='text-2xl font-bold text-gray-900 mb-2'>Your Cart is Empty</h2>
          <p className='text-gray-600 mb-6'>Add items to get started shopping</p>
          <Link 
            to='/collection'
            className='inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition'
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className='border-t pt-14'>

      <div className='text-2xl mb-6'>
        <Title text1={'YOUR'} text2={'CART'} />
      </div>

      {/* Cart Items */}
      <div className='space-y-2'>
        {cartData.map((item, index) => {
          const productData = products.find(product => product._id === item._id);
          const itemKey = `${item._id}-${item.size}`;
          const itemTotal = productData.price * item.quantity;

          return (
            <div 
              key={index} 
              className='py-4 border-b text-gray-700 grid grid-cols-[4fr_0.5fr_0.5fr] sm:grid-cols-[4fr_2fr_1fr_0.5fr] items-center gap-4 hover:bg-gray-50 px-4 rounded transition'
            >
              {/* Product Info */}
              <div className='flex items-start gap-6'>
                <img 
                  className='w-16 sm:w-20 object-cover rounded' 
                  src={productData.image[0]} 
                  alt={productData.name}
                />
                <div className='flex-1'>
                  <p className='text-xs sm:text-lg font-semibold text-gray-900 mb-2'>
                    {productData.name.length > 30 ? productData.name.substring(0, 30) + '...' : productData.name}
                  </p>
                  <div className='flex items-center gap-5'>
                    <p className='font-semibold'>{currency}{productData.price}</p>
                    <p className='px-3 py-1 border border-gray-300 bg-gray-50 text-sm font-medium rounded'>
                      {item.size}
                    </p>
                  </div>
                </div>
              </div>

              {/* Item Total (hidden on mobile) */}
              <div className='hidden sm:block text-right font-semibold'>
                {currency}{itemTotal.toFixed(2)}
              </div>

              {/* Quantity Input */}
              <div className='flex items-center'>
                <input 
                  className='border border-gray-300 rounded px-2 py-2 w-full max-w-[60px] text-center font-semibold'
                  type='number'
                  min='1'
                  max='10'
                  value={quantities[itemKey] || item.quantity}
                  onChange={(e) => handleQuantityChange(item._id, item.size, parseInt(e.target.value))}
                />
              </div>

              {/* Delete Button */}
              <button
                onClick={() => handleRemoveItem(item._id, item.size)}
                className='text-red-600 hover:text-red-800 transition p-2 rounded hover:bg-red-50'
                title='Remove item'
              >
                <img 
                  className='w-4 sm:w-5 cursor-pointer'
                  src={assets.bin_icon}
                  alt='Delete'
                />
              </button>
            </div>
          );
        })}
      </div>

      {/* Cart Summary */}
      <div className='flex justify-end my-12'>
        <div className='w-full sm:w-96 bg-gray-50 border border-gray-200 rounded-lg p-6'>
          <h2 className='text-lg font-bold text-gray-900 mb-4'>Order Summary</h2>
          
          <div className='space-y-3 mb-4'>
            <div className='flex justify-between text-gray-600'>
              <span>Subtotal</span>
              <span className='font-semibold'>{currency}{subtotal.toFixed(2)}</span>
            </div>
            
            <div className='flex justify-between text-gray-600'>
              <span>Shipping</span>
              <span className='font-semibold'>
                {shippingFee === 0 ? (
                  <span className='text-green-600'>FREE</span>
                ) : (
                  `${currency}${shippingFee.toFixed(2)}`
                )}
              </span>
            </div>
            
            <div className='flex justify-between text-gray-600'>
              <span>Tax (10%)</span>
              <span className='font-semibold'>{currency}{tax.toFixed(2)}</span>
            </div>
          </div>

          {/* Free Shipping Info */}
          {shippingFee > 0 && (
            <div className='bg-blue-50 border border-blue-200 text-blue-800 text-xs p-2 rounded mb-4'>
              💡 Free shipping on orders over {currency}100
            </div>
          )}

          {/* Total */}
          <div className='border-t border-gray-300 pt-4 mb-6'>
            <div className='flex justify-between items-center'>
              <span className='text-lg font-bold text-gray-900'>Total</span>
              <span className='text-2xl font-bold text-blue-600'>{currency}{total.toFixed(2)}</span>
            </div>
          </div>

          {/* Checkout Button */}
          <Link 
            to='/place-order'
            className='w-full block text-center bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg transition duration-200 mb-3'
          >
            Proceed to Checkout
          </Link>

          {/* Continue Shopping Button */}
          <Link 
            to='/collection'
            className='w-full block text-center border-2 border-gray-300 hover:border-gray-400 text-gray-700 font-semibold py-3 rounded-lg transition duration-200'
          >
            Continue Shopping
          </Link>
        </div>
      </div>

    </div>
  );
};

export default Cart;
