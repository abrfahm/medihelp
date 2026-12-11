import React from 'react';

const TopAppBar = () => {
  return (
    <header className="bg-surface/80 dark:bg-inverse-surface/80 backdrop-blur-xl fixed top-0 right-0 w-full md:w-[calc(100%-16rem)] z-50 flex justify-between items-center h-16 px-page-margin border-b border-surface-variant/60">
      <div className="flex-1 flex items-center">
        <div className="relative w-full max-w-sm hidden md:block">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-secondary text-[18px]" data-icon="search">search</span>
          <input className="w-full pl-9 pr-4 py-1.5 bg-transparent border-none rounded-md focus:ring-1 focus:ring-surface-variant text-body-main font-body-main placeholder:text-secondary/70 outline-none transition-all" placeholder="Search patients or records..." type="text" />
        </div>
        <h1 className="font-screen-title text-screen-title text-on-background md:hidden">Clinic Dashboard</h1>
      </div>
      <div className="flex items-center gap-3">
        <button className="w-8 h-8 rounded-full flex items-center justify-center text-secondary hover:text-on-background transition-colors active:scale-95">
        </button>
        <button className="w-8 h-8 rounded-full flex items-center justify-center text-secondary hover:text-on-background transition-colors active:scale-95 overflow-hidden border border-surface-variant/60">
          <img className="w-full h-full object-cover" data-alt="A professional headshot of a female doctor in a modern, brightly lit clinic setting." src="https://lh3.googleusercontent.com/aida-public/AB6AXuCnSsC-ATBXw48GxMD0G-GXZtK_QuFxmA69LA3mMcX56qiAQ5fE9SY_A1tn69z_sZCCWGSC0ARwYF7BJnaRymz-lEZ0SgQLEB9I901SOYUTNT615KZ71Yta_j08hRzXaHVzG5sdKBVU5H5xuqOqmQJL4mU9NlqSb5hOK1R60X-QMWTAHyhlLN0S0eLTLZc8cHyODGzMG-eqM-FAEwG2qXvtbjq4I6XmqWyxbBkUaKqEOjfHFEXpptk" alt="Doctor profile" />
        </button>
      </div>
    </header>
  );
};

export default TopAppBar;
