import { useState } from 'react';

const Reports = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [reportData, setReportData] = useState({
    familyHistory: '',
    address: '',
    historyOfTreatment: '',
    chiefComplaint: '',
    spO2: '',
    bloodPressure: '',
    temperature: '',
    pulse: '',
    followUp: '',
    medicines: [],
    externalMedicines: [],
  });

  const reports = [
    {
      id: 1,
      patient: 'Sarah Johnson',
      type: 'Blood Test',
      date: '2024-03-15',
      status: 'Completed',
      doctor: 'Dr. John Doe',
      notes: 'All parameters within normal range. No concerns.',
      pastHistory: [
        { date: '2024-02-15', type: 'Regular Checkup', notes: 'Regular health checkup' },
        { date: '2024-01-20', type: 'Blood Test', notes: 'Routine blood work' },
      ],
    },
    {
      id: 2,
      patient: 'Michael Brown',
      type: 'X-Ray',
      date: '2024-03-14',
      status: 'Pending Review',
      doctor: 'Dr. John Doe',
      notes: 'Chest X-ray shows minor inflammation. Follow-up recommended.',
      pastHistory: [
        { date: '2024-02-10', type: 'Consultation', notes: 'Fever and cold' },
      ],
    },
    {
      id: 3,
      patient: 'Emma Wilson',
      type: 'MRI Scan',
      date: '2024-03-13',
      status: 'Completed',
      doctor: 'Dr. John Doe',
      notes: 'No abnormalities detected. Patient cleared for normal activities.',
      pastHistory: [
        { date: '2024-02-28', type: 'MRI Scan', notes: 'Follow-up scan' },
        { date: '2024-01-15', type: 'Blood Test', notes: 'Routine checkup' },
      ],
    },
  ];

  const reportTypes = [
    'All Types',
    'Blood Test',
    'X-Ray',
    'MRI Scan',
    'CT Scan',
    'Ultrasound',
  ];

  const availableMedicines = [
    { id: 1, name: 'Amoxicillin', stock: 150 },
    { id: 2, name: 'Ibuprofen', stock: 200 },
    { id: 3, name: 'Omeprazole', stock: 75 },
  ];

  const handleGenerateReport = (patient) => {
    setSelectedPatient(patient);
    setIsGeneratingReport(true);
  };

  const handleAddMedicine = (medicine) => {
    setReportData(prev => ({
      ...prev,
      medicines: [...prev.medicines, {
        ...medicine,
        quantity: 1,
        dosage: {
          morning: '',
          afternoon: '',
          night: '',
          meal: '',
          duration: '',
        }
      }],
    }));
  };

  const handleAddExternalMedicine = () => {
    setReportData(prev => ({
      ...prev,
      externalMedicines: [...prev.externalMedicines, {
        name: '',
        quantity: 1,
        dosage: {
          morning: '',
          afternoon: '',
          night: '',
          meal: '',
          duration: '',
        }
      }],
    }));
  };

  const handleSubmitReport = () => {
    // TODO: Implement report submission logic
    console.log('Submitting report:', { patient: selectedPatient, ...reportData });
    setIsGeneratingReport(false);
    setSelectedPatient(null);
    setReportData({
      familyHistory: '',
      address: '',
      historyOfTreatment: '',
      chiefComplaint: '',
      spO2: '',
      bloodPressure: '',
      temperature: '',
      pulse: '',
      followUp: '',
      medicines: [],
      externalMedicines: [],
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Medical Reports</h1>
          <p className="mt-1 text-sm text-gray-600">View and manage patient reports</p>
        </div>
        <button className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2">
          <svg className="w-5 h-5 mr-2 -ml-1 inline-block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          New Report
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search reports..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            />
          </div>
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          >
            {reportTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Reports List */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Recent Reports</h2>
        </div>
        <div className="divide-y divide-gray-100">
          {reports.map((report) => (
            <div key={report.id} className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                    <span className="text-green-600 font-medium text-lg">
                      {report.patient.split(' ').map(n => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">{report.patient}</h3>
                    <p className="text-sm text-gray-500">{report.type}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {new Date(report.date).toLocaleDateString()}
                    </p>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        report.status === 'Completed'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}
                    >
                      {report.status}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleGenerateReport(report)}
                      className="px-3 py-1.5 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                    >
                      Generate Report
                    </button>
                    <button className="p-2 text-gray-400 hover:text-gray-500 rounded-lg hover:bg-gray-50">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm text-gray-600">{report.notes}</p>
                <p className="mt-2 text-sm text-gray-500">Reported by: {report.doctor}</p>
                {report.pastHistory && report.pastHistory.length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-gray-900">Past History</h4>
                    <div className="mt-2 space-y-2">
                      {report.pastHistory.map((history, index) => (
                        <div key={index} className="text-sm text-gray-600">
                          <span className="font-medium">{new Date(history.date).toLocaleDateString()}</span>
                          {' - '}
                          <span>{history.type}</span>
                          {' - '}
                          <span>{history.notes}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Generate Report Modal */}
      {isGeneratingReport && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-75 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-5xl w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="p-6 border-b border-gray-200 bg-gradient-to-r from-green-50 to-emerald-50">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">
                    Generate Medical Report
                  </h3>
                  <p className="mt-1 text-sm text-gray-600">
                    Patient: {selectedPatient?.patient}
                  </p>
                </div>
                <button
                  onClick={() => setIsGeneratingReport(false)}
                  className="p-2 text-gray-400 hover:text-gray-500 rounded-lg hover:bg-white"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-8">
              {/* Patient Information */}
              <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Patient Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Family History</label>
                    <textarea
                      value={reportData.familyHistory}
                      onChange={(e) => setReportData(prev => ({ ...prev, familyHistory: e.target.value }))}
                      className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                      rows="3"
                      placeholder="Enter family medical history..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                    <textarea
                      value={reportData.address}
                      onChange={(e) => setReportData(prev => ({ ...prev, address: e.target.value }))}
                      className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                      rows="3"
                      placeholder="Enter patient's address..."
                    />
                  </div>
                </div>
              </div>

              {/* Medical Information */}
              <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Medical Information</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">History of Treatment</label>
                    <textarea
                      value={reportData.historyOfTreatment}
                      onChange={(e) => setReportData(prev => ({ ...prev, historyOfTreatment: e.target.value }))}
                      className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                      rows="3"
                      placeholder="Enter treatment history..."
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Chief Complaint (C/O)</label>
                    <textarea
                      value={reportData.chiefComplaint}
                      onChange={(e) => setReportData(prev => ({ ...prev, chiefComplaint: e.target.value }))}
                      className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                      rows="3"
                      placeholder="Enter chief complaint..."
                    />
                  </div>
                </div>
              </div>

              {/* Vital Signs */}
              <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Vital Signs</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">SpO2 (%)</label>
                    <input
                      type="text"
                      value={reportData.spO2}
                      onChange={(e) => setReportData(prev => ({ ...prev, spO2: e.target.value }))}
                      className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                      placeholder="Enter SpO2..."
                    />
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Blood Pressure</label>
                    <input
                      type="text"
                      value={reportData.bloodPressure}
                      onChange={(e) => setReportData(prev => ({ ...prev, bloodPressure: e.target.value }))}
                      className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                      placeholder="Enter BP..."
                    />
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Temperature (°F)</label>
                    <input
                      type="text"
                      value={reportData.temperature}
                      onChange={(e) => setReportData(prev => ({ ...prev, temperature: e.target.value }))}
                      className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                      placeholder="Enter temperature..."
                    />
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">Pulse (bpm)</label>
                    <input
                      type="text"
                      value={reportData.pulse}
                      onChange={(e) => setReportData(prev => ({ ...prev, pulse: e.target.value }))}
                      className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                      placeholder="Enter pulse..."
                    />
                  </div>
                </div>
              </div>

              {/* Medicines */}
              <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Prescribed Medicines</h4>
                <div className="space-y-6">
                  {/* Stock Medicines */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h5 className="text-sm font-medium text-gray-900">Medicines from Stock</h5>
                      <select
                        onChange={(e) => {
                          const medicine = availableMedicines.find(m => m.id === parseInt(e.target.value));
                          if (medicine) handleAddMedicine(medicine);
                        }}
                        className="px-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                      >
                        <option value="">Select Medicine</option>
                        {availableMedicines.map(medicine => (
                          <option key={medicine.id} value={medicine.id}>
                            {medicine.name} (Stock: {medicine.stock})
                          </option>
                        ))}
                      </select>
                    </div>
                    {reportData.medicines.length > 0 && (
                      <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                        {reportData.medicines.map((medicine, index) => (
                          <div key={index} className="bg-white p-4 rounded-lg shadow-sm space-y-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                                </svg>
                                <span className="text-sm font-medium text-gray-900">{medicine.name}</span>
                              </div>
                              <button
                                onClick={() => setReportData(prev => ({
                                  ...prev,
                                  medicines: prev.medicines.filter((_, i) => i !== index)
                                }))}
                                className="text-red-600 hover:text-red-700 p-1 rounded-lg hover:bg-red-50 transition-colors"
                              >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                                <input
                                  type="number"
                                  min="1"
                                  value={medicine.quantity}
                                  onChange={(e) => {
                                    const newMedicines = [...reportData.medicines];
                                    newMedicines[index].quantity = parseInt(e.target.value);
                                    setReportData(prev => ({ ...prev, medicines: newMedicines }));
                                  }}
                                  className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Duration (days)</label>
                                <input
                                  type="text"
                                  value={medicine.dosage.duration}
                                  onChange={(e) => {
                                    const newMedicines = [...reportData.medicines];
                                    newMedicines[index].dosage.duration = e.target.value;
                                    setReportData(prev => ({ ...prev, medicines: newMedicines }));
                                  }}
                                  placeholder="e.g., 7 days"
                                  className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                                />
                              </div>
                            </div>
                            <div className="space-y-3">
                              <h6 className="text-sm font-medium text-gray-700">Dosage Instructions</h6>
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div>
                                  <label className="block text-sm text-gray-600 mb-1">Morning</label>
                                  <input
                                    type="text"
                                    value={medicine.dosage.morning}
                                    onChange={(e) => {
                                      const newMedicines = [...reportData.medicines];
                                      newMedicines[index].dosage.morning = e.target.value;
                                      setReportData(prev => ({ ...prev, medicines: newMedicines }));
                                    }}
                                    placeholder="e.g., 1 tablet"
                                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm text-gray-600 mb-1">Afternoon</label>
                                  <input
                                    type="text"
                                    value={medicine.dosage.afternoon}
                                    onChange={(e) => {
                                      const newMedicines = [...reportData.medicines];
                                      newMedicines[index].dosage.afternoon = e.target.value;
                                      setReportData(prev => ({ ...prev, medicines: newMedicines }));
                                    }}
                                    placeholder="e.g., 1 tablet"
                                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm text-gray-600 mb-1">Night</label>
                                  <input
                                    type="text"
                                    value={medicine.dosage.night}
                                    onChange={(e) => {
                                      const newMedicines = [...reportData.medicines];
                                      newMedicines[index].dosage.night = e.target.value;
                                      setReportData(prev => ({ ...prev, medicines: newMedicines }));
                                    }}
                                    placeholder="e.g., 1 tablet"
                                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm text-gray-600 mb-1">Meal</label>
                                  <input
                                    type="text"
                                    value={medicine.dosage.meal}
                                    onChange={(e) => {
                                      const newMedicines = [...reportData.medicines];
                                      newMedicines[index].dosage.meal = e.target.value;
                                      setReportData(prev => ({ ...prev, medicines: newMedicines }));
                                    }}
                                    placeholder="e.g., After meals"
                                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* External Medicines */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <h5 className="text-sm font-medium text-gray-900">External Medicines</h5>
                      <button
                        onClick={handleAddExternalMedicine}
                        className="inline-flex items-center px-4 py-2 text-sm font-medium text-green-600 bg-green-50 rounded-lg hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
                      >
                        <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                        </svg>
                        Add Medicine
                      </button>
                    </div>
                    {reportData.externalMedicines.length > 0 && (
                      <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                        {reportData.externalMedicines.map((medicine, index) => (
                          <div key={index} className="bg-white p-4 rounded-lg shadow-sm space-y-4">
                            <div className="flex items-center justify-between">
                              <input
                                type="text"
                                placeholder="Medicine Name"
                                value={medicine.name}
                                onChange={(e) => {
                                  const newMedicines = [...reportData.externalMedicines];
                                  newMedicines[index].name = e.target.value;
                                  setReportData(prev => ({ ...prev, externalMedicines: newMedicines }));
                                }}
                                className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                              />
                              <button
                                onClick={() => setReportData(prev => ({
                                  ...prev,
                                  externalMedicines: prev.externalMedicines.filter((_, i) => i !== index)
                                }))}
                                className="ml-4 text-red-600 hover:text-red-700 p-2 rounded-lg hover:bg-red-50 transition-colors"
                              >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
                                <input
                                  type="number"
                                  min="1"
                                  value={medicine.quantity}
                                  onChange={(e) => {
                                    const newMedicines = [...reportData.externalMedicines];
                                    newMedicines[index].quantity = parseInt(e.target.value);
                                    setReportData(prev => ({ ...prev, externalMedicines: newMedicines }));
                                  }}
                                  className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Duration (days)</label>
                                <input
                                  type="text"
                                  value={medicine.dosage.duration}
                                  onChange={(e) => {
                                    const newMedicines = [...reportData.externalMedicines];
                                    newMedicines[index].dosage.duration = e.target.value;
                                    setReportData(prev => ({ ...prev, externalMedicines: newMedicines }));
                                  }}
                                  placeholder="e.g., 7 days"
                                  className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                                />
                              </div>
                            </div>
                            <div className="space-y-3">
                              <h6 className="text-sm font-medium text-gray-700">Dosage Instructions</h6>
                              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                <div>
                                  <label className="block text-sm text-gray-600 mb-1">Morning</label>
                                  <input
                                    type="text"
                                    value={medicine.dosage.morning}
                                    onChange={(e) => {
                                      const newMedicines = [...reportData.externalMedicines];
                                      newMedicines[index].dosage.morning = e.target.value;
                                      setReportData(prev => ({ ...prev, externalMedicines: newMedicines }));
                                    }}
                                    placeholder="e.g., 1 tablet"
                                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm text-gray-600 mb-1">Afternoon</label>
                                  <input
                                    type="text"
                                    value={medicine.dosage.afternoon}
                                    onChange={(e) => {
                                      const newMedicines = [...reportData.externalMedicines];
                                      newMedicines[index].dosage.afternoon = e.target.value;
                                      setReportData(prev => ({ ...prev, externalMedicines: newMedicines }));
                                    }}
                                    placeholder="e.g., 1 tablet"
                                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm text-gray-600 mb-1">Night</label>
                                  <input
                                    type="text"
                                    value={medicine.dosage.night}
                                    onChange={(e) => {
                                      const newMedicines = [...reportData.externalMedicines];
                                      newMedicines[index].dosage.night = e.target.value;
                                      setReportData(prev => ({ ...prev, externalMedicines: newMedicines }));
                                    }}
                                    placeholder="e.g., 1 tablet"
                                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm text-gray-600 mb-1">Meal</label>
                                  <input
                                    type="text"
                                    value={medicine.dosage.meal}
                                    onChange={(e) => {
                                      const newMedicines = [...reportData.externalMedicines];
                                      newMedicines[index].dosage.meal = e.target.value;
                                      setReportData(prev => ({ ...prev, externalMedicines: newMedicines }));
                                    }}
                                    placeholder="e.g., After meals"
                                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Follow Up */}
              <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Follow Up</h4>
                <textarea
                  value={reportData.followUp}
                  onChange={(e) => setReportData(prev => ({ ...prev, followUp: e.target.value }))}
                  className="w-full rounded-lg border border-gray-200 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-colors"
                  rows="3"
                  placeholder="Enter follow-up instructions..."
                />
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-200 bg-gray-50 rounded-b-2xl">
              <div className="flex justify-end space-x-4">
                <button
                  onClick={() => setIsGeneratingReport(false)}
                  className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitReport}
                  className="px-6 py-2.5 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 transition-colors"
                >
                  Generate Report
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Reports; 