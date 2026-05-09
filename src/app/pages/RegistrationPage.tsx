import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { Code2, User, Mail, Lock, MapPin, GraduationCap, Code } from 'lucide-react';

export function RegistrationPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    country: '',
    university: '',
    language: 'cpp',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      // Simulate registration
      setTimeout(() => {
        navigate('/dashboard');
      }, 500);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1E56A0] to-[#4C84C3] flex items-center justify-center p-4">
      <div className="bg-card rounded-lg shadow-2xl max-w-md w-full p-8">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Code2 className="h-10 w-10 text-[#1E56A0]" aria-hidden="true" />
            <span className="text-2xl font-bold text-[#1E56A0]">CodeArena</span>
          </div>
          <p className="text-muted-foreground">Join the competitive programming community</p>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <div
            className={`h-2 w-20 rounded-full ${
              step >= 1 ? 'bg-[#1E56A0]' : 'bg-muted'
            }`}
            aria-label="Step 1"
          ></div>
          <div
            className={`h-2 w-20 rounded-full ${
              step >= 2 ? 'bg-[#1E56A0]' : 'bg-muted'
            }`}
            aria-label="Step 2"
          ></div>
        </div>

        <form onSubmit={handleSubmit}>
          {step === 1 ? (
            <>
              <h2 className="text-2xl font-bold mb-6">Create Account</h2>

              {/* Username */}
              <div className="mb-4">
                <label htmlFor="username" className="block mb-2 font-medium">
                  Username
                </label>
                <div className="relative">
                  <User
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    id="username"
                    name="username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Enter username"
                    aria-required="true"
                  />
                </div>
              </div>

              {/* Email */}
              <div className="mb-4">
                <label htmlFor="email" className="block mb-2 font-medium">
                  Email
                </label>
                <div className="relative">
                  <Mail
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="your.email@example.com"
                    aria-required="true"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="mb-4">
                <label htmlFor="password" className="block mb-2 font-medium">
                  Password
                </label>
                <div className="relative">
                  <Lock
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    type="password"
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Create a password"
                    aria-required="true"
                  />
                </div>
              </div>

              {/* Confirm Password */}
              <div className="mb-6">
                <label htmlFor="confirmPassword" className="block mb-2 font-medium">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    type="password"
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Confirm your password"
                    aria-required="true"
                  />
                </div>
              </div>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold mb-6">Personal Details</h2>

              {/* Country */}
              <div className="mb-4">
                <label htmlFor="country" className="block mb-2 font-medium">
                  Country
                </label>
                <div className="relative">
                  <MapPin
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Your country"
                    aria-required="true"
                  />
                </div>
              </div>

              {/* University */}
              <div className="mb-4">
                <label htmlFor="university" className="block mb-2 font-medium">
                  University/Institution
                </label>
                <div className="relative">
                  <GraduationCap
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    id="university"
                    name="university"
                    value={formData.university}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
                    placeholder="Your university or institution"
                    aria-required="true"
                  />
                </div>
              </div>

              {/* Preferred Language */}
              <div className="mb-6">
                <label htmlFor="language" className="block mb-2 font-medium">
                  Preferred Programming Language
                </label>
                <div className="relative">
                  <Code
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none"
                    aria-hidden="true"
                  />
                  <select
                    id="language"
                    name="language"
                    value={formData.language}
                    onChange={handleChange}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-background border border-input rounded-md focus:outline-none focus:ring-2 focus:ring-ring appearance-none cursor-pointer"
                    aria-required="true"
                  >
                    <option value="cpp">C++</option>
                    <option value="python">Python</option>
                    <option value="java">Java</option>
                    <option value="javascript">JavaScript</option>
                  </select>
                </div>
              </div>
            </>
          )}

          {/* Terms */}
          {step === 1 && (
            <div className="mb-6">
              <label className="flex items-start gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  className="mt-1 w-4 h-4 text-[#1E56A0] border-gray-300 rounded focus:ring-[#1E56A0]"
                  aria-required="true"
                />
                <span className="text-sm text-muted-foreground">
                  I agree to the{' '}
                  <a href="#" className="text-[#1E56A0] hover:underline">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="#" className="text-[#1E56A0] hover:underline">
                    Privacy Policy
                  </a>
                </span>
              </label>
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-3">
            {step === 2 && (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="flex-1 py-3 border border-border rounded-md hover:bg-muted transition-colors"
              >
                Back
              </button>
            )}
            <button
              type="submit"
              className="flex-1 py-3 bg-[#FF6B6B] text-white rounded-md hover:bg-[#FF6B6B]/90 transition-colors font-medium"
            >
              {step === 1 ? 'Next' : 'Create Account'}
            </button>
          </div>
        </form>

        {/* Login Link */}
        <div className="mt-6 text-center text-sm">
          <span className="text-muted-foreground">Already have an account? </span>
          <Link to="/login" className="text-[#1E56A0] hover:underline font-medium">
            Sign in
          </Link>
        </div>
      </div>
    </div>
  );
}
