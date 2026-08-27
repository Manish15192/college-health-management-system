import { useState } from 'react';
import { DocumentArrowDownIcon, CalendarIcon, ClipboardDocumentListIcon } from '@heroicons/react/24/outline';

const Reports = () => {
  // Mock data - replace with actual data from API
  const reports = [
    {
      id: 1,
      date: '2024-03-15',
      file: 'medical_report_2024_03_15.pdf'
    },
    {
      id: 2,
      date: '2024-03-01',
      file: 'medical_report_2024_03_01.pdf'
    },
    {
      id: 3,
      date: '2024-02-15',
      file: 'medical_report_2024_02_15.pdf'
    },
    {
      id: 4,
      date: '2024-02-01',
      file: 'medical_report_2024_02_01.pdf'
    }
  ];

  const [searchTerm, setSearchTerm] = useState('');

  const filteredReports = reports.filter(report => 
    report.date.includes(searchTerm)
  );

  const handleDownload = (reportId, fileName) => {
    // TODO: Implement actual download logic
    console.log(`Downloading ${fileName} for report ${reportId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-50 to-white rounded-2xl shadow-sm border border-gray-100 p-8">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Medical Reports</h1>
                <p className="mt-2 text-base text-gray-600">Download your medical reports</p>
              </div>
              <div className="hidden sm:block">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
                  <ClipboardDocumentListIcon className="h-8 w-8 text-green-600" />
                </div>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search by date (YYYY-MM-DD)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-green-500 focus:border-green-500"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <CalendarIcon className="h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>

          {/* Reports List */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="p-4 border-b border-gray-100">
              <h2 className="text-lg font-semibold text-gray-900">Recent Reports</h2>
            </div>
            <div className="divide-y divide-gray-100">
              {filteredReports.map((report) => (
                <div
                  key={report.id}
                  className="p-4 hover:bg-gray-50 transition-colors duration-200"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                        <CalendarIcon className="h-5 w-5 text-green-600" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {new Date(report.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => handleDownload(report.id, report.file)}
                      className="inline-flex items-center px-3 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 transition-colors duration-200"
                    >
                      <DocumentArrowDownIcon className="h-4 w-4 mr-2" />
                      Download
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports; 