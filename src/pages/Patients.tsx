import React, { useState, useEffect } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '../firebase';

type Patient = {
  id: string;
  name: string;
  age: string;
  gender: string;
  lastVisit: string;
  status: string;
};

const Patients = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const q = query(collection(db, 'patients'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const pData: Patient[] = [];
      snapshot.forEach((doc) => {
        pData.push({ id: doc.id, ...doc.data() } as Patient);
      });
      setPatients(pData);
    });
    return () => unsubscribe();
  }, []);

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <main className="pt-24 min-h-screen px-page-margin pb-24 md:pb-12 max-w-[1600px] mx-auto md:pl-80">
      <div className="mb-section-gap flex justify-between items-end flex-wrap gap-6 pt-4">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-background mb-1">Patients</h2>
          <p className="font-body-main text-body-main text-secondary/80">Manage and view all registered patients.</p>
        </div>
        <div className="flex gap-4">
          <button className="flex items-center gap-2 px-5 py-2.5 rounded-md bg-app-green text-white font-button-label text-button-label hover:bg-app-green/90 transition-colors active:scale-95 shadow-sm">
            <span className="material-symbols-outlined text-[20px]">person_add</span>
            New Patient
          </button>
        </div>
      </div>
      
      <div className="bg-surface-container-lowest border border-surface-variant/60 shadow-sm rounded-md overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-surface-variant/60 flex flex-wrap justify-between items-center gap-4 bg-surface-container-low/30">
          <div className="relative w-full max-w-sm">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary text-[18px]">search</span>
            <input 
              className="w-full pl-9 pr-4 py-2 bg-surface-container-lowest border border-surface-variant/60 rounded-md focus:ring-1 focus:ring-primary focus:border-primary text-body-main font-body-main placeholder:text-secondary/70 outline-none transition-all shadow-sm" 
              placeholder="Search by name or ID..." 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 border border-surface-variant/60 rounded-md text-body-main text-on-background hover:bg-surface-container-low transition-colors bg-white">
              <span className="material-symbols-outlined text-[18px]">filter_list</span>
              Filters
            </button>
          </div>
        </div>
        
        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-surface-variant/60 bg-surface-container-low/50">
                <th className="px-6 py-4 font-label-caps text-label-caps text-secondary uppercase tracking-wider">Patient ID</th>
                <th className="px-6 py-4 font-label-caps text-label-caps text-secondary uppercase tracking-wider">Name</th>
                <th className="px-6 py-4 font-label-caps text-label-caps text-secondary uppercase tracking-wider">Age/Gender</th>
                <th className="px-6 py-4 font-label-caps text-label-caps text-secondary uppercase tracking-wider">Last Visit</th>
                <th className="px-6 py-4 font-label-caps text-label-caps text-secondary uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 font-label-caps text-label-caps text-secondary uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-variant/40">
              {filteredPatients.length > 0 ? filteredPatients.map((patient) => (
                <tr key={patient.id} className="hover:bg-surface-container-low/30 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-body-main text-body-main text-secondary font-medium">{patient.id.substring(0, 8)}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-surface-variant/50 flex items-center justify-center text-secondary font-medium text-[12px]">
                        {patient.name.split(' ').map(n => n[0]).join('').substring(0, 2)}
                      </div>
                      <span className="font-body-main text-body-main text-on-background font-medium">{patient.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-body-main text-body-main text-secondary/90">{patient.age || '--'} / {patient.gender || '--'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-body-main text-body-main text-secondary/90">{patient.lastVisit || '--'}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full font-label-caps text-[10px] uppercase tracking-wider ${
                      patient.status === 'Active' ? 'bg-tertiary-fixed/40 text-on-tertiary-fixed' : 'bg-surface-variant/60 text-secondary'
                    }`}>
                      {patient.status || 'Active'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="text-secondary hover:text-primary transition-colors p-1 rounded-full hover:bg-surface-container-high">
                      <span className="material-symbols-outlined text-[20px]">more_vert</span>
                    </button>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-secondary font-body-main">
                    No patients found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
};

export default Patients;
