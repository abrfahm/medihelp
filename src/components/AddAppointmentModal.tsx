import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

type Step = 'choice' | 'new-patient' | 'old-patient' | 'success';

interface AddAppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AddAppointmentModal: React.FC<AddAppointmentModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<Step>('choice');
  const { addAppointment } = useAppContext();
  
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [reason, setReason] = useState('General Checkup');
  
  // Vitals & Additional info
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('Male');
  const [contact, setContact] = useState('');
  const [weight, setWeight] = useState('');
  const [bp, setBp] = useState('');
  const [pulse, setPulse] = useState('');
  const [temp, setTemp] = useState('');
  const [pastHistory, setPastHistory] = useState('');

  const now = new Date();
  const defaultTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
  
  // Appointment Date & Time
  const [appointmentDate, setAppointmentDate] = useState(new Date().toISOString().split('T')[0]);
  const [appointmentTime, setAppointmentTime] = useState(defaultTime);

  if (!isOpen) return null;

  const handleClose = () => {
    setStep('choice');
    setFirstName('');
    setLastName('');
    setReason('General Checkup');
    setAge('');
    setGender('Male');
    setContact('');
    setWeight('');
    setBp('');
    setPulse('');
    setTemp('');
    setPastHistory('');
    setAppointmentDate(new Date().toISOString().split('T')[0]);
    setAppointmentTime(defaultTime);
    onClose();
  };

  const handleSave = async () => {
    const fullName = firstName && lastName ? `${firstName} ${lastName}` : 'Unknown Patient';
    const initials = (firstName.charAt(0) + lastName.charAt(0)).toUpperCase() || 'UN';
    
    if (step === 'new-patient') {
      try {
        await addDoc(collection(db, 'patients'), {
          name: fullName,
          age,
          gender,
          contact,
          weight,
          bp,
          pulse,
          temp,
          pastMedicalHistory: pastHistory,
          lastVisit: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
          status: 'Active',
          createdAt: serverTimestamp()
        });
      } catch (err) {
        console.error("Error adding patient: ", err);
      }
    }

    try {
      // Parse the time correctly to get an AM/PM formatted string
      const dateObj = new Date(`${appointmentDate}T${appointmentTime}`);
      const formattedTime = dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      await addAppointment({
        patientName: fullName,
        initials,
        time: formattedTime,
        date: appointmentDate,
        status: 'In Queue',
        reason: reason,
        waitTime: '0 min',
        category: 'waiting'
      });
      
      setStep('success');
    } catch (err: any) {
      console.error("Error scheduling appointment: ", err);
      alert(`Failed to save appointment: ${err.message || 'Unknown error'}`);
    }
  };

  const renderDateTimeInputs = () => (
    <div className="mt-6 pt-6 border-t border-surface-variant/60">
      <h4 className="font-body-main font-medium text-on-background mb-3">Schedule Information</h4>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block font-label-muted text-label-muted text-secondary mb-1">Date</label>
          <input 
            type="date" 
            value={appointmentDate} 
            onChange={e => setAppointmentDate(e.target.value)} 
            className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" 
          />
        </div>
        <div>
          <label className="block font-label-muted text-label-muted text-secondary mb-1">Time</label>
          <input 
            type="time" 
            value={appointmentTime} 
            onChange={e => setAppointmentTime(e.target.value)} 
            className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" 
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-on-background/50 backdrop-blur-sm">
      <div className="bg-surface-container-lowest w-full max-w-2xl rounded-xl shadow-lg border border-surface-variant/60 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-surface-variant/60">
          <h3 className="font-screen-title text-screen-title text-on-background">
            {step === 'choice' && 'Add Appointment'}
            {step === 'new-patient' && 'New Patient Registration & Vitals'}
            {step === 'old-patient' && 'Select Existing Patient'}
            {step === 'success' && 'Appointment Scheduled'}
          </h3>
          <button onClick={handleClose} className="text-secondary hover:text-on-background transition-colors">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          {step === 'choice' && (
            <div className="flex flex-col gap-4">
              <p className="font-body-main text-body-main text-secondary mb-2">
                Is this a new patient or an existing one?
              </p>
              <button 
                onClick={() => setStep('new-patient')}
                className="w-full flex items-center justify-between p-4 rounded-lg border border-surface-variant/60 hover:bg-surface-container-low transition-colors text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-surface-variant flex items-center justify-center rounded-full text-on-background">
                    <span className="material-symbols-outlined">person_add</span>
                  </div>
                  <div>
                    <div className="font-body-main text-body-main font-medium text-on-background">New Patient</div>
                    <div className="font-label-muted text-label-muted text-secondary">Register, take vitals, and schedule</div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-secondary">chevron_right</span>
              </button>

              <button 
                onClick={() => setStep('old-patient')}
                className="w-full flex items-center justify-between p-4 rounded-lg border border-surface-variant/60 hover:bg-surface-container-low transition-colors text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-surface-variant flex items-center justify-center rounded-full text-on-background">
                    <span className="material-symbols-outlined">manage_search</span>
                  </div>
                  <div>
                    <div className="font-body-main text-body-main font-medium text-on-background">Existing Patient</div>
                    <div className="font-label-muted text-label-muted text-secondary">Search records</div>
                  </div>
                </div>
                <span className="material-symbols-outlined text-secondary">chevron_right</span>
              </button>
            </div>
          )}

          {step === 'new-patient' && (
            <div className="flex flex-col gap-6">
              <div>
                <h4 className="font-body-main font-medium text-on-background mb-3">Basic Information</h4>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div>
                    <label className="block font-label-muted text-label-muted text-secondary mb-1">First Name</label>
                    <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)} className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" placeholder="John" />
                  </div>
                  <div>
                    <label className="block font-label-muted text-label-muted text-secondary mb-1">Last Name</label>
                    <input type="text" value={lastName} onChange={e => setLastName(e.target.value)} className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" placeholder="Doe" />
                  </div>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <label className="block font-label-muted text-label-muted text-secondary mb-1">Age</label>
                    <input type="number" value={age} onChange={e => setAge(e.target.value)} className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" placeholder="30" />
                  </div>
                  <div>
                    <label className="block font-label-muted text-label-muted text-secondary mb-1">Gender</label>
                    <select value={gender} onChange={e => setGender(e.target.value)} className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline">
                      <option>Male</option>
                      <option>Female</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block font-label-muted text-label-muted text-secondary mb-1">Contact Number</label>
                    <input type="text" value={contact} onChange={e => setContact(e.target.value)} className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" placeholder="+880 1711-000000" />
                  </div>
                </div>
              </div>

              <hr className="border-surface-variant/60" />

              <div>
                <h4 className="font-body-main font-medium text-on-background mb-3">Vitals & Assessment</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <label className="block font-label-muted text-label-muted text-secondary mb-1">Weight (kg)</label>
                    <input type="number" value={weight} onChange={e => setWeight(e.target.value)} className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" placeholder="70" />
                  </div>
                  <div>
                    <label className="block font-label-muted text-label-muted text-secondary mb-1">BP (mmHg)</label>
                    <input type="text" value={bp} onChange={e => setBp(e.target.value)} className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" placeholder="120/80" />
                  </div>
                  <div>
                    <label className="block font-label-muted text-label-muted text-secondary mb-1">Pulse (bpm)</label>
                    <input type="number" value={pulse} onChange={e => setPulse(e.target.value)} className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" placeholder="72" />
                  </div>
                  <div>
                    <label className="block font-label-muted text-label-muted text-secondary mb-1">Temp (°F)</label>
                    <input type="number" step="0.1" value={temp} onChange={e => setTemp(e.target.value)} className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" placeholder="98.6" />
                  </div>
                </div>
                <div className="mb-4">
                  <label className="block font-label-muted text-label-muted text-secondary mb-1">Chief Complaint / Reason</label>
                  <input type="text" value={reason} onChange={e => setReason(e.target.value)} className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" placeholder="Fever and cough for 3 days" />
                </div>
                <div>
                  <label className="block font-label-muted text-label-muted text-secondary mb-1">Past Medical History</label>
                  <textarea rows={2} value={pastHistory} onChange={e => setPastHistory(e.target.value)} className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" placeholder="Asthma, Diabetes, etc."></textarea>
                </div>
              </div>
              
              {renderDateTimeInputs()}
            </div>
          )}

          {step === 'old-patient' && (
            <div className="flex flex-col gap-4">
              <div>
                <label className="block font-label-muted text-label-muted text-secondary mb-1">Search Patient</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3 top-2.5 text-secondary text-[20px]">search</span>
                  <input type="text" className="w-full pl-10 rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" placeholder="Name or Phone number" />
                </div>
              </div>
              <div className="border border-surface-variant/60 rounded-md mt-4 max-h-48 overflow-y-auto">
                <div onClick={() => { setFirstName('Robert'); setLastName('Brown'); setReason('Follow-up'); }} className="p-3 hover:bg-surface-container-low cursor-pointer border-b border-surface-variant/60">
                  <div className="font-body-main font-medium text-on-background">Robert Brown</div>
                  <div className="font-label-muted text-secondary">Age: 45 | +880 1711-223344</div>
                </div>
                <div onClick={() => { setFirstName('Linda'); setLastName('Miller'); setReason('Follow-up'); }} className="p-3 hover:bg-surface-container-low cursor-pointer border-b border-surface-variant/60">
                  <div className="font-body-main font-medium text-on-background">Linda Miller</div>
                  <div className="font-label-muted text-secondary">Age: 32 | +880 1722-334455</div>
                </div>
              </div>
              
              {renderDateTimeInputs()}
            </div>
          )}

          {step === 'success' && (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <div className="w-16 h-16 bg-surface-variant rounded-full flex items-center justify-center text-on-background mb-4">
                <span className="material-symbols-outlined text-[32px]">check_circle</span>
              </div>
              <h4 className="font-headline-md text-on-background mb-2">Appointment Confirmed!</h4>
              <p className="font-body-main text-secondary mb-6">The patient has been added to the queue, and an invoice has been generated.</p>
              
              <button 
                onClick={handleClose}
                className="px-6 py-2 rounded-md bg-surface-variant text-on-background font-button-label hover:bg-surface-variant/80 transition-colors"
              >
                Close
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        {(step === 'new-patient' || step === 'old-patient') && (
          <div className="p-6 border-t border-surface-variant/60 flex justify-between bg-surface-container-lowest">
            <button 
              onClick={() => setStep('choice')}
              className="px-4 py-2 rounded-md text-secondary font-button-label hover:bg-surface-container-low transition-colors"
            >
              Back
            </button>
            <button 
              onClick={handleSave}
              className="px-6 py-2 rounded-md bg-on-background text-surface font-button-label hover:opacity-90 transition-opacity flex items-center gap-2"
            >
              Save & Generate Invoice
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default AddAppointmentModal;
