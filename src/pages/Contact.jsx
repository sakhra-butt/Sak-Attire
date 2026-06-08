import React, { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Here you would typically send the form data to your backend
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setFormData({ name: '', email: '', subject: '', message: '' })
    
    // Reset success message after 5 seconds
    setTimeout(() => setSubmitted(false), 5000)
  }

  return (
    <div className='min-h-screen'>
      
      {/* Hero Section */}
      <div className='text-center py-16 px-4 bg-gray-50'>
        <h1 className='text-4xl md:text-5xl font-bold text-gray-900 mb-4'>Contact Us</h1>
        <p className='text-lg text-gray-600 max-w-2xl mx-auto'>
          Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </p>
      </div>

      <div className='max-w-6xl mx-auto px-4 py-16'>
        <div className='grid grid-cols-1 lg:grid-cols-3 gap-8'>

          {/* Contact Information */}
          <div className='lg:col-span-1'>
            <h2 className='text-2xl font-bold text-gray-900 mb-8'>Get in Touch</h2>

            {/* Email */}
            <div className='mb-8'>
              <div className='flex items-start gap-4'>
                <div className='text-3xl'>📧</div>
                <div>
                  <h3 className='text-lg font-semibold text-gray-900 mb-1'>Email</h3>
                  <p className='text-gray-600 break-all'>support@SakAttire.com</p>
                  <p className='text-gray-600 break-all'>contact@SakAttire.com</p>
                  <p className='text-sm text-gray-500 mt-2'>We'll reply within 24 hours</p>
                </div>
              </div>
            </div>

            {/* Phone */}
            <div className='mb-8'>
              <div className='flex items-start gap-4'>
                <div className='text-3xl'>📱</div>
                <div>
                  <h3 className='text-lg font-semibold text-gray-900 mb-1'>Phone</h3>
                  <p className='text-gray-600'>+92-1112233445</p>
                
                  <p className='text-sm text-gray-500 mt-2'>Mon-Fri: 9AM - 9PM EST</p>
                </div>
              </div>
            </div>

            {/* Address */}
            <div className='mb-8'>
              <div className='flex items-start gap-4'>
                <div className='text-3xl'>📍</div>
                <div>
                  <h3 className='text-lg font-semibold text-gray-900 mb-1'>Address</h3>
                  <p className='text-gray-600'>123 Fashion Street</p>
                  <p className='text-gray-600'>Lahore</p>
                  <p className='text-gray-600'>PAKISTAN</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className='pt-8 border-t border-gray-200'>
              <h3 className='text-lg font-semibold text-gray-900 mb-4'>Follow Us</h3>
              <div className='flex gap-4'>
                <a href='#' className='text-2xl hover:scale-110 transition'>📘</a>
                <a href='#' className='text-2xl hover:scale-110 transition'>📷</a>
                <a href='#' className='text-2xl hover:scale-110 transition'>𝕏</a>
                <a href='#' className='text-2xl hover:scale-110 transition'>▶️</a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className='lg:col-span-2'>
            <div className='bg-white p-8 rounded-lg border border-gray-200'>
              <h2 className='text-2xl font-bold text-gray-900 mb-6'>Send us a Message</h2>

              {submitted && (
                <div className='mb-6 p-4 bg-green-50 border border-green-200 rounded-lg'>
                  <p className='text-green-800 font-semibold'>✓ Thank you for your message!</p>
                  <p className='text-green-700'>We'll get back to you shortly.</p>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                
                {/* Name */}
                <div className='mb-6'>
                  <label className='block text-gray-900 font-semibold mb-2'>Full Name *</label>
                  <input
                    type='text'
                    name='name'
                    value={formData.name}
                    onChange={handleChange}
                    placeholder='John Doe'
                    required
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 transition'
                  />
                </div>

                {/* Email */}
                <div className='mb-6'>
                  <label className='block text-gray-900 font-semibold mb-2'>Email Address *</label>
                  <input
                    type='email'
                    name='email'
                    value={formData.email}
                    onChange={handleChange}
                    placeholder='john@example.com'
                    required
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 transition'
                  />
                </div>

                {/* Subject */}
                <div className='mb-6'>
                  <label className='block text-gray-900 font-semibold mb-2'>Subject *</label>
                  <input
                    type='text'
                    name='subject'
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder='How can we help?'
                    required
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 transition'
                  />
                </div>

                {/* Message */}
                <div className='mb-6'>
                  <label className='block text-gray-900 font-semibold mb-2'>Message *</label>
                  <textarea
                    name='message'
                    value={formData.message}
                    onChange={handleChange}
                    placeholder='Tell us more about your inquiry...'
                    required
                    rows='6'
                    className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 transition resize-none'
                  />
                </div>

                {/* Submit Button */}
                <button
                  type='submit'
                  className='w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition'
                >
                  Send Message
                </button>

                <p className='text-sm text-gray-500 mt-4'>
                  * Required fields. We respect your privacy and will only use your information to respond to your inquiry.
                </p>

              </form>
            </div>
          </div>

        </div>
      </div>

      {/* FAQ Section */}
      <div className='bg-gray-50 py-16 px-4'>
        <div className='max-w-4xl mx-auto'>
          <h2 className='text-3xl font-bold text-gray-900 text-center mb-12'>Frequently Asked Questions</h2>

          <div className='space-y-6'>

            {/* FAQ Item 1 */}
            <details className='bg-white p-6 rounded-lg border border-gray-200 cursor-pointer group'>
              <summary className='font-semibold text-gray-900 flex items-center justify-between'>
                What are your shipping times?
                <span className='text-2xl group-open:rotate-180 transition'>▼</span>
              </summary>
              <p className='text-gray-600 mt-4'>
                Standard shipping takes 5-7 business days, while express shipping takes 2-3 business days. International orders may take 10-15 business days depending on the destination.
              </p>
            </details>

            {/* FAQ Item 2 */}
            <details className='bg-white p-6 rounded-lg border border-gray-200 cursor-pointer group'>
              <summary className='font-semibold text-gray-900 flex items-center justify-between'>
                What is your return policy?
                <span className='text-2xl group-open:rotate-180 transition'>▼</span>
              </summary>
              <p className='text-gray-600 mt-4'>
                We offer a 30-day hassle-free return policy. Items must be unused and in original condition with all tags attached. Return shipping is free for eligible items.
              </p>
            </details>

            {/* FAQ Item 3 */}
            <details className='bg-white p-6 rounded-lg border border-gray-200 cursor-pointer group'>
              <summary className='font-semibold text-gray-900 flex items-center justify-between'>
                Do you offer international shipping?
                <span className='text-2xl group-open:rotate-180 transition'>▼</span>
              </summary>
              <p className='text-gray-600 mt-4'>
                Yes! We ship to over 50 countries worldwide. Shipping costs and delivery times vary by location. You can check shipping availability at checkout.
              </p>
            </details>

            {/* FAQ Item 4 */}
            <details className='bg-white p-6 rounded-lg border border-gray-200 cursor-pointer group'>
              <summary className='font-semibold text-gray-900 flex items-center justify-between'>
                What payment methods do you accept?
                <span className='text-2xl group-open:rotate-180 transition'>▼</span>
              </summary>
              <p className='text-gray-600 mt-4'>
                We accept all major credit cards (Visa, Mastercard), PayPal, Apple Pay, Google Pay, and bank transfers for certain regions.
              </p>
            </details>

            {/* FAQ Item 5 */}
            <details className='bg-white p-6 rounded-lg border border-gray-200 cursor-pointer group'>
              <summary className='font-semibold text-gray-900 flex items-center justify-between'>
                How can I track my order?
                <span className='text-2xl group-open:rotate-180 transition'>▼</span>
              </summary>
              <p className='text-gray-600 mt-4'>
                Once your order ships, you'll receive an email with a tracking number. You can use this to track your package in real-time on our website.
              </p>
            </details>

          </div>
        </div>
      </div>

      {/* Support Hours */}
      <div className='max-w-4xl mx-auto px-4 py-16'>
        <div className='bg-blue-50 border border-blue-200 rounded-lg p-8'>
          <h2 className='text-2xl font-bold text-gray-900 mb-6'>Support Hours</h2>
          <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
            <div>
              <h3 className='font-semibold text-gray-900 mb-3'>Monday - Friday</h3>
              <p className='text-gray-600'>9:00 AM - 9:00 PM EST</p>
            </div>
            <div>
              <h3 className='font-semibold text-gray-900 mb-3'>Saturday - Sunday</h3>
              <p className='text-gray-600'>10:00 AM - 6:00 PM EST</p>
            </div>
          </div>
          <p className='text-sm text-gray-500 mt-6'>
            For urgent matters, please call our support line. Emails received outside support hours will be responded to during the next business hours.
          </p>
        </div>
      </div>

    </div>
  )
}

export default Contact
