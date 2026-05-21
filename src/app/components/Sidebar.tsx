import { Home, FileText, Users, Star, Trash2, Plus } from 'lucide-react';

const navItems = [
  { icon: Home, label: 'Recents', active: true },
  { icon: Star, label: 'Starred', active: false },
  { icon: FileText, label: 'Drafts', active: false },
];

const teams = [
  { name: 'Personal', initial: 'P', color: 'bg-[#0d99ff]' },
  { name: 'Work Team', initial: 'W', color: 'bg-[#1abcfe]' },
  { name: 'Design', initial: 'D', color: 'bg-[#a259ff]' },
];

export function Sidebar() {
  return (
    <aside className="w-60 bg-[#1e1e1e] border-r border-[#333] flex flex-col shrink-0">
      <div className="px-3 py-2.5 border-b border-[#333] flex items-center gap-2">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M6 6h6v6H6V6zm0 12h6v-6H6v6zm12 0h-6v-6h6v6zm0-12v6h-6V6h6z" fill="white"/>
        </svg>
        <span className="text-sm">Figma</span>
      </div>

      <nav className="flex-1 py-2 overflow-y-auto">
        <div className="px-2 space-y-0.5">
          {navItems.map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-2.5 px-2 py-1.5 rounded-md text-sm transition-colors ${
                item.active
                  ? 'bg-[#0d99ff] text-white'
                  : 'text-[#999] hover:bg-[#2c2c2c] hover:text-white'
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          ))}
        </div>

        <div className="mt-4">
          <div className="px-4 py-1.5 flex items-center justify-between">
            <span className="text-xs text-[#999]">Teams</span>
            <button className="hover:bg-[#2c2c2c] rounded-sm p-0.5">
              <Plus className="w-3.5 h-3.5 text-[#999]" />
            </button>
          </div>
          <div className="px-2 space-y-0.5">
            {teams.map((team) => (
              <button
                key={team.name}
                className="w-full flex items-center gap-2.5 px-2 py-1.5 rounded-md text-sm text-[#999] hover:bg-[#2c2c2c] hover:text-white transition-colors"
              >
                <div className={`w-4 h-4 rounded ${team.color} flex items-center justify-center text-white text-[10px]`}>
                  {team.initial}
                </div>
                <span>{team.name}</span>
              </button>
            ))}
          </div>
        </div>
      </nav>
    </aside>
  );
}