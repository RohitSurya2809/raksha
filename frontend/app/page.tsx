'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import ImageUpload from '@/components/ImageUpload';
import ResultScreen from '@/components/ResultScreen';
import { analyzeImage, checkHealth, GuardianResult } from '@/lib/api';

type AppState = 'idle' | 'loading' | 'result' | 'error';

export default function Home() {
  const [state, setState] = useState<AppState>('idle');
  const [result, setResult] = useState<GuardianResult | null>(null);
  const [error, setError] = useState<string>('');
  const [backendStatus, setBackendStatus] = useState<'online' | 'offline' | 'checking'>('checking');

  // Check backend health on mount
  useEffect(() => {
    checkHealth()
      .then(() => setBackendStatus('online'))
      .catch(() => setBackendStatus('offline'));
  }, []);

  const handleImageSelect = async (file: File) => {
    setState('loading');
    setError('');

    try {
      const analysisResult = await analyzeImage(file);
      setResult(analysisResult);
      setState('result');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      setState('error');
    }
  };

  const handleReset = () => {
    setState('idle');
    setResult(null);
    setError('');
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="glass border-b border-white/20 sticky top-0 z-50 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image src="/logo.png" alt="RAKSHA Logo" width={50} height={50} />
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  RAKSHA
                </h1>
                <p className="text-xs text-gray-600">Your Harvest's Guardian Angel</p>
              </div>
            </div>
            <div className="flex items-center gap-2" aria-live="polite">
              <div className={`w-2 h-2 rounded-full ${backendStatus === 'online' ? 'bg-green-500 animate-pulse' : backendStatus === 'offline' ? 'bg-red-500' : 'bg-yellow-500'}`} />
              <span className="text-xs text-gray-600">
                {backendStatus === 'online' ? 'Online' : backendStatus === 'offline' ? 'Offline' : 'Checking...'}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12">
        {state === 'idle' && (
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            {/* Hero Section */}
            <div className="space-y-4">
              <h2 className="text-5xl md:text-6xl font-bold text-gray-800 leading-tight">
                Protect Your Crops with
                <span className="block bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 bg-clip-text text-transparent">
                  AI-Powered Diagnosis
                </span>
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Upload a photo of your crop and get instant disease identification, severity assessment, and treatment recommendations in seconds.
              </p>
            </div>

            {/* Upload Section */}
            <div className="pt-8">
              <ImageUpload onImageSelect={handleImageSelect} />
            </div>

            {/* Features */}
            <div className="grid md:grid-cols-3 gap-6 pt-8">
              <div className="glass rounded-2xl p-6 hover-lift">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">Instant Analysis</h3>
                <p className="text-sm text-gray-600">Get results in 5 seconds or less</p>
              </div>

              <div className="glass rounded-2xl p-6 hover-lift">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">High Accuracy</h3>
                <p className="text-sm text-gray-600">AI-powered disease detection</p>
              </div>

              <div className="glass rounded-2xl p-6 hover-lift">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">Treatment Guide</h3>
                <p className="text-sm text-gray-600">Organic & chemical solutions</p>
              </div>
            </div>
          </div>
        )}

        {state === 'loading' && (
          <div className="max-w-2xl mx-auto text-center space-y-6 animate-fade-in">
            <div className="glass rounded-3xl p-12">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center animate-pulse-glow">
                <svg className="w-12 h-12 text-white animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                RAKSHA is analyzing your crop...
              </h2>
              <p className="text-gray-600">This will only take a few seconds</p>
            </div>
          </div>
        )}

        {state === 'result' && result && (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Analysis Complete</h2>
              <p className="text-gray-600">Here's what RAKSHA found</p>
            </div>
            <ResultScreen result={result} />
            <div className="text-center pt-4">
              <button
                onClick={handleReset}
                className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                Analyze Another Image
              </button>
            </div>
          </div>
        )}

        {state === 'error' && (
          <div className="max-w-2xl mx-auto text-center space-y-6 animate-fade-in">
            <div className="glass rounded-3xl p-12">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-red-400 to-red-500 flex items-center justify-center">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Analysis Failed</h2>
              <p className="text-gray-600 mb-6">{error}</p>
              <button
                onClick={handleReset}
                className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300"
              >
                Try Again
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="glass border-t border-white/20 mt-20">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600 text-sm">
          <p>RAKSHA - Real-time AI Crop Health Shield</p>
          <p className="text-xs mt-1">Built for farmers, by developers who care 🌱</p>
        </div>
      </footer>
    </div>
  );
}
