import React from 'react';
import { CheckCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import { getPatients, getMedications } from '../api';

const Dashboard = () => {
  const [patient, setPatient] = useState(null);
  const [medications, setMedications] = useState([]);

  useEffect(() => {
    getPatients()
      .then(res => {
        if (res.data.length > 0) {
          setPatient(res.data[0]);
        }
      })
      .catch(err => console.error(err));

    getMedications()
      .then(res => setMedications(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="p-6">
      {/* Patient Card */}
      <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Patient Overview</h2>
        <p className="text-gray-600">
          {patient ? `${patient.name}, ${patient.age} years old` : 'Loading...'}
        </p>
      </div>

      {/* Alert Banner */}
      <div className="bg-green-100 border-l-4 border-green-500 p-4 mb-6 flex items-center gap-3">
        <CheckCircle className="text-green-600" size={24} />
        <div>
          <p className="font-semibold text-green-800">All Good!</p>
          <p className="text-green-700">Your vitals are normal today</p>
        </div>
      </div>

      {/* Medications Summary */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg font-semibold mb-4">Today's Medications</h3>
        <p className="text-gray-600">
          {medications.length} medications taken
        </p>
        <div className="mt-4 h-2 bg-gray-200 rounded-full">
          <div 
            className="h-full bg-green-500 rounded-full" 
            style={{ width: medications.length > 0 ? '100%' : '0%' }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
