import { MoreHorizontal, Star, Play, Download, Share2, Maximize2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import type { Project } from '../App';
import { ShareModal } from './ShareModal';
import { toast } from 'sonner@2.0.3';

interface ProjectCardProps {
  project: Project;
  onClick: () => void;
  onOpenCanvas?: (project: Project) => void;
}

export function ProjectCard({ project, onClick, onOpenCanvas }: ProjectCardProps) {
  const [isStarred, setIsStarred] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentRef = cardRef.current;
    if (currentRef) {
      currentRef.addEventListener('click', onClick);
    }
    return () => {
      if (currentRef) {
        currentRef.removeEventListener('click', onClick);
      }
    };
  }, [onClick]);

  useEffect(() => {
    const currentRef = dropdownRef.current;
    const handleClickOutside = (event: MouseEvent) => {
      if (currentRef && !currentRef.contains(event.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleDownload = async () => {
    try {
      toast.success(`Downloading "${project.name}"...`);
      
      // Create a temporary anchor element to trigger download
      const link = document.createElement('a');
      link.href = project.videoUrl;
      link.download = `${project.name}.mp4`;
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Show success toast after a short delay
      setTimeout(() => {
        toast.success(`"${project.name}" downloaded successfully`);
      }, 500);
    } catch (error) {
      toast.error('Failed to download video');
    }
  };

  const handleOpenCanvas = () => {
    if (onOpenCanvas) {
      onOpenCanvas(project);
    }
  };

  const handleShare = () => {
    setShowShareModal(true);
  };

  return (
    <div className="group cursor-pointer" ref={cardRef}>
      <div className="relative bg-[#1e1e1e] rounded-sm overflow-hidden hover:ring-1 hover:ring-[#0d99ff] transition-all mb-1.5">
        <div className="aspect-[4/3] overflow-hidden bg-[#2c2c2c]">
          <img
            src={project.thumbnail}
            alt={project.name}
            className="w-full h-full object-cover"
          />
          
          {/* Duration badge */}
          <div className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 bg-black/80 backdrop-blur-sm rounded text-[10px] text-white">
            {project.duration}
          </div>
        </div>
        
        <div className="absolute top-1.5 right-1.5 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setIsStarred(!isStarred);
            }}
            className="p-1 bg-[#1e1e1e]/90 hover:bg-[#2c2c2c] rounded-sm backdrop-blur-sm transition-colors"
          >
            <Star
              className={`w-3.5 h-3.5 ${isStarred ? 'fill-[#0d99ff] text-[#0d99ff]' : 'text-[#999]'}`}
            />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowDropdown(!showDropdown);
            }}
            className="p-1 bg-[#1e1e1e]/90 hover:bg-[#2c2c2c] rounded-sm backdrop-blur-sm transition-colors"
          >
            <MoreHorizontal className="w-3.5 h-3.5 text-[#999]" />
          </button>

          {/* Dropdown Menu */}
          {showDropdown && (
            <div 
              ref={dropdownRef}
              className="absolute top-full right-0 mt-1 w-48 bg-[#2c2c2c] rounded-lg shadow-2xl border border-[#3c3c3c] py-1 z-50"
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleOpenCanvas();
                  setShowDropdown(false);
                }}
                className="w-full px-3 py-2 text-xs text-left hover:bg-[#3c3c3c] transition-colors flex items-center gap-2"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                Open in canvas
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowDropdown(false);
                  handleShare();
                }}
                className="w-full px-3 py-2 text-xs text-left hover:bg-[#3c3c3c] transition-colors flex items-center gap-2"
              >
                <Share2 className="w-3.5 h-3.5" />
                Share
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setShowDropdown(false);
                  handleDownload();
                }}
                className="w-full px-3 py-2 text-xs text-left hover:bg-[#3c3c3c] transition-colors flex items-center gap-2"
              >
                <Download className="w-3.5 h-3.5" />
                Download
              </button>
            </div>
          )}
        </div>
      </div>

      <div>
        <h3 className="text-xs text-white mb-0.5 truncate group-hover:text-[#0d99ff]">{project.name}</h3>
        <div className="flex items-center gap-1.5 text-[11px] text-[#999]">
          <span>{project.lastModified}</span>
          <span>·</span>
          <span className="truncate">{project.owner}</span>
        </div>
      </div>

      {showShareModal && (
        <ShareModal 
          projectName={project.name}
          onClose={() => setShowShareModal(false)}
        />
      )}
    </div>
  );
}