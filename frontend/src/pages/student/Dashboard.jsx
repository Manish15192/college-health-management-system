import { useState } from 'react';
import {
  CalendarIcon,
  DocumentTextIcon,
} from '@heroicons/react/24/outline';

const StudentDashboard = () => {
  const upcomingAppointments = [
    {
      id: 1,
      type: 'Regular Checkup',
      date: '2024-03-21',
      time: '10:00 AM',
      status: 'Confirmed',
    },
    {
      id: 2,
      type: 'Follow-up',
      date: '2024-03-25',
      time: '2:30 PM',
      status: 'Pending',
    },
  ];

  const recentReports = [
    {
      id: 1,
      date: '2024-03-15',
      type: 'General Checkup',
      status: 'Completed',
      summary: 'All parameters within normal range. No concerns.',
    },
    {
      id: 2,
      date: '2024-03-01',
      type: 'Emergency',
      status: 'Completed',
      summary: 'Treatment completed successfully. Follow-up recommended.',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-50 to-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="flex items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Welcome back, John!</h1>
            <p className="mt-1 text-sm text-gray-600">View your health center appointments and reports.</p>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Upcoming Appointments */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
          <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-green-50 to-white">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Upcoming Appointments</h2>
              <span className="text-sm text-gray-500">{upcomingAppointments.length} appointments</span>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {upcomingAppointments.map((appointment) => (
              <div
                key={appointment.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
              >
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                      <CalendarIcon className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {appointment.type}
                    </p>
                    <p className="text-sm text-gray-500">
                      {new Date(appointment.date).toLocaleDateString()} at {appointment.time}
                    </p>
                  </div>
                </div>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    appointment.status === 'Confirmed'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}
                >
                  {appointment.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Reports */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200">
          <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-green-50 to-white">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Recent Reports</h2>
              <span className="text-sm text-gray-500">{recentReports.length} reports</span>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {recentReports.map((report) => (
              <div
                key={report.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-200"
              >
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                      <DocumentTextIcon className="h-6 w-6 text-green-600" />
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">
                      {report.type}
                    </p>
                    <p className="text-sm text-gray-500">
                      Date: {new Date(report.date).toLocaleDateString()}
                    </p>
                    <p className="mt-1 text-sm text-gray-600">{report.summary}</p>
                  </div>
                </div>
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                  {report.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard; 