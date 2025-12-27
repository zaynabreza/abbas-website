'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function NotesPage() {
  const [mode, setMode] = useState<'selection' | 'view' | 'write' | 'writing'>('selection');
  const [password, setPassword] = useState('');
  const [note, setNote] = useState('');
  const [savedNote, setSavedNote] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    // Load saved note from localStorage
    const saved = localStorage.getItem('abbasNote');
    if (saved) {
      setSavedNote(saved);
    }
  }, []);

  const handleWritePassword = () => {
    if (password === '2764') {
      setMode('writing');
      setPassword('');
    } else {
      alert('Incorrect password! Please try again.');
      setPassword('');
    }
  };

  const handleSaveNote = () => {
    if (note.trim()) {
      localStorage.setItem('abbasNote', note);
      setSavedNote(note);
      setNote('');
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  const handleBackToSelection = () => {
    setMode('selection');
    setPassword('');
    setNote('');
  };

  // Selection screen - choose View Note or Write Note
  if (mode === 'selection') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-100 to-orange-200 p-8 flex items-center justify-center">
        <div className="max-w-md w-full bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-4 border-orange-300">
          <div className="text-center mb-8">
            <div className="text-7xl mb-4">💬</div>
            <h1 className="text-4xl font-bold text-orange-600 mb-2">Abbas's Notes</h1>
            <p className="text-orange-700">Choose an option</p>
          </div>
          
          <div className="space-y-4">
            <button
              onClick={() => setMode('view')}
              className="w-full bg-gradient-to-r from-orange-400 to-orange-600 text-white font-bold py-4 rounded-xl text-xl hover:from-orange-500 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              View Note 👀
            </button>
            <button
              onClick={() => setMode('write')}
              className="w-full bg-gradient-to-r from-blue-400 to-blue-600 text-white font-bold py-4 rounded-xl text-xl hover:from-blue-500 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Write Note ✍️
            </button>
          </div>

          <Link href="/" className="block text-center mt-6 text-orange-600 hover:text-orange-700 font-bold">
            ← Back to Home
          </Link>
        </div>
      </div>
    );
  }

  // Write password screen
  if (mode === 'write') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-100 to-orange-200 p-8 flex items-center justify-center">
        <div className="max-w-md w-full bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-4 border-orange-300">
          <div className="text-center mb-8">
            <div className="text-7xl mb-4">💬</div>
            <h1 className="text-4xl font-bold text-orange-600 mb-2">Welcome Abbas!</h1>
            <p className="text-orange-700">Enter your password to continue</p>
          </div>
          
          <div className="space-y-4">
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && password && handleWritePassword()}
              placeholder="Enter password"
              className="w-full px-4 py-3 rounded-xl border-4 border-orange-300 focus:border-orange-500 focus:outline-none text-lg text-center font-bold text-orange-700"
            />
            <button
              onClick={handleWritePassword}
              className="w-full bg-gradient-to-r from-orange-400 to-orange-600 text-white font-bold py-4 rounded-xl text-xl hover:from-orange-500 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Enter
            </button>
          </div>

          <button
            onClick={handleBackToSelection}
            className="block text-center mt-6 text-orange-600 hover:text-orange-700 font-bold w-full"
          >
            ← Back
          </button>
        </div>
      </div>
    );
  }

  // View note screen
  if (mode === 'view') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-100 to-orange-200 p-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <button
              onClick={handleBackToSelection}
              className="inline-block mb-4 text-orange-600 hover:text-orange-700 font-bold text-lg"
            >
              ← Back
            </button>
            <h1 className="text-5xl md:text-6xl font-bold text-orange-600 mb-4">
              💬 Abbas's Notes
            </h1>
          </div>

          <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-4 border-orange-300">
            <h2 className="text-3xl font-bold text-orange-700 mb-4 text-center">
              Note from Abbas 👋
            </h2>
            {savedNote ? (
              <div className="paper-note rounded-lg">
                <p className="text-2xl text-blue-900 leading-relaxed font-serif whitespace-pre-wrap" style={{ lineHeight: '32px', paddingLeft: '20px' }}>{savedNote}</p>
              </div>
            ) : (
              <div className="p-6 bg-orange-50 border-4 border-orange-200 rounded-xl text-center">
                <p className="text-xl text-orange-600">
                  No note yet! Abbas hasn't left a note. Check back later! 😊
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Writing screen (after password authentication)
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-orange-100 to-orange-200 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <button
            onClick={handleBackToSelection}
            className="inline-block mb-4 text-orange-600 hover:text-orange-700 font-bold text-lg"
          >
            ← Back
          </button>
          <h1 className="text-5xl md:text-6xl font-bold text-orange-600 mb-4">
            💬 Notes Page
          </h1>
          <p className="text-xl text-orange-700">
            Welcome, <span className="font-bold">Abbas</span>!
          </p>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border-4 border-orange-300">
          <h2 className="text-3xl font-bold text-orange-700 mb-4 text-center">
            Leave a Note for Yourself! 📝
          </h2>
          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Write something cool here..."
            className="w-full h-40 paper-textarea text-lg text-blue-900 resize-none rounded-lg"
          />
          <button
            onClick={handleSaveNote}
            className="w-full mt-4 bg-gradient-to-r from-orange-400 to-orange-600 text-white font-bold py-4 rounded-xl text-xl hover:from-orange-500 hover:to-orange-700 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Save Note 💾
          </button>
          {showSuccess && (
            <div className="mt-4 p-4 bg-green-100 border-4 border-green-400 rounded-xl text-center">
              <p className="text-green-700 font-bold text-lg">✅ Note saved successfully!</p>
            </div>
          )}
          {savedNote && (
            <div className="mt-6">
              <h3 className="text-xl font-bold text-orange-700 mb-3">Your Saved Note:</h3>
              <div className="paper-note rounded-lg">
                <p className="text-lg text-blue-900 leading-relaxed font-serif whitespace-pre-wrap" style={{ lineHeight: '32px', paddingLeft: '20px' }}>{savedNote}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

