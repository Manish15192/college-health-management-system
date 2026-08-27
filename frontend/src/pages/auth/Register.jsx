import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student',
    studentType: 'regular', // 'regular', 'staff', 'worker'
    profileImage: null,
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, profileImage: file });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: Implement registration logic
    if (formData.role === 'doctor') {
      navigate('/doctor/dashboard');
    } else {
      navigate('/student/dashboard');
    }
  };

  return (
    <div className="w-full">
      <div className="text-center mb-6">
        <h2 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-700 font-poppins tracking-tight">
          Create Account
        </h2>
        <p className="mt-1 text-gray-600 font-poppins text-sm">Join our healthcare portal</p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg p-6 backdrop-blur-lg bg-opacity-95 border border-gray-100">
        <form className="space-y-5" onSubmit={handleSubmit}>
          {/* Role Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 font-poppins mb-2">
              I am a
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'student' })}
                className={`${
                  formData.role === 'student'
                    ? 'bg-green-600 text-white shadow-sm'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                } border border-green-600 rounded-lg py-2.5 px-4 text-sm font-medium font-poppins transition-all duration-200 hover:shadow-sm`}
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, role: 'doctor' })}
                className={`${
                  formData.role === 'doctor'
                    ? 'bg-green-600 text-white shadow-sm'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                } border border-green-600 rounded-lg py-2.5 px-4 text-sm font-medium font-poppins transition-all duration-200 hover:shadow-sm`}
              >
                Doctor
              </button>
            </div>
          </div>

          {/* Student Type Selection */}
          {formData.role === 'student' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 font-poppins mb-2">
                I am a
              </label>
              <div className="grid grid-cols-3 gap-3">
                {['regular', 'staff', 'worker'].map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFormData({ ...formData, studentType: type })}
                    className={`${
                      formData.studentType === type
                        ? 'bg-green-600 text-white shadow-sm'
                        : 'bg-white text-gray-700 hover:bg-gray-50'
                    } border border-green-600 rounded-lg py-2.5 px-4 text-sm font-medium font-poppins transition-all duration-200 hover:shadow-sm capitalize`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Profile Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 font-poppins mb-2">
              Profile Picture
            </label>
            <div className="flex items-center space-x-4">
              <div className="shrink-0">
                <div className="relative">
                  <div className="h-20 w-20 rounded-full border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
                    {formData.profileImage ? (
                      <img
                        src={URL.createObjectURL(formData.profileImage)}
                        alt="Profile preview"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full bg-green-50 flex items-center justify-center">
                        <svg
                          className="h-6 w-6 text-gray-400"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                          />
                        </svg>
                      </div>
                    )}
                  </div>
                  <label
                    htmlFor="profile-image"
                    className="absolute bottom-0 right-0 bg-green-600 text-white p-1 rounded-full cursor-pointer hover:shadow-md transition-all duration-200 transform hover:scale-110"
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                      />
                    </svg>
                  </label>
                  <input
                    id="profile-image"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageChange}
                  />
                </div>
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-500 font-poppins">
                  Upload a profile picture. This will be visible to other users.
                  <br />
                  Recommended size: 400x400 pixels
                </p>
              </div>
            </div>
          </div>

          {/* Form Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 font-poppins mb-1.5">
                Full Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-green-500 focus:ring-1 focus:ring-green-200 transition-all duration-200 font-poppins text-sm hover:border-green-300"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 font-poppins mb-1.5">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-green-500 focus:ring-1 focus:ring-green-200 transition-all duration-200 font-poppins text-sm hover:border-green-300"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 font-poppins mb-1.5">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-green-500 focus:ring-1 focus:ring-green-200 transition-all duration-200 font-poppins text-sm hover:border-green-300"
                placeholder="Create a password"
              />
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 font-poppins mb-1.5">
                Confirm Password
              </label>
              <input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 focus:border-green-500 focus:ring-1 focus:ring-green-200 transition-all duration-200 font-poppins text-sm hover:border-green-300"
                placeholder="Confirm your password"
              />
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="flex items-center">
            <input
              id="terms"
              name="terms"
              type="checkbox"
              required
              className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
            />
            <label htmlFor="terms" className="ml-2 block text-sm text-gray-900 font-poppins">
              I agree to the{' '}
              <a href="#" className="text-green-600 hover:text-green-500 font-medium">
                Terms and Conditions
              </a>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2.5 px-4 rounded-lg font-medium font-poppins text-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Create Account
          </button>
        </form>

        {/* Login Link */}
        <div className="mt-5">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white text-gray-500 font-poppins text-sm">
                Already have an account?
              </span>
            </div>
          </div>

          <button
            onClick={() => navigate('/login')}
            className="mt-4 w-full border border-green-600 text-green-600 py-2.5 px-4 rounded-lg font-medium font-poppins text-sm hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-all duration-200 hover:shadow-sm"
          >
            Sign in
          </button>
        </div>
      </div>
    </div>
  );
};

export default Register; 