'use client';

import React, { useRef, useState } from 'react';
import { UploadCloudIcon, CheckCircleIcon } from './Icons';

interface UploadAreaProps {
  onFileSelect: (file: File) => void;
  hasError?: boolean;
  selectedFile?: File | null;
}

export const UploadArea: React.FC<UploadAreaProps> = ({
  onFileSelect,
  hasError,
  selectedFile,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) onFileSelect(file);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  };

  return (
    <div>
      <div
        onClick={() => inputRef.current?.click()}
        onDragOver={(e) => { e.preventDefault(); setIsDragOver(true); }}
        onDragLeave={() => setIsDragOver(false)}
        onDrop={handleDrop}
        className={`
          relative border-2 border-dashed rounded-lg p-5 text-center cursor-pointer
          transition-all duration-200
          ${hasError ? 'border-red-400/50' : isDragOver
            ? 'border-[#0d5c63] bg-[#0d5c63]/3'
            : 'border-[#0d5c63]/28 bg-white hover:border-[#0d5c63] hover:bg-[#0d5c63]/3'
          }
        `}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*,.pdf"
          className="hidden"
          onChange={handleChange}
          aria-label="Upload payment screenshot"
        />
        <div className="flex flex-col items-center gap-2">
          <UploadCloudIcon className="w-7 h-7 text-[#0d5c63]" />
          <span className="text-[13px] font-semibold text-[#111827]">
            Click or drag &amp; drop your screenshot
          </span>
          <span className="text-[11px] text-[#9ca3af]">JPG, PNG or PDF — max 5MB</span>
        </div>
      </div>

      {selectedFile && (
        <div className="flex items-center gap-2.5 mt-2.5 px-3.5 py-2.5 bg-emerald-50 rounded-lg text-[13px] text-emerald-800 font-medium">
          <CheckCircleIcon className="w-4 h-4 flex-shrink-0" />
          <span>{selectedFile.name}</span>
        </div>
      )}
    </div>
  );
};
