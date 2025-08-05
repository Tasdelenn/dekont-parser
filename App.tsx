
import React, { useState, useEffect } from 'react';
import type { ReceiptData } from './types';
import { extractInfoFromReceipt } from './services/geminiService';
import FileUpload from './components/FileUpload';
import ResultDisplay from './components/ResultDisplay';
import Loader from './components/Loader';
import { FileIcon, ErrorIcon } from './components/Icons';

const App: React.FC = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [filePreviewUrl, setFilePreviewUrl] = useState<string | null>(null);
  const [receiptData, setReceiptData] = useState<ReceiptData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!selectedFile) {
      setFilePreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(selectedFile);
    setFilePreviewUrl(objectUrl);

    // Free memory when the component unmounts
    return () => URL.revokeObjectURL(objectUrl);
  }, [selectedFile]);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    setError(null); // Clear previous errors on new file selection
  };
  
  const handleExtract = async () => {
    if (!selectedFile) return;
    
    setIsLoading(true);
    setError(null);
    setReceiptData(null);

    try {
      const data = await extractInfoFromReceipt(selectedFile);
      setReceiptData(data);
      setSelectedFile(null); // Clear file after successful extraction
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Bilinmeyen bir hata oluştu.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = () => {
    setSelectedFile(null);
    setFilePreviewUrl(null);
    setReceiptData(null);
    setError(null);
    setIsLoading(false);
  };
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-4 sm:p-6 lg:p-8 font-sans">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
            <div className="inline-flex items-center justify-center bg-indigo-100 text-indigo-600 rounded-full p-3 mb-4">
                <FileIcon className="w-10 h-10" />
            </div>
            <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">Dekont Bilgi Çıkarıcı</h1>
            <p className="mt-2 text-lg text-slate-600">Dekontunuzu yükleyin, gerisini yapay zekaya bırakın.</p>
        </header>

        <main className="w-full">
            {receiptData ? (
                <ResultDisplay data={receiptData} onClear={handleClear} />
            ) : (
                <div className="bg-white p-8 rounded-xl shadow-lg space-y-6">
                    <FileUpload onFileSelect={handleFileSelect} filePreviewUrl={filePreviewUrl} selectedFile={selectedFile} />
                    {error && (
                        <div className="flex items-center p-4 bg-red-50 text-red-700 border border-red-200 rounded-lg">
                            <ErrorIcon className="w-6 h-6 mr-3 flex-shrink-0"/>
                            <p className="text-sm font-medium">{error}</p>
                        </div>
                    )}
                    <div className="flex justify-end">
                        <button
                            onClick={handleExtract}
                            disabled={!selectedFile || isLoading}
                            className="w-full sm:w-auto flex items-center justify-center px-8 py-3 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-all duration-300"
                        >
                            {isLoading ? <Loader /> : 'Bilgileri Çıkar'}
                        </button>
                    </div>
                </div>
            )}
        </main>

        <footer className="text-center mt-12">
            <p className="text-sm text-slate-500">
                Gemini API ile güçlendirilmiştir.
            </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
