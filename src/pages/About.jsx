import React from 'react'
import { Link } from 'react-router-dom'

const About = () => {
  return (
    <div className=''>
      
      {/* Hero Section */}
      <div className='text-center py-16 px-4 bg-gray-50'>
        <h1 className='text-4xl md:text-5xl font-bold text-gray-900 mb-4'>About Sak Attire</h1>
        <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
          We're on a mission to make fashion accessible, sustainable, and enjoyable for everyone. Founded in 2020, Sak Attire has grown to serve millions of customers worldwide.
        </p>
      </div>

      {/* Story Section */}
      <div className='max-w-6xl mx-auto px-4 py-16'>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-12 items-center'>
          <div>
            <h2 className='text-3xl font-bold text-gray-900 mb-6'>Our Story</h2>
            <p className='text-gray-600 mb-4 leading-relaxed'>
              Sak Attire started with a simple idea: to revolutionize the way people shop for fashion. We believed that quality clothing shouldn't break the bank, and that everyone deserves access to the latest trends.
            </p>
            <p className='text-gray-600 mb-4 leading-relaxed'>
              What began as a small online store has blossomed into a global fashion destination, serving customers in over 50 countries. We're proud of our journey, and we're just getting started.
            </p>
            <p className='text-gray-600 leading-relaxed'>
              Today, Sak Attire represents more than just a brand—it's a community of fashion lovers, trendsetters, and everyday people looking for quality, style, and value.
            </p>
          </div>
          <div className='bg-gray-100 h-96 rounded-lg flex items-center justify-center'>
            <div className='text-center'>
              <div className='text-6xl mb-4'>📦</div>
              <p className='text-gray-500'>Our Journey Visual</p>
            </div>
          </div>
        </div>
      </div>

      {/* Values Section */}
      <div className='bg-gray-50 py-16 px-4'>
        <div className='max-w-6xl mx-auto'>
          <h2 className='text-3xl font-bold text-gray-900 text-center mb-12'>Our Values</h2>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
            
            <div className='bg-white p-8 rounded-lg shadow-sm border border-gray-200'>
              <div className='text-4xl mb-4'>✨</div>
              <h3 className='text-xl font-semibold text-gray-900 mb-3'>Quality First</h3>
              <p className='text-gray-600'>
                We handpick every item in our collection to ensure it meets our high standards for quality, durability, and style.
              </p>
            </div>

            <div className='bg-white p-8 rounded-lg shadow-sm border border-gray-200'>
              <div className='text-4xl mb-4'>🌍</div>
              <h3 className='text-xl font-semibold text-gray-900 mb-3'>Sustainability</h3>
              <p className='text-gray-600'>
                We're committed to reducing our environmental impact through ethical sourcing and sustainable manufacturing practices.
              </p>
            </div>

            <div className='bg-white p-8 rounded-lg shadow-sm border border-gray-200'>
              <div className='text-4xl mb-4'>💚</div>
              <h3 className='text-xl font-semibold text-gray-900 mb-3'>Customer Care</h3>
              <p className='text-gray-600'>
                Your satisfaction is our top priority. We're here 24/7 to help with any questions or concerns.
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className='max-w-6xl mx-auto px-4 py-16'>
        <h2 className='text-3xl font-bold text-gray-900 text-center mb-12'>Why Choose Sak Attire</h2>
        <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
          
          <div className='flex gap-4'>
            <div className='text-3xl'>🚚</div>
            <div>
              <h3 className='text-lg font-semibold text-gray-900 mb-2'>Fast Delivery</h3>
              <p className='text-gray-600'>Quick and reliable shipping to your doorstep, with real-time tracking.</p>
            </div>
          </div>

          <div className='flex gap-4'>
            <div className='text-3xl'>🔒</div>
            <div>
              <h3 className='text-lg font-semibold text-gray-900 mb-2'>Secure Payment</h3>
              <p className='text-gray-600'>Your transactions are protected with industry-leading security.</p>
            </div>
          </div>

          <div className='flex gap-4'>
            <div className='text-3xl'>↩️</div>
            <div>
              <h3 className='text-lg font-semibold text-gray-900 mb-2'>Easy Returns</h3>
              <p className='text-gray-600'>30-day hassle-free returns on most items. No questions asked.</p>
            </div>
          </div>

          <div className='flex gap-4'>
            <div className='text-3xl'>💳</div>
            <div>
              <h3 className='text-lg font-semibold text-gray-900 mb-2'>Best Prices</h3>
              <p className='text-gray-600'>Competitive pricing with regular sales and exclusive member discounts.</p>
            </div>
          </div>

        </div>
      </div>

      {/* Stats Section */}
      <div className='bg-pink-300 text-white py-16 px-4'>
        <div className='max-w-6xl mx-auto'>
          <div className='grid grid-cols-2 md:grid-cols-4 gap-8 text-center'>
            
            <div>
              <div className='text-4xl font-bold mb-2'>2M+</div>
              <p className='text-blue-100'>Happy Customers</p>
            </div>

            <div>
              <div className='text-4xl font-bold mb-2'>50+</div>
              <p className='text-blue-100'>Countries Served</p>
            </div>

            <div>
              <div className='text-4xl font-bold mb-2'>10K+</div>
              <p className='text-blue-100'>Products</p>
            </div>

            <div>
              <div className='text-4xl font-bold mb-2'>5★</div>
              <p className='text-blue-100'>Customer Rating</p>
            </div>

          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className='max-w-6xl mx-auto px-4 py-16'>
        <h2 className='text-3xl font-bold text-gray-900 text-center mb-12'>Meet Our Team</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          
          <div className='text-center'>
            <div className='w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl'>
              👨‍💼
            </div>
            <h3 className='text-lg font-semibold text-gray-900 mb-1'>Sakhra</h3>
            <p className='text-blue-600 mb-2'>Founder & CEO</p>
            <p className='text-gray-600 text-sm'>Visionary leader with 5+ years in retail and e-commerce</p>
          </div>

          <div className='text-center'>
            <div className='w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl'>
              👩‍💼
            </div>
            <h3 className='text-lg font-semibold text-gray-900 mb-1'>Fatima</h3>
            <p className='text-blue-600 mb-2'>Chief Creative Officer</p>
            <p className='text-gray-600 text-sm'>Fashion expert driving our design and curation strategy</p>
          </div>

          <div className='text-center'>
            <div className='w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl'>
              👨‍💻
            </div>
            <h3 className='text-lg font-semibold text-gray-900 mb-1'>Warda</h3>
            <p className='text-blue-600 mb-2'>VP of Technology</p>
            <p className='text-gray-600 text-sm'>Building cutting-edge tools for seamless shopping experience</p>
          </div>

        </div>
      </div>

      {/* CTA Section */}
      <div className='bg-gray-900 text-white py-16 px-4'>
        <div className='max-w-4xl mx-auto text-center'>
          <h2 className='text-3xl font-bold mb-4'>Join Our Community</h2>
          <p className='text-gray-300 mb-8 text-lg'>
            Start shopping with Sak Attire today and discover your new favorite style. Be part of our growing family of fashion lovers.
          </p>
          <Link 
            to='/collection'
            className='inline-block bg-pink-400 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-lg transition'
          >
            Shop Now
          </Link>
        </div>
      </div>

      {/* Contact Section */}
      <div className='max-w-6xl mx-auto px-4 py-16'>
        <h2 className='text-3xl font-bold text-gray-900 text-center mb-12'>Get In Touch</h2>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 text-center'>
          
          <div>
            <div className='text-3xl mb-3'>📧</div>
            <h3 className='font-semibold text-gray-900 mb-2'>Email</h3>
            <p className='text-gray-600'>contact@SakAttire.com</p>
          </div>

          <div>
            <div className='text-3xl mb-3'>📱</div>
            <h3 className='font-semibold text-gray-900 mb-2'>Phone</h3>
            <p className='text-gray-600'>+92-1112233445</p>
          </div>

          <div>
            <div className='text-3xl mb-3'>📍</div>
            <h3 className='font-semibold text-gray-900 mb-2'>Address</h3>
            <p className='text-gray-600'>123 Fashion Street Lahore</p>
          </div>

        </div>
      </div>

    </div>
  )
}

export default About
