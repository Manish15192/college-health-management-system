import { Link } from 'react-router-dom';
import { UserIcon, UserGroupIcon } from '@heroicons/react/24/outline';

const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
            Welcome to Health Portal
          </h2>
          <p className="mt-2 text-center text-sm text-gray-600">
            Choose your login type
          </p>
        </div>
        
        <div className="mt-8 space-y-4">
          <Link
            to="/student/login"
            className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500"
          >
            <UserIcon className="h-5 w-5 mr-2" />
            Student Login
          </Link>
          
          <Link
            to="/doctor/login"
            className="group relative w-full flex justify-center py-4 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
          >
            <UserGroupIcon className="h-5 w-5 mr-2" />
            Doctor Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Landing; 