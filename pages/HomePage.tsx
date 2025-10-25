import React, { useState, useMemo } from 'react';
import { platforms } from '../data/platforms';
import { GeneratedDork } from '../types';
import { generateDorks, analyzeInput } from '../utils/dorkUtils';
import VisualDashboard from '../components/VisualDashboard';
import OcrUploader from '../components/OcrUploader';
import DorkSuggesterModal from '../components/DorkSuggesterModal';
import { MagnifyingGlassIcon, SparklesIcon, ChevronDownIcon, CheckIcon, DocumentMagnifyingGlassIcon, ArrowDownTrayIcon } from '@heroicons/react/24/outline';

const HomePage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(['all', ...platforms.map(p => p.id)]);
  const [generatedDorks, setGeneratedDorks] = useState<GeneratedDork[]>([]);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isSuggesterOpen, setIsSuggesterOpen] = useState(false);
  const [showOcr, setShowOcr] = useState(false);
  
  const handlePlatformToggle = (platformId: string) => {
    if (platformId === 'all') {
      // If 'all' is already selected and we click it, deselect all. Otherwise, select all.
      if(selectedPlatforms.includes('all')) {
        setSelectedPlatforms([]);
      } else {
        setSelectedPlatforms(['all', ...platforms.map(p => p.id)]);
      }
    } else {
      let newSelection = selectedPlatforms.filter(p => p !== 'all');
      if (newSelection.includes(platformId)) {
        newSelection = newSelection.filter(id => id !== platformId);
      } else {
        newSelection.push(platformId);
      }
      // Check if all individual platforms are selected to also check 'all'
      if (newSelection.length === platforms.length) {
          newSelection.unshift('all');
      }
      setSelectedPlatforms(newSelection);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const analyzedInput = analyzeInput(query);
    const platformIdsToGenerate = selectedPlatforms.includes('all')
        ? ['all']
        : selectedPlatforms.filter(id => id !== 'all');
    
    const dorks = generateDorks(analyzedInput, platformIdsToGenerate);
    setGeneratedDorks(dorks);
  };
  
  const handleOcrResult = (text: string) => {
      setQuery(text);
      setShowOcr(false);
  };

  const handleApplySuggestions = (platformIds: string[]) => {
      const allSelected = platformIds.length === platforms.length;
      setSelectedPlatforms(allSelected ? ['all', ...platformIds] : platformIds);
  };

  const handleExport = () => {
    if (generatedDorks.length === 0) return;
    const dataStr = JSON.stringify(generatedDorks, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = 'arsienk_dorks_export.json';
  
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  }
  
  const selectedPlatformNames = useMemo(() => {
    if (selectedPlatforms.includes('all')) return 'كل المنصات';
    if (selectedPlatforms.length === 0) return 'اختر المنصات';
    if (selectedPlatforms.length > 2) return `${selectedPlatforms.length} منصات مختارة`;
    return platforms
      .filter(p => selectedPlatforms.includes(p.id))
      .map(p => p.name)
      .join(', ');
  }, [selectedPlatforms]);

  return (
    <div className="space-y-8">
        {isSuggesterOpen && <DorkSuggesterModal 
            onClose={() => setIsSuggesterOpen(false)}
            onApplySuggestions={handleApplySuggestions}
            query={query}
            platforms={platforms}
        />}
      <div className="text-center animate-in">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400 dark:from-primary-400 dark:to-primary-300 tracking-tight transform hover:scale-105 transition-transform duration-300">
          ARSIENK
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-base sm:text-lg text-secondary-600 dark:text-secondary-400 leading-relaxed">
          جمع وتوحيد وتحليل البصمات الرقمية لأهداف عامة
          <br className="hidden sm:block" />
          <span className="inline-block mt-1 text-sm sm:text-base opacity-75">email / username / domain / phone</span>
        </p>
      </div>

      <div className="max-w-4xl mx-auto p-4 sm:p-6 bg-white/60 dark:bg-secondary-900/60 rounded-2xl shadow-2xl shadow-primary-500/10 dark:shadow-black/30 border border-secondary-200 dark:border-secondary-800 backdrop-blur-xl animate-in transform hover:scale-[1.01] transition-all duration-500">
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex flex-col sm:flex-row items-stretch gap-3">
                <div className="relative flex-grow group">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="أدخل اسم مستخدم، بريد إلكتروني، رقم هاتف..."
                        className="w-full h-full p-4 pl-12 text-base sm:text-lg bg-white dark:bg-secondary-800 border-2 border-secondary-300 dark:border-secondary-700 focus:border-primary-500 dark:focus:border-primary-500 rounded-full outline-none transition-all duration-300 text-center sm:text-right shadow-inner placeholder:text-secondary-400 dark:placeholder:text-secondary-600 group-hover:border-primary-400"
                    />
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 text-secondary-400 dark:text-secondary-600 pointer-events-none transition-transform duration-300 group-hover:scale-110">
                        <svg className="h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>
                <button
                    type="submit"
                    className="w-full sm:w-auto min-w-[120px] flex-shrink-0 flex items-center justify-center gap-2 px-6 sm:px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold rounded-full hover:from-primary-600 hover:to-primary-700 focus:outline-none focus:ring-4 focus:ring-primary-500/50 dark:focus:ring-offset-secondary-950 transition-all duration-300 transform hover:scale-105 hover:-translate-y-0.5 active:translate-y-0.5 shadow-lg hover:shadow-2xl hover:shadow-primary-600/40"
                >
                    <MagnifyingGlassIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                    <span className="text-base sm:text-lg">بحث</span>
                </button>
            </div>
          
          <div className="relative">
             <button 
                type="button" 
                onClick={() => setIsDropdownOpen(!isDropdownOpen)} 
                className="w-full flex justify-between items-center p-4 bg-white/80 dark:bg-secondary-800/80 rounded-xl text-right shadow-sm hover:shadow-md border border-secondary-200 dark:border-secondary-700 transition-all duration-300 transform hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-400 group"
            >
                <span className="font-medium text-sm sm:text-base">{selectedPlatformNames}</span>
                <ChevronDownIcon className={`h-5 w-5 transform transition-transform duration-300 text-secondary-400 group-hover:text-primary-500 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>
             {isDropdownOpen && (
                 <div className="absolute top-full mt-2 w-full bg-white dark:bg-secondary-800 rounded-lg shadow-xl border dark:border-secondary-700 z-20 max-h-60 overflow-y-auto p-2 animate-fade-in">
                     
                        <div onClick={() => handlePlatformToggle('all')} className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-secondary-100 dark:hover:bg-secondary-700 cursor-pointer">
                            <div className={`h-5 w-5 border-2 rounded-sm flex items-center justify-center transition-all ${selectedPlatforms.includes('all') ? 'bg-primary-500 border-primary-500' : 'border-secondary-300 dark:border-secondary-600'}`}>{selectedPlatforms.includes('all') && <CheckIcon className="h-4 w-4 text-white" />}</div>
                            <span className="font-bold">تحديد الكل</span>
                        </div>
                        <div className="border-t border-secondary-200 dark:border-secondary-700 my-1"></div>
                         {platforms.map(platform => (
                             <div key={platform.id} onClick={() => handlePlatformToggle(platform.id)} className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-secondary-100 dark:hover:bg-secondary-700 cursor-pointer">
                                 <div className={`h-5 w-5 border-2 rounded-sm flex items-center justify-center transition-all ${selectedPlatforms.includes(platform.id) ? 'bg-primary-500 border-primary-500' : 'border-secondary-300 dark:border-secondary-600'}`}>{selectedPlatforms.includes(platform.id) && <CheckIcon className="h-4 w-4 text-white" />}</div>
                                 <platform.icon className={`h-5 w-5 ${platform.color || ''}`} />
                                 <span>{platform.name}</span>
                             </div>
                         ))}
                     
                 </div>
             )}
          </div>
          
          <div className="flex items-center justify-center gap-2 sm:gap-3 pt-4 animate-in">
            <button
                type="button"
                onClick={() => setIsSuggesterOpen(true)}
                disabled={!query.trim()}
                title="اقتراح ذكي للمنصات"
                className="group relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-secondary-100 dark:bg-secondary-800 text-secondary-700 dark:text-secondary-200 font-medium rounded-full hover:bg-secondary-200 dark:hover:bg-secondary-700 transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:focus:ring-offset-secondary-900"
            >
                <SparklesIcon className="h-5 w-5 transform transition-transform group-hover:rotate-12" />
                <span className="absolute -bottom-8 text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">اقتراح ذكي</span>
            </button>
             <button
                type="button"
                onClick={() => setShowOcr(!showOcr)}
                title="استخراج نص من صورة"
                className="group relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-secondary-100 dark:bg-secondary-800 text-secondary-700 dark:text-secondary-200 font-medium rounded-full hover:bg-secondary-200 dark:hover:bg-secondary-700 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:focus:ring-offset-secondary-900"
            >
                <DocumentMagnifyingGlassIcon className="h-5 w-5 transform transition-transform group-hover:rotate-6" />
                <span className="absolute -bottom-8 text-xs opacity-0 group-hover:opacity-100 transition-opacity">معالجة صورة</span>
            </button>
             <button
                type="button"
                onClick={handleExport}
                disabled={generatedDorks.length === 0}
                title="تصدير النتائج كـ JSON"
                className="group relative flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 bg-secondary-100 dark:bg-secondary-800 text-secondary-700 dark:text-secondary-200 font-medium rounded-full hover:bg-secondary-200 dark:hover:bg-secondary-700 transition-all duration-300 hover:scale-110 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:focus:ring-offset-secondary-900"
            >
                <ArrowDownTrayIcon className="h-5 w-5 transform transition-transform group-hover:translate-y-0.5" />
                <span className="absolute -bottom-8 text-xs opacity-0 group-hover:opacity-100 transition-opacity">تصدير JSON</span>
            </button>
          </div>
        </form>
      </div>

      {showOcr && <div className="mt-6"><OcrUploader onOcrComplete={handleOcrResult} /></div>}

      {generatedDorks.length > 0 && (
        <VisualDashboard dorks={generatedDorks} />
      )}
    </div>
  );
};

export default HomePage;