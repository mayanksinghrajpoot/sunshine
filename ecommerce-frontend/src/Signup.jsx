import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function Signup() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      // 1. Register the user
      await axios.post('http://127.0.0.1:8000/auth/register', {
        full_name: fullName,
        email: email,
        password: password
      });
      
      // 2. Automatically log them in after registration
      const response = await axios.post('http://127.0.0.1:8000/auth/login', {
        email: email,
        password: password
      });
      
      localStorage.setItem('token', response.data.access_token);
      navigate('/products');
    } catch (err) {
      let errorMessage = 'Signup failed. Please try again.';
      if (err.response?.data?.detail) {
        if (typeof err.response.data.detail === 'string') {
          errorMessage = err.response.data.detail;
        } else if (Array.isArray(err.response.data.detail)) {
          errorMessage = err.response.data.detail[0]?.msg || errorMessage;
        }
      }
      setError(errorMessage);
    }
  };

  return (
    <div className="flex items-center justify-center p-md md:p-margin-desktop h-screen w-full bg-background text-on-surface">
      <main className="w-full max-w-[400px]">
        {/* Signup Card */}
        <div className="bg-surface-container-lowest rounded-xl shadow-sm border border-outline-variant/30 p-xl flex flex-col items-center">
          
          {/* Header */}
          <div className="text-center w-full mb-xl mt-lg">
            <h1 className="font-headline-lg text-headline-lg md:hidden">Create Account</h1>
            <h1 className="font-headline-xl text-headline-xl hidden md:block">Create Account</h1>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-sm">Join AdminPanel</p>
          </div>
          
          {/* Form */}
          <form className="w-full flex flex-col gap-lg" onSubmit={handleSignup}>
            
            {error && (
              <div className="bg-error-container text-on-error-container p-sm rounded-DEFAULT text-body-sm text-center">
                {error}
              </div>
            )}

            {/* Name Field */}
            <div className="flex flex-col gap-xs">
              <label className="font-label-md text-label-md text-on-surface" htmlFor="fullName">Full Name</label>
              <input 
                className="w-full px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-body-md text-body-md text-on-surface transition-colors" 
                id="fullName" 
                name="fullName" 
                placeholder="Jane Doe" 
                required 
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </div>

            {/* Email Field */}
            <div className="flex flex-col gap-xs">
              <label className="font-label-md text-label-md text-on-surface" htmlFor="email">Email</label>
              <input 
                className="w-full px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-body-md text-body-md text-on-surface transition-colors" 
                id="email" 
                name="email" 
                placeholder="admin@store.com" 
                required 
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            
            {/* Password Field */}
            <div className="flex flex-col gap-xs">
              <label className="font-label-md text-label-md text-on-surface" htmlFor="password">Password</label>
              <input 
                className="w-full px-md py-sm bg-surface-container-lowest border border-outline-variant rounded-DEFAULT focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary font-body-md text-body-md text-on-surface transition-colors" 
                id="password" 
                name="password" 
                placeholder="••••••••" 
                required 
                type="password"
                minLength="8"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            
            {/* Actions */}
            <div className="flex flex-col items-center gap-md mt-sm">
              <button 
                className="w-full bg-primary-container text-on-primary py-sm px-md rounded-DEFAULT font-label-md text-label-md hover:opacity-90 active:opacity-100 active:scale-[0.98] transition-all flex items-center justify-center gap-sm cursor-pointer" 
                type="submit"
              >
                Sign up
              </button>
              <div className="font-body-sm text-body-sm text-on-surface-variant">
                Already have an account?{' '}
                <Link to="/login" className="font-label-sm text-label-sm text-primary hover:text-on-primary-fixed-variant transition-colors">
                  Sign in
                </Link>
              </div>
            </div>
          </form>
        </div>
        
        {/* Footer */}
        <div className="mt-lg text-center">
          <p className="font-body-sm text-body-sm text-on-surface-variant">© 2024 AdminStore. All rights reserved.</p>
        </div>
      </main>
    </div>
  );
}
