import { Sidebar } from "./components/Sidebar";
import { FlowchartCanvas } from "./components/Canvas";
import { AppProvider } from "./components/AppContext";

export default function App() {
  return (
    <AppProvider>
      <div className="h-screen w-full flex bg-background text-foreground">
        {/* Sidebar on the left */}
        <Sidebar />
        {/* Main content area with flowchart canvas */}
        <FlowchartCanvas />
      </div>
    </AppProvider>
  );
}
