import React, { useState } from 'react';
import { Search, Plus, Folder, FileText, Lock, Unlock } from 'lucide-react';

const CloudCloud = () => {
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [passInput, setPassInput] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [files, setFiles] = useState([
    { id: 1, name: 'Project_Predator_77.pdf', type: 'file' }, // Reference to Project Predator
    { id: 2, name: 'Secret_Folder', type: 'folder' }
  ]);

  // Auth Handler
  const handleLogin = () => {
    if (passInput === 'F41Z4L1') { // Your Secret Passcode
      setIsAuthorized(true);
    } else {
      alert("⚠️ Wrong Access Code!");
    }
  };

  // Add File Logic
  const addFile = () => {
    const name = prompt("Enter Name:");
    if (name) setFiles([...files, { id: Date.now(), name: name, type: 'file' }]);
  };

  // Login Screen
  if (!isAuthorized) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-black text-white">
        <Lock size={50} className="mb-4 text-red-500" />
        <h1 className="text-3xl font-bold italic mb-6">SECURE CLOUD ACCESS</h1>
        <input 
          type="password" 
          placeholder="Enter Passcode..." 
          className="p-3 rounded bg-gray-800 border-2 border-red-500 text-center italic font-bold"
          onChange={(e) => setPassInput(e.target.value)}
        />
        <button onClick={handleLogin} className="mt-4 bg-red-600 px-8 py-2 rounded-full font-bold hover:bg-red-700 transition">
          UNLOCK
        </button>
      </div>
    );
  }

  // Main UI
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-4xl font-black italic tracking-tighter text-blue-400">MY_VAULT</h2>
          <div className="flex items-center bg-gray-800 rounded-full px-4 py-2 border border-gray-700">
            <Search size={18} className="text-gray-400" />
            <input 
              type="text" 
              placeholder="Search..." 
              className="bg-transparent ml-2 outline-none italic font-bold"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        {/* Action Bar */}
        <button onClick={addFile} className="mb-8 flex items-center gap-2 bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-xl font-black italic shadow-lg">
          <Plus size={24} /> CREATE NEW FILE
        </button>

        {/* File Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {files.filter(f => f.name.toLowerCase().includes(searchTerm.toLowerCase())).map(file => (
            <div key={file.id} className="bg-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-blue-500 transition-all text-center group">
              <div className="flex justify-center mb-3 group-hover:scale-110 transition-transform">
                {file.type === 'folder' ? <Folder size={60} className="text-yellow-500" /> : <FileText size={60} className="text-blue-400" />}
              </div>
              <p className="font-bold italic text-sm truncate">{file.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CloudCloud;

