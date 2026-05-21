import { X, Maximize2, Volume2, VolumeX, ExternalLink, Share2, FileText, Calendar, CheckSquare, Copy, Download } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Project } from '../App';
import { ShareModal } from './ShareModal';

interface VideoModalProps {
  project: Project;
  onClose: () => void;
  onOpenCanvas: () => void;
}

export function VideoModal({ project, onClose, onOpenCanvas }: VideoModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [activeTab, setActiveTab] = useState<'summary' | 'mom' | 'transcript' | 'actions'>('summary');
  const [showShareModal, setShowShareModal] = useState(false);
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  useEffect(() => {
    // Auto-play video when modal opens
    if (videoRef.current) {
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.log('Auto-play prevented:', error);
          setIsPlaying(false);
        });
      }
    }

    // Close on Escape key
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
      // Pause video when modal closes
      if (videoRef.current) {
        videoRef.current.pause();
      }
    };
  }, [onClose]);

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        const playPromise = videoRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsPlaying(true);
            })
            .catch(error => {
              console.log('Play prevented:', error);
            });
        }
      }
    }
  };

  const handleMuteToggle = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (videoRef.current) {
      videoRef.current.currentTime = time;
      setCurrentTime(time);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        const fullscreenPromise = videoRef.current.requestFullscreen();
        if (fullscreenPromise !== undefined) {
          fullscreenPromise.catch(error => {
            console.log('Fullscreen not supported or blocked:', error);
          });
        }
      }
    }
  };

  const handleOpenCanvas = () => {
    onOpenCanvas();
  };

  const handleCopy = (item: string) => {
    // Fallback copy method for browsers that block Clipboard API
    const textarea = document.createElement('textarea');
    textarea.value = item;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    
    try {
      document.execCommand('copy');
      setCopiedItem(item);
      setTimeout(() => setCopiedItem(null), 2000);
    } catch (err) {
      console.error('Failed to copy text:', err);
    } finally {
      document.body.removeChild(textarea);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed right-0 top-0 h-full w-full max-w-2xl bg-[#1e1e1e] shadow-2xl z-50 flex flex-col animate-slide-in">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#333]">
          <h2 className="text-sm truncate pr-4">{project.name}</h2>
          <div className="flex items-center gap-2">
            <button
              onClick={handleOpenCanvas}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0d99ff] hover:bg-[#0b87e6] text-white text-xs rounded-md transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Open in Canvas
            </button>
            <button
              onClick={() => setShowShareModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2c2c2c] hover:bg-[#3c3c3c] text-white text-xs rounded-md transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share
            </button>
            <button
              onClick={onClose}
              className="p-1.5 hover:bg-[#2c2c2c] rounded-md transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Video Player */}
        <div className="relative bg-black">
          <video
            ref={videoRef}
            src={project.videoUrl}
            className="w-full aspect-video"
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={handleLoadedMetadata}
            onClick={handlePlayPause}
          />

          {/* Video Controls Overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
            <div className="flex items-center gap-3">
              <button
                onClick={handlePlayPause}
                className="text-white hover:text-[#0d99ff] transition-colors"
              >
                {isPlaying ? (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6 4h4v16H6V4zm8 0h4v16h-4V4z" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" />
                  </svg>
                )}
              </button>

              <div className="flex-1 flex items-center gap-2">
                <span className="text-xs text-white">{formatTime(currentTime)}</span>
                <input
                  type="range"
                  min="0"
                  max={duration || 0}
                  value={currentTime}
                  onChange={handleSeek}
                  className="flex-1 h-1 bg-[#666] rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white"
                />
                <span className="text-xs text-white">{formatTime(duration)}</span>
              </div>

              <button
                onClick={handleMuteToggle}
                className="text-white hover:text-[#0d99ff] transition-colors"
              >
                {isMuted ? (
                  <VolumeX className="w-5 h-5" />
                ) : (
                  <Volume2 className="w-5 h-5" />
                )}
              </button>

              <button
                onClick={handleFullscreen}
                className="text-white hover:text-[#0d99ff] transition-colors"
              >
                <Maximize2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-[#333]">
          <div className="flex items-center gap-1 px-4 py-2">
            <button
              onClick={() => setActiveTab('summary')}
              className={`text-xs px-3 py-1.5 rounded-md transition-colors ${
                activeTab === 'summary' ? 'bg-[#0d99ff] text-white' : 'hover:bg-[#2c2c2c] text-[#999]'
              }`}
            >
              Summary
            </button>
            <button
              onClick={() => setActiveTab('mom')}
              className={`text-xs px-3 py-1.5 rounded-md transition-colors ${
                activeTab === 'mom' ? 'bg-[#0d99ff] text-white' : 'hover:bg-[#2c2c2c] text-[#999]'
              }`}
            >
              MOM
            </button>
            <button
              onClick={() => setActiveTab('transcript')}
              className={`text-xs px-3 py-1.5 rounded-md transition-colors ${
                activeTab === 'transcript' ? 'bg-[#0d99ff] text-white' : 'hover:bg-[#2c2c2c] text-[#999]'
              }`}
            >
              Transcript
            </button>
            <button
              onClick={() => setActiveTab('actions')}
              className={`text-xs px-3 py-1.5 rounded-md transition-colors ${
                activeTab === 'actions' ? 'bg-[#0d99ff] text-white' : 'hover:bg-[#2c2c2c] text-[#999]'
              }`}
            >
              Actions
            </button>
          </div>
        </div>

        {/* Summary Panel */}
        {activeTab === 'summary' && (
          <div className="flex-1 overflow-y-auto p-4">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="text-sm mb-1">Summary</h3>
                <p className="text-xs text-[#999]">
                  Edited {project.lastModified} by {project.owner}
                </p>
              </div>
              <button
                onClick={() => handleCopy(project.summary)}
                className="p-2 hover:bg-[#2c2c2c] rounded-md transition-colors"
                title="Copy all summary"
              >
                <Copy className="w-4 h-4 text-[#666] hover:text-[#0d99ff]" />
              </button>
            </div>

            <div className="space-y-2">
              {project.summary.split('\n').map((line, index) => {
                return (
                  <div
                    key={index}
                    className="group flex gap-3 p-2 hover:bg-[#2c2c2c] rounded-md transition-colors"
                  >
                    <span className="text-xs text-[#0d99ff] shrink-0 w-12">
                      {index + 1}
                    </span>
                    <p className="text-xs text-[#ccc] leading-relaxed flex-1">
                      {line}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* MOM Panel */}
        {activeTab === 'mom' && (
          <div className="flex-1 overflow-y-auto p-4">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="text-sm mb-1">Minutes of Meeting (MOM)</h3>
                <p className="text-xs text-[#999]">
                  Edited {project.lastModified} by {project.owner}
                </p>
              </div>
              <button
                onClick={() => handleCopy(project.mom)}
                className="p-2 hover:bg-[#2c2c2c] rounded-md transition-colors"
                title="Copy all MOM"
              >
                <Copy className="w-4 h-4 text-[#666] hover:text-[#0d99ff]" />
              </button>
            </div>

            <div className="space-y-2">
              {project.mom.split('\n').map((line, index) => {
                return (
                  <div
                    key={index}
                    className="group flex gap-3 p-2 hover:bg-[#2c2c2c] rounded-md transition-colors"
                  >
                    <span className="text-xs text-[#0d99ff] shrink-0 w-12">
                      {index + 1}
                    </span>
                    <p className="text-xs text-[#ccc] leading-relaxed flex-1">
                      {line}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Transcript Section */}
        {activeTab === 'transcript' && (
          <div className="flex-1 overflow-y-auto p-4">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="text-sm mb-1">Transcript</h3>
                <p className="text-xs text-[#999]">
                  Edited {project.lastModified} by {project.owner}
                </p>
              </div>
              <button
                onClick={() => handleCopy(project.transcript)}
                className="p-2 hover:bg-[#2c2c2c] rounded-md transition-colors"
                title="Copy all transcript"
              >
                <Copy className="w-4 h-4 text-[#666] hover:text-[#0d99ff]" />
              </button>
            </div>

            <div className="space-y-2">
              {project.transcript.split('\n').map((line, index) => {
                const [timestamp, ...textParts] = line.split(' - ');
                const text = textParts.join(' - ');
                
                return (
                  <div
                    key={index}
                    className="group flex gap-3 p-2 hover:bg-[#2c2c2c] rounded-md transition-colors"
                  >
                    <span 
                      className="text-xs text-[#0d99ff] shrink-0 w-12 cursor-pointer"
                      onClick={() => {
                        const [mins, secs] = timestamp.split(':').map(Number);
                        const timeInSeconds = mins * 60 + secs;
                        if (videoRef.current) {
                          videoRef.current.currentTime = timeInSeconds;
                        }
                      }}
                    >
                      {timestamp}
                    </span>
                    <p className="text-xs text-[#ccc] leading-relaxed flex-1">
                      {text}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Actions Section */}
        {activeTab === 'actions' && (
          <div className="flex-1 overflow-y-auto p-4">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h3 className="text-sm mb-1">Actions</h3>
                <p className="text-xs text-[#999]">
                  Edited {project.lastModified} by {project.owner}
                </p>
              </div>
              <button
                onClick={() => handleCopy(project.actions)}
                className="p-2 hover:bg-[#2c2c2c] rounded-md transition-colors"
                title="Copy all actions"
              >
                <Copy className="w-4 h-4 text-[#666] hover:text-[#0d99ff]" />
              </button>
            </div>

            <div className="space-y-2">
              {project.actions.split('\n').map((line, index) => {
                return (
                  <div
                    key={index}
                    className="group flex gap-3 p-2 hover:bg-[#2c2c2c] rounded-md transition-colors"
                  >
                    <span className="text-xs text-[#0d99ff] shrink-0 w-12">
                      {index + 1}
                    </span>
                    <p className="text-xs text-[#ccc] leading-relaxed flex-1">
                      {line}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Share Modal */}
        {showShareModal && (
          <ShareModal
            project={project}
            onClose={() => setShowShareModal(false)}
          />
        )}
      </div>

      <style>{`
        @keyframes slide-in {
          from {
            transform: translateX(100%);
          }
          to {
            transform: translateX(0);
          }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
    </>
  );
}