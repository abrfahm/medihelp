import React from 'react';

const Prescriptions = () => {
  return (
    <main className="pt-24 min-h-screen px-page-margin pb-24 md:pb-12 max-w-[1600px] mx-auto md:pl-80">
      <div className="mb-section-gap flex justify-between items-end flex-wrap gap-6 pt-4">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-background mb-1">Prescriptions</h2>
          <p className="font-body-main text-body-main text-secondary/80">View and create digital prescriptions.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-md bg-on-background text-surface font-button-label text-button-label hover:opacity-90 transition-opacity active:scale-95 shadow-sm">
          <span className="material-symbols-outlined text-[20px]">add</span>
          New Prescription
        </button>
      </div>

      <div className="bg-surface-container-lowest border border-surface-variant/60 shadow-sm rounded-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-surface-variant/60">
                <th className="p-4 font-label-muted text-secondary font-medium">Date</th>
                <th className="p-4 font-label-muted text-secondary font-medium">Patient Name</th>
                <th className="p-4 font-label-muted text-secondary font-medium">Diagnosis</th>
                <th className="p-4 font-label-muted text-secondary font-medium">Doctor</th>
                <th className="p-4 font-label-muted text-secondary font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-surface-variant/60 hover:bg-surface-container-low transition-colors">
                <td className="p-4 font-body-main text-on-background">Oct 24, 2026</td>
                <td className="p-4 font-body-main font-medium text-on-background">Robert Brown</td>
                <td className="p-4 font-body-main text-secondary">Viral Fever</td>
                <td className="p-4 font-body-main text-secondary">Dr. Aris</td>
                <td className="p-4 text-right">
                  <button className="text-on-background hover:opacity-70 p-1">
                    <span className="material-symbols-outlined text-[20px]">print</span>
                  </button>
                  <button className="text-secondary hover:text-on-background p-1 ml-2">
                    <span className="material-symbols-outlined text-[20px]">visibility</span>
                  </button>
                </td>
              </tr>
              <tr className="border-b border-surface-variant/60 hover:bg-surface-container-low transition-colors">
                <td className="p-4 font-body-main text-on-background">Oct 23, 2026</td>
                <td className="p-4 font-body-main font-medium text-on-background">Emily Wong</td>
                <td className="p-4 font-body-main text-secondary">Migraine</td>
                <td className="p-4 font-body-main text-secondary">Dr. Aris</td>
                <td className="p-4 text-right">
                  <button className="text-on-background hover:opacity-70 p-1">
                    <span className="material-symbols-outlined text-[20px]">print</span>
                  </button>
                  <button className="text-secondary hover:text-on-background p-1 ml-2">
                    <span className="material-symbols-outlined text-[20px]">visibility</span>
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low transition-colors">
                <td className="p-4 font-body-main text-on-background">Oct 22, 2026</td>
                <td className="p-4 font-body-main font-medium text-on-background">David Kim</td>
                <td className="p-4 font-body-main text-secondary">Allergic Rhinitis</td>
                <td className="p-4 font-body-main text-secondary">Dr. Aris</td>
                <td className="p-4 text-right">
                  <button className="text-on-background hover:opacity-70 p-1">
                    <span className="material-symbols-outlined text-[20px]">print</span>
                  </button>
                  <button className="text-secondary hover:text-on-background p-1 ml-2">
                    <span className="material-symbols-outlined text-[20px]">visibility</span>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
};

export default Prescriptions;
