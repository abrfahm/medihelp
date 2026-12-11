import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import TopAppBar from './TopAppBar';

const Layout = () => {
  return (
    <>
      <Sidebar />
      <TopAppBar />
      <Outlet />
    </>
  );
};

export default Layout;
