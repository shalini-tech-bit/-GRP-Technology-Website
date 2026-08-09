import React, { useState } from 'react';
import { UploadedDrawing } from '../../types';
import { Upload, X, FileCheck, AlertCircle, FileText, ShieldCheck } from 'lucide-react';

interface CADUploadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onUploadSuccess: (drawing: UploadedDrawing) => void;
}

export const CADUploadModal: React.FC<CADUploadModalProps> = ({
  isOpen,
  onClose,
  onUploadSuccess,
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  if (!isOpen) return null;

  const allowedExtensions = ['pdf', 'dwg', 'dxf', 'step', 'stp', 'obj', 'glb', 'jpg', 'png'];

  const validateAndProcessFile = (file: File) => {
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (!allowedExtensions.includes(ext)) {
      setError(`Unsupported file extension .${ext}. Allowed extensions: .PDF, .DWG, .DXF, .STEP, .STP, .OBJ, .GLB, .JPG, .PNG.`);
      setSelectedFile(null);
      return;
    }

    // Client-side MIME type check where available
    const mime = file.type;
    const knownMimes = [
      'application/pdf',
      'image/jpeg',
      'image/png',
      'model/gltf-binary',
      'application/x-dwg',
      'application/dxf',
      'application/step',
      'application/octet-stream',
      '', // Browser empty MIME fallback for custom CAD binaries
    ];

    if (mime && !knownMimes.includes(mime)) {
      setError(`MIME type validation error: Invalid media type "${mime}".`);
      setSelectedFile(null);
      return;
    }

    // Size limit check (max 50 MB)
    if (file.size > 50 * 1024 * 1024) {
      setError('File size exceeds maximum allowed limit of 50 MB.');
      setSelectedFile(null);
      return;
    }

    setError(null);
    setSelectedFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = () => {
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  const handleUpload = () => {
    if (!selectedFile) return;
    setIsUploading(true);

    setTimeout(() => {
      const uploaded: UploadedDrawing = {
        id: 'dwg-' + Date.now(),
        fileName: selectedFile.name,
        fileSize: (selectedFile.size / (1024 * 1024)).toFixed(2) + ' MB',
        fileType: selectedFile.name.split('.').pop()?.toUpperCase() || 'CAD',
        mimeType: selectedFile.type || 'application/octet-stream',
        uploadDate: new Date().toISOString().split('T')[0],
      };
      setIsUploading(false);
      onUploadSuccess(uploaded);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-grp-black border border-grp-steel rounded-2xl overflow-hidden shadow-2xl p-6 relative animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white p-1 rounded-lg hover:bg-grp-steel/50"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="p-2.5 rounded-xl bg-grp-red/20 border border-grp-red/40">
            <Upload className="w-6 h-6 text-grp-red" />
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">Upload CAD / Technical Drawing</h3>
            <p className="text-gray-400 text-xs">File Extension, MIME & Size Validation</p>
          </div>
        </div>

        {/* Drag Drop Target */}
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
            dragActive
              ? 'border-grp-red bg-grp-red/10'
              : 'border-grp-steel bg-grp-charcoal hover:border-grp-red/50'
          }`}
        >
          <input
            type="file"
            id="cadFileInput"
            className="hidden"
            accept=".pdf,.dwg,.dxf,.step,.stp,.obj,.glb,.jpg,.png"
            onChange={handleFileSelect}
          />
          <label htmlFor="cadFileInput" className="cursor-pointer block">
            <FileText className="w-10 h-10 text-grp-red mx-auto mb-2" />
            <span className="text-white font-bold text-sm block">
              Click to browse or drag and drop CAD file
            </span>
            <span className="text-gray-400 text-xs block mt-1">
              Accepted: .PDF, .DWG, .DXF, .STEP, .STP, .OBJ, .GLB, .JPG, .PNG (Max 50 MB)
            </span>
          </label>
        </div>

        {/* Security / Validation Note */}
        <div className="mt-3 p-2.5 rounded-lg bg-grp-charcoal border border-grp-steel/60 text-[11px] text-gray-400 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>Client-side extension, MIME type, and max 50 MB file size validation active.</span>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mt-3 p-3 rounded-lg bg-red-950/60 border border-red-800/80 text-red-200 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Selected File Details */}
        {selectedFile && (
          <div className="mt-4 p-3 rounded-xl bg-grp-steel/40 border border-grp-steel flex items-center justify-between">
            <div className="flex items-center gap-3 overflow-hidden">
              <FileCheck className="w-6 h-6 text-emerald-400 shrink-0" />
              <div className="truncate">
                <span className="text-white font-bold text-xs block truncate">
                  {selectedFile.name}
                </span>
                <span className="text-gray-400 text-[10px]">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB • {selectedFile.type || 'Binary'}
                </span>
              </div>
            </div>
            <button
              onClick={() => setSelectedFile(null)}
              className="text-gray-400 hover:text-red-400 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Action buttons */}
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-grp-steel/40 text-gray-300 text-xs font-semibold hover:bg-grp-steel"
          >
            CANCEL
          </button>
          <button
            onClick={handleUpload}
            disabled={!selectedFile || isUploading}
            className={`px-5 py-2 rounded-lg text-white text-xs font-bold uppercase tracking-wider flex items-center gap-2 ${
              selectedFile && !isUploading
                ? 'bg-grp-red hover:bg-grp-redHover shadow-glow-red'
                : 'bg-grp-steel/60 cursor-not-allowed opacity-50'
            }`}
          >
            {isUploading ? 'ATTACHING DRAWING...' : 'ATTACH TO QUOTE'}
          </button>
        </div>
      </div>
    </div>
  );
};
