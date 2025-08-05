
import React, { useState } from 'react';
import type { ReceiptData } from '../types';
import { CopyIcon, CheckIcon } from './Icons';

interface ResultDisplayProps {
  data: ReceiptData;
  onClear: () => void;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ data, onClear }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  const displayLabels: Record<keyof ReceiptData, string> = {
    isim: "İsim",
    soyisim: "Soyisim",
    iban: "IBAN",
    bankaAdi: "Banka Adı",
    adres: "Adres",
    telefon: "Telefon",
    tutar: "Tutar",
    paraBirimi: "Para Birimi",
    ucret: "İşlem Ücreti",
    tarih: "Tarih",
    aciklama: "Açıklama",
  };

  return (
    <div className="w-full bg-white p-8 rounded-xl shadow-lg animate-fade-in">
        <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-slate-800">Çıkarılan Bilgiler</h2>
            <button
                onClick={handleCopy}
                className="flex items-center space-x-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors duration-200"
            >
                {copied ? <CheckIcon className="w-5 h-5 text-green-500" /> : <CopyIcon className="w-5 h-5" />}
                <span>{copied ? 'Kopyalandı!' : 'JSON Olarak Kopyala'}</span>
            </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {(Object.keys(data) as Array<keyof ReceiptData>).map((key) => {
                const value = data[key];
                if (value === null || value === undefined) return null;
                
                let currencySuffix = '';
                if (data.paraBirimi) {
                    if (key === 'tutar') {
                        currencySuffix = ` ${data.paraBirimi}`;
                    } else if (key === 'ucret' && typeof value === 'number' && value > 0) {
                        currencySuffix = ` ${data.paraBirimi}`;
                    }
                }

                return (
                    <div key={key} className="py-2">
                        <p className="text-sm font-semibold text-slate-500">{displayLabels[key]}</p>
                        <p className="text-lg text-slate-900 font-mono">
                            {typeof value === 'number' ? value.toLocaleString('tr-TR') : value}{currencySuffix}
                        </p>
                    </div>
                );
            })}
        </div>

      <div className="mt-8 border-t pt-6 flex justify-end">
        <button
            onClick={onClear}
            className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all"
        >
            Yeni Dekont Tara
        </button>
      </div>
    </div>
  );
};

export default ResultDisplay;
