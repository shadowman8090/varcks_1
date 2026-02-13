import { Home, FolderOpen, Settings, Plus, Copy } from "lucide-react";
import { Button } from "../ui/Button";
import { useApp } from "./AppContext";

export function Sidebar() {
  const { currentView, setCurrentView, addNewChat, duplicateSelectedChat, getSelectedChat } = useApp();
  const selectedChat = getSelectedChat();

  return (
    <div className="w-16 bg-sidebar border-r border-sidebar-border flex flex-col items-center py-6">
      {/* Navigation Icons */}
      <div className="flex flex-col gap-4 mb-auto">
        <Button
          variant="ghost"
          size="icon"
          className={`h-12 w-12 rounded-xl hover:bg-sidebar-accent text-sidebar-foreground ${
            currentView === 'home' ? 'bg-sidebar-accent' : ''
          }`}
          onClick={() => setCurrentView('home')}
        >
          <Home className="h-6 w-6" />
        </Button>
        
        <Button
          variant="ghost"
          size="icon"
          className={`h-12 w-12 rounded-xl hover:bg-sidebar-accent text-sidebar-foreground ${
            currentView === 'projects' ? 'bg-sidebar-accent' : ''
          }`}
          onClick={() => setCurrentView('projects')}
        >
          <FolderOpen className="h-6 w-6" />
        </Button>
        
        <Button
          variant="ghost"
          size="icon"
          className={`h-12 w-12 rounded-xl hover:bg-sidebar-accent text-sidebar-foreground ${
            currentView === 'settings' ? 'bg-sidebar-accent' : ''
          }`}
          onClick={() => setCurrentView('settings')}
        >
          <Settings className="h-6 w-6" />
        </Button>
      </div>
      
      {/* Action Buttons */}
      <div className="flex flex-col gap-3">
        {/* Copy Selected Chat Button */}
        <Button
          className={`h-12 w-12 rounded-xl ${
            selectedChat 
              ? 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 shadow-lg' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
          size="icon"
          onClick={duplicateSelectedChat}
          disabled={!selectedChat}
        >
          <Copy className="h-6 w-6" />
        </Button>
        
        {/* Start New Chat Button */}
        <Button
          className="h-12 w-12 rounded-xl bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 glow-button"
          size="icon"
          onClick={addNewChat}
        >
          <Plus className="h-6 w-6" />
        </Button>
      </div>
    </div>
  );
}
