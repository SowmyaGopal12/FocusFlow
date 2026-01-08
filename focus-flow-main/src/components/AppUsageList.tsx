// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { cn } from "@/lib/utils";

// interface AppUsage {
//   name: string;
//   icon: string;
//   time: number; // minutes
//   category: "productive" | "neutral" | "distracting";
//   limit?: number;
// }

// const appData: AppUsage[] = [
//   { name: "VS Code", icon: "💻", time: 180, category: "productive" },
//   { name: "Notion", icon: "📝", time: 95, category: "productive" },
//   { name: "Instagram", icon: "📸", time: 45, category: "distracting", limit: 30 },
//   { name: "Slack", icon: "💬", time: 60, category: "neutral" },
//   { name: "YouTube", icon: "▶️", time: 35, category: "distracting", limit: 60 },
//   { name: "Twitter/X", icon: "🐦", time: 28, category: "distracting", limit: 20 },
//   { name: "Chrome", icon: "🌐", time: 120, category: "neutral" },
//   { name: "Figma", icon: "🎨", time: 75, category: "productive" },
// ];

// function formatTime(minutes: number): string {
//   if (minutes < 60) return `${minutes}m`;
//   const hours = Math.floor(minutes / 60);
//   const mins = minutes % 60;
//   return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
// }

// export function AppUsageList() {
//   const sortedApps = [...appData].sort((a, b) => b.time - a.time);
//   const maxTime = Math.max(...appData.map((app) => app.time));

//   return (
//     <Card variant="elevated" className="w-full">
//       <CardHeader className="pb-2">
//         <CardTitle className="text-lg">App Usage</CardTitle>
//       </CardHeader>
//       <CardContent>
//         <div className="space-y-4">
//           {sortedApps.map((app) => {
//             const percentage = (app.time / maxTime) * 100;
//             const isOverLimit = app.limit && app.time > app.limit;

//             return (
//               <div key={app.name} className="group">
//                 <div className="flex items-center justify-between mb-1.5">
//                   <div className="flex items-center gap-3">
//                     <span className="text-xl">{app.icon}</span>
//                     <span className="font-medium text-sm">{app.name}</span>
//                     {isOverLimit && (
//                       <span className="text-xs px-2 py-0.5 rounded-full bg-distraction/10 text-distraction font-medium">
//                         Over limit
//                       </span>
//                     )}
//                   </div>
//                   <span className={cn(
//                     "text-sm font-medium",
//                     app.category === "productive" && "text-focus",
//                     app.category === "distracting" && "text-distraction",
//                     app.category === "neutral" && "text-muted-foreground"
//                   )}>
//                     {formatTime(app.time)}
//                     {app.limit && (
//                       <span className="text-muted-foreground"> / {formatTime(app.limit)}</span>
//                     )}
//                   </span>
//                 </div>
                
//                 {/* Progress bar */}
//                 <div className="h-2 rounded-full bg-muted/50 overflow-hidden">
//                   <div
//                     className={cn(
//                       "h-full rounded-full transition-all duration-500 ease-out",
//                       app.category === "productive" && "bg-focus",
//                       app.category === "distracting" && (isOverLimit ? "bg-distraction" : "bg-warning"),
//                       app.category === "neutral" && "bg-muted-foreground/40"
//                     )}
//                     style={{ width: `${percentage}%` }}
//                   />
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </CardContent>
//     </Card>
//   );
// }
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { cn } from "@/lib/utils";
// import { useEffect, useState } from "react";

// interface AppUsage {
//   name: string;
//   icon: string;
//   time: number; // minutes
//   category: "productive" | "neutral" | "distracting";
//   limit?: number;
// }

// function formatTime(minutes: number): string {
//   if (minutes < 60) return `${minutes}m`;
//   const hours = Math.floor(minutes / 60);
//   const mins = minutes % 60;
//   return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
// }

