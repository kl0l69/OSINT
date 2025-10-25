
import React from 'react';

interface LegalModalProps {
  onAccept: () => void;
}

const LegalModal: React.FC<LegalModalProps> = ({ onAccept }) => {
  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100]">
      <div className="bg-secondary-50 dark:bg-secondary-900 rounded-lg shadow-2xl p-8 max-w-lg w-full mx-4 animate-fade-in border border-secondary-200 dark:border-secondary-800">
        <h2 className="text-2xl font-bold mb-4 text-primary-600 dark:text-primary-400">Legal Disclaimer and Notice</h2>
        <div className="space-y-4 text-secondary-700 dark:text-secondary-300">
          <p>
            Welcome to ARSIENK. This application is designed for educational and research purposes in the field of Open Source Intelligence (OSINT).
          </p>
          <p className="font-semibold text-secondary-800 dark:text-secondary-100">
            By using this application, you agree to the following terms:
          </p>
          <ul className="list-disc list-inside space-y-2">
            <li>
              You are fully responsible for how you use the collected data.
            </li>
            <li>
              The application must only be used to collect **publicly available information**.
            </li>
            <li>
              It is strictly prohibited to use this application to violate others' privacy, for harassment, or for any other illegal or unethical purposes.
            </li>
            <li>
              The developers are not responsible for any misuse of the application or its results.
            </li>
          </ul>
        </div>
        <div className="mt-8 flex justify-end">
          <button
            onClick={onAccept}
            className="px-6 py-2 bg-primary-600 text-white font-semibold rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 dark:focus:ring-offset-secondary-900 transition-transform transform hover:scale-105"
          >
            I Agree and Accept the Terms
          </button>
        </div>
      </div>
    </div>
  );
};

export default LegalModal;