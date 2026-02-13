import { useApp } from "./AppContext";
import { ChatCard } from "./ChatCard";

export function FlowchartCanvas() {
  const { chatNodes, setActiveChat, updateChatPosition, setSelectedChat, clearSelection } = useApp();

  const handleCanvasClick = (e) => {
    if (e.target === e.currentTarget) {
      clearSelection();
    }
  };

  return (
    <div 
      className="flex-1 relative overflow-auto bg-gray-50 grid-background"
      onClick={handleCanvasClick}
    >
      <div className="relative" style={{ width: '3000px', height: '2000px' }}>
        {/* SVG for Connection Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#059669" />
          </linearGradient>
          
          <marker
            id="arrowhead"
            markerWidth="8"
            markerHeight="6"
            refX="8"
            refY="3"
            orient="auto"
          >
            <polygon
              points="0 0, 8 3, 0 6"
              fill="url(#gradient)"
            />
          </marker>
        </defs>
        
        {chatNodes.map((node) => {
          if (!node.parentId) return null;
          
          const parentNode = chatNodes.find(n => n.id === node.parentId);
          if (!parentNode) return null;
          
          const startX = parentNode.position.x + 160;
          const startY = parentNode.position.y;
          const endX = node.position.x - 160;
          const endY = node.position.y;
          
          const midX = startX + (endX - startX) * 0.6;
          const pathData = `M ${startX} ${startY} Q ${midX} ${startY} ${endX} ${endY}`;
          
          return (
            <path
              key={`${parentNode.id}-${node.id}`}
              d={pathData}
              className="connector-line"
              opacity={0.7}
              strokeWidth="2"
              stroke="url(#gradient)"
              fill="none"
              markerEnd="url(#arrowhead)"
            />
          );
        })}
      </svg>
      
      {/* Chat Cards */}
      {chatNodes.map((node) => (
        <ChatCard
          key={node.id}
          chatNode={node}
          onSetActive={setActiveChat}
          onUpdatePosition={updateChatPosition}
          onSetSelected={setSelectedChat}
        />
      ))}
      
      </div>
      {/* Canvas Info */}
      <div className="absolute bottom-4 left-4 text-xs text-gray-400">
        Select a chat and click the copy button to create a linked branch • Click + to create a new independent chat
      </div>
    </div>
  );
}
