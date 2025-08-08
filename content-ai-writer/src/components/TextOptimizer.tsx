'use client';

import { useState } from 'react';
import { Loader2, FileText, Zap, Copy, Check, Sparkles, Edit3 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { useTextOptimization } from '@/hooks/useTextOptimization';
import { createStyledComparison } from '@/lib/diff';

export default function TextOptimizer() {
  const [inputText, setInputText] = useState('');
  const { optimizedText, setOptimizedText, isLoading, error, setError, optimize } = useTextOptimization();
  const [copied, setCopied] = useState(false);
  const [showComparison, setShowComparison] = useState(true);
  const [isEditing, setIsEditing] = useState(false);

  const handleOptimize = async () => {
    if (!inputText.trim()) {
      setError('Please enter some text to optimize');
      return;
    }

    setOptimizedText('');
    setShowComparison(true);
    await optimize(inputText);
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-gray-900 to-slate-800 text-white">
      {/* Header */}
      <div className="bg-slate-800/50 backdrop-blur-sm border-b border-slate-700/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="text-center space-y-4">
            <div className="flex items-center justify-center gap-3">
              <Sparkles className="h-8 w-8 sm:h-10 sm:w-10 text-purple-400" />
              <h1 className="text-2xl sm:text-4xl font-bold bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                SEO Text Optimizer
              </h1>
              <Zap className="h-8 w-8 sm:h-10 sm:w-10 text-yellow-400" />
            </div>
            <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto px-4">
              Transform your content with AI-powered SEO optimization
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="flex flex-col xl:grid xl:grid-cols-2 gap-6 sm:gap-8">
          {/* Left Side - Input */}
          <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/60 p-4 sm:p-6 flex flex-col min-h-[500px] xl:min-h-[600px] shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
              <h2 className="text-lg sm:text-xl font-semibold text-slate-200 flex items-center gap-2">
                <FileText className="h-5 w-5 text-blue-400" />
                Original Text
              </h2>
              <div className="flex items-center gap-4">
                <span className="text-sm text-slate-400">
                  {inputText.length} chars
                </span>
                <span className="text-sm text-slate-400">
                  {inputText.trim() ? `${inputText.split(' ').length} words` : '0 words'}
                </span>
                {inputText.trim() && (
                  <button
                    onClick={() => setIsEditing(!isEditing)}
                    className="flex items-center gap-1 px-3 py-1.5 bg-slate-700/60 text-slate-300 rounded-lg hover:bg-slate-600/60 transition-all duration-200 text-sm shadow-sm"
                  >
                    <Edit3 className="h-4 w-4" />
                    {isEditing ? 'View' : 'Edit'}
                  </button>
                )}
              </div>
            </div>
            
            {/* Single input/display area */}
            <div className="flex-1 min-h-0">
              {!inputText.trim() || isEditing ? (
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type your content here... (supports **bold**, *italic*, ### headings, etc.)"
                  className="w-full h-full min-h-[400px] max-h-[600px] bg-slate-900/60 border border-slate-600/60 rounded-xl p-4 text-slate-200 placeholder-slate-500 resize-none focus:ring-2 focus:ring-purple-500/60 focus:border-purple-500/60 transition-all duration-200 text-sm sm:text-base shadow-inner overflow-y-auto"
                  autoFocus={isEditing}
                />
              ) : (
                <div className="w-full h-full min-h-[400px] max-h-[600px] bg-slate-900/60 border border-slate-600/60 rounded-xl p-4 overflow-y-auto shadow-inner">
                  <div className="prose prose-invert max-w-none text-sm markdown-content leading-relaxed">
                    {showComparison && optimizedText ? (
                      <div 
                        dangerouslySetInnerHTML={{
                          __html: createStyledComparison(inputText, optimizedText).original
                        }}
                      />
                    ) : (
                      <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {inputText}
                      </ReactMarkdown>
                    )}
                  </div>
                </div>
              )}
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-4 gap-3">
              <div className="text-sm text-slate-400 order-2 sm:order-1">
                {inputText.trim() ? 'Ready to optimize' : 'Start typing...'}
              </div>
              
              <button
                onClick={handleOptimize}
                disabled={isLoading || !inputText.trim()}
                className="order-1 sm:order-2 w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-purple-500 via-purple-600 to-blue-600 text-white font-semibold rounded-xl hover:from-purple-600 hover:via-purple-700 hover:to-blue-700 disabled:from-slate-600 disabled:to-slate-600 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 shadow-lg"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Optimizing...
                  </>
                ) : (
                  <>
                    <Zap className="h-5 w-5" />
                    Optimize for SEO
                  </>
                )}
              </button>
            </div>

            {error && (
              <div className="mt-4 p-4 bg-red-900/20 border border-red-500/30 rounded-xl shadow-sm">
                <p className="text-red-300 text-sm">{error}</p>
              </div>
            )}
          </div>

          {/* Right Side - Output */}
          <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/60 p-4 sm:p-6 flex flex-col min-h-[500px] xl:min-h-[600px] shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 gap-2">
              <h2 className="text-lg sm:text-xl font-semibold text-slate-200 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-emerald-400" />
                SEO Optimized
              </h2>
              {optimizedText && (
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-sm text-slate-400">
                    {optimizedText.length} chars
                  </span>
                  <span className="text-sm text-slate-400">
                    {optimizedText.split(' ').length} words
                  </span>
                  <button
                    onClick={() => copyToClipboard(optimizedText)}
                    className="flex items-center gap-2 px-3 py-1.5 bg-emerald-600/80 text-white rounded-lg hover:bg-emerald-600 transition-all duration-200 text-sm shadow-sm"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                </div>
              )}
            </div>
            
            <div className="flex-1 w-full bg-slate-900/60 border border-slate-600/60 rounded-xl p-4 overflow-y-auto min-h-[400px] max-h-[600px] shadow-inner">
              {isLoading ? (
                <div className="flex items-center justify-center h-full min-h-[300px]">
                  <div className="text-center space-y-4">
                    <Loader2 className="h-12 w-12 animate-spin text-purple-400 mx-auto" />
                    <p className="text-slate-400">AI is optimizing your content...</p>
                  </div>
                </div>
              ) : optimizedText ? (
                <div className="prose prose-invert max-w-none text-sm markdown-content leading-relaxed">
                  {showComparison && inputText ? (
                    <div 
                      dangerouslySetInnerHTML={{
                        __html: createStyledComparison(inputText, optimizedText).optimized
                      }}
                    />
                  ) : (
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                      {optimizedText}
                    </ReactMarkdown>
                  )}
                </div>
              ) : (
                <div className="flex items-center justify-center h-full min-h-[300px]">
                  <div className="text-center space-y-4">
                    <div className="h-12 w-12 bg-slate-700/60 rounded-full flex items-center justify-center mx-auto">
                      <Sparkles className="h-6 w-6 text-slate-500" />
                    </div>
                    <p className="text-slate-500">Optimized content will appear here</p>
                  </div>
                </div>
              )}
            </div>
            
            {optimizedText && (
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mt-4 gap-3">
                <div className="flex gap-4 text-sm text-slate-400">
                  <span>
                  </span>
                </div>
                
                <button
                  onClick={() => setShowComparison(!showComparison)}
                  className="w-full sm:w-auto px-4 py-2 bg-slate-700/60 text-slate-300 rounded-lg hover:bg-slate-600/60 transition-all duration-200 text-sm shadow-sm"
                >
                  {showComparison ? 'Hide Comparison' : 'Show Comparison'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
