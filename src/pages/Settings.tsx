import React from 'react';

const Settings = () => {
  return (
    <main className="pt-24 min-h-screen px-page-margin pb-24 md:pb-12 max-w-[1600px] mx-auto md:pl-80">
      <div className="mb-section-gap flex justify-between items-end flex-wrap gap-6 pt-4">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-background mb-1">Settings</h2>
          <p className="font-body-main text-body-main text-secondary/80">Manage clinic profile and system preferences.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-md bg-on-background text-surface font-button-label text-button-label hover:opacity-90 transition-opacity active:scale-95 shadow-sm">
          Save Changes
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sidebar settings nav */}
        <div className="col-span-1 flex flex-col gap-2">
          <button className="text-left px-4 py-3 rounded-md bg-surface-container-low font-body-main font-medium text-on-background border-l-4 border-on-background">
            Clinic Profile
          </button>
          <button className="text-left px-4 py-3 rounded-md hover:bg-surface-container-low/50 font-body-main text-secondary transition-colors">
            Staff Management
          </button>
          <button className="text-left px-4 py-3 rounded-md hover:bg-surface-container-low/50 font-body-main text-secondary transition-colors">
            Billing Settings
          </button>
          <button className="text-left px-4 py-3 rounded-md hover:bg-surface-container-low/50 font-body-main text-secondary transition-colors">
            Notifications
          </button>
        </div>

        {/* Settings Content */}
        <div className="col-span-1 lg:col-span-2 bg-surface-container-lowest border border-surface-variant/60 shadow-sm rounded-md p-8">
          <h3 className="font-screen-title text-on-background mb-6">Clinic Profile</h3>
          
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-label-muted text-secondary mb-1">Clinic Name</label>
                  <input type="text" defaultValue="Satata Clinic" className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" />
                </div>
                <div>
                  <label className="block font-label-muted text-secondary mb-1">Registration Number</label>
                  <input type="text" defaultValue="REG-2023-0987" className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" />
                </div>
              </div>
              
              <div>
                <label className="block font-label-muted text-secondary mb-1">Address</label>
                <textarea rows={3} defaultValue="123 Health Avenue, Dhaka, Bangladesh" className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline"></textarea>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-label-muted text-secondary mb-1">Contact Email</label>
                  <input type="email" defaultValue="contact@satataclinic.com" className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" />
                </div>
                <div>
                  <label className="block font-label-muted text-secondary mb-1">Phone Number</label>
                  <input type="text" defaultValue="+880 1700-112233" className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" />
                </div>
              </div>
            </div>

            <hr className="border-surface-variant/60" />

            <div>
              <h3 className="font-screen-title text-on-background mb-4">Doctor Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-label-muted text-secondary mb-1">Doctor Name</label>
                  <input type="text" defaultValue="Dr. Aris" className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" />
                </div>
                <div>
                  <label className="block font-label-muted text-secondary mb-1">Specialization</label>
                  <input type="text" defaultValue="General Physician" className="w-full rounded-md border-surface-variant/60 bg-surface px-3 py-2 text-body-main text-on-background focus:ring-1 focus:ring-outline" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default Settings;