// export function AppUsageList() {
//   const [appData, setAppData] = useState<AppUsage[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     fetch("http://localhost:8000/app-usage")
//       .then(res => {
//         if (!res.ok) {
//           throw new Error(`HTTP error! status: ${res.status}`);
//         }
//         return res.json();
//       })
//       .then((data: AppUsage[]) => {
//         setAppData(data || []);
//         setLoading(false);
//       })
//       .catch(err => {
//         console.error("Failed to fetch app usage:", err);
//         setError(err.message);
//         // Fallback to default data
//         setAppData([
//           { name: "VS Code", icon: "💻", time: 180, category: "productive" },
//           { name: "Notion", icon: "📝", time: 95, category: "productive" },
//           { name: "Instagram", icon: "📸", time: 45, category: "distracting", limit: 30 },
//           { name: "Slack", icon: "💬", time: 60, category: "neutral" },
//           { name: "YouTube", icon: "▶️", time: 35, category: "distracting", limit: 60 },
//           { name: "Twitter/X", icon: "🐦", time: 28, category: "distracting", limit: 20 },
//           { name: "Chrome", icon: "🌐", time: 120, category: "neutral" },
//           { name: "Figma", icon: "🎨", time: 75, category: "productive" },
//         ]);
//         setLoading(false);
//       });
//   }, []);

//   const sortedApps = appData.length > 0 ? [...appData].sort((a, b) => b.time - a.time) : [];
//   const maxTime = appData.length > 0 ? Math.max(...appData.map((app) => app.time)) : 0;

//   if (loading) {
//     return (
//       <Card variant="elevated" className="w-full">
//         <CardHeader className="pb-2">
//           <CardTitle className="text-lg">App Usage</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="space-y-4">
//             {[...Array(8)].map((_, i) => (
//               <div key={i} className="animate-pulse">
//                 <div className="flex items-center justify-between mb-1.5">
//                   <div className="flex items-center gap-3">
//                     <div className="w-6 h-6 rounded bg-muted" />
//                     <div className="h-4 w-24 rounded bg-muted" />
//                   </div>
//                   <div className="h-4 w-16 rounded bg-muted" />
//                 </div>
//                 <div className="h-2 rounded-full bg-muted" />
//               </div>
//             ))}
//           </div>
//         </CardContent>
//       </Card>
//     );
//   }

//   if (error && appData.length === 0) {
//     return (
//       <Card variant="elevated" className="w-full">
//         <CardHeader className="pb-2">
//           <CardTitle className="text-lg">App Usage</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="text-center py-8 text-muted-foreground">
//             <p>Failed to load app usage data</p>
//             <p className="text-sm mt-2">{error}</p>
//           </div>
//         </CardContent>
//       </Card>
//     );
//   }

//   if (appData.length === 0) {
//     return (
//       <Card variant="elevated" className="w-full">
//         <CardHeader className="pb-2">
//           <CardTitle className="text-lg">App Usage</CardTitle>
//         </CardHeader>
//         <CardContent>
//           <div className="text-center py-8 text-muted-foreground">
//             <p>No app usage data available</p>
//           </div>
//         </CardContent>
//       </Card>
//     );
//   }

//   return (
//     <Card variant="elevated" className="w-full">
//       <CardHeader className="pb-2">
//         <CardTitle className="text-lg">App Usage</CardTitle>
//       </CardHeader>
//       <CardContent>
//         <div className="space-y-4">
//           {sortedApps.map((app) => {
//             const percentage = (app.time / maxTime) * 100;
//             const isOverLimit = app.limit && app.time > app.limit;

//             return (
//               <div key={app.name} className="group">
//                 <div className="flex items-center justify-between mb-1.5">
//                   <div className="flex items-center gap-3">
//                     <span className="text-xl">{app.icon}</span>
//                     <span className="font-medium text-sm">{app.name}</span>
//                     {isOverLimit && (
//                       <span className="text-xs px-2 py-0.5 rounded-full bg-distraction/10 text-distraction font-medium">
//                         Over limit
//                       </span>
//                     )}
//                   </div>
//                   <span className={cn(
//                     "text-sm font-medium",
//                     app.category === "productive" && "text-focus",
//                     app.category === "distracting" && "text-distraction",
//                     app.category === "neutral" && "text-muted-foreground"
//                   )}>
//                     {formatTime(app.time)}
//                     {app.limit && (
//                       <span className="text-muted-foreground"> / {formatTime(app.limit)}</span>
//                     )}
//                   </span>
//                 </div>
                
