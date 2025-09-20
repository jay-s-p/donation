
import React, { useState } from 'react';
import HeartIcon from './HeartIcon';

const PRESET_AMOUNTS = [100, 500, 1000];

const DonationCard: React.FC = () => {
  const [selectedAmount, setSelectedAmount] = useState<number | 'custom'>(500);
  const [customAmount, setCustomAmount] = useState<string>('');

  const handlePresetClick = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // Allow only numbers and limit length
    const value = e.target.value.replace(/[^0-9]/g, '').slice(0, 7);
    setCustomAmount(value);
    setSelectedAmount('custom');
  };
  
  const handleCustomInputFocus = () => {
      setSelectedAmount('custom');
  }

  const handleDonate = () => {
    const amountToDonate = selectedAmount === 'custom' ? customAmount : selectedAmount;
    if (!amountToDonate || Number(amountToDonate) <= 0) {
        alert('Please select or enter a valid donation amount.');
        return;
    }
    alert(`Thank you for your generous donation of ₹${amountToDonate}!`);
  };

  return (
    <div className="bg-slate-700 rounded-xl p-6 md:p-8 shadow-2xl w-full max-w-md">
      <div className="flex items-center gap-3 mb-4">
        <HeartIcon />
        <h2 className="text-2xl font-bold text-white">Support Our Cause</h2>
      </div>
      <p className="text-slate-400 mb-6 text-sm">
        Your contribution helps provide critical resources and aid to those affected by disasters.
      </p>

      <div className="grid grid-cols-3 gap-3 mb-4">
        {PRESET_AMOUNTS.map((amount) => (
          <button
            key={amount}
            onClick={() => handlePresetClick(amount)}
            className={`py-3 px-2 rounded-lg font-semibold text-center transition-all duration-200 ${
              selectedAmount === amount
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
            }`}
          >
            ₹{amount}
          </button>
        ))}
      </div>

      <div className={`relative flex items-center bg-slate-600 rounded-lg transition-all duration-200 focus-within:ring-2 focus-within:ring-blue-500 ${selectedAmount === 'custom' ? 'ring-2 ring-blue-500' : 'ring-1 ring-slate-500'}`}>
        <span className="text-slate-400 pl-4">₹</span>
        <input
          type="text" // Use text to allow empty state and custom formatting via code
          value={customAmount}
          onChange={handleCustomAmountChange}
          onFocus={handleCustomInputFocus}
          placeholder="Custom Amount"
          className="w-full bg-transparent p-3 pl-2 text-white placeholder-slate-400 focus:outline-none"
        />
      </div>

      <button
        onClick={handleDonate}
        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-4 rounded-lg mt-6 transition-all duration-200 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-700 focus:ring-green-500"
      >
        Donate Now
      </button>
    </div>
  );
};

export default DonationCard;
