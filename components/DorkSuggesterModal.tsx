import React, { useState, useEffect } from 'react';
import { XMarkIcon, SparklesIcon, LightBulbIcon } from '@heroicons/react/24/outline';
import { Platform } from '../types';
import { analyzeInput } from '../utils/dorkUtils';

interface DorkSuggesterModalProps {
  onClose: () => void;
  onApplySuggestions: (platformIds: string[]) => void;
  query: string;
  platforms: Platform[];
}

const DorkSuggesterModal: React.FC<DorkSuggesterModalProps> = ({ onClose, onApplySuggestions, query, platforms }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selectedSuggestions, setSelectedSuggestions] = useState<string[]>([]);

  useEffect(() => {
    const getLocalSuggestions = () => {
      if (!query) {
        setError('يرجى إدخال استعلام بحث أولاً.');
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const analyzedInput = analyzeInput(query);
        let suggestedIds: string[] = [];

        // Rule-based engine based on input type
        if (analyzedInput.email) {
          suggestedIds = ['email', 'github', 'pastebin', 'facebook', 'linkedin', 'generic_files', 'whois_dns'];
        } else if (analyzedInput.imageUrl) {
          suggestedIds = ['reverse_image', 'images'];
        } else if (analyzedInput.phone) {
          suggestedIds = ['phone', 'facebook', 'general'];
        } else if (analyzedInput.domain) {
          suggestedIds = ['whois_dns', 'linkedin', 'github', 'archive.org', 'cloud_storage', 'general_files'];
        } else { // Default for username/fullname
          suggestedIds = ['general', 'facebook', 'instagram', 'twitter', 'linkedin', 'github', 'reddit', 'youtube', 'tiktok'];
        }
        
        // Filter to ensure only valid platform IDs from the main list are used
        const validSuggestions = suggestedIds.filter((id: string) => platforms.some(p => p.id === id));
          
        setSuggestions(validSuggestions);
        setSelectedSuggestions(validSuggestions); // Pre-select all suggestions
      } catch (err) {
        console.error("Suggestion Engine Error:", err);
        setError('عذرًا، حدث خطأ أثناء توليد الاقتراحات.');
      } finally {
        setIsLoading(false);
      }
    };

    // Give a little delay for a better perceived loading experience
    const timer = setTimeout(getLocalSuggestions, 300);
    return () => clearTimeout(timer);

  }, [query, platforms]);

  const handleToggleSuggestion = (platformId: string) => {
    setSelectedSuggestions(prev => 
      prev.includes(platformId)
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    );
  };

  const handleApply = () => {
    onApplySuggestions(selectedSuggestions);
    onClose();
  };

  const getPlatformName = (id: string) => platforms.find(p => p.id === id)?.name || id;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100]" onClick={onClose}>
      <div 
        className="bg-secondary-50 dark:bg-secondary-900 rounded-lg shadow-2xl p-6 max-w-lg w-full mx-4 transform transition-all animate-fade-in border border-secondary-200 dark:border-secondary-800"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4 pb-4 border-b border-secondary-200 dark:border-secondary-800">
            <h2 className="text-xl font-bold text-primary-600 dark:text-primary-400 flex items-center gap-2">
                <SparklesIcon className="h-6 w-6" />
                اقتراحات البحث الذكية
            </h2>
            <button onClick={onClose} className="p-1 rounded-full hover:bg-secondary-200 dark:hover:bg-secondary-800">
                <XMarkIcon className="h-6 w-6" />
            </button>
        </div>

        <div className="min-h-[200px]">
          {isLoading && (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
              <p className="mt-4 text-secondary-600 dark:text-secondary-300">جاري تحليل طلبك...</p>
            </div>
          )}

          {error && !isLoading && (
            <div className="p-4 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300 rounded-md">
              <p className="font-semibold">خطأ</p>
              <p>{error}</p>
            </div>
          )}

          {!isLoading && !error && suggestions.length > 0 && (
            <div className="space-y-4">
              <p className="text-secondary-700 dark:text-secondary-300">
                بناءً على بحثك عن "<strong className="text-primary-500">{query}</strong>"، نقترح عليك البحث في المنصات التالية:
              </p>
              <div className="flex flex-wrap gap-2">
                {suggestions.map(platformId => (
                  <button
                    key={platformId}
                    onClick={() => handleToggleSuggestion(platformId)}
                    className={`px-3 py-1.5 rounded-full text-sm font-medium border-2 ${
                      selectedSuggestions.includes(platformId)
                        ? 'bg-primary-500 border-primary-500 text-white'
                        : 'bg-secondary-200 dark:bg-secondary-800 border-transparent hover:border-primary-400'
                    }`}
                  >
                    {getPlatformName(platformId)}
                  </button>
                ))}
              </div>
              <div className="mt-4 p-3 bg-blue-100 dark:bg-blue-900/30 text-blue-800 dark:text-blue-300 text-xs rounded-md border border-blue-200 dark:border-blue-800/50 flex items-start gap-2">
                  <LightBulbIcon className="h-5 w-5 flex-shrink-0 mt-0.5" />
                  <span>يمكنك إلغاء تحديد أي منصة لا ترغب في البحث فيها قبل تطبيق الاقتراحات.</span>
              </div>
            </div>
          )}
          
          {!isLoading && !error && suggestions.length === 0 && (
            <div className="text-center py-8">
                <p className="text-secondary-500">لم نتمكن من العثور على اقتراحات محددة لهذا البحث.</p>
            </div>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-secondary-200 dark:border-secondary-800 flex justify-end gap-3">
           <button
            onClick={onClose}
            className="px-4 py-2 bg-secondary-200 dark:bg-secondary-800 rounded-md hover:bg-secondary-300 dark:hover:bg-secondary-700 font-semibold"
          >
            إلغاء
          </button>
           <button
            onClick={handleApply}
            disabled={isLoading || error !== null || selectedSuggestions.length === 0}
            className="px-6 py-2 bg-primary-600 text-white font-semibold rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:focus:ring-offset-secondary-900 disabled:opacity-50 disabled:cursor-not-allowed transition-transform transform hover:scale-105"
          >
            تطبيق ({selectedSuggestions.length})
          </button>
        </div>
      </div>
    </div>
  );
};

export default DorkSuggesterModal;