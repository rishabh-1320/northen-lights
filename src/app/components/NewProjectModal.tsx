import { X, Link2, Upload, CheckCircle2, Loader2 } from 'lucide-react';
import { useState, useRef } from 'react';

interface NewProjectModalProps {
  onClose: () => void;
}

export function NewProjectModal({ onClose }: NewProjectModalProps) {
  const [projectName, setProjectName] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Generate a shareable link based on project name
  const generateLink = () => {
    const slug = projectName.toLowerCase().replace(/\s+/g, '-') || 'untitled-project';
    const randomId = Math.random().toString(36).substring(2, 8);
    return `https://figma.com/file/${randomId}/${slug}`;
  };

  const shareableLink = generateLink();

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareableLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('video/')) {
      setUploadedFile(file);
    } else {
      alert('Please upload a valid video file');
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleCreateProject = () => {
    if (!projectName.trim()) {
      alert('Please enter a project name');
      return;
    }

    setIsProcessing(true);

    // Simulate video processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsComplete(true);

      // Close modal after success message
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 3000);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm flex items-center justify-center"
        onClick={onClose}
      >
        {/* Modal */}
        <div
          className="bg-[#1e1e1e] rounded-lg shadow-2xl w-full max-w-lg mx-4 animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 border-b border-[#333]">
            <h2 className="text-base">Create New Project</h2>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-[#2c2c2c] rounded-md transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Content */}
          <div className="p-5 space-y-4">
            {/* Project Name Input */}
            <div>
              <label className="block text-sm text-[#ccc] mb-2">
                Project Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
                placeholder="Enter project name..."
                className="w-full bg-[#2c2c2c] border border-[#333] rounded-md px-3 py-2 text-sm text-white placeholder-[#999] focus:outline-none focus:border-[#0d99ff]"
                autoFocus
              />
            </div>

            {/* Shareable Link */}
            <div>
              <label className="block text-sm text-[#ccc] mb-2">
                Shareable Link
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={shareableLink}
                  readOnly
                  className="flex-1 bg-[#2c2c2c] border border-[#333] rounded-md px-3 py-2 text-sm text-[#999] select-all"
                />
                <button
                  onClick={handleCopyLink}
                  className="flex items-center gap-2 px-4 py-2 bg-[#2c2c2c] hover:bg-[#3c3c3c] border border-[#333] rounded-md text-sm transition-colors"
                >
                  {copiedLink ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-green-400" />
                      <span className="text-green-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-4 h-4" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <p className="text-xs text-[#999] mt-1.5">
                Share this link with collaborators to give them access
              </p>
            </div>

            {/* Video Upload */}
            <div>
              <label className="block text-sm text-[#ccc] mb-2">
                Upload Video (Optional)
              </label>
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <div
                onClick={handleUploadClick}
                className="border-2 border-dashed border-[#333] rounded-lg p-6 text-center hover:border-[#0d99ff] hover:bg-[#0d99ff]/5 transition-all cursor-pointer"
              >
                {uploadedFile ? (
                  <div className="flex items-center justify-center gap-3">
                    <div className="p-2 bg-[#0d99ff]/20 rounded-lg">
                      <CheckCircle2 className="w-5 h-5 text-[#0d99ff]" />
                    </div>
                    <div className="text-left">
                      <p className="text-sm text-white">{uploadedFile.name}</p>
                      <p className="text-xs text-[#999]">
                        {(uploadedFile.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex justify-center mb-3">
                      <div className="p-3 bg-[#2c2c2c] rounded-full">
                        <Upload className="w-6 h-6 text-[#999]" />
                      </div>
                    </div>
                    <p className="text-sm text-white mb-1">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-[#999]">
                      MP4, MOV, AVI, WebM (max. 500MB)
                    </p>
                  </>
                )}
              </div>
              {uploadedFile && (
                <p className="text-xs text-[#0d99ff] mt-2">
                  ✓ Video will be automatically processed and split into clips
                </p>
              )}
            </div>

            {/* Processing Status */}
            {isProcessing && (
              <div className="bg-[#2c2c2c] rounded-lg p-4 flex items-center gap-3">
                <Loader2 className="w-5 h-5 text-[#0d99ff] animate-spin" />
                <div className="flex-1">
                  <p className="text-sm text-white mb-1">Processing video...</p>
                  <div className="w-full bg-[#1e1e1e] rounded-full h-1.5">
                    <div className="bg-[#0d99ff] h-1.5 rounded-full animate-progress" style={{ width: '60%' }} />
                  </div>
                </div>
              </div>
            )}

            {/* Success Status */}
            {isComplete && (
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-green-400" />
                <p className="text-sm text-green-400">
                  Project created successfully! Redirecting...
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-2 px-5 py-4 border-t border-[#333]">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-[#2c2c2c] hover:bg-[#3c3c3c] rounded-md text-sm transition-colors"
              disabled={isProcessing}
            >
              Cancel
            </button>
            <button
              onClick={handleCreateProject}
              disabled={!projectName.trim() || isProcessing || isComplete}
              className="px-4 py-2 bg-[#0d99ff] hover:bg-[#0b87e6] disabled:bg-[#666] disabled:cursor-not-allowed rounded-md text-sm transition-colors flex items-center gap-2"
            >
              {isProcessing ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Processing...
                </>
              ) : isComplete ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  Created
                </>
              ) : (
                'Create Project'
              )}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            transform: scale(0.95);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
        @keyframes progress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
        .animate-progress {
          animation: progress 3s ease-in-out;
        }
      `}</style>
    </>
  );
}
