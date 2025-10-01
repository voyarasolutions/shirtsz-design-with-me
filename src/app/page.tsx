'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import DailyIframe from '@daily-co/daily-js';
import TShirtDesigner from '../components/TShirtDesigner';
import TeemillDesigner from '../components/TeemillDesigner';

export default function Home() {
  const [conversationUrl, setConversationUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showDesigner, setShowDesigner] = useState(false);
  const [designMode, setDesignMode] = useState<'basic' | 'professional'>('basic');
  const dailyRef = useRef<any>(null);

  const createConversation = async () => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await fetch('/api/conversation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to create conversation');
      }

      const data = await response.json();
      setConversationUrl(data.conversationUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (conversationUrl && !dailyRef.current) {
      const parentElement = document.getElementById('tavus-widget');
      if (parentElement) {
        const daily = DailyIframe.createFrame(parentElement, {
        showLeaveButton: false,
        showFullscreenButton: false,
        showLocalVideo: false,
        showParticipantsBar: false,
      });

      daily.join({ url: conversationUrl });
      dailyRef.current = daily;

      daily.on('app-message', (event: any) => {
        console.log('App message received:', event);
        
        if (event.data?.type === 'preview_ready') {
            console.log('Preview ready:', event.data);
          // Handle preview ready event from Tavi
        }
        
        if (event.data?.type === 'add_to_cart') {
          console.log('Add to cart:', event.data);
          const { sku, size, qty, email } = event.data;
          
          const params = new URLSearchParams({
            s: sku || 'tee-custom',
            size: size || 'L',
            q: qty?.toString() || '1',
            email: email || '',
            source: 'tavi-ai'
          });
          window.location.href = `/checkout?${params.toString()}`;
        }
      });

      return () => {
        if (dailyRef.current) {
          dailyRef.current.destroy();
          dailyRef.current = null;
        }
      };
      }
    }
  }, [conversationUrl]);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="flex items-center space-x-3">
                  <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                    <span className="text-white font-bold text-sm">S</span>
      </div>
                  <span className="text-xl font-bold text-gray-900">ShirtSz</span>
              </div>
              </div>
            </div>
            
            <nav className="hidden md:flex md:space-x-8">
              <Link href="/products" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-sm font-medium">Products</Link>
              <Link href="/about" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-sm font-medium">About</Link>
              <Link href="/contact" className="text-gray-500 hover:text-gray-900 px-3 py-2 text-sm font-medium">Contact</Link>
            </nav>

            <div className="flex items-center space-x-4">
              <button 
                onClick={createConversation}
                disabled={isLoading}
                className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Creating...
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zM21 5a2 2 0 00-2-2h-4a2 2 0 00-2 2v12a4 4 0 004 4h4a2 2 0 002-2V5z" />
                    </svg>
                    Meet Tavi
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {!conversationUrl && !showDesigner ? (
          /* Hero Section */
          <section className="relative bg-white py-20 sm:py-32">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                  Design Your Perfect{' '}
                  <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                    T-Shirt
                  </span>
            </h1>
                <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
                  Create custom t-shirts with the help of Tavi, our AI-powered design assistant. 
                  Get personalized recommendations and bring your ideas to life.
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
            <button
              onClick={createConversation}
              disabled={isLoading}
                    className="rounded-md bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:from-blue-700 hover:to-purple-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isLoading ? 'Starting...' : 'Meet Tavi AI'}
            </button>
                  <button
                    onClick={() => setShowDesigner(true)}
                    className="rounded-md bg-white px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50"
                  >
                    Design Studio
            </button>
                </div>
              </div>
            </div>
          </section>
        ) : conversationUrl ? (
          /* Tavus Widget */
          <section className="relative bg-gray-50 py-20">
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900">Meet Tavi</h2>
                <p className="mt-2 text-gray-600">Your AI design assistant is ready to help!</p>
                <div className="mt-4 flex items-center justify-center gap-x-4">
                  <button
                    onClick={() => setShowDesigner(true)}
                    className="px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
                  >
                    Open Design Studio
                  </button>
                  <button
                    onClick={() => {
                      setConversationUrl(null);
                      setShowDesigner(false);
                    }}
                    className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
                  >
                    End Conversation
                  </button>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div id="tavus-widget" className="w-full h-96 rounded-lg bg-gray-100 flex items-center justify-center">
                  {isLoading && (
            <div className="text-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                      <p className="mt-4 text-gray-600">Loading conversation...</p>
              </div>
                  )}
            </div>
              </div>
            </div>
          </section>
        ) : (
          /* Design Studio */
          <section className="relative bg-gray-50 py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-gray-900">Design Studio</h2>
                <p className="mt-2 text-gray-600">Create your custom t-shirt design</p>
                
                {/* Design Mode Selector */}
                <div className="mt-6 flex items-center justify-center gap-x-4">
              <button
                    onClick={() => setDesignMode('basic')}
                    className={`px-4 py-2 rounded-md text-sm font-medium ${
                      designMode === 'basic'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    Basic Designer
              </button>
              <button
                    onClick={() => setDesignMode('professional')}
                    className={`px-4 py-2 rounded-md text-sm font-medium ${
                      designMode === 'professional'
                        ? 'bg-blue-600 text-white'
                        : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    Professional Studio
              </button>
                </div>
              
                <div className="mt-4 flex items-center justify-center gap-x-4">
                      <button
                    onClick={() => setShowDesigner(false)}
                    className="px-4 py-2 bg-white text-gray-700 border border-gray-300 rounded-md hover:bg-gray-50"
                  >
                    Back to Home
                      </button>
                      <button
                    onClick={createConversation}
                    disabled={isLoading}
                    className="px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-md hover:from-blue-700 hover:to-purple-700 disabled:opacity-50"
                  >
                    {isLoading ? 'Starting...' : 'Get AI Help'}
                      </button>
                </div>
              </div>
              
              {designMode === 'basic' ? (
                <TShirtDesigner 
                  onDesignComplete={(design) => {
                    console.log('Basic design completed:', design);
                    // Here you can save the design or send it to your backend
                  }}
                />
              ) : (
                <TeemillDesigner 
                  onDesignComplete={(designData) => {
                    console.log('Professional design completed:', designData);
                    // Here you can save the professional design or send it to your backend
                  }}
                />
              )}
        </div>
      </section>
        )}

        {/* Features Section */}
        <section className="py-20 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Why Choose ShirtSz?
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Professional t-shirt design powered by cutting-edge AI technology.
              </p>
        </div>
            <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center mb-4">
                  <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">AI-Powered Design</h3>
                <p className="mt-2 text-gray-600">
                  Get personalized design recommendations from our advanced AI assistant.
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center mb-4">
                  <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">Fast & Easy</h3>
                <p className="mt-2 text-gray-600">
                  Create professional designs in minutes, not hours. Simple and intuitive process.
                </p>
              </div>
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <div className="h-12 w-12 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center mb-4">
                  <svg className="h-6 w-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="text-lg font-semibold text-gray-900">High Quality</h3>
                <p className="mt-2 text-gray-600">
                  Premium materials and printing techniques for the best possible results.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">S</span>
              </div>
              <span className="text-xl font-bold text-gray-900">ShirtSz</span>
            </div>
            <p className="text-gray-600 mb-8">
              Professional t-shirt design powered by AI technology.
            </p>
            <div className="flex justify-center space-x-8 text-sm text-gray-500">
              <Link href="/products" className="hover:text-gray-700">Products</Link>
              <Link href="/about" className="hover:text-gray-700">About</Link>
              <Link href="/contact" className="hover:text-gray-700">Contact</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}