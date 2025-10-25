
import React, { useState, useMemo } from 'react';
import { linuxCommands } from '../data/linuxCommands';
import { windowsCommands } from '../data/windowsCommands';
import { Command } from '../types';
import { CommandLineIcon, MagnifyingGlassIcon, ClipboardDocumentIcon } from '@heroicons/react/24/outline';

const ToolsPage: React.FC = () => {
    // State management
    const [activeTab, setActiveTab] = useState<'linux' | 'windows'>('linux');
    const [searchTerm, setSearchTerm] = useState('');
    const [notification, setNotification] = useState<string | null>(null);

    // Data based on active tab
    const commands: Command[] = useMemo(() => (activeTab === 'linux' ? linuxCommands : windowsCommands), [activeTab]);

    // Filtering logic
    const filteredCommands = useMemo(() => {
        if (!searchTerm.trim()) {
            return commands;
        }
        const lowercasedFilter = searchTerm.toLowerCase();
        return commands.filter(command =>
            command.name.toLowerCase().includes(lowercasedFilter) ||
            command.description.toLowerCase().includes(lowercasedFilter) ||
            command.category.toLowerCase().includes(lowercasedFilter)
        );
    }, [commands, searchTerm]);

    // Grouping logic
    const groupedCommands = useMemo(() => {
        return filteredCommands.reduce((acc, command) => {
            const { category } = command;
            if (!acc[category]) {
                acc[category] = [];
            }
            acc[category].push(command);
            return acc;
        }, {} as Record<string, Command[]>);
    }, [filteredCommands]);

    const showNotification = (message: string) => {
        setNotification(message);
        setTimeout(() => setNotification(null), 2000);
    };

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        showNotification(`تم نسخ: ${text}`);
    };

    const TabButton: React.FC<{ tabId: 'linux' | 'windows'; label: string }> = ({ tabId, label }) => (
        <button
            onClick={() => setActiveTab(tabId)}
            className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${
                activeTab === tabId
                    ? 'bg-white dark:bg-secondary-800 border-b-2 border-primary-500 text-primary-600 dark:text-primary-400'
                    : 'text-secondary-500 hover:text-secondary-700 dark:hover:text-secondary-200'
            }`}
        >
            {label}
        </button>
    );
    
    // The CommandCard component
    const CommandCard: React.FC<{ command: Command }> = ({ command }) => (
        <div className="bg-white dark:bg-secondary-800/50 rounded-lg shadow p-4 border border-secondary-200 dark:border-secondary-700/80 transition-shadow hover:shadow-lg">
            <div className="flex justify-between items-start">
                <h3 className="font-bold text-primary-600 dark:text-primary-400">{command.name}</h3>
                <button 
                    onClick={() => handleCopy(command.example)} 
                    className="p-1 rounded-full text-secondary-500 hover:bg-secondary-200 dark:hover:bg-secondary-700 hover:text-secondary-800 dark:hover:text-secondary-100"
                    title="نسخ المثال"
                >
                    <ClipboardDocumentIcon className="h-5 w-5" />
                </button>
            </div>
            <p className="text-sm text-secondary-600 dark:text-secondary-400 mt-1">{command.description}</p>
            <div className="mt-4 space-y-2">
                <div>
                    <p className="text-xs font-semibold text-secondary-500">الاستخدام:</p>
                    <code className="block text-sm p-2 bg-secondary-100 dark:bg-secondary-900 rounded break-words font-mono" dir="ltr">{command.usage}</code>
                </div>
                <div>
                    <p className="text-xs font-semibold text-secondary-500">مثال:</p>
                    <code className="block text-sm p-2 bg-secondary-100 dark:bg-secondary-900 rounded break-words font-mono" dir="ltr">{command.example}</code>
                </div>
            </div>
        </div>
    );

    return (
        <div className="space-y-6">
            {notification && (
                <div className="fixed top-20 right-5 bg-green-500 text-white px-4 py-2 rounded-md shadow-lg z-[101]">
                    {notification}
                </div>
            )}
            <div className="text-center">
                <h1 className="text-3xl md:text-4xl font-extrabold text-secondary-800 dark:text-secondary-200">مكتبة الأدوات والأوامر</h1>
                <p className="mt-2 max-w-2xl mx-auto text-md text-secondary-600 dark:text-secondary-400">
                    مرجع سريع لأوامر Linux و Windows المستخدمة في OSINT والأمن السيبراني.
                </p>
            </div>
            
            <div className="sticky top-16 bg-secondary-50/80 dark:bg-secondary-950/80 backdrop-blur-md z-40 py-4">
                 <div className="max-w-4xl mx-auto">
                    {/* Tabs */}
                    <div className="border-b border-secondary-200 dark:border-secondary-800 mb-4">
                        <nav className="-mb-px flex space-x-4" aria-label="Tabs">
                           <TabButton tabId="linux" label="أوامر Linux" />
                           <TabButton tabId="windows" label="أوامر Windows" />
                        </nav>
                    </div>

                    {/* Search Bar */}
                    <div className="relative">
                        <MagnifyingGlassIcon className="h-5 w-5 text-secondary-400 absolute right-4 top-1/2 -translate-y-1/2" />
                        <input
                            type="text"
                            placeholder={`ابحث في ${filteredCommands.length} أمر...`}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full p-3 pr-12 bg-white dark:bg-secondary-800 border border-secondary-300 dark:border-secondary-700 rounded-full focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-colors shadow-sm"
                        />
                    </div>
                </div>
            </div>

            <div className="max-w-4xl mx-auto">
                {Object.keys(groupedCommands).length > 0 ? (
                    <div className="space-y-8">
                        {Object.entries(groupedCommands).map(([category, cmds]) => (
                            <div key={category}>
                                <div className="flex items-center gap-3 mb-4">
                                    <CommandLineIcon className="h-6 w-6 text-primary-500" />
                                    <h2 className="text-xl font-bold text-secondary-700 dark:text-secondary-300">{category}</h2>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {cmds.map(command => (
                                        <CommandCard key={command.name} command={command} />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <p className="text-secondary-500">لم يتم العثور على أوامر تطابق بحثك.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ToolsPage;
