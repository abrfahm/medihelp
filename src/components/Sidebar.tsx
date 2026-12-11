import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
  return (
    <nav className="bg-surface dark:bg-inverse-surface h-screen w-64 fixed left-0 top-0 hidden md:flex flex-col py-8 shadow-none border-r border-surface-variant/60 z-40">
      <div className="px-8 mb-12 flex items-center gap-3">

        <div>
          <h1 className="font-display-lg text-[18px] leading-tight font-medium text-on-background dark:text-surface">SATATA CLINIC</h1>
        </div>
      </div>
      <ul className="flex flex-col flex-1 px-4 gap-1">
        <li>
          <NavLink 
            to="/" 
            className={({ isActive }) => 
              `flex items-center gap-3 px-4 py-2.5 rounded-md transition-all ${
                isActive 
                ? 'text-on-background dark:text-surface font-medium bg-surface-container-low dark:bg-secondary-fixed-dim' 
                : 'text-secondary dark:text-on-secondary-fixed-variant hover:bg-surface-container-low/50 dark:hover:bg-secondary-fixed-dim/50'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`material-symbols-outlined text-[20px] ${isActive ? 'icon-active' : ''}`} data-icon="dashboard">dashboard</span>
                Dashboard
              </>
            )}
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/patients" 
            className={({ isActive }) => 
              `flex items-center gap-3 px-4 py-2.5 rounded-md transition-all ${
                isActive 
                ? 'text-on-background dark:text-surface font-medium bg-surface-container-low dark:bg-secondary-fixed-dim' 
                : 'text-secondary dark:text-on-secondary-fixed-variant hover:bg-surface-container-low/50 dark:hover:bg-secondary-fixed-dim/50'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`material-symbols-outlined text-[20px] ${isActive ? 'icon-active' : ''}`} data-icon="group">group</span>
                Patients
              </>
            )}
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/scheduler" 
            className={({ isActive }) => 
              `flex items-center gap-3 px-4 py-2.5 rounded-md transition-all ${
                isActive 
                ? 'text-on-background dark:text-surface font-medium bg-surface-container-low dark:bg-secondary-fixed-dim' 
                : 'text-secondary dark:text-on-secondary-fixed-variant hover:bg-surface-container-low/50 dark:hover:bg-secondary-fixed-dim/50'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`material-symbols-outlined text-[20px] ${isActive ? 'icon-active' : ''}`} data-icon="calendar_today">calendar_today</span>
                Scheduler
              </>
            )}
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/prescriptions" 
            className={({ isActive }) => 
              `flex items-center gap-3 px-4 py-2.5 rounded-md transition-all ${
                isActive 
                ? 'text-on-background dark:text-surface font-medium bg-surface-container-low dark:bg-secondary-fixed-dim' 
                : 'text-secondary dark:text-on-secondary-fixed-variant hover:bg-surface-container-low/50 dark:hover:bg-secondary-fixed-dim/50'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`material-symbols-outlined text-[20px] ${isActive ? 'icon-active' : ''}`} data-icon="prescriptions">medication</span>
                Prescriptions
              </>
            )}
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/billing" 
            className={({ isActive }) => 
              `flex items-center gap-3 px-4 py-2.5 rounded-md transition-all ${
                isActive 
                ? 'text-on-background dark:text-surface font-medium bg-surface-container-low dark:bg-secondary-fixed-dim' 
                : 'text-secondary dark:text-on-secondary-fixed-variant hover:bg-surface-container-low/50 dark:hover:bg-secondary-fixed-dim/50'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`material-symbols-outlined text-[20px] ${isActive ? 'icon-active' : ''}`} data-icon="receipt_long">receipt_long</span>
                Billing
              </>
            )}
          </NavLink>
        </li>
        <li>
          <NavLink 
            to="/settings" 
            className={({ isActive }) => 
              `flex items-center gap-3 px-4 py-2.5 rounded-md transition-all ${
                isActive 
                ? 'text-on-background dark:text-surface font-medium bg-surface-container-low dark:bg-secondary-fixed-dim' 
                : 'text-secondary dark:text-on-secondary-fixed-variant hover:bg-surface-container-low/50 dark:hover:bg-secondary-fixed-dim/50'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span className={`material-symbols-outlined text-[20px] ${isActive ? 'icon-active' : ''}`} data-icon="settings">settings</span>
                Settings
              </>
            )}
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Sidebar;
