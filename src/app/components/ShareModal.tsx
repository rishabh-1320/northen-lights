import { X, Link as LinkIcon, Mail, Copy, Check, Globe, Lock } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';
import type { Project } from '../App';

interface ShareModalProps {
  project: Project;
  onClose: () => void;
}

export function ShareModal({ project, onClose }: ShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [shareLink] = useState(`https://figma.com/file/${Math.random().toString(36).substr(2, 9)}/${project.name.replace(/\s+/g, '-')}`);
  const [access, setAccess] = useState<'view' | 'edit'>('view');
  const [permission, setPermission] = useState<'anyone' | 'restricted'>('anyone');

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareLink);
    setCopied(true);
    toast.success('Link copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendEmail = () => {
    toast.success('Email invitation sent');
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-[#2c2c2c] rounded-lg shadow-2xl w-full max-w-lg animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#3c3c3c]">
          <div>
            <h2 className="text-sm">Share "{project.name}"</h2>
            <p className="text-xs text-[#999] mt-0.5">Share this project with others</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-[#3c3c3c] rounded-md transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          {/* Email Invite Section */}
          <div>
            <label className="text-xs text-[#999] block mb-2">Invite people</label>
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <Mail className="w-4 h-4 text-[#999] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  placeholder="Email, name, or group"
                  className="w-full bg-[#1e1e1e] border border-[#3c3c3c] rounded-md pl-10 pr-3 py-2 text-xs focus:outline-none focus:border-[#0d99ff] transition-colors"
                />
              </div>
              <button 
                onClick={handleSendEmail}
                className="px-4 py-2 bg-[#0d99ff] hover:bg-[#0b87e6] text-xs rounded-md transition-colors"
              >
                Invite
              </button>
            </div>
          </div>

          <div className="h-px bg-[#3c3c3c]" />

          {/* Link Sharing Section */}
          <div>
            <label className="text-xs text-[#999] block mb-2">Share link</label>
            
            {/* Permission Settings */}
            <div className="flex gap-2 mb-3">
              <select 
                value={permission}
                onChange={(e) => setPermission(e.target.value as 'anyone' | 'restricted')}
                className="flex-1 bg-[#1e1e1e] border border-[#3c3c3c] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#0d99ff] transition-colors appearance-none cursor-pointer"
              >
                <option value="anyone">Anyone with the link</option>
                <option value="restricted">Restricted</option>
              </select>
              <select 
                value={access}
                onChange={(e) => setAccess(e.target.value as 'view' | 'edit')}
                className="flex-1 bg-[#1e1e1e] border border-[#3c3c3c] rounded-md px-3 py-2 text-xs focus:outline-none focus:border-[#0d99ff] transition-colors appearance-none cursor-pointer"
              >
                <option value="view">Can view</option>
                <option value="edit">Can edit</option>
              </select>
            </div>

            {/* Link Display */}
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <LinkIcon className="w-4 h-4 text-[#999] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={shareLink}
                  readOnly
                  className="w-full bg-[#1e1e1e] border border-[#3c3c3c] rounded-md pl-10 pr-3 py-2 text-xs text-[#999] cursor-pointer select-all"
                  onClick={(e) => e.currentTarget.select()}
                />
              </div>
              <button
                onClick={handleCopyLink}
                className="px-4 py-2 bg-[#1e1e1e] hover:bg-[#3c3c3c] border border-[#3c3c3c] text-xs rounded-md transition-colors flex items-center gap-2"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-green-500" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy
                  </>
                )}
              </button>
            </div>

            {/* Permission Info */}
            <div className="mt-2 flex items-start gap-2 text-[10px] text-[#999]">
              {permission === 'anyone' ? (
                <>
                  <Globe className="w-3 h-3 mt-0.5 flex-shrink-0" />
                  <span>Anyone on the internet with this link can {access === 'view' ? 'view' : 'edit'}</span>
                </>
              ) : (
                <>
                  <Lock className="w-3 h-3 mt-0.5 flex-shrink-0" />
                  <span>Only people added can open with this link</span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-[#3c3c3c] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#0d99ff] hover:bg-[#0b87e6] text-xs rounded-md transition-colors"
          >
            Done
          </button>
        </div>
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            transform: translate(-50%, -50%) scale(0.95);
            opacity: 0;
          }
          to {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
      `}</style>
    </>
  );
}