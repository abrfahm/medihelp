import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import AddAppointmentModal from '../components/AddAppointmentModal';

const Scheduler = () => {
  const { appointments } = useAppContext();
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Group appointments by hour for the daily view
  const hours = [
    '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', 
    '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM'
  ];

  // Helper to normalize the time string matching (very basic for demo purposes)
  const getAppointmentsForHour = (hourLabel: string) => {
    return appointments.filter(app => {
      // Basic match for the hour (e.g., "09" in "09:00 AM" or "09:30 AM")
      const appHour = app.time.split(':')[0];
      const appAmPm = app.time.split(' ')[1];
      const slotHour = hourLabel.split(':')[0];
      const slotAmPm = hourLabel.split(' ')[1];
      
      return appHour === slotHour && appAmPm === slotAmPm;
    });
  };

  return (
    <main className="pt-24 min-h-screen px-page-margin pb-24 md:pb-12 max-w-[1600px] mx-auto md:pl-80">
      <div className="mb-section-gap flex justify-between items-end flex-wrap gap-6 pt-4">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-background mb-1">Scheduler</h2>
          <p className="font-body-main text-body-main text-secondary/80">Manage upcoming appointments.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex bg-surface-container-low rounded-md p-1 border border-surface-variant/60">
            <button className="px-4 py-1 rounded-sm text-label-muted font-label-muted bg-white shadow-sm text-on-background">Today</button>
            <button className="px-4 py-1 rounded-sm text-label-muted font-label-muted text-secondary hover:text-on-background transition-colors">Tomorrow</button>
            <button className="px-4 py-1 rounded-sm text-label-muted font-label-muted text-secondary hover:text-on-background transition-colors">Select Date</button>
          </div>
          <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-4 py-2 rounded-md bg-on-background text-surface font-button-label text-button-label hover:opacity-90 transition-opacity active:scale-95 shadow-sm">
            <span className="material-symbols-outlined text-[20px]">add</span>
            Add Schedule
          </button>
        </div>
      </div>
      
      <AddAppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />

      <div className="bg-surface-container-lowest border border-surface-variant/60 shadow-sm rounded-md overflow-hidden">
        <div className="flex border-b border-surface-variant/60 bg-surface-container-low">
          <div className="w-24 p-4 border-r border-surface-variant/60 flex items-center justify-center font-label-muted text-secondary font-medium">
            Time
          </div>
          <div className="flex-1 p-4 font-label-muted text-secondary font-medium">
            Appointments
          </div>
        </div>

        {hours.map(hour => {
          const hourApps = getAppointmentsForHour(hour);
          return (
            <div key={hour} className="flex border-b border-surface-variant/60 hover:bg-surface-container-low/30 transition-colors">
              <div className="w-24 p-4 border-r border-surface-variant/60 font-body-main text-secondary flex items-start justify-center pt-5">
                {hour}
              </div>
              <div className="flex-1 p-4 flex flex-col gap-3 min-h-[5rem]">
                {hourApps.length === 0 ? (
                  <div className="text-secondary font-label-muted italic py-1">No appointments scheduled</div>
                ) : (
                  hourApps.map(app => (
                    <div key={app.id} className="bg-surface-variant/30 border border-surface-variant/60 rounded-md p-3">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex items-center gap-2">
                          <div className="font-body-main font-medium text-on-background">{app.patientName}</div>
                          <span className="text-label-muted text-secondary bg-surface-container-highest px-2 py-0.5 rounded-full">{app.time}</span>
                        </div>
                        <div className={`px-2 py-1 font-label-caps rounded-sm ${app.status === 'In Queue' || app.status === 'With Nurse' ? 'bg-on-background text-surface' : 'bg-surface-variant/50 text-secondary'}`}>
                          {app.status}
                        </div>
                      </div>
                      <div className="font-label-muted text-secondary">{app.reason}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
};

export default Scheduler;
