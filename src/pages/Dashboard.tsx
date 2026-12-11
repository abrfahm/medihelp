import React, { useState } from 'react';
import AddAppointmentModal from '../components/AddAppointmentModal';
import { useAppContext } from '../context/AppContext';

const Dashboard = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { appointments } = useAppContext();

  const waitingList = appointments.filter(app => app.category === 'waiting');
  const upcomingList = appointments.filter(app => app.category === 'upcoming');
  const todayStr = new Date().toISOString().split('T')[0];
  const todaysAppointmentsCount = appointments.filter(app => app.date === todayStr).length;

  return (
    <main className="pt-24 min-h-screen px-page-margin pb-24 md:pb-12 max-w-[1600px] mx-auto md:pl-80">
      <div className="mb-section-gap flex justify-between items-end flex-wrap gap-6 pt-4">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-background mb-1">Good morning, Dr. Aris</h2>
          <p className="font-body-main text-body-main text-secondary/80">Here's your overview for today.</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex bg-surface-container-low rounded-md p-1 border border-surface-variant/60">
            <button className="px-4 py-1 rounded-sm text-label-muted font-label-muted bg-white shadow-sm text-on-background">Today</button>
            <button className="px-4 py-1 rounded-sm text-label-muted font-label-muted text-secondary hover:text-on-background transition-colors">Week</button>
            <button className="px-4 py-1 rounded-sm text-label-muted font-label-muted text-secondary hover:text-on-background transition-colors">Month</button>
          </div>
          <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 px-4 py-2 rounded-md bg-on-background text-surface font-button-label text-button-label hover:opacity-90 transition-opacity active:scale-95 shadow-sm">
            <span className="material-symbols-outlined text-[20px]">add</span>
            Add Appointment
          </button>
        </div>
      </div>
      
      <AddAppointmentModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-section-gap">
        {/* Summary Cards */}
        <div className="bg-surface-container-lowest p-6 border border-surface-variant/60 shadow-sm flex flex-col justify-between rounded-md">
          <div className="flex justify-between items-start mb-8">
            <div className="text-secondary">
              <span className="material-symbols-outlined text-[24px]" data-icon="event">event</span>
            </div>
          </div>
          <div>
            <h3 className="font-display-numeric text-display-numeric text-on-background mb-1">{todaysAppointmentsCount}</h3>
            <p className="font-body-main text-body-main text-secondary/80">Today's Appointments</p>
          </div>
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart Section / Waiting List */}
        <div className="lg:col-span-2 bg-surface-container-lowest border border-surface-variant/60 shadow-sm p-8 flex flex-col rounded-md">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-screen-title text-screen-title text-on-background">Today's Waiting List</h3>
            <div className="flex items-center gap-4">
              <div className="relative group">
                <button className="flex items-center gap-2 px-3 py-1.5 bg-surface-container-low border border-surface-variant/60 rounded-md text-label-muted font-label-muted text-on-background hover:bg-surface-container-high transition-colors">
                  <span>Dr. Aris</span>
                  <span className="material-symbols-outlined text-[16px]" style={{fontVariationSettings: "'wght' 300"}}>expand_more</span>
                </button>
              </div>
              <a className="text-secondary font-label-muted text-label-muted hover:text-on-background transition-colors" href="#">View all</a>
            </div>
          </div>
          
          <div className="flex flex-col gap-2">
            {waitingList.map(app => (
              <div key={app.id} className="flex items-center justify-between p-3 hover:bg-surface-container-low transition-colors cursor-pointer rounded-md">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface-variant/40 flex items-center justify-center text-secondary font-medium text-[13px]">
                    {app.initials}
                  </div>
                  <div>
                    <p className="font-body-main text-body-main font-medium text-on-background">{app.patientName}</p>
                    <p className="font-label-muted text-label-muted text-secondary/80">Wait time: {app.waitTime || 'N/A'}</p>
                  </div>
                </div>
                <div className="text-right">
                  <button className={`flex items-center gap-1 px-3 py-1 rounded-full text-label-caps font-label-caps transition-colors active:scale-95 ${app.status === 'With Nurse' ? 'bg-primary/10 text-primary hover:bg-primary/20' : 'bg-surface-variant/40 text-secondary hover:bg-surface-variant/60'}`}>
                    <span>{app.status}</span>
                    <span className="material-symbols-outlined text-[16px]" style={{fontVariationSettings: "'wght' 500"}}>expand_more</span>
                  </button>
                </div>
              </div>
            ))}
            {waitingList.length === 0 && (
              <div className="p-4 text-center text-secondary">No patients currently waiting.</div>
            )}
          </div>
        </div>
        
        {/* Recent Activity */}
        <div className="bg-surface-container-lowest border border-surface-variant/60 shadow-sm p-8 rounded-md">
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-screen-title text-screen-title text-on-background">Upcoming</h3>
            <a className="text-secondary font-label-muted text-label-muted hover:text-on-background transition-colors" href="#">View all</a>
          </div>
          
          <div className="flex flex-col gap-2">
            {upcomingList.map(app => (
              <div key={app.id} className="flex items-center justify-between p-3 hover:bg-surface-container-low transition-colors cursor-pointer rounded-md">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-surface-variant/40 flex items-center justify-center text-secondary font-medium text-[13px]">
                    {app.initials}
                  </div>
                  <div>
                    <p className="font-body-main text-body-main font-medium text-on-background">{app.patientName}</p>
                    <p className="font-label-muted text-label-muted text-secondary/80">{app.reason}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-body-main text-body-main text-secondary">{app.time}</p>
                </div>
              </div>
            ))}
            {upcomingList.length === 0 && (
              <div className="p-4 text-center text-secondary">No upcoming appointments.</div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Dashboard;
