import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { ProjectGrid } from './components/ProjectGrid';
import { VideoModal } from './components/VideoModal';
import CanvasView from './components/CanvasView';
import { useState } from 'react';
import { Toaster } from 'sonner@2.0.3';

export interface Project {
  id: number;
  name: string;
  thumbnail: string;
  videoUrl: string;
  lastModified: string;
  owner: string;
  transcript: string;
  summary: string;
  mom: string;
  actions: string;
  duration: string;
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [canvasProject, setCanvasProject] = useState<Project | null>(null);

  // If canvas project is set, show canvas view
  if (canvasProject) {
    return <CanvasView project={canvasProject} onClose={() => setCanvasProject(null)} />;
  }

  return (
    <div className="flex h-screen bg-[#0d0d0d] text-white overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Header />
        <ProjectGrid 
          onProjectClick={setSelectedProject} 
          onOpenCanvas={setCanvasProject}
        />
      </div>
      {selectedProject && (
        <VideoModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenCanvas={() => {
            setCanvasProject(selectedProject);
            setSelectedProject(null);
          }}
        />
      )}
      <Toaster position="bottom-right" theme="dark" />
    </div>
  );
}