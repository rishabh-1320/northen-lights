import { Search, Bell, ChevronDown } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-[#1e1e1e] border-b border-[#333] px-3 py-2 flex items-center justify-between shrink-0">
      <div className="flex items-center gap-3 flex-1 min-w-0">
        <div className="relative flex-1 max-w-xl">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#999]" />
          <input
            type="text"
            placeholder="Search"
            className="w-full bg-[#2c2c2c] border border-[#333] rounded-md pl-9 pr-3 py-1.5 text-sm text-white placeholder-[#999] focus:outline-none focus:border-[#0d99ff] focus:bg-[#333]"
          />
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <button className="p-1.5 hover:bg-[#2c2c2c] rounded-md transition-colors">
          <Bell className="w-4 h-4 text-[#999]" />
        </button>
        <div className="flex items-center gap-1.5 hover:bg-[#2c2c2c] rounded-md px-1.5 py-1 cursor-pointer transition-colors">
          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#f24e1e] to-[#a259ff] flex items-center justify-center text-xs">
            U
          </div>
          <ChevronDown className="w-3 h-3 text-[#999]" />
        </div>
      </div>
    </header>
  );
}