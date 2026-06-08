import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { ShopContext } from '../context/ShopContext';
import { assets } from '../assets/assets';
import RelatedProducts from '../components/RelatedProducts';

const Product = () => {
  const { productId } = useParams();
  const { products, currency, addToCart } = useContext(ShopContext);
  const [productData, setProductData] = useState(null);
  const [image, setImage] = useState('');
  const [size, setSize] = useState('');
  const [activeTab, setActiveTab] = useState('description');
  const [sizeError, setSizeError] = useState('');

  // Fetch product data using .find() instead of .map()
  const fetchProductData = () => {
    const product = products.find(item => item._id === productId);
    if (product) {
      setProductData(product);
      setImage(product.image[0]);
      setSize('');
      setSizeError('');
    }
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  // Handle Add to Cart with size validation
  const handleAddToCart = () => {
    if (!size) {
      setSizeError('Please select a size');
      return;
    }
    setSizeError('');
    addToCart(productData._id, size);
    alert('Product added to cart!');
  };

  // Loading state
  if (!productData) {
    return (
      <div className='min-h-screen flex items-center justify-center'>
        <div className='text-center'>
          <div className='animate-spin text-4xl mb-4'>⏳</div>
          <p className='text-gray-600'>Loading product...</p>
        </div>
      </div>
    );
  }

  return (
    <div className='border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100'>

      {/* Product Display Section */}
      <div className='flex gap-12 sm:gap-12 flex-col sm:flex-row'>

        {/* Product Images */}
        <div className='flex-1 flex flex-col-reverse gap-3 sm:flex-row'>

          {/* Image Thumbnails */}
          <div className='flex sm:flex-col overflow-x-auto sm:overflow-y-auto justify-between sm:justify-normal sm:w-[18.7%] w-full'>
            {productData.image.map((item, index) => (
              <img
                onClick={() => setImage(item)}
                src={item}
                key={index}
                className={`w-[24%] sm:w-full sm:mb-3 flex-shrink-0 cursor-pointer border-2 transition ${image === item ? 'border-blue-600' : 'border-transparent'
                  }`}
                alt="Product thumbnail"
              />
            ))}
          </div>

          {/* Main Image */}
          <div className='w-full sm:w-[80%]'>
            <img className='w-full h-auto rounded-lg' src={image} alt={productData.name} />
          </div>

        </div>

        {/* Product Info */}
        <div className='flex-1'>
          <h1 className='font-medium text-2xl mt-2'>{productData.name}</h1>

          {/* Rating */}
          <div className='flex items-center gap-1 mt-2'>
            <img src={assets.star_icon} alt="star" className="w-3.5" />
            <img src={assets.star_icon} alt="star" className="w-3.5" />
            <img src={assets.star_icon} alt="star" className="w-3.5" />
            <img src={assets.star_icon} alt="star" className="w-3.5" />
            <img src={assets.star_dull_icon} alt="dull star" className="w-3.5" />
            <p className='pl-2 text-gray-600'>(122 reviews)</p>
          </div>

          {/* Price */}
          <p className='mt-5 text-3xl font-bold text-gray-900'>{currency}{productData.price}</p>

          {/* Description */}
          <p className='mt-5 text-gray-600 md:w-4/5 leading-relaxed'>{productData.description}</p>

          {/* Size Selection */}
          <div className='flex flex-col gap-4 my-8'>
            <p className='font-semibold text-gray-900'>Select Size</p>
            <div className='flex gap-2'>
              {productData.sizes.map((item, index) => (
                <button
                  onClick={() => {
                    setSize(item);
                    setSizeError('');
                  }}
                  className={`border-2 py-2 px-4 font-semibold transition ${
                    item === size
                      ? 'border-blue-600 bg-blue-50 text-blue-600'
                      : 'border-gray-300 bg-white text-gray-700 hover:border-gray-400'
                  }`}
                  key={index}
                >
                  {item}
                </button>
              ))}
            </div>
            {sizeError && <p className='text-red-600 text-sm font-semibold'>{sizeError}</p>}
          </div>

          {/* Add to Cart Button */}
          <button
            onClick={handleAddToCart}
            className='w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white px-8 py-4 text-base font-semibold rounded-lg transition duration-200 mb-6'
          >
            ADD TO CART
          </button>

          {/* Divider */}
          <hr className='my-6' />

          {/* Trust Badges */}
          <div className='text-sm text-gray-600 flex flex-col gap-3'>
            <div className='flex items-center gap-2'>
              <span>✓</span>
              <p>100% Original Product</p>
            </div>
            <div className='flex items-center gap-2'>
              <span>✓</span>
              <p>Cash on delivery available on this product</p>
            </div>
            <div className='flex items-center gap-2'>
              <span>✓</span>
              <p>Easy returns and exchanges within 7 days</p>
            </div>
            <div className='flex items-center gap-2'>
              <span>✓</span>
              <p>Free shipping on orders over $100</p>
            </div>
          </div>

        </div>

      </div>

      {/* Description & Reviews Section */}
      <div className='mt-20'>

        {/* Tabs */}
        <div className='flex border-b-2 border-gray-200 gap-0'>
          <button
            onClick={() => setActiveTab('description')}
            className={`px-6 py-4 font-semibold text-base transition ${
              activeTab === 'description'
                ? 'text-gray-900 border-b-2 border-blue-600 -mb-0.5'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Description
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`px-6 py-4 font-semibold text-base transition ${
              activeTab === 'reviews'
                ? 'text-gray-900 border-b-2 border-blue-600 -mb-0.5'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Reviews (122)
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'description' && (
          <div className='flex flex-col gap-4 py-6 text-sm text-gray-600 leading-relaxed'>
            <p>
              Designed to fit perfectly and feel effortless. Made for modern, confident wear that suits any occasion.
            </p>
            <p>
              Premium fabrics crafted for everyday comfort and durability. Our products are designed with quality and sustainability in mind.
            </p>
            <div className='mt-4 p-4 bg-gray-50 rounded-lg'>
              <h3 className='font-semibold text-gray-900 mb-2'>Key Features:</h3>
              <ul className='list-disc list-inside space-y-1 text-gray-600'>
                <li>High-quality fabric blend</li>
                <li>Comfortable fit for all-day wear</li>
                <li>Durable and long-lasting</li>
                <li>Easy to care for and maintain</li>
                <li>Available in multiple sizes</li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className='py-6'>
            <div className='space-y-6'>
              {/* Sample Review 1 */}
              <div className='border-b border-gray-200 pb-6'>
                <div className='flex items-center gap-2 mb-2'>
                  <div className='flex gap-0.5'>
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className='text-yellow-400'>★</span>
                    ))}
                  </div>
                  <span className='font-semibold text-gray-900'>John Doe</span>
                </div>
                <p className='text-sm text-gray-600 mb-2'>Verified Purchase</p>
                <p className='text-gray-700'>Great quality and perfect fit! Exactly as described. Will definitely order again.</p>
              </div>

              {/* Sample Review 2 */}
              <div className='border-b border-gray-200 pb-6'>
                <div className='flex items-center gap-2 mb-2'>
                  <div className='flex gap-0.5'>
                    {[...Array(4)].map((_, i) => (
                      <span key={i} className='text-yellow-400'>★</span>
                    ))}
                    <span className='text-gray-300'>★</span>
                  </div>
                  <span className='font-semibold text-gray-900'>Sarah Smith</span>
                </div>
                <p className='text-sm text-gray-600 mb-2'>Verified Purchase</p>
                <p className='text-gray-700'>Very comfortable and good value for money. Shipping was fast.</p>
              </div>

              {/* Sample Review 3 */}
              <div className='pb-6'>
                <div className='flex items-center gap-2 mb-2'>
                  <div className='flex gap-0.5'>
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className='text-yellow-400'>★</span>
                    ))}
                  </div>
                  <span className='font-semibold text-gray-900'>Mike Johnson</span>
                </div>
                <p className='text-sm text-gray-600 mb-2'>Verified Purchase</p>
                <p className='text-gray-700'>Best purchase! The material is soft and durable. Highly recommended.</p>
              </div>
            </div>

            {/* Write Review Button */}
            <button className='mt-6 border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-6 py-3 font-semibold rounded-lg transition'>
              Write a Review
            </button>
          </div>
        )}

      </div>

      {/* Related Products */}
      <RelatedProducts 
        category={productData.category} 
        subCategory={productData.subCategory}
      />

    </div>
  );
};

export default Product;
