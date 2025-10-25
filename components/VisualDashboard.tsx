import React, { useMemo, useState, useEffect } from 'react';
import { GeneratedDork, Platform } from '../types';
import { ClipboardDocumentIcon, ArrowTopRightOnSquareIcon, MapPinIcon, TrashIcon } from '@heroicons/react/24/outline';
import MapPreview from './MapPreview';

interface VisualDashboardProps {
  dorks: GeneratedDork[];
  onDeleteDork: (id: string) => void;
}

const INITIAL_LOAD_COUNT = 10;
const BATCH_LOAD_COUNT = 15;
const LOAD_INTERVAL_MS = 1500;

const extractLocations = (text: string): { lat: number; lng: number }[] => {
  const regex = /-?\d{1,3}\.\d{4,},\s*-?\d{1,3}\.\d{4,}/g;
  const matches = text.match(regex);
  if (!matches) {
    return [];
  }
  return matches.map(match => {
    const [lat, lng] = match.split(',').map(Number);
    return { lat, lng };
  });
};

const DorkCard: React.FC<{ dork: GeneratedDork; platform: Platform; onDelete: () => void }> = ({ dork, platform, onDelete }) => {
    const [notification, setNotification] = useState<string | null>(null);
    const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number } | null>(null);
    const locations = useMemo(() => extractLocations(dork.dork), [dork.dork]);

    const showNotification = (message: string) => {
        setNotification(message);
        setTimeout(() => setNotification(null), 2000);
    };

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        showNotification('تم نسخ الاستعلام!');
    };

    const handleSearch = (dorkStr: string) => {
        if (dorkStr.startsWith('http')) {
            window.open(dorkStr, '_blank', 'noopener,noreferrer');
        } else {
            const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(dorkStr)}`;
            window.open(searchUrl, '_blank', 'noopener,noreferrer');
        }
    };
    
    return (
        <div className={`relative flex flex-col justify-between p-4 ${platform.bgColor} rounded-lg border dark:border-secondary-700/80 transition-all duration-300 shadow-lg hover:shadow-xl dark:hover:shadow-black/30 hover:border-primary-400 dark:hover:border-primary-500 hover:scale-[1.02] border-l-4 ${platform.borderColor}`}>
            {notification && (
                <div className="absolute top-2 right-2 bg-green-600 text-white px-2 py-1 text-xs rounded-md shadow-lg z-10">
                    {notification}
                </div>
            )}
             <button onClick={onDelete} className="absolute top-2 left-2 p-1 text-secondary-400 hover:text-red-500 rounded-full hover:bg-red-100 dark:hover:bg-red-900/50">
                <TrashIcon className="h-4 w-4" />
            </button>
            <div>
                <p className="font-semibold text-secondary-800 dark:text-secondary-100">{dork.name}</p>
                <p className="text-sm text-secondary-600 dark:text-secondary-400 mb-2">{dork.description}</p>
                <code className="block text-sm p-2 bg-white/50 dark:bg-black/20 rounded-md text-left break-all select-all font-mono" dir="ltr">
                    {dork.dork}
                </code>
            </div>

            {locations.length > 0 && (
                <div className="mt-3 space-y-2">
                    <h4 className="text-xs font-semibold flex items-center gap-1 text-secondary-600 dark:text-secondary-400"><MapPinIcon className="h-4 w-4" /> تم العثور على مواقع:</h4>
                    <div className="flex flex-wrap gap-1">
                        {locations.map((loc, index) => (
                            <button 
                                key={index}
                                onClick={() => setSelectedLocation(loc)}
                                className={`px-1.5 py-0.5 text-xs rounded-full border transition-colors ${selectedLocation?.lat === loc.lat && selectedLocation?.lng === loc.lng ? 'bg-primary-500 text-white border-primary-500' : 'bg-secondary-200 dark:bg-secondary-700 border-transparent hover:bg-secondary-300 dark:hover:bg-secondary-600'}`}
                            >
                                #{index + 1}
                            </button>
                        ))}
                        {selectedLocation && <button onClick={() => setSelectedLocation(null)} className="px-1.5 py-0.5 text-xs rounded-full border bg-red-500 text-white border-transparent">إخفاء</button>}
                    </div>
                    {selectedLocation && (
                        <div className="h-40 rounded-md overflow-hidden border dark:border-secondary-700 mt-1">
                            <MapPreview latitude={selectedLocation.lat} longitude={selectedLocation.lng} />
                        </div>
                    )}
                </div>
            )}

            <div className="flex items-center gap-2 mt-4">
                <button onClick={() => handleCopy(dork.dork)} className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm font-medium rounded-md transition-colors text-secondary-700 dark:text-secondary-200 bg-secondary-200/50 dark:bg-secondary-700/50 ${platform.hoverBgColor}`}>
                    <ClipboardDocumentIcon className="h-4 w-4" />
                    <span>نسخ</span>
                </button>
                <button onClick={() => handleSearch(dork.dork)} className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white bg-primary-600 rounded-md hover:bg-primary-700 transition-colors">
                    <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                    <span>بحث</span>
                </button>
            </div>
        </div>
    )
};

