
import React from 'react';
import DonationCard from './components/DonationCard';
import QrCode from './components/QrCode';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-800 text-white flex flex-col items-center justify-center p-4 font-sans">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">Aapda Mitra</h1>
        <p className="text-slate-400 mt-2">Your Support Matters</p>
      </header>
      <main className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
        <DonationCard />
        <div className="flex flex-col items-center gap-4 mt-8 md:mt-0">
            <QrCode />
            <p className="text-slate-300 text-sm font-medium">Scan to Donate</p>
        </div>
      </main>
    </div>
  );
};

export default App;
