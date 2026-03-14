import React from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

const Layout = ({ children, title, breadcrumb }) => {
  return (
    <>
      <div className="bg-grid"></div>
      <div className="bg-glow"></div>
      <Sidebar />
      <main className="main">
        <Topbar title={title} breadcrumb={breadcrumb} />
        <div className="content">
          {children}
        </div>
      </main>
    </>
  );
};

export default Layout;
