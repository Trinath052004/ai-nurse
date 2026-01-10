import React, { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import { getMedications } from '../api';

const Medications = () => {
  const [medications, setMedications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMedications()
      .then(res => {
        setMedications(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const takenCount = medications.filter(m => m.is_sent || m.taken).length;

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Medications</h2>
      
      {loading ? (
        <p className="text-gray-600">Loading...</p>
      ) : medications.length === 0 ? (
        <p className="text-gray-600">No medications found.</p>
      ) : (
        <>
          <div className="mb-4 bg-blue-50 p-3 rounded-lg">
            <p className="text-blue-800 font-medium">
              {takenCount} of {medications.length} medications taken today
            </p>
          </div>
          
          <div className="space-y-4">
            {medications.map((med, idx) => (
              <div 
                key={med.id || idx} 
                className="bg-white rounded-xl shadow-sm p-4 flex items-center justify-between"
              >
                <div>
                  <h3 className="font-semibold text-lg">{med.drug_name}</h3>
                  <p className="text-gray-500">{med.dosage} • {med.time_to_take}</p>
                </div>
                <button 
                  className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    med.is_sent || med.taken 
                      ? 'bg-green-100 text-green-600' 
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  <Check size={20} />
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Medications;



