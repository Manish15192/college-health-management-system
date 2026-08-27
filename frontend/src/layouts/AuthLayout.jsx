import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-green-700 font-poppins mb-3 tracking-tight">
            Health Portal
          </h1>
          <p className="text-xl text-gray-600 font-poppins">
            IITRAM Health Center
          </p>
        </div>
        <div className="max-w-2xl mx-auto">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AuthLayout; 