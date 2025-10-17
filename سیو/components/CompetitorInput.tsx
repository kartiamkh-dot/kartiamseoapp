
import React, { useState } from 'react';

interface CompetitorInputProps {
  onAdd: (url: string) => void;
}

const CompetitorInput: React.FC<CompetitorInputProps> = ({ onAdd }) => {
  const [url, setUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (url.trim()) {
      onAdd(url.trim());
      setUrl('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
      <input
        type="url"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        placeholder="https://www.example-competitor.com"
        className="flex-grow bg-gray-700 border border-gray-600 text-white rounded-lg p-3 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
        required
      />
      <button type="submit" className="bg-gray-600 hover:bg-gray-500 text-white font-bold py-3 px-6 rounded-lg transition duration-300">
        افزودن رقیب
      </button>
    </form>
  );
};

export default CompetitorInput;