const VisualDashboard: React.FC<VisualDashboardProps> = ({ dorks, onDeleteDork }) => {
  const [displayedDorks, setDisplayedDorks] = useState<GeneratedDork[]>([]);

  useEffect(() => {
    setDisplayedDorks([]); // Reset on new dorks
    
    setDisplayedDorks(dorks.slice(0, INITIAL_LOAD_COUNT));

    if (dorks.length > INITIAL_LOAD_COUNT) {
      const intervalId = setInterval(() => {
        setDisplayedDorks(prevDisplayed => {
          if (prevDisplayed.length >= dorks.length) {
            clearInterval(intervalId);
            return prevDisplayed;
          }
          const nextBatch = dorks.slice(prevDisplayed.length, prevDisplayed.length + BATCH_LOAD_COUNT);
          return [...prevDisplayed, ...nextBatch];
        });
      }, LOAD_INTERVAL_MS);

      return () => clearInterval(intervalId);
    }
  }, [dorks]);

  const groupedDorks = useMemo(() => {
    return displayedDorks.reduce((acc, dork) => {
      const platformName = dork.platform.name;
      if (!acc[platformName]) {
        acc[platformName] = { platform: dork.platform, dorks: [] };
      }
      acc[platformName].dorks.push(dork);
      return acc;
    }, {} as Record<string, { platform: GeneratedDork['platform']; dorks: GeneratedDork[] }>);
  }, [displayedDorks]);

  const sortedGroupNames = useMemo(() => Object.keys(groupedDorks).sort((a,b) => groupedDorks[b].dorks.length - groupedDorks[a].dorks.length), [groupedDorks]);

  return (
    <div className="space-y-6 mt-12">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-secondary-800 dark:text-secondary-200">
          نتائج البحث ({displayedDorks.length} / {dorks.length} استعلام)
        </h2>
        {displayedDorks.length < dorks.length && (
            <p className="text-sm text-secondary-500 animate-pulse mt-1">
                جاري تحميل المزيد من النتائج...
            </p>
        )}
      </div>

      <div className="space-y-8">
        {sortedGroupNames.map(platformName => {
          const group = groupedDorks[platformName];
          const PlatformIcon = group.platform.icon;
          return (
            <div key={platformName}>
              <div className={`flex items-center gap-3 mb-4 pb-2 border-b-2 ${group.platform.borderColor || 'border-primary-500'}`}>
                <PlatformIcon className={`h-8 w-8 ${group.platform.color || 'text-primary-500'}`} />
                <h3 className="text-xl font-bold text-secondary-800 dark:text-secondary-200">{platformName} <span className="text-sm font-normal text-secondary-500">({group.dorks.length})</span></h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {group.dorks.map(dork => (
                    <DorkCard key={dork.id} dork={dork} platform={group.platform} onDelete={() => onDeleteDork(dork.id)} />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default VisualDashboard;