//                 {/* Progress bar */}
//                 <div className="h-2 rounded-full bg-muted/50 overflow-hidden">
//                   <div
//                     className={cn(
//                       "h-full rounded-full transition-all duration-500 ease-out",
//                       app.category === "productive" && "bg-focus",
//                       app.category === "distracting" && (isOverLimit ? "bg-distraction" : "bg-warning"),
//                       app.category === "neutral" && "bg-muted-foreground/40"
//                     )}
//                     style={{ width: `${percentage}%` }}
//                   />
//                 </div>
//               </div>
//             );
//           })}
//         </div>
//       </CardContent>
//     </Card>
//   );
// }

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useEffect, useState } from "react";

// Define types for Windows app data
interface WindowsAppSummary {
  [appName: string]: {
    total_time_seconds: number;
    total_time_minutes: number;
    total_time_hours: number;
    sessions: number;
    last_used: string;
  };
}

interface AppUsage {
  name: string;
  icon: string;
  time: number; // minutes
  category: "productive" | "neutral" | "distracting";
  limit?: number;
  sessions?: number;
}

// Map app names to emojis
const APP_ICONS: Record<string, string> = {
  'chrome': '🌐',
  'firefox': '🦊',
  'edge': '🔵',
  'code': '💻',
  'vscode': '💻',
  'visual_studio': '👨‍💻',
  'notepad': '📝',
  'word': '📄',
  'excel': '📊',
  'powerpoint': '📈',
  'outlook': '📧',
  'teams': '💬',
  'slack': '💬',
  'discord': '🎮',
  'whatsapp': '📱',
  'camera': '📸',
  'calculator': '🧮',
  'photos': '🖼️',
  'settings': '⚙️',
  'file_explorer': '📁',
  'spotify': '🎵',
  'vlc': '🎬',
  'steam': '🎮',
  'epic_games': '🎮',
  'instagram': '📸',
  'youtube': '▶️',
  'twitter': '🐦',
  'facebook': '👥',
  'reddit': '👽',
  'tiktok': '🎵',
  'netflix': '🎬',
  'twitch': '🔴',
  'notion': '📝',
  'figma': '🎨'
};

// Categorize apps
const categorizeApp = (appName: string): "productive" | "neutral" | "distracting" => {
  const productiveApps = ['code', 'vscode', 'visual_studio', 'notion', 'figma', 'word', 'excel', 'powerpoint'];
  const distractingApps = ['youtube', 'instagram', 'twitter', 'facebook', 'reddit', 'tiktok', 'netflix', 'twitch', 'steam', 'epic_games', 'discord'];
  
  if (productiveApps.includes(appName)) return 'productive';
  if (distractingApps.includes(appName)) return 'distracting';
  return 'neutral';
};

function formatTime(minutes: number): string {
  if (minutes < 60) return `${Math.round(minutes)}m`;
  const hours = Math.floor(minutes / 60);
  const mins = Math.round(minutes % 60);
  return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
}

