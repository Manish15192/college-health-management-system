import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CalendarIcon, ClockIcon, DocumentTextIcon, UserCircleIcon } from '@heroicons/react/24/outline';

const BookAppointment = () => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
  ];

  const onSubmit = (data) => {
    // TODO: Implement appointment booking logic
    console.log('Appointment data:', {
      ...data,
      date: selectedDate,
      time: selectedTime,
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Header Section */}
          <div className="bg-gradient-to-r from-green-50 to-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Book an Appointment</h1>
                <p className="mt-2 text-base text-gray-600">Schedule your visit to the health center</p>
              </div>
              <div className="hidden sm:block">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                  <UserCircleIcon className="h-8 w-8 text-green-600" />
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column - Health Center Info */}
            <div className="lg:col-span-1 space-y-6">
              {/* Health Center Card */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                      <DocumentTextIcon className="h-8 w-8 text-green-600" />
                    </div>
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-gray-900">College Health Center</h2>
                    <p className="text-sm text-gray-500">General Medicine</p>
                  </div>
                </div>
              </div>

              {/* Important Information */}
              <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Important Information</h3>
                <ul className="space-y-3">
                  <li className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-green-600 text-sm">1</span>
                    </span>
                    <span className="text-sm text-gray-600">Please arrive 10 minutes before your appointment time</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-green-600 text-sm">2</span>
                    </span>
                    <span className="text-sm text-gray-600">Bring your student ID card</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-green-600 text-sm">3</span>
                    </span>
                    <span className="text-sm text-gray-600">Emergency cases will be given priority</span>
                  </li>
                  <li className="flex items-start space-x-3">
                    <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
                      <span className="text-green-600 text-sm">4</span>
                    </span>
                    <span className="text-sm text-gray-600">For urgent care, please visit the health center directly</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Column - Appointment Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-6">
                {/* Date Selection */}
                <div>
                  <label htmlFor="date" className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center space-x-2">
                      <CalendarIcon className="h-5 w-5 text-green-600" />
                      <span>Select Date</span>
                    </div>
                  </label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 transition-colors duration-200"
                  />
                </div>

                {/* Time Selection */}
                <div>
                  <label htmlFor="time" className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center space-x-2">
                      <ClockIcon className="h-5 w-5 text-green-600" />
                      <span>Select Time</span>
                    </div>
                  </label>
                  <select
                    value={selectedTime}
                    onChange={(e) => setSelectedTime(e.target.value)}
                    className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 transition-colors duration-200"
                  >
                    <option value="">Select a time slot</option>
                    {timeSlots.map((time) => (
                      <option key={time} value={time}>
                        {time}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Reason for Visit */}
                <div>
                  <label htmlFor="reason" className="block text-sm font-medium text-gray-700 mb-2">
                    <div className="flex items-center space-x-2">
                      <DocumentTextIcon className="h-5 w-5 text-green-600" />
                      <span>Reason for Visit</span>
                    </div>
                  </label>
                  <textarea
                    {...register('reason', { required: 'Please provide a reason for visit' })}
                    rows={4}
                    className="mt-1 block w-full rounded-lg border-gray-300 shadow-sm focus:border-green-500 focus:ring-green-500 transition-colors duration-200"
                    placeholder="Please describe your symptoms or reason for visit"
                  />
                  {errors.reason && (
                    <p className="mt-1 text-sm text-red-600">{errors.reason.message}</p>
                  )}
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-base font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200"
                  >
                    Book Appointment
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookAppointment; 