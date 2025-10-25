import React, { useState, useCallback } from 'react';
import { createWorker } from 'tesseract.js';
import { ArrowUpTrayIcon, DocumentTextIcon, SparklesIcon, XCircleIcon } from '@heroicons/react/24/outline';

interface OcrUploaderProps {
  onOcrComplete: (text: string) => void;
}

const OcrUploader: React.FC<OcrUploaderProps> = ({ onOcrComplete }) => {
  const [image, setImage] = useState<string | null>(null);
  const [text, setText] = useState<string | null>(null);
  const [status, setStatus] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setText(null);
        setError(null);
        setStatus('');
      };
      reader.readAsDataURL(file);
    }
  };

  const processImage = useCallback(async () => {
    if (!image) return;

    setIsLoading(true);
    setError(null);
    setStatus('...جاري تهيئة العامل');

    try {
      setStatus('تحميل نموذج اللغة...');
      const worker = await createWorker('eng+ara');
      setStatus('جاري التعرّف على النص...');
      const { data: { text } } = await worker.recognize(image);
      setText(text);
      await worker.terminate();
      setStatus('اكتمل!');
    } catch (err) {
      console.error(err);
      setError('حدث خطأ أثناء معالجة الصورة. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  }, [image]);
  
  const handleUseText = () => {
    if (text) {
        onOcrComplete(text);
    }
  }

  const resetState = () => {
      setImage(null);
      setText(null);
      setStatus('');
      setIsLoading(false);
      setError(null);
  }

  return (
    <div className="w-full p-6 bg-white/90 dark:bg-secondary-800/90 rounded-xl shadow-lg border border-secondary-200 dark:border-secondary-700 space-y-4 backdrop-blur-sm transform transition-all duration-500 hover:shadow-xl hover:scale-[1.01]">
        <h3 className="text-xl font-bold text-center text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400 dark:from-primary-400 dark:to-primary-300">
            استخراج النص من صورة (OCR)
        </h3>
        
        <div className="relative border-2 border-dashed border-secondary-300 dark:border-secondary-600 hover:border-primary-500 dark:hover:border-primary-400 rounded-xl p-8 text-center transition-all duration-300 group">
            <input
                type="file"
                id="ocr-upload"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
            />
            {image ? (
                <div className="relative inline-block group">
                    <div className="relative overflow-hidden rounded-lg shadow-md transition-transform duration-300 transform group-hover:scale-[1.02]">
                        <img src={image} alt="Preview" className="max-h-60 mx-auto rounded-lg transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300"></div>
                    </div>
                    <button 
                        onClick={resetState} 
                        className="absolute -top-3 -right-3 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 shadow-lg transform transition-all duration-300 hover:scale-110 hover:rotate-12"
                    >
                        <XCircleIcon className="h-5 w-5" />
                    </button>
                </div>
            ) : (
                <label 
                    htmlFor="ocr-upload" 
                    className="cursor-pointer flex flex-col items-center gap-3 text-secondary-500 hover:text-primary-600 transition-all duration-300 transform hover:scale-105"
                >
                    <div className="p-4 rounded-full bg-secondary-100 dark:bg-secondary-700/50 group-hover:bg-primary-50 dark:group-hover:bg-primary-900/20 transition-colors duration-300">
                        <ArrowUpTrayIcon className="h-10 w-10 transform transition-transform group-hover:scale-110 group-hover:-translate-y-1" />
                    </div>
                    <span className="font-medium">انقر لرفع صورة</span>
                    <span className="text-xs text-secondary-400 dark:text-secondary-500">PNG، JPG، GIF حتى 10 ميجابايت</span>
                </label>
            )}
        </div>
        
        {image && !isLoading && !text && (
            <button
                onClick={processImage}
                disabled={isLoading}
                className="w-full flex items-center justify-center gap-3 px-6 py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-bold rounded-xl hover:from-primary-600 hover:to-primary-700 focus:outline-none focus:ring-4 focus:ring-primary-500/30 dark:focus:ring-primary-500/50 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 group shadow-lg hover:shadow-xl"
            >
                <SparklesIcon className="h-6 w-6 transform transition-transform group-hover:rotate-12" />
                <span className="text-lg">استخراج النص</span>
            </button>
        )}

        {isLoading && (
            <div className="space-y-3 text-center py-6">
                <div className="animate-spin w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full mx-auto"></div>
                <p className="text-base font-medium text-secondary-600 dark:text-secondary-400 animate-pulse">{status}</p>
            </div>
        )}
        
        {error && (
            <div className="p-4 bg-red-100/80 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-xl text-sm border border-red-200 dark:border-red-800/50 backdrop-blur-sm">
                <p className="font-semibold mb-1">حدث خطأ</p>
                <p>{error}</p>
            </div>
        )}
        
        {text && !isLoading && (
            <div className="space-y-4 animate-in">
                <div className="flex items-center gap-2 text-primary-600 dark:text-primary-400">
                    <DocumentTextIcon className="h-6 w-6"/>
                    <h4 className="font-bold text-lg">النص المستخرج:</h4>
                </div>
                <div className="relative group">
                    <textarea
                        readOnly
                        value={text}
                        rows={5}
                        className="w-full p-4 bg-white dark:bg-secondary-900/50 rounded-xl text-secondary-700 dark:text-secondary-300 border-2 border-secondary-200 dark:border-secondary-700/50 shadow-inner focus:ring-2 focus:ring-primary-500/50 transition-all duration-300 font-mono text-sm resize-none"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-white dark:from-secondary-900/50 to-transparent pointer-events-none"></div>
                </div>
                <button
                    onClick={handleUseText}
                    className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-xl hover:from-green-600 hover:to-green-700 focus:outline-none focus:ring-4 focus:ring-green-500/30 dark:focus:ring-green-500/50 transition-all duration-300 transform hover:scale-[1.02] shadow-lg hover:shadow-xl group"
                >
                    <ArrowUpTrayIcon className="h-5 w-5 transform -rotate-90 transition-transform group-hover:translate-x-1" />
                    <span>استخدام هذا النص في البحث</span>
                </button>
            </div>
        )}
    </div>
  );
};

export default OcrUploader;