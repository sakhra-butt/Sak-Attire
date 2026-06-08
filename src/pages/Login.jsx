import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    // Basic validation
    if (!email || !password) {
      setError('Please fill in all fields')
      setLoading(false)
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address')
      setLoading(false)
      return
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters')
      setLoading(false)
      return
    }

    try {
      // Simulated login - replace with actual API call
      setTimeout(() => {
        console.log('Login attempt:', { email, password })
        // After successful login, navigate to home or dashboard
        navigate('/')
        setLoading(false)
      }, 1000)
    } catch (err) {
      setError('Login failed. Please try again.')
      setLoading(false)
    }
  }

  return (
    <div className='min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12'>
      <div className='w-full max-w-md'>
        
        {/* Header */}
        <div className='text-center mb-8'>
          <h1 className='text-3xl font-bold text-gray-900 mb-2'>Welcome Back</h1>
          <p className='text-gray-600'>Sign in to your Forever account</p>
        </div>

        {/* Login Card */}
        <div className='bg-white rounded-lg shadow-lg border border-gray-200 p-8'>
          
          <form onSubmit={handleSubmit} className='space-y-6'>

            {/* Error Message */}
            {error && (
              <div className='p-4 bg-red-50 border border-red-200 rounded-lg'>
                <p className='text-red-800 text-sm font-semibold'>⚠️ {error}</p>
              </div>
            )}

            {/* Email Field */}
            <div>
              <label htmlFor='email' className='block text-sm font-semibold text-gray-900 mb-2'>
                Email Address
              </label>
              <input
                id='email'
                type='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder='you@example.com'
                className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition'
              />
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor='password' className='block text-sm font-semibold text-gray-900 mb-2'>
                Password
              </label>
              <div className='relative'>
                <input
                  id='password'
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder='Enter your password'
                  className='w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100 transition'
                />
                <button
                  type='button'
                  onClick={() => setShowPassword(!showPassword)}
                  className='absolute right-3 top-3 text-gray-500 hover:text-gray-700 text-xl'
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className='flex items-center justify-between'>
              <label className='flex items-center gap-2 cursor-pointer'>
                <input
                  type='checkbox'
                  className='w-4 h-4 rounded border-gray-300'
                />
                <span className='text-sm text-gray-600'>Remember me</span>
              </label>
              <Link to='/forgot-password' className='text-sm text-blue-600 hover:text-blue-700'>
                Forgot password?
              </Link>
            </div>

            {/* Login Button */}
            <button
              type='submit'
              disabled={loading}
              className='w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition duration-200'
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>

          </form>

          {/* Divider */}
          <div className='my-6 flex items-center gap-4'>
            <div className='flex-1 h-px bg-gray-200'></div>
            <span className='text-sm text-gray-500'>OR</span>
            <div className='flex-1 h-px bg-gray-200'></div>
          </div>

          {/* Social Login */}
          <div className='space-y-3'>
            <button className='w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition'>
              <span className='text-xl'>f</span>
              <span className='text-sm font-semibold text-gray-700'>Continue with Facebook</span>
            </button>
            <button className='w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition'>
              <span className='text-xl'>G</span>
              <span className='text-sm font-semibold text-gray-700'>Continue with Google</span>
            </button>
          </div>

        </div>

        {/* Sign Up Link */}
        <div className='text-center mt-8'>
          <p className='text-gray-600'>
            Don't have an account?{' '}
            <Link to='/register' className='text-blue-600 hover:text-blue-700 font-semibold'>
              Sign up here
            </Link>
          </p>
        </div>

        {/* Security Info */}
        <div className='text-center mt-6 text-xs text-gray-500'>
          <p>🔒 Your login is secure and encrypted</p>
        </div>

      </div>
    </div>
  )
}

export default Login
