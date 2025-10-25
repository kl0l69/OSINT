import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { SunIcon, MoonIcon, CodeBracketIcon, InformationCircleIcon, HomeIcon, WrenchScrewdriverIcon, Cog6ToothIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

interface HeaderProps {
  onSettingsClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onSettingsClick }) => {
  const { theme, setTheme } = useTheme();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
  isActive
        ? 'bg-primary-600 text-white'
        : 'text-secondary-700 dark:text-secondary-300 hover:bg-secondary-200 dark:hover:bg-secondary-800'
    }`;
    
  const mobileNavLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block flex items-center gap-3 px-4 py-3 rounded-md text-base font-medium ${
      isActive
        ? 'bg-primary-600 text-white'
        : 'text-secondary-700 dark:text-secondary-200 hover:bg-secondary-200 dark:hover:bg-secondary-800'
    }`;


  const toggleTheme = () => {
    // Simple toggle for the button, the Settings modal has the 3-way toggle
    setTheme(theme === 'dark' ? 'light' : theme === 'light' ? 'dark' : 'light');
  };
    
  return (
    <header className="bg-white/90 dark:bg-secondary-950/90 backdrop-blur-xl sticky top-0 z-50 border-b border-secondary-200 dark:border-secondary-800 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 sm:h-18">
          <div className="flex items-center gap-4 sm:gap-6">
            <NavLink 
                to="/" 
                className="flex items-center gap-2 text-lg sm:text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400 dark:from-primary-400 dark:to-primary-300 hover:scale-105 transition-transform duration-300"
            >
              <CodeBracketIcon className="h-7 w-7 sm:h-8 sm:w-8 text-primary-500 transform transition-transform hover:rotate-12" />
              <span>アルシンク <span className="text-xs sm:text-sm font-light text-secondary-500 opacity-75"> "\ </span></span>
            </NavLink>
            <nav className="hidden md:flex items-center gap-2">
              <NavLink 
                to="/" 
                className={({ isActive }) => `
                    flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300
                    ${isActive 
                        ? 'bg-primary-500 text-white shadow-md hover:shadow-lg transform hover:scale-105' 
                        : 'text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800 hover:text-primary-600 dark:hover:text-primary-400'
                    }
                `}
              >
                <HomeIcon className="h-5 w-5" />
                <span>البحث</span>
              </NavLink>
              <NavLink 
                to="/tools" 
                className={({ isActive }) => `
                    flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300
                    ${isActive 
                        ? 'bg-primary-500 text-white shadow-md hover:shadow-lg transform hover:scale-105' 
                        : 'text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800 hover:text-primary-600 dark:hover:text-primary-400'
                    }
                `}
              >
                <WrenchScrewdriverIcon className="h-5 w-5" />
                <span>الأدوات</span>
              </NavLink>
              <NavLink 
                to="/about" 
                className={({ isActive }) => `
                    flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-300
                    ${isActive 
                        ? 'bg-primary-500 text-white shadow-md hover:shadow-lg transform hover:scale-105' 
                        : 'text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800 hover:text-primary-600 dark:hover:text-primary-400'
                    }
                `}
              >
                <InformationCircleIcon className="h-5 w-5" />
                <span>حول</span>
              </NavLink>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="group p-2 rounded-lg text-secondary-600 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300 hover:scale-110"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <SunIcon className="h-5 w-5 sm:h-6 sm:w-6 transform transition-transform group-hover:rotate-45" />
              ) : (
                <MoonIcon className="h-5 w-5 sm:h-6 sm:w-6 transform transition-transform group-hover:-rotate-12" />
              )}
            </button>
            <button
              onClick={onSettingsClick}
              className="group p-2 rounded-lg text-secondary-600 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300 hover:scale-110"
              aria-label="Open settings"
            >
              <Cog6ToothIcon className="h-5 w-5 sm:h-6 sm:w-6 transform transition-transform group-hover:rotate-90" />
            </button>
            <div className="md:hidden">
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="group p-2 rounded-lg text-secondary-600 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all duration-300 hover:scale-110"
                    aria-label="Open menu"
                >
                    {isMobileMenuOpen ? (
                        <XMarkIcon className="h-5 w-5 sm:h-6 sm:w-6 transform transition-transform group-hover:rotate-90" />
                    ) : (
                        <Bars3Icon className="h-5 w-5 sm:h-6 sm:w-6 transform transition-transform group-hover:translate-y-0.5" />
                    )}
                </button>
            </div>
          </div>
        </div>
      </div>
       {/* Mobile Menu */}
       <div className={`fixed inset-x-0 top-16 z-50 transition-all duration-500 transform ${
           isMobileMenuOpen 
               ? 'translate-y-0 opacity-100' 
               : '-translate-y-full opacity-0 pointer-events-none'
       }`}>
        <div className="border-y border-secondary-200 dark:border-secondary-800 bg-white/95 dark:bg-secondary-900/95 backdrop-blur-lg shadow-lg">
            <nav className="container mx-auto p-4 space-y-2">
                 <NavLink 
                    to="/" 
                    className={({ isActive }) => `
                        flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all duration-300
                        ${isActive 
                            ? 'bg-primary-500 text-white shadow-md transform hover:scale-[1.02]' 
                            : 'text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800 hover:text-primary-600 dark:hover:text-primary-400'
                        }
                    `}
                    onClick={() => setIsMobileMenuOpen(false)}
                >
                    <HomeIcon className="h-5 w-5" />
                    <span>البحث</span>
                </NavLink>
                <NavLink 
                    to="/tools" 
                    className={({ isActive }) => `
                        flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all duration-300
                        ${isActive 
                            ? 'bg-primary-500 text-white shadow-md transform hover:scale-[1.02]' 
                            : 'text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800 hover:text-primary-600 dark:hover:text-primary-400'
                        }
                    `}
                    onClick={() => setIsMobileMenuOpen(false)}
                >
                    <WrenchScrewdriverIcon className="h-5 w-5" />
                    <span>الأدوات</span>
                </NavLink>
                <NavLink 
                    to="/about" 
                    className={({ isActive }) => `
                        flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-all duration-300
                        ${isActive 
                            ? 'bg-primary-500 text-white shadow-md transform hover:scale-[1.02]' 
                            : 'text-secondary-700 dark:text-secondary-300 hover:bg-secondary-100 dark:hover:bg-secondary-800 hover:text-primary-600 dark:hover:text-primary-400'
                        }
                    `}
                    onClick={() => setIsMobileMenuOpen(false)}
                >
                    <InformationCircleIcon className="h-5 w-5" />
                    <span>حول</span>
                </NavLink>
            </nav>
        </div>
      </div>
      
      {/* Backdrop */}
      {isMobileMenuOpen && (
        <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 transition-opacity duration-500"
            onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </header>
  );
};

export default Header;