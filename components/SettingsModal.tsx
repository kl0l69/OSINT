// Settings modal - responsible for user settings.
// شرح بسيط وبالعامية عشان تبقى واضحة.
import React, { useState, useEffect } from 'react';
import { useTheme, Theme } from '../context/ThemeContext';
import { XMarkIcon, KeyIcon, ClockIcon, PaintBrushIcon, LanguageIcon, ComputerDesktopIcon, SunIcon, MoonIcon } from '@heroicons/react/24/outline';

interface SettingsModalProps {
  onClose: () => void;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ onClose }) => {
  const { theme, setTheme } = useTheme();
  const [githubApiKey, setGithubApiKey] = useState('');
  const [rateLimit, setRateLimit] = useState(1000);
  const [notification, setNotification] = useState<string | null>(null);

  useEffect(() => {
    const savedApiKey = localStorage.getItem('arsienk_github_api_key') || '';
    const savedRateLimit = localStorage.getItem('arsienk_rate_limit');
    setGithubApiKey(savedApiKey);
    if (savedRateLimit) {
      setRateLimit(parseInt(savedRateLimit, 10));
    }
  }, []);

  const showNotification = (message: string) => {
    setNotification(message);
    setTimeout(() => setNotification(null), 2500);
  };
  
  const handleSave = () => {
    localStorage.setItem('arsienk_github_api_key', githubApiKey);
    localStorage.setItem('arsienk_rate_limit', rateLimit.toString());
    showNotification('تم حفظ الإعدادات بنجاح!');
  };

  const handleClearApiKey = () => {
    setGithubApiKey('');
    localStorage.removeItem('arsienk_github_api_key');
    showNotification('تم حذف مفتاح API.');
  }

  const ThemeButton: React.FC<{ value: Theme, icon: React.FC<any>, label: string }> = ({ value, icon: Icon, label }) => (
      <button 
        onClick={() => setTheme(value)}
        className={`flex-1 p-3 rounded-lg border-2 flex flex-col items-center gap-2 ${
            theme === value 
            ? 'bg-primary-100 dark:bg-primary-900/50 border-primary-500 text-primary-600 dark:text-primary-300' 
            : 'bg-secondary-100 dark:bg-secondary-800 border-transparent hover:border-secondary-300 dark:hover:border-secondary-700'
        }`}
      >
          <Icon className="h-6 w-6" />
          <span className="text-sm font-medium">{label}</span>
      </button>
  )

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100]" onClick={onClose}>
      {notification && (
        <div className="fixed top-5 right-5 bg-green-500 text-white px-4 py-2 rounded-md shadow-lg transition-transform animate-pulse z-[101]">
          {notification}
        </div>
      )}
      <div 
        className="bg-secondary-50 dark:bg-secondary-900 rounded-lg shadow-2xl p-6 max-w-2xl w-full mx-4 transform transition-all animate-fade-in border border-secondary-200 dark:border-secondary-800"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-secondary-200 dark:border-secondary-800">
            <h2 className="text-2xl font-bold text-primary-600 dark:text-primary-400">الإعدادات</h2>
            <button onClick={onClose} className="p-1 rounded-full hover:bg-secondary-200 dark:hover:bg-secondary-800">
                <XMarkIcon className="h-6 w-6" />
            </button>
        </div>

        <div className="space-y-8 max-h-[70vh] overflow-y-auto pr-2">
            {/* Appearance Section */}
            <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-lg font-semibold"><PaintBrushIcon className="h-5 w-5" />المظهر</h3>
                <div className="p-4 bg-white dark:bg-secondary-800/50 rounded-lg">
                    <label className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">السمة (Theme)</label>
                    <div className="flex gap-3">
                       <ThemeButton value="light" icon={SunIcon} label="فاتح" />
                       <ThemeButton value="dark" icon={MoonIcon} label="داكن" />
                       <ThemeButton value="system" icon={ComputerDesktopIcon} label="النظام" />
                    </div>
                </div>
                 <div className="p-4 bg-white dark:bg-secondary-800/50 rounded-lg">
                    <label htmlFor="language" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">اللغة (Language)</label>
                    <div className="relative">
                        <LanguageIcon className="h-5 w-5 text-secondary-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <select id="language" disabled className="w-full bg-white dark:bg-secondary-700 border border-secondary-300 dark:border-secondary-600 rounded-md py-2 pr-3 pl-10 focus:ring-primary-500 focus:border-primary-500 cursor-not-allowed opacity-60">
                            <option>العربية (قيد التطوير...)</option>
                            <option>English (Coming soon...)</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* API Keys Section */}
            <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-lg font-semibold"><KeyIcon className="h-5 w-5" />مفاتيح API</h3>
                <div className="p-4 bg-white dark:bg-secondary-800/50 rounded-lg">
                    <label htmlFor="github-api-key" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">مفتاح GitHub API (اختياري)</label>
                    <div className="relative">
                        <input
                            id="github-api-key"
                            type="password"
                            value={githubApiKey}
                            onChange={(e) => setGithubApiKey(e.target.value)}
                            placeholder="ghp_..."
                            className="w-full bg-white dark:bg-secondary-700 border border-secondary-300 dark:border-secondary-600 rounded-md py-2 pr-3 pl-4 focus:ring-primary-500 focus:border-primary-500"
                        />
                    </div>
                    {githubApiKey && (
                        <button onClick={handleClearApiKey} className="text-xs text-red-500 hover:underline mt-1">
                            حذف المفتاح
                        </button>
                    )}
                    <div className="mt-3 p-3 bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-300 text-xs rounded-md border border-yellow-200 dark:border-yellow-500/30">
                        <strong>تحذير أمني:</strong> يتم تخزين مفاتيح API في `localStorage` بالمتصفح. هذا آمن للاستخدام الشخصي ولكن لا تشاركه مع الآخرين.
                    </div>
                </div>
            </div>

            {/* Advanced Section */}
             <div className="space-y-4">
                <h3 className="flex items-center gap-2 text-lg font-semibold"><ClockIcon className="h-5 w-5" />إعدادات متقدمة</h3>
                <div className="p-4 bg-white dark:bg-secondary-800/50 rounded-lg">
                    <label htmlFor="rate-limit" className="block text-sm font-medium text-secondary-700 dark:text-secondary-300 mb-2">
                        الفاصل الزمني للعمليات المجمّعة (مللي ثانية)
                    </label>
                    <input
                        id="rate-limit"
                        type="number"
                        min="100"
                        step="100"
                        value={rateLimit}
                        onChange={(e) => setRateLimit(Number(e.target.value))}
                        className="w-full bg-white dark:bg-secondary-700 border border-secondary-300 dark:border-secondary-600 rounded-md py-2 px-3 focus:ring-primary-500 focus:border-primary-500"
                    />
                    <p className="text-xs text-secondary-500 mt-1">
                        تأخير بين كل طلب في عمليات البحث المجمّعة لتجنب الحظر. القيمة الموصى بها: 800-1500.
                    </p>
                </div>
            </div>

        </div>

        <div className="mt-6 pt-4 border-t border-secondary-200 dark:border-secondary-800 flex justify-end gap-3">
           <button
            onClick={onClose}
            className="px-4 py-2 bg-secondary-200 dark:bg-secondary-800 rounded-md hover:bg-secondary-300 dark:hover:bg-secondary-700 transition-colors font-semibold"
          >
            إغلاق
          </button>
           <button
            onClick={handleSave}
            className="px-6 py-2 bg-primary-600 text-white font-semibold rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:focus:ring-offset-secondary-900 transition-transform transform hover:scale-105"
          >
            حفظ التغييرات
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;