export function AppUsageList() {
  const [appData, setAppData] = useState<AppUsage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalTime, setTotalTime] = useState(0);

  useEffect(() => {
    const fetchWindowsUsage = async () => {
      try {
        const response = await fetch('http://localhost:8000/api/windows_usage/summary');
        
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        
        if (data.status === 'success' && data.summary) {
          // Transform Windows data to app usage format
          const transformedData: AppUsage[] = Object.entries(data.summary as WindowsAppSummary)
            .map(([appName, appData]) => {
              // Clean app name for display
              const cleanName = appName
                .replace(/_/g, ' ')
                .replace(/\b\w/g, l => l.toUpperCase());
              
              // Get icon
              const lowerName = appName.toLowerCase();
              const icon = APP_ICONS[lowerName] || '💻';
              
              // Get category
              const category = categorizeApp(lowerName);
              
              // Set limits based on category
              let limit: number | undefined;
              if (category === 'distracting') {
                limit = 60; // 1 hour limit for distracting apps
              } else if (category === 'productive') {
                limit = 480; // 8 hour limit for productive apps
              }
              
              return {
                name: cleanName,
                icon,
                time: appData.total_time_minutes,
                category,
                limit,
                sessions: appData.sessions
              };
            })
            .sort((a, b) => b.time - a.time); // Sort by time descending
        
          setAppData(transformedData);
          
          // Calculate total time
          const totalMinutes = transformedData.reduce((sum, app) => sum + app.time, 0);
          setTotalTime(totalMinutes);
          
        } else {
          throw new Error('Invalid response format');
        }
        
        setLoading(false);
      } catch (err) {
        console.error('Failed to fetch Windows app usage:', err);
        setError(err instanceof Error ? err.message : 'Unknown error');
        
        // Fallback to demo data
        setAppData([
          { name: 'VS Code', icon: '💻', time: 180, category: 'productive' as const, sessions: 5 },
          { name: 'Chrome', icon: '🌐', time: 120, category: 'neutral' as const, sessions: 8 },
          { name: 'Camera', icon: '📸', time: 45, category: 'neutral' as const, sessions: 3 },
          { name: 'Calculator', icon: '🧮', time: 15, category: 'neutral' as const, sessions: 2 },
          { name: 'Settings', icon: '⚙️', time: 10, category: 'neutral' as const, sessions: 1 },
        ]);
        
        setLoading(false);
      }
    };

    fetchWindowsUsage();
    
    // Refresh data every 30 seconds
    const interval = setInterval(fetchWindowsUsage, 30000);
    return () => clearInterval(interval);
  }, []);

  const maxTime = appData.length > 0 ? Math.max(...appData.map(app => app.time)) : 0;

  if (loading) {
    return (
      <Card variant="elevated" className="w-full">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">App Usage</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded bg-muted" />
                    <div className="h-4 w-24 rounded bg-muted" />
                  </div>
                  <div className="h-4 w-16 rounded bg-muted" />
                </div>
                <div className="h-2 rounded-full bg-muted" />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (error && appData.length === 0) {
    return (
      <Card variant="elevated" className="w-full">
        <CardHeader className="pb-2">
          <CardTitle className="text-lg">App Usage</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <p>Failed to load app usage data</p>
            <p className="text-sm mt-2">{error}</p>
            <p className="text-xs mt-4">Make sure the backend is running on localhost:8000</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card variant="elevated" className="w-full">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-center">
          <CardTitle className="text-lg">App Usage</CardTitle>
          <span className="text-sm text-muted-foreground">
            Total: {formatTime(totalTime)}
          </span>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {appData.map((app) => {
            const percentage = maxTime > 0 ? (app.time / maxTime) * 100 : 0;
            const isOverLimit = app.limit && app.time > app.limit;

            return (
              <div key={app.name} className="group">
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{app.icon}</span>
                    <div>
                      <span className="font-medium text-sm block">{app.name}</span>
                      {app.sessions && (
                        <span className="text-xs text-muted-foreground">
                          {app.sessions} session{app.sessions !== 1 ? 's' : ''}
                        </span>
                      )}
                    </div>
                    {isOverLimit && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-distraction/10 text-distraction font-medium">
                        Over limit
                      </span>
                    )}
                  </div>
                  <span className={cn(
                    "text-sm font-medium",
                    app.category === "productive" && "text-focus",
                    app.category === "distracting" && "text-distraction",
                    app.category === "neutral" && "text-muted-foreground"
                  )}>
                    {formatTime(app.time)}
                    {app.limit && (
                      <span className="text-muted-foreground text-xs"> / {formatTime(app.limit)}</span>
                    )}
                  </span>
                </div>
                
                {/* Progress bar */}
                <div className="h-2 rounded-full bg-muted/50 overflow-hidden">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all duration-500 ease-out",
                      app.category === "productive" && "bg-focus",
                      app.category === "distracting" && (isOverLimit ? "bg-distraction" : "bg-warning"),
                      app.category === "neutral" && "bg-muted-foreground/40"
                    )}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
        
        {/* Debug info (remove in production) */}
        <div className="mt-6 pt-4 border-t text-xs text-muted-foreground">
          <div className="flex justify-between">
            <span>Data from: http://localhost:8000/api/windows_usage/summary</span>
            <span>{appData.length} apps tracked</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}