// src/components/QuickActions.tsx
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Zap, 
  Moon, 
  Timer, 
  Shield
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { toast } from "sonner";

interface QuickAction {
  id: string;
  label: string;
  icon: typeof Zap;
  color: string;
  activeColor: string;
  description: string;
}

const actions: QuickAction[] = [
  {
    id: "focus-mode",
    label: "Focus Mode",
    icon: Zap,
    color: "bg-focus/10 text-focus hover:bg-focus/20",
    activeColor: "bg-focus text-primary-foreground",
    description: "Block distracting apps",
  },
  {
    id: "dnd",
    label: "Do Not Disturb",
    icon: Moon,
    color: "bg-info/10 text-info hover:bg-info/20",
    activeColor: "bg-info text-primary-foreground",
    description: "Silence notifications",
  },
  {
    id: "app-limits",
    label: "App Limits",
    icon: Shield,
    color: "bg-warning/10 text-warning hover:bg-warning/20",
    activeColor: "bg-warning text-accent-foreground",
    description: "Enforce time limits",
  },
  {
    id: "break-reminder",
    label: "Break Alerts",
    icon: Timer,
    color: "bg-success/10 text-success hover:bg-success/20",
    activeColor: "bg-success text-primary-foreground",
    description: "20-20-20 reminders",
  },
];

// Helper functions for Chrome extension
const isChromeExtensionAvailable = (): boolean => {
  if (typeof window === 'undefined') return false;
  return !!(window.chrome && window.chrome.runtime && window.chrome.runtime.sendMessage);
};

const sendToChromeExtension = (
  message: any,
  callback?: (response: any) => void
): boolean => {
  if (isChromeExtensionAvailable()) {
    try {
      window.chrome!.runtime.sendMessage(message, callback);
      return true;
    } catch (error) {
      console.error('Error sending to Chrome extension:', error);
      return false;
    }
  }
  return false;
};

export function QuickActions() {
  const [activeActions, setActiveActions] = useState<string[]>(["focus-mode"]);
  const [loading, setLoading] = useState<Record<string, boolean>>({});
  const [extensionAvailable, setExtensionAvailable] = useState(false);

  // Check extension availability
  useEffect(() => {
    const available = isChromeExtensionAvailable();
    setExtensionAvailable(available);
    
    if (available) {
      // Test connection to extension
      sendToChromeExtension({ action: 'ping' }, (response) => {
        if (response?.success) {
          console.log("✅ Extension is responding");
        }
      });
    }
  }, []);

  // Fetch initial state from backend
  useEffect(() => {
    fetch("http://localhost:8000/quick-actions/state")
      .then(res => res.json())
      .then(data => {
        const activeIds = data.actions
          .filter((action: any) => action.active)
          .map((action: any) => action.id);
        setActiveActions(activeIds);
      })
      .catch(err => {
        console.error("Failed to fetch actions state:", err);
      });
  }, []);

  const toggleAction = async (id: string) => {
    setLoading(prev => ({ ...prev, [id]: true }));
    
    const newActiveState = !activeActions.includes(id);
    
    try {
      // Send to backend API
      const response = await fetch("http://localhost:8000/quick-actions/toggle", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action_id: id,
          is_active: newActiveState
        }),
      });

      const data = await response.json();
      
      if (response.ok) {
        setActiveActions(prev =>
          newActiveState ? [...prev, id] : prev.filter(a => a !== id)
        );
        
        toast.success(data.message || "Action updated successfully");
        
        // Integrate with Chrome extension for focus mode
        if (id === "focus-mode" && extensionAvailable) {
          const sent = sendToChromeExtension({ 
            action: 'toggleFocusMode', 
            enabled: newActiveState 
          }, (response) => {
            if (response?.success) {
              console.log("✅ Chrome extension focus mode toggled");
            } else {
              console.error("❌ Failed to toggle extension focus mode");
            }
          });
          
          if (!sent) {
            console.warn("Could not send message to Chrome extension");
          }
        }
        
      } else {
        toast.error("Failed to update action");
      }
    } catch (error) {
      console.error("Error toggling action:", error);
      toast.error("Network error. Please try again.");
    } finally {
      setLoading(prev => ({ ...prev, [id]: false }));
    }
  };

  return (
    <Card variant="elevated">
      <CardHeader className="pb-2">
        <CardTitle className="text-lg">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-3">
          {actions.map((action) => {
            const Icon = action.icon;
            const isActive = activeActions.includes(action.id);
            const isLoading = loading[action.id];

            return (
              <button
                key={action.id}
                onClick={() => toggleAction(action.id)}
                disabled={isLoading}
                className={cn(
                  "relative p-4 rounded-xl border transition-all duration-200 text-left group",
                  "disabled:opacity-50 disabled:cursor-not-allowed",
                  isActive
                    ? `${action.activeColor} border-transparent shadow-glow`
                    : `${action.color} border-border hover:border-transparent`
                )}
              >
                {isLoading ? (
                  <div className="w-5 h-5 mb-2 animate-spin rounded-full border-2 border-current border-t-transparent" />
                ) : (
                  <Icon className={cn(
                    "w-5 h-5 mb-2 transition-transform",
                    isActive && "animate-pulse-gentle",
                    isLoading && "opacity-50"
                  )} />
                )}
                <p className="font-medium text-sm">{action.label}</p>
                <p className={cn(
                  "text-xs mt-0.5 transition-opacity",
                  isActive ? "opacity-80" : "text-muted-foreground",
                  isLoading && "opacity-50"
                )}>
                  {action.description}
                </p>
                
                {/* Active indicator */}
                {isActive && !isLoading && (
                  <div className="absolute top-3 right-3 w-2 h-2 rounded-full bg-current animate-pulse" />
                )}
                
                {/* Chrome extension indicator for focus mode */}
                {action.id === "focus-mode" && extensionAvailable && (
                  <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-blue-500 border border-white" 
                       title="Chrome extension available" />
                )}
              </button>
            );
          })}
        </div>
        
        {/* Status bar */}
        <div className="mt-4 pt-4 border-t border-border text-xs text-muted-foreground flex justify-between">
          <span>
            {activeActions.length} of {actions.length} active
            {extensionAvailable && " • Extension Connected"}
          </span>
          <span className="text-focus">
            {activeActions.includes("focus-mode") ? "Focusing" : "Allowing distractions"}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}