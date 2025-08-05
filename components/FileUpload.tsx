
import React, { useState, useRef, useCallback } from 'react';
import { UploadIcon, FileIcon } from './Icons';

interface FileUploadProps {
  onFileSelect: (file: File) => void;
  filePreviewUrl: string | null;
  selectedFile: File | null;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileSelect, filePreviewUrl, selectedFile }) => {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDragIn = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.dataTransfer.items && e.dataTransfer.items.length > 0) {
      setIsDragging(true);
    }
  }, []);

  const handleDragOut = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFileSelect(e.dataTransfer.files[0]);
      e.dataTransfer.clearData();
    }
  }, [onFileSelect]);

  const onButtonClick = () => {
    inputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileSelect(e.target.files[0]);
    }
  };

  return (
    <div 
        className={`w-full p-8 border-2 ${isDragging ? 'border-indigo-600 bg-indigo-50' : 'border-dashed border-slate-300'} rounded-xl text-center transition-all duration-300 ease-in-out`}
        onDragEnter={handleDragIn}
        onDragLeave={handleDragOut}
        onDragOver={handleDrag}
        onDrop={handleDrop}
    >
        <input
            ref={inputRef}
            type="file"
            className="hidden"
            accept="image/png, image/jpeg, image/webp, application/pdf"
            onChange={handleFileChange}
        />
        {filePreviewUrl ? (
            <div className="flex flex-col items-center">
                {selectedFile?.type.startsWith('image/') ? (
                     <img src={filePreviewUrl} alt="Dekont önizlemesi" className="max-h-48 w-auto rounded-lg shadow-md mb-4" />
                ) : (
                    <div className="flex flex-col items-center justify-center bg-slate-100 p-6 rounded-lg shadow-md mb-4">
                        <FileIcon className="w-16 h-16 text-slate-500" />
                    </div>
                )}
                <p className="text-sm font-medium text-slate-700 truncate max-w-xs">{selectedFile?.name}</p>
                <button
                    onClick={onButtonClick}
                    className="mt-2 text-sm text-indigo-600 hover:text-indigo-800 font-semibold"
                >
                    Farklı bir dosya seç
                </button>
            </div>
        ) : (
            <div className="flex flex-col items-center" onClick={onButtonClick} role="button" tabIndex={0}>
                <UploadIcon className="w-12 h-12 text-slate-400 mb-4" />
                <h3 className="text-lg font-semibold text-slate-800">Dekontu buraya sürükleyin veya seçin</h3>
                <p className="text-slate-500 mt-1 text-sm">PNG, JPG, WEBP veya PDF formatında olabilir.</p>
            </div>
        )}
    </div>
  );
};

export default FileUpload;
