import { X, FileText, Calendar, Users, CheckSquare, Download, Copy } from 'lucide-react';
import { useState } from 'react';
import type { Project } from '../App';

interface SummaryPanelProps {
  project: Project;
  onClose: () => void;
}

export function SummaryPanel({ project, onClose }: SummaryPanelProps) {
  const [activeAction, setActiveAction] = useState<string | null>(null);
  const [copiedAction, setCopiedAction] = useState<string | null>(null);

  // Generate AI summary based on transcript
  const generateSummary = () => {
    return `This ${project.name} presentation covers comprehensive design solutions and implementation strategies. Key highlights include user research insights, design system components, and collaboration workflows. The session demonstrates practical applications and best practices for modern design workflows.`;
  };

  const generateMOM = () => {
    return {
      title: 'Minutes of Meeting',
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      attendees: [project.owner, 'Sarah Chen', 'Mike Johnson', 'Emma Davis'],
      agenda: [
        'Review design concepts and user feedback',
        'Discuss implementation timeline',
        'Define success metrics and KPIs',
        'Assign action items to team members'
      ],
      keyPoints: [
        'Approved new design direction with minor revisions',
        'Identified three priority features for MVP launch',
        'Agreed on bi-weekly sprint cycles',
        'Established design review process'
      ],
      actionItems: [
        { task: 'Update wireframes based on feedback', assignee: 'Sarah Chen', due: 'Dec 27, 2024' },
        { task: 'Prepare developer handoff documentation', assignee: 'Mike Johnson', due: 'Dec 30, 2024' },
        { task: 'Schedule user testing sessions', assignee: 'Emma Davis', due: 'Jan 3, 2025' }
      ],
      nextMeeting: 'January 10, 2025 at 2:00 PM'
    };
  };

  const generateActionItems = () => {
    return [
      { id: 1, task: 'Review and approve final designs', priority: 'High', assignee: 'Team Lead', status: 'Pending' },
      { id: 2, task: 'Update design system documentation', priority: 'Medium', assignee: 'Designer', status: 'Pending' },
      { id: 3, task: 'Conduct stakeholder presentation', priority: 'High', assignee: 'Project Manager', status: 'Pending' },
      { id: 4, task: 'Prepare handoff assets for development', priority: 'Medium', assignee: 'Designer', status: 'Pending' }
    ];
  };

  const handleCopy = (content: string, actionType: string) => {
    navigator.clipboard.writeText(content);
    setCopiedAction(actionType);
    setTimeout(() => setCopiedAction(null), 2000);
  };

  const handleDownload = (content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const summary = generateSummary();
  const mom = generateMOM();
  const actionItems = generateActionItems();

  return (
    <div className="border-t border-[#333] bg-[#1e1e1e] animate-slide-up">
      {/* Summary Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-[#333]">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-[#0d99ff]/20 rounded-md">
            <FileText className="w-4 h-4 text-[#0d99ff]" />
          </div>
          <h3 className="text-sm">AI Summary & Actions</h3>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 hover:bg-[#2c2c2c] rounded-md transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Summary Content */}
      <div className="p-4 max-h-80 overflow-y-auto">
        {/* Summary Section */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="text-xs text-[#999] uppercase tracking-wider">Summary</h4>
            <button
              onClick={() => handleCopy(summary, 'summary')}
              className="text-xs text-[#0d99ff] hover:text-[#0b87e6] flex items-center gap-1"
            >
              {copiedAction === 'summary' ? (
                <>Copied!</>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  Copy
                </>
              )}
            </button>
          </div>
          <p className="text-sm text-[#ccc] leading-relaxed">{summary}</p>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-2 mb-4">
          <button
            onClick={() => setActiveAction(activeAction === 'mom' ? null : 'mom')}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-xs transition-colors ${
              activeAction === 'mom'
                ? 'bg-[#0d99ff] text-white'
                : 'bg-[#2c2c2c] text-[#999] hover:bg-[#3c3c3c] hover:text-white'
            }`}
          >
            <Calendar className="w-4 h-4" />
            MOM
          </button>
          <button
            onClick={() => setActiveAction(activeAction === 'actions' ? null : 'actions')}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-xs transition-colors ${
              activeAction === 'actions'
                ? 'bg-[#0d99ff] text-white'
                : 'bg-[#2c2c2c] text-[#999] hover:bg-[#3c3c3c] hover:text-white'
            }`}
          >
            <CheckSquare className="w-4 h-4" />
            Actions
          </button>
          <button
            onClick={() => setActiveAction(activeAction === 'share' ? null : 'share')}
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-xs transition-colors ${
              activeAction === 'share'
                ? 'bg-[#0d99ff] text-white'
                : 'bg-[#2c2c2c] text-[#999] hover:bg-[#3c3c3c] hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            Share
          </button>
        </div>

        {/* MOM Content */}
        {activeAction === 'mom' && (
          <div className="bg-[#2c2c2c] rounded-lg p-4 space-y-3 animate-fade-in">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm">{mom.title}</h4>
              <div className="flex gap-2">
                <button
                  onClick={() => handleCopy(JSON.stringify(mom, null, 2), 'mom')}
                  className="p-1.5 hover:bg-[#3c3c3c] rounded-md transition-colors"
                  title="Copy"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => handleDownload(JSON.stringify(mom, null, 2), `MOM_${project.name}.txt`)}
                  className="p-1.5 hover:bg-[#3c3c3c] rounded-md transition-colors"
                  title="Download"
                >
                  <Download className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div>
              <span className="text-xs text-[#999]">Date:</span>
              <p className="text-xs text-white mt-0.5">{mom.date}</p>
            </div>

            <div>
              <span className="text-xs text-[#999]">Attendees:</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {mom.attendees.map((attendee, i) => (
                  <span key={i} className="text-xs bg-[#3c3c3c] px-2 py-0.5 rounded">
                    {attendee}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs text-[#999]">Key Points:</span>
              <ul className="text-xs text-[#ccc] mt-1 space-y-1 list-disc list-inside">
                {mom.keyPoints.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-xs text-[#999]">Action Items:</span>
              <div className="space-y-2 mt-1">
                {mom.actionItems.map((item, i) => (
                  <div key={i} className="bg-[#1e1e1e] p-2 rounded text-xs">
                    <p className="text-white mb-1">{item.task}</p>
                    <div className="flex justify-between text-[#999]">
                      <span>{item.assignee}</span>
                      <span>{item.due}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs text-[#999]">Next Meeting:</span>
              <p className="text-xs text-white mt-0.5">{mom.nextMeeting}</p>
            </div>
          </div>
        )}

        {/* Action Items Content */}
        {activeAction === 'actions' && (
          <div className="bg-[#2c2c2c] rounded-lg p-4 animate-fade-in">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm">Action Items</h4>
              <button
                onClick={() => handleDownload(JSON.stringify(actionItems, null, 2), `Actions_${project.name}.txt`)}
                className="p-1.5 hover:bg-[#3c3c3c] rounded-md transition-colors"
                title="Download"
              >
                <Download className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="space-y-2">
              {actionItems.map((item) => (
                <div key={item.id} className="bg-[#1e1e1e] p-3 rounded-md">
                  <div className="flex items-start justify-between mb-1">
                    <p className="text-xs text-white flex-1">{item.task}</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded ${
                      item.priority === 'High' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {item.priority}
                    </span>
                  </div>
                  <div className="flex justify-between text-[11px] text-[#999]">
                    <span>{item.assignee}</span>
                    <span>{item.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Share Content */}
        {activeAction === 'share' && (
          <div className="bg-[#2c2c2c] rounded-lg p-4 animate-fade-in">
            <h4 className="text-sm mb-3">Share Summary</h4>
            <div className="space-y-2">
              <button className="w-full bg-[#1e1e1e] hover:bg-[#3c3c3c] p-3 rounded-md text-xs text-left transition-colors">
                Share via Email
              </button>
              <button className="w-full bg-[#1e1e1e] hover:bg-[#3c3c3c] p-3 rounded-md text-xs text-left transition-colors">
                Share via Slack
              </button>
              <button className="w-full bg-[#1e1e1e] hover:bg-[#3c3c3c] p-3 rounded-md text-xs text-left transition-colors">
                Export to Notion
              </button>
              <button className="w-full bg-[#1e1e1e] hover:bg-[#3c3c3c] p-3 rounded-md text-xs text-left transition-colors">
                Export to Confluence
              </button>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slide-up {
          from {
            transform: translateY(20px);
            opacity: 0;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-slide-up {
          animation: slide-up 0.3s ease-out;
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}
