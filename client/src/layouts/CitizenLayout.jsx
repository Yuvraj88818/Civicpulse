import React from 'react';
import Navbar from '../components/common/Navbar';
import Sidebar from '../components/common/Sidebar';
import Footer from '../components/common/Footer';

const CitizenLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B0F17]">
      <Navbar />
      <div className="flex flex-1">
        <Sidebar role="citizen" />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto overflow-x-hidden">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default CitizenLayout;
