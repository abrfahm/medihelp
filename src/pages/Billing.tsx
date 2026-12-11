import React from 'react';

const Billing = () => {
  return (
    <main className="pt-24 min-h-screen px-page-margin pb-24 md:pb-12 max-w-[1600px] mx-auto md:pl-80">
      <div className="mb-section-gap flex justify-between items-end flex-wrap gap-6 pt-4">
        <div>
          <h2 className="font-headline-md text-headline-md text-on-background mb-1">Billing & Invoices</h2>
          <p className="font-body-main text-body-main text-secondary/80">Manage patient bills and payments.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 rounded-md bg-on-background text-surface font-button-label text-button-label hover:opacity-90 transition-opacity active:scale-95 shadow-sm">
          <span className="material-symbols-outlined text-[20px]">add</span>
          New Invoice
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-surface-container-lowest p-6 border border-surface-variant/60 shadow-sm rounded-md flex flex-col justify-center">
          <p className="font-label-muted text-secondary mb-1">Today's Revenue</p>
          <h3 className="font-display-numeric text-[28px] text-on-background">৳ 4,500</h3>
        </div>
        <div className="bg-surface-container-lowest p-6 border border-surface-variant/60 shadow-sm rounded-md flex flex-col justify-center">
          <p className="font-label-muted text-secondary mb-1">Pending Payments</p>
          <h3 className="font-display-numeric text-[28px] text-on-background">৳ 1,200</h3>
        </div>
        <div className="bg-surface-container-lowest p-6 border border-surface-variant/60 shadow-sm rounded-md flex flex-col justify-center">
          <p className="font-label-muted text-secondary mb-1">Total Invoices (Today)</p>
          <h3 className="font-display-numeric text-[28px] text-on-background">12</h3>
        </div>
      </div>

      <div className="bg-surface-container-lowest border border-surface-variant/60 shadow-sm rounded-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-surface-variant/60">
                <th className="p-4 font-label-muted text-secondary font-medium">Invoice ID</th>
                <th className="p-4 font-label-muted text-secondary font-medium">Patient</th>
                <th className="p-4 font-label-muted text-secondary font-medium">Amount</th>
                <th className="p-4 font-label-muted text-secondary font-medium">Status</th>
                <th className="p-4 font-label-muted text-secondary font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-surface-variant/60 hover:bg-surface-container-low transition-colors">
                <td className="p-4 font-body-main text-on-background font-medium">#INV-0042</td>
                <td className="p-4 font-body-main text-secondary">Robert Brown</td>
                <td className="p-4 font-body-main text-on-background">৳ 500</td>
                <td className="p-4">
                  <span className="px-2 py-1 bg-surface-variant/50 text-secondary font-label-caps rounded-sm">Paid</span>
                </td>
                <td className="p-4 text-right">
                  <button className="text-secondary hover:text-on-background p-1">
                    <span className="material-symbols-outlined text-[20px]">download</span>
                  </button>
                </td>
              </tr>
              <tr className="border-b border-surface-variant/60 hover:bg-surface-container-low transition-colors">
                <td className="p-4 font-body-main text-on-background font-medium">#INV-0041</td>
                <td className="p-4 font-body-main text-secondary">Emily Wong</td>
                <td className="p-4 font-body-main text-on-background">৳ 1200</td>
                <td className="p-4">
                  <span className="px-2 py-1 bg-on-background text-surface font-label-caps rounded-sm">Unpaid</span>
                </td>
                <td className="p-4 text-right">
                  <button className="text-secondary hover:text-on-background p-1">
                    <span className="material-symbols-outlined text-[20px]">download</span>
                  </button>
                </td>
              </tr>
              <tr className="hover:bg-surface-container-low transition-colors">
                <td className="p-4 font-body-main text-on-background font-medium">#INV-0040</td>
                <td className="p-4 font-body-main text-secondary">David Kim</td>
                <td className="p-4 font-body-main text-on-background">৳ 800</td>
                <td className="p-4">
                  <span className="px-2 py-1 bg-surface-variant/50 text-secondary font-label-caps rounded-sm">Paid</span>
                </td>
                <td className="p-4 text-right">
                  <button className="text-secondary hover:text-on-background p-1">
                    <span className="material-symbols-outlined text-[20px]">download</span>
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

export default Billing;
