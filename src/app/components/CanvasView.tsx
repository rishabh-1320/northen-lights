import { useState, useRef, useEffect } from 'react';
import { 
  ArrowLeft, 
  Hand, 
  Square, 
  Circle, 
  Type, 
  Minus, 
  MessageSquare,
  Move,
  ZoomIn,
  ZoomOut,
  Play,
  Pause,
  Users,
  Download,
  X,
  Maximize2,
  MessageCircle,
  Pen,
  StickyNote,
  Edit3,
  Trash2,
  Share2,
  Tag,
  FileText,
  Save,
  Scissors
} from 'lucide-react';
import type { Project } from '../App';

interface VideoClip {
  id: number;
  startTime: number;
  endTime: number;
  thumbnail: string;
  title: string;
  x: number;
  y: number;
}

interface CanvasObject {
  id: string;
  type: 'sticky' | 'shape' | 'text' | 'line';
  x: number;
  y: number;
  width?: number;
  height?: number;
  content?: string;
  color?: string;
  points?: { x: number; y: number }[];
}

interface CanvasViewProps {
  project: Project;
  onClose: () => void;
}

export default function CanvasView({ project, onClose }: CanvasViewProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const videoPlayerRef = useRef<HTMLVideoElement>(null);
  const inlineVideoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({});
  
  const [tool, setTool] = useState<'select' | 'sticky' | 'shape' | 'text' | 'line'>('select');
  const [zoom, setZoom] = useState(100);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = useState(false);
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });
  const [selectedClip, setSelectedClip] = useState<VideoClip | null>(null);
  const [canvasObjects, setCanvasObjects] = useState<CanvasObject[]>([]);
  const [isPlayingClip, setIsPlayingClip] = useState(false);
  const [editingClip, setEditingClip] = useState<VideoClip | null>(null);
  const [isVideoPlayerExpanded, setIsVideoPlayerExpanded] = useState(false);
  const [playingInlineClipId, setPlayingInlineClipId] = useState<number | null>(null);
  const [isEditModalFullscreen, setIsEditModalFullscreen] = useState(false);
  const [draggingObject, setDraggingObject] = useState<string | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [collaborators] = useState([
    { id: 1, name: 'Sarah Chen', color: '#ff6b6b', x: 120, y: 80 },
    { id: 2, name: 'Mike Johnson', color: '#4ecdc4', x: 450, y: 200 },
  ]);

  // Generate video clips from the project transcript
  const generateVideoClips = (): VideoClip[] => {
    const lines = project.transcript.split('\n');
    const clips: VideoClip[] = [];
    
    lines.forEach((line, index) => {
      const [timestamp] = line.split(' - ');
      const [mins, secs] = timestamp.split(':').map(Number);
      const startTime = mins * 60 + secs;
      
      // Get next timestamp or use +60 seconds as default
      const nextLine = lines[index + 1];
      let endTime = startTime + 60;
      if (nextLine) {
        const [nextTimestamp] = nextLine.split(' - ');
        const [nextMins, nextSecs] = nextTimestamp.split(':').map(Number);
        endTime = nextMins * 60 + nextSecs;
      }
      
      const title = line.split(' - ')[1] || `Clip ${index + 1}`;
      
      clips.push({
        id: index + 1,
        startTime,
        endTime,
        thumbnail: project.thumbnail,
        title,
        x: 100 + (index % 3) * 300,
        y: 100 + Math.floor(index / 3) * 250,
      });
    });
    
    return clips;
  };

  const videoClips = generateVideoClips();

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.button === 1 || (e.button === 0 && tool === 'select' && e.target === canvasRef.current)) {
      setIsPanning(true);
      setPanStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isPanning) {
      setPan({
        x: e.clientX - panStart.x,
        y: e.clientY - panStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsPanning(false);
  };

  const handleZoomIn = () => {
    setZoom(Math.min(zoom + 10, 200));
  };

  const handleZoomOut = () => {
    setZoom(Math.max(zoom - 10, 50));
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? -5 : 5;
    setZoom((prevZoom) => Math.max(50, Math.min(200, prevZoom + delta)));
  };

  const handleFitToScreen = () => {
    setZoom(100);
    setPan({ x: 0, y: 0 });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const addStickyNote = () => {
    const newSticky: CanvasObject = {
      id: `sticky-${Date.now()}`,
      type: 'sticky',
      x: 200 + canvasObjects.length * 20,
      y: 200 + canvasObjects.length * 20,
      width: 200,
      height: 150,
      content: 'New note...',
      color: '#ffd93d',
    };
    setCanvasObjects([...canvasObjects, newSticky]);
  };

  const handleClipClick = (clip: VideoClip) => {
    setSelectedClip(clip);
    if (videoPlayerRef.current) {
      videoPlayerRef.current.currentTime = clip.startTime;
      const playPromise = videoPlayerRef.current.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlayingClip(true);
          })
          .catch(error => {
            console.log('Play prevented:', error);
          });
      }
    }
  };

  const handleCloseVideoPlayer = () => {
    setSelectedClip(null);
    setIsPlayingClip(false);
    if (videoPlayerRef.current) {
      videoPlayerRef.current.pause();
    }
  };

  const handleVideoTimeUpdate = () => {
    if (videoPlayerRef.current && selectedClip) {
      if (videoPlayerRef.current.currentTime >= selectedClip.endTime) {
        videoPlayerRef.current.pause();
        setIsPlayingClip(false);
      }
    }
  };

  const togglePlayPause = () => {
    if (videoPlayerRef.current) {
      if (isPlayingClip) {
        videoPlayerRef.current.pause();
        setIsPlayingClip(false);
      } else {
        const playPromise = videoPlayerRef.current.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              setIsPlayingClip(true);
            })
            .catch(error => {
              console.log('Play prevented:', error);
            });
        }
      }
    }
  };

  const handleInlineClipClick = (clip: VideoClip) => {
    setPlayingInlineClipId(clip.id);
    const videoRef = inlineVideoRefs.current[clip.id];
    if (videoRef) {
      videoRef.currentTime = clip.startTime;
      const playPromise = videoRef.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlayingClip(true);
          })
          .catch(error => {
            console.log('Play prevented:', error);
          });
      }
    }
  };

  const handleInlineVideoTimeUpdate = (clip: VideoClip) => {
    const videoRef = inlineVideoRefs.current[clip.id];
    if (videoRef && videoRef.currentTime >= clip.endTime) {
      videoRef.pause();
      setIsPlayingClip(false);
    }
  };

  const handleObjectMouseDown = (e: React.MouseEvent, objectId: string) => {
    e.stopPropagation();
    const obj = canvasObjects.find(o => o.id === objectId);
    if (!obj) return;

    setDraggingObject(objectId);
    const rect = (e.target as HTMLElement).getBoundingClientRect();
    const canvasElement = canvasRef.current;
    if (!canvasElement) return;

    // Calculate offset considering zoom and pan
    const scaleRatio = zoom / 100;
    const offsetX = (e.clientX - rect.left) / scaleRatio;
    const offsetY = (e.clientY - rect.top) / scaleRatio;
    
    setDragOffset({ x: offsetX, y: offsetY });
  };

  const handleObjectMouseMove = (e: React.MouseEvent) => {
    if (!draggingObject) return;

    const canvasElement = canvasRef.current;
    if (!canvasElement) return;

    const rect = canvasElement.getBoundingClientRect();
    const scaleRatio = zoom / 100;

    // Calculate new position accounting for zoom and pan
    const newX = (e.clientX - rect.left - pan.x) / scaleRatio - dragOffset.x;
    const newY = (e.clientY - rect.top - pan.y) / scaleRatio - dragOffset.y;

    setCanvasObjects(prevObjects =>
      prevObjects.map(obj =>
        obj.id === draggingObject
          ? { ...obj, x: newX, y: newY }
          : obj
      )
    );
  };

  const handleObjectMouseUp = () => {
    setDraggingObject(null);
  };

  return (
    <div className="h-screen bg-[#0d0d0d] text-white flex flex-col overflow-hidden">
      {/* Toolbar */}
      <div className="bg-[#1e1e1e] border-b border-[#333] px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className="p-2 hover:bg-[#2c2c2c] rounded-md transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div className="h-6 w-px bg-[#333]" />
          <h1 className="text-sm">Canvas View - {project.name}</h1>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {collaborators.map((collab) => (
                <div
                  key={collab.id}
                  className="w-7 h-7 rounded-full border-2 border-[#1e1e1e] flex items-center justify-center text-xs"
                  style={{ backgroundColor: collab.color }}
                  title={collab.name}
                >
                  {collab.name.charAt(0)}
                </div>
              ))}
            </div>
            <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#2c2c2c] hover:bg-[#3c3c3c] rounded-md text-xs transition-colors">
              <Users className="w-3.5 h-3.5" />
              Share
            </button>
          </div>

          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0d99ff] hover:bg-[#0b87e6] rounded-md text-xs transition-colors">
            <Download className="w-3.5 h-3.5" />
            Export
          </button>
        </div>
      </div>

      {/* Canvas */}
      <div className="flex-1 relative">
        {/* Zoom Controls - Top Right */}
        <div className="absolute top-4 right-4 z-30 flex items-center gap-1 bg-white rounded-lg p-1 border border-gray-200 shadow-lg">
          <button
            onClick={handleZoomOut}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="text-xs text-gray-600 min-w-12 text-center">{zoom}%</span>
          <button
            onClick={handleZoomIn}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <div className="w-px h-6 bg-gray-200" />
          <button
            onClick={handleFitToScreen}
            className="p-2 hover:bg-gray-100 rounded-md transition-colors"
            title="Fit to Screen"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {/* Floating Toolbar - Bottom Center */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-30">
          <div className="flex items-center gap-1 bg-white rounded-full p-1.5 border border-gray-200 shadow-2xl">
            <button
              onClick={() => setTool('select')}
              className={`p-2.5 rounded-full transition-colors ${
                tool === 'select' ? 'bg-[#0d99ff] text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
              title="Select"
            >
              <Move className="w-4 h-4" />
            </button>
            <button
              onClick={() => setTool('select')}
              className="p-2.5 rounded-full transition-colors text-gray-700 hover:bg-gray-100"
              title="Hand Tool"
            >
              <Hand className="w-4 h-4" />
            </button>
            <div className="w-px h-6 bg-gray-200 mx-1" />
            <button
              onClick={() => {
                setTool('sticky');
                addStickyNote();
              }}
              className={`p-2.5 rounded-full transition-colors ${
                tool === 'sticky' ? 'bg-[#0d99ff] text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
              title="Add Sticky Note"
            >
              <StickyNote className="w-4 h-4" />
            </button>
            <button
              onClick={() => setTool('text')}
              className={`p-2.5 rounded-full transition-colors ${
                tool === 'text' ? 'bg-[#0d99ff] text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
              title="Add Text"
            >
              <Type className="w-4 h-4" />
            </button>
            <div className="w-px h-6 bg-gray-200 mx-1" />
            <button
              onClick={() => setTool('shape')}
              className={`p-2.5 rounded-full transition-colors ${
                tool === 'shape' ? 'bg-[#0d99ff] text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
              title="Rectangle"
            >
              <Square className="w-4 h-4" />
            </button>
            <button
              onClick={() => setTool('shape')}
              className={`p-2.5 rounded-full transition-colors text-gray-700 hover:bg-gray-100`}
              title="Circle"
            >
              <Circle className="w-4 h-4" />
            </button>
            <button
              onClick={() => setTool('line')}
              className={`p-2.5 rounded-full transition-colors ${
                tool === 'line' ? 'bg-[#0d99ff] text-white' : 'text-gray-700 hover:bg-gray-100'
              }`}
              title="Draw Line"
            >
              <Minus className="w-4 h-4" />
            </button>
            <div className="w-px h-6 bg-gray-200 mx-1" />
            <button
              onClick={() => setTool('line')}
              className="p-2.5 rounded-full transition-colors text-gray-700 hover:bg-gray-100"
              title="Pen/Annotation"
            >
              <Pen className="w-4 h-4" />
            </button>
            <button
              onClick={() => setTool('text')}
              className="p-2.5 rounded-full transition-colors text-gray-700 hover:bg-gray-100"
              title="Add Comment"
            >
              <MessageCircle className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={canvasRef}
          className="w-full h-full overflow-hidden relative cursor-move bg-white"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onWheel={handleWheel}
          style={{
            backgroundImage: `radial-gradient(circle, rgba(0,0,0,0.15) 1px, transparent 1px)`,
            backgroundSize: `${20 * (zoom / 100)}px ${20 * (zoom / 100)}px`,
            backgroundPosition: `${pan.x}px ${pan.y}px`,
          }}
        >
          <div
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom / 100})`,
              transformOrigin: '0 0',
            }}
          >
            {/* Video Clips - Timeline Layout */}
            <div className="absolute" style={{ left: 100, top: 150 }}>
              <div className="flex items-start gap-4">
                {videoClips.map((clip, index) => (
                  <div
                    key={clip.id}
                    className={`bg-white rounded-lg overflow-hidden border-2 transition-all shadow-md ${
                      playingInlineClipId === clip.id ? 'border-[#0d99ff] shadow-lg shadow-[#0d99ff]/20' : 'border-gray-200'
                    }`}
                    style={{
                      width: 250,
                    }}
                  >
                    <div className="relative group cursor-pointer">
                      {playingInlineClipId === clip.id ? (
                        <video
                          ref={(el) => { inlineVideoRefs.current[clip.id] = el; }}
                          src={project.videoUrl}
                          className="w-full h-32 object-cover bg-black"
                          onTimeUpdate={() => handleInlineVideoTimeUpdate(clip)}
                          onClick={(e) => {
                            e.stopPropagation();
                          }}
                        />
                      ) : (
                        <img
                          src={clip.thumbnail}
                          alt={clip.title}
                          className="w-full h-32 object-cover"
                        />
                      )}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleInlineClipClick(clip);
                            }}
                            className="bg-white/90 rounded-full p-2 hover:bg-white transition-colors"
                          >
                            <Play className="w-5 h-5 text-black fill-black ml-0.5" />
                          </button>
                        </div>
                        <div className="absolute top-2 right-2 flex items-center gap-1">
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditingClip(clip);
                            }}
                            className="p-1.5 bg-white/90 hover:bg-white rounded backdrop-blur-sm transition-colors"
                            title="Edit"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-gray-700" />
                          </button>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                            }}
                            className="p-1.5 bg-white/90 hover:bg-white rounded backdrop-blur-sm transition-colors"
                            title="Share"
                          >
                            <Share2 className="w-3.5 h-3.5 text-gray-700" />
                          </button>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                            }}
                            className="p-1.5 bg-white/90 hover:bg-red-50 rounded backdrop-blur-sm transition-colors"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5 text-red-600" />
                          </button>
                        </div>
                      </div>
                      <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-0.5 rounded text-[10px] text-white">
                        {formatTime(clip.startTime)} - {formatTime(clip.endTime)}
                      </div>
                      <div className="absolute top-2 left-2 bg-[#0d99ff] px-2 py-0.5 rounded text-[10px] font-semibold text-white">
                        {index + 1}
                      </div>
                    </div>
                    <div className="p-2">
                      <p className="text-xs text-gray-900 line-clamp-2">{clip.title}</p>
                      <p className="text-[10px] text-gray-500 mt-0.5">
                        Duration: {formatTime(clip.endTime - clip.startTime)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              {/* Timeline Bar */}
              <div className="mt-2 flex items-center">
                <div 
                  className="h-1 bg-gray-200 rounded-full relative"
                  style={{ width: videoClips.length * 250 + (videoClips.length - 1) * 16 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-[#0d99ff] to-[#a259ff] rounded-full" />
                </div>
              </div>
            </div>

            {/* Canvas Objects (Sticky Notes, etc.) */}
            {canvasObjects.map((obj) => (
              <div
                key={obj.id}
                className="absolute"
                style={{
                  left: obj.x,
                  top: obj.y,
                  width: obj.width,
                  height: obj.height,
                }}
              >
                {obj.type === 'sticky' && (
                  <div
                    className="w-full h-full p-3 rounded-lg shadow-lg cursor-move"
                    style={{ backgroundColor: obj.color }}
                    onMouseDown={(e) => handleObjectMouseDown(e, obj.id)}
                    onMouseMove={handleObjectMouseMove}
                    onMouseUp={handleObjectMouseUp}
                  >
                    <textarea
                      className="w-full h-full bg-transparent text-black text-sm resize-none outline-none"
                      defaultValue={obj.content}
                      placeholder="Type here..."
                    />
                  </div>
                )}
              </div>
            ))}

            {/* Collaborator Cursors */}
            {collaborators.map((collab) => (
              <div
                key={collab.id}
                className="absolute pointer-events-none"
                style={{
                  left: collab.x,
                  top: collab.y,
                }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill={collab.color}>
                  <path d="M5.5 3v18l6.5-6.5L18.5 21l3-3-6.5-6.5L21 5.5z" />
                </svg>
                <div
                  className="text-[10px] px-2 py-0.5 rounded ml-6 -mt-4 whitespace-nowrap"
                  style={{ backgroundColor: collab.color }}
                >
                  {collab.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Video Player Modal */}
      {selectedClip && (
        <>
          <div
            className="fixed inset-0 bg-black/70 z-40 backdrop-blur-sm"
            onClick={handleCloseVideoPlayer}
          />
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-[#1e1e1e] rounded-lg overflow-hidden shadow-2xl w-full max-w-3xl animate-scale-in">
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#333]">
              <div>
                <h3 className="text-sm">{selectedClip.title}</h3>
                <p className="text-xs text-[#999]">
                  {formatTime(selectedClip.startTime)} - {formatTime(selectedClip.endTime)}
                </p>
              </div>
              <button
                onClick={handleCloseVideoPlayer}
                className="p-1.5 hover:bg-[#2c2c2c] rounded-md transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="relative bg-black">
              <video
                ref={videoPlayerRef}
                src={project.videoUrl}
                className="w-full aspect-video"
                onTimeUpdate={handleVideoTimeUpdate}
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={togglePlayPause}
                    className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-colors"
                  >
                    {isPlayingClip ? (
                      <Pause className="w-6 h-6 text-white" />
                    ) : (
                      <Play className="w-6 h-6 text-white fill-white" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Edit Modal */}
      {editingClip && (
        <>
          <div
            className="fixed inset-0 bg-black/70 z-40 backdrop-blur-sm"
            onClick={() => {
              setEditingClip(null);
              setIsEditModalFullscreen(false);
            }}
          />
          <div className={`fixed z-50 bg-[#1e1e1e] rounded-lg overflow-hidden shadow-2xl animate-scale-in flex flex-col ${
            isEditModalFullscreen 
              ? 'inset-4 max-w-7xl mx-auto' 
              : 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[750px]'
          }`}>
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#333]">
              <div className="flex items-center gap-3">
                <Scissors className="w-4 h-4 text-[#0d99ff]" />
                <div>
                  <h3 className="text-sm">Edit Video Clip</h3>
                  <p className="text-xs text-[#999]">{editingClip.title}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0d99ff] hover:bg-[#0b87e6] rounded-md text-xs transition-colors">
                  <Save className="w-3.5 h-3.5" />
                  Save
                </button>
                <button className="p-2 bg-[#2c2c2c] hover:bg-[#3c3c3c] rounded-md transition-colors" title="Share">
                  <Share2 className="w-4 h-4" />
                </button>
                <button className="p-2 bg-[#2c2c2c] hover:bg-[#3c3c3c] rounded-md transition-colors" title="Download">
                  <Download className="w-4 h-4" />
                </button>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsEditModalFullscreen(!isEditModalFullscreen);
                  }}
                  className="p-2 bg-[#2c2c2c] hover:bg-[#3c3c3c] rounded-md transition-colors" 
                  title={isEditModalFullscreen ? "Exit Fullscreen" : "Fullscreen"}
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setEditingClip(null);
                    setIsEditModalFullscreen(false);
                  }}
                  className="p-1.5 hover:bg-[#2c2c2c] rounded-md transition-colors ml-2"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 flex overflow-hidden">
              {/* Main Content */}
              <div className="flex-1 flex flex-col overflow-hidden">
                {/* Video Player */}
                <div className="bg-black flex items-center justify-center p-6">
                  <div className="relative w-full max-w-4xl">
                    <video
                      src={project.videoUrl}
                      className="w-full aspect-video rounded-lg"
                      controls
                    />
                  </div>
                </div>

                {/* Timeline Editor */}
                <div className="p-4 border-t border-[#333]">
                  <div className="flex items-center gap-2 mb-2">
                    <Scissors className="w-3.5 h-3.5 text-[#999]" />
                    <span className="text-xs text-[#999]">Trim Video</span>
                  </div>
                  <div className="bg-[#2c2c2c] rounded-lg p-3">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#999]">Start</span>
                        <input 
                          type="text" 
                          defaultValue={formatTime(editingClip.startTime)}
                          className="bg-[#1e1e1e] border border-[#3c3c3c] rounded px-2 py-1 text-xs w-16 text-center"
                        />
                      </div>
                      <div className="flex-1 h-1 bg-[#3c3c3c] rounded-full relative">
                        <div className="absolute inset-y-0 left-0 right-1/4 bg-[#0d99ff] rounded-full" />
                        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow cursor-pointer" />
                        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow cursor-pointer" />
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-[#999]">End</span>
                        <input 
                          type="text" 
                          defaultValue={formatTime(editingClip.endTime)}
                          className="bg-[#1e1e1e] border border-[#3c3c3c] rounded px-2 py-1 text-xs w-16 text-center"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Transcript Section */}
                <div className="flex-1 overflow-y-auto border-t border-[#333] bg-[#0d0d0d]">
                  <div className="p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <FileText className="w-4 h-4 text-[#999]" />
                      <span className="text-sm text-[#999]">Transcript</span>
                    </div>
                    <div className="space-y-3">
                      {project.transcript.split('\n').map((line, i) => {
                        const [timestamp, ...textParts] = line.split(' - ');
                        const text = textParts.join(' - ');
                        return (
                          <div key={i} className="group">
                            <div className="flex items-start gap-3">
                              <span className="text-[10px] text-[#0d99ff] mt-0.5 min-w-12">{timestamp}</span>
                              <p className="text-xs text-[#ccc] leading-relaxed">{text}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Sidebar - Tags and Notes */}
              <div className="w-80 border-l border-[#333] bg-[#0d0d0d] flex flex-col overflow-hidden">
                {/* Tags Section */}
                <div className="p-4 border-b border-[#333]">
                  <div className="flex items-center gap-2 mb-3">
                    <Tag className="w-4 h-4 text-[#999]" />
                    <span className="text-sm text-[#999]">Tags</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="px-2 py-1 bg-[#2c2c2c] rounded-full text-[10px] text-[#999]">meeting</span>
                    <span className="px-2 py-1 bg-[#2c2c2c] rounded-full text-[10px] text-[#999]">Q4</span>
                    <span className="px-2 py-1 bg-[#2c2c2c] rounded-full text-[10px] text-[#999]">product</span>
                    <button className="px-2 py-1 border border-dashed border-[#3c3c3c] rounded-full text-[10px] text-[#999] hover:border-[#0d99ff] hover:text-[#0d99ff]">
                      + Add
                    </button>
                  </div>
                </div>

                {/* Notes Section */}
                <div className="flex-1 p-4 flex flex-col overflow-hidden">
                  <div className="flex items-center gap-2 mb-3">
                    <FileText className="w-4 h-4 text-[#999]" />
                    <span className="text-sm text-[#999]">Notes</span>
                  </div>
                  <textarea
                    placeholder="Add notes about this clip..."
                    className="flex-1 w-full bg-[#1e1e1e] border border-[#3c3c3c] rounded-lg px-3 py-2 text-xs resize-none focus:outline-none focus:border-[#0d99ff]"
                  />
                </div>
              </div>
            </div>
          </div>
        </>
      )}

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
    </div>
  );
}