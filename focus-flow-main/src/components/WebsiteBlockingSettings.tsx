// // src/components/WebsiteBlockingSettings.tsx
// import { useState, useEffect } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import { X, Plus, Shield, Globe, Chrome } from "lucide-react";
// import { toast } from "sonner";
// import { isChromeExtensionAvailable, sendToChromeExtension } from "@/lib/chrome-extension";

// export function WebsiteBlockingSettings() {
//   const [blockedSites, setBlockedSites] = useState<string[]>([]);
//   const [newSite, setNewSite] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [focusModeStatus, setFocusModeStatus] = useState(false);
//   const [extensionAvailable, setExtensionAvailable] = useState(false);
//   const [extensionId, setExtensionId] = useState<string | null>(null);

//   // Check extension availability
//   // useEffect(() => {
//   //   const available = isChromeExtensionAvailable();
//   //   setExtensionAvailable(available);
    
//   //   if (available) {
//   //     loadBlockedSites();
//   //     loadFocusModeStatus();
//   //   }
//   // }, []);
//   useEffect(() => {
//       const checkExtension = () => {
//         // Method 1: Check if chrome.runtime is available
//         if (window.chrome && window.chrome.runtime) {
//           console.log("✅ Chrome runtime detected");
//           setExtensionAvailable(true);
          
//           // Try to connect to extension
//           if (window.chrome.runtime.sendMessage) {
//             // Send a ping to check if our extension is installed
//             window.chrome.runtime.sendMessage(
//               { action: 'ping' },
//               (response) => {
//                 if (response && response.success) {
//                   console.log("✅ FocusFlow extension is installed and responding");
//                   setExtensionAvailable(true);
//                 } else {
//                   console.log("⚠️ Chrome extension not responding");
//                   setExtensionAvailable(false);
//                 }
//               }
//             );
//           }
//         } else {
//           console.log("❌ Chrome extension API not available");
//           setExtensionAvailable(false);
//         }
//       };
      
//       checkExtension();
      
//       // Also check on a timer in case extension loads later
//       const interval = setInterval(checkExtension, 3000);
//       return () => clearInterval(interval);
//     }, []);

//   const loadBlockedSites = () => {
//     if (extensionAvailable) {
//       sendToChromeExtension({ action: 'getBlockedSites' }, (response) => {
//         if (response?.sites) {
//           setBlockedSites(response.sites);
//         }
//       });
//     }
//   };

//   const loadFocusModeStatus = () => {
//     if (extensionAvailable) {
//       sendToChromeExtension({ action: 'getFocusModeStatus' }, (response) => {
//         setFocusModeStatus(response?.enabled || false);
//       });
//     }
//   };

//   const addBlockedSite = () => {
//     const site = newSite.trim().toLowerCase();
//     if (!site) return;
    
//     // Basic validation
//     if (!site.includes('.')) {
//       toast.error("Please enter a valid domain (e.g., youtube.com)");
//       return;
//     }

//     if (blockedSites.includes(site)) {
//       toast.error("This site is already blocked");
//       return;
//     }

//     setIsLoading(true);
    
//     if (extensionAvailable) {
//       sendToChromeExtension({ 
//         action: 'addBlockedSite', 
//         site: site 
//       }, (response) => {
//         if (response?.success) {
//           setBlockedSites(prev => [...prev, site]);
//           setNewSite('');
//           toast.success(`Added ${site} to blocked list`);
//         } else {
//           toast.error("Failed to add site");
//         }
//         setIsLoading(false);
//       });
//     } else {
//       toast.error("Chrome extension not available");
//       setIsLoading(false);
//     }
//   };

//   const removeBlockedSite = (site: string) => {
//     if (extensionAvailable) {
//       sendToChromeExtension({ 
//         action: 'removeBlockedSite', 
//         site: site 
//       }, (response) => {
//         if (response?.success) {
//           setBlockedSites(prev => prev.filter(s => s !== site));
//           toast.success(`Removed ${site} from blocked list`);
//         } else {
//           toast.error("Failed to remove site");
//         }
//       });
//     }
//   };

//   const toggleFocusMode = () => {
//     const newStatus = !focusModeStatus;
    
//     if (extensionAvailable) {
//       sendToChromeExtension({ 
//         action: 'toggleFocusMode', 
//         enabled: newStatus 
//       }, (response) => {
//         if (response?.success) {
//           setFocusModeStatus(newStatus);
//           toast.success(
//             newStatus 
//               ? "Focus mode enabled - distracting sites are blocked" 
//               : "Focus mode disabled - all sites accessible"
//           );
//         } else {
//           toast.error("Failed to toggle focus mode");
//         }
//       });
//     } else {
//       toast.error("Please install the Chrome extension to use website blocking");
//     }
//   };

//   // Common distracting sites for quick add
//   const commonSites = [
//     "youtube.com",
//     "instagram.com",
//     "facebook.com",
//     "twitter.com",
//     "reddit.com",
//     "tiktok.com",
//     "netflix.com",
//     "twitch.tv"
//   ];

//   return (
//     <Card variant="elevated">
//       <CardHeader>
//         <CardTitle className="flex items-center gap-2">
//           <Shield className="w-5 h-5" />
//           Website Blocking
//           {extensionAvailable && (
//             <Badge variant="outline" className="ml-2">
//               <Chrome className="w-3 h-3 mr-1" />
//               Extension Active
//             </Badge>
//           )}
//         </CardTitle>
//       </CardHeader>
//       <CardContent className="space-y-4">
//         {/* Extension Status Alert */}
//         {!extensionAvailable && (
//           <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
//             <div className="flex items-start gap-2">
//               <Chrome className="w-5 h-5 text-yellow-600 mt-0.5" />
//               <div>
//                 <p className="font-medium text-yellow-800">Chrome extension not detected</p>
//                 <p className="text-sm text-yellow-700">
//                   Install the FocusFlow Chrome extension to enable website blocking features.
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Focus Mode Toggle */}
//         <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
//           <div>
//             <h3 className="font-medium">Focus Mode</h3>
//             <p className="text-sm text-muted-foreground">
//               {focusModeStatus 
//                 ? "Distracting websites are currently blocked" 
//                 : "All websites are accessible"}
//             </p>
//           </div>
//           <Button 
//             variant={focusModeStatus ? "default" : "outline"}
//             onClick={toggleFocusMode}
//             disabled={!extensionAvailable}
//           >
//             {focusModeStatus ? "Disable" : "Enable"}
//           </Button>
//         </div>

//         {/* Add New Site */}
//         <div className="space-y-2">
//           <h3 className="font-medium">Add Website to Block</h3>
//           <div className="flex gap-2">
//             <Input
//               placeholder="Enter domain (e.g., youtube.com)"
//               value={newSite}
//               onChange={(e) => setNewSite(e.target.value)}
//               onKeyPress={(e) => e.key === 'Enter' && addBlockedSite()}
//               disabled={!extensionAvailable}
//             />
//             <Button 
//               onClick={addBlockedSite}
//               disabled={isLoading || !newSite.trim() || !extensionAvailable}
//             >
//               <Plus className="w-4 h-4 mr-1" />
//               Add
//             </Button>
//           </div>
          
//           {/* Quick Add Suggestions */}
//           <div className="text-sm text-muted-foreground mt-2">
//             <p>Quick add:</p>
//             <div className="flex flex-wrap gap-1 mt-1">
//               {commonSites.map(site => (
//                 <Badge
//                   key={site}
//                   variant="outline"
//                   className="cursor-pointer hover:bg-secondary"
//                   onClick={() => {
//                     if (extensionAvailable) {
//                       setNewSite(site);
//                     } else {
//                       toast.error("Install extension to add sites");
//                     }
//                   }}
//                 >
//                   {site}
//                 </Badge>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Blocked Sites List */}
//         <div className="space-y-2">
//           <div className="flex justify-between items-center">
//             <h3 className="font-medium">Blocked Websites</h3>
//             <Badge variant="secondary">
//               {blockedSites.length} sites
//             </Badge>
//           </div>
          
//           {blockedSites.length === 0 ? (
//             <div className="text-center py-6 text-muted-foreground border rounded-lg">
//               <Globe className="w-8 h-8 mx-auto mb-2 opacity-50" />
//               <p>No websites blocked</p>
//               <p className="text-sm">
//                 {extensionAvailable 
//                   ? "Add sites above to block them during focus sessions" 
//                   : "Install extension to block websites"}
//               </p>
//             </div>
//           ) : (
//             <div className="border rounded-lg max-h-60 overflow-y-auto">
//               {blockedSites.map(site => (
//                 <div 
//                   key={site} 
//                   className="flex items-center justify-between p-3 border-b last:border-b-0 hover:bg-muted/50"
//                 >
//                   <div className="flex items-center gap-2">
//                     <div className="w-2 h-2 rounded-full bg-destructive" />
//                     <span className="font-mono text-sm">{site}</span>
//                   </div>
//                   <Button
//                     variant="ghost"
//                     size="sm"
//                     onClick={() => removeBlockedSite(site)}
//                     className="h-8 w-8 p-0"
//                     disabled={!extensionAvailable}
//                   >
//                     <X className="w-4 h-4" />
//                   </Button>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Stats */}
//         <div className="grid grid-cols-2 gap-4 pt-4 border-t">
//           <div className="text-center">
//             <p className="text-2xl font-bold">{blockedSites.length}</p>
//             <p className="text-sm text-muted-foreground">Blocked sites</p>
//           </div>
//           <div className="text-center">
//             <p className="text-2xl font-bold">
//               {focusModeStatus ? "Active" : "Inactive"}
//             </p>
//             <p className="text-sm text-muted-foreground">Focus mode</p>
//           </div>
//         </div>
//       </CardContent>
//     </Card>
//   );
// }

// // src/components/WebsiteBlockingSettings.tsx - Updated
// import { useState, useEffect } from 'react';
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Badge } from "@/components/ui/badge";
// import { X, Plus, Shield, Globe, Chrome, Download } from "lucide-react";
// import { toast } from "sonner";
// import { useChromeExtension } from "@/hooks/useChromeExtension";

// export function WebsiteBlockingSettings() {
//   const [blockedSites, setBlockedSites] = useState<string[]>([]);
//   const [newSite, setNewSite] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [focusModeStatus, setFocusModeStatus] = useState(false);
  
//   // Use the custom hook
//   const { status, sendToExtension, isInstalled, isResponding } = useChromeExtension();
  
//   // Load data when extension is available
//   useEffect(() => {
//     if (isInstalled && isResponding) {
//       loadBlockedSites();
//       loadFocusModeStatus();
//     }
//   }, [isInstalled, isResponding]);

//   const loadBlockedSites = async () => {
//     const response = await sendToExtension<{ sites: string[] }>({ 
//       action: 'getBlockedSites' 
//     });
    
//     if (response?.sites) {
//       setBlockedSites(response.sites);
//     }
//   };

//   const loadFocusModeStatus = async () => {
//     const response = await sendToExtension<{ enabled: boolean }>({ 
//       action: 'getFocusModeStatus' 
//     });
    
//     if (response?.enabled !== undefined) {
//       setFocusModeStatus(response.enabled);
//     }
//   };

//   const addBlockedSite = async () => {
//     const site = newSite.trim().toLowerCase();
//     if (!site) return;
    
//     if (!site.includes('.')) {
//       toast.error("Please enter a valid domain (e.g., youtube.com)");
//       return;
//     }

//     if (blockedSites.includes(site)) {
//       toast.error("This site is already blocked");
//       return;
//     }

//     setIsLoading(true);
    
//     const response = await sendToExtension<{ success: boolean }>({ 
//       action: 'addBlockedSite', 
//       site: site 
//     });
    
//     if (response?.success) {
//       setBlockedSites(prev => [...prev, site]);
//       setNewSite('');
//       toast.success(`Added ${site} to blocked list`);
//     } else {
//       toast.error("Failed to add site");
//     }
    
//     setIsLoading(false);
//   };

//   const removeBlockedSite = async (site: string) => {
//     const response = await sendToExtension<{ success: boolean }>({ 
//       action: 'removeBlockedSite', 
//       site: site 
//     });
    
//     if (response?.success) {
//       setBlockedSites(prev => prev.filter(s => s !== site));
//       toast.success(`Removed ${site} from blocked list`);
//     } else {
//       toast.error("Failed to remove site");
//     }
//   };

//   const toggleFocusMode = async () => {
//     const newStatus = !focusModeStatus;
    
//     const response = await sendToExtension<{ success: boolean }>({ 
//       action: 'toggleFocusMode', 
//       enabled: newStatus 
//     });
    
//     if (response?.success) {
//       setFocusModeStatus(newStatus);
//       toast.success(
//         newStatus 
//           ? "Focus mode enabled - distracting sites are blocked" 
//           : "Focus mode disabled - all sites accessible"
//       );
//     } else {
//       toast.error("Failed to toggle focus mode");
//     }
//   };

//   // Common distracting sites
//   const commonSites = [
//     "youtube.com",
//     "instagram.com",
//     "facebook.com",
//     "twitter.com",
//     "reddit.com",
//     "tiktok.com",
//     "netflix.com",
//     "twitch.tv"
//   ];

//   // Installation instructions component
//   const InstallationInstructions = () => (
//     <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
//       <div className="flex items-start gap-3">
//         <Download className="w-6 h-6 text-blue-600 mt-0.5" />
//         <div>
//           <h3 className="font-medium text-blue-800 mb-2">
//             Install Chrome Extension
//           </h3>
//           <ol className="list-decimal list-inside text-sm text-blue-700 space-y-1">
//             <li>Go to <code>chrome://extensions/</code></li>
//             <li>Enable "Developer mode" (top right toggle)</li>
//             <li>Click "Load unpacked"</li>
//             <li>Select the FocusExtension folder</li>
//             <li>Refresh this page after installation</li>
//           </ol>
//         </div>
//       </div>
//     </div>
//   );

//   return (
//     <Card variant="elevated">
//       <CardHeader>
//         <CardTitle className="flex items-center gap-2">
//           <Shield className="w-5 h-5" />
//           Website Blocking
//           {isInstalled && isResponding && (
//             <Badge variant="default" className="ml-2 bg-green-500">
//               <Chrome className="w-3 h-3 mr-1" />
//               Extension Active
//             </Badge>
//           )}
//         </CardTitle>
//       </CardHeader>
//       <CardContent className="space-y-4">
//         {/* Show installation instructions if extension not installed */}
//         {!isInstalled && <InstallationInstructions />}
        
//         {/* Show connection status */}
//         {status.isAvailable && !isResponding && (
//           <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
//             <p className="text-yellow-800 text-sm">
//               ⚠️ Extension API available but not responding. Try refreshing the page.
//             </p>
//           </div>
//         )}

//         {/* Focus Mode Toggle */}
//         <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
//           <div>
//             <h3 className="font-medium">Focus Mode</h3>
//             <p className="text-sm text-muted-foreground">
//               {focusModeStatus 
//                 ? "Distracting websites are currently blocked" 
//                 : "All websites are accessible"}
//             </p>
//           </div>
//           <Button 
//             variant={focusModeStatus ? "default" : "outline"}
//             onClick={toggleFocusMode}
//             disabled={!isInstalled || !isResponding}
//           >
//             {focusModeStatus ? "Disable" : "Enable"}
//           </Button>
//         </div>

//         {/* Add New Site */}
//         <div className="space-y-2">
//           <h3 className="font-medium">Add Website to Block</h3>
//           <div className="flex gap-2">
//             <Input
//               placeholder="Enter domain (e.g., youtube.com)"
//               value={newSite}
//               onChange={(e) => setNewSite(e.target.value)}
//               onKeyPress={(e) => e.key === 'Enter' && addBlockedSite()}
//               disabled={!isInstalled || !isResponding}
//             />
//             <Button 
//               onClick={addBlockedSite}
//               disabled={isLoading || !newSite.trim() || !isInstalled || !isResponding}
//             >
//               <Plus className="w-4 h-4 mr-1" />
//               Add
//             </Button>
//           </div>
          
//           {/* Quick Add Suggestions */}
//           <div className="text-sm text-muted-foreground mt-2">
//             <p>Quick add:</p>
//             <div className="flex flex-wrap gap-1 mt-1">
//               {commonSites.map(site => (
//                 <Badge
//                   key={site}
//                   variant="outline"
//                   className="cursor-pointer hover:bg-secondary"
//                   onClick={() => {
//                     if (isInstalled && isResponding) {
//                       setNewSite(site);
//                     } else {
//                       toast.error("Install and enable extension first");
//                     }
//                   }}
//                 >
//                   {site}
//                 </Badge>
//               ))}
//             </div>
//           </div>
//         </div>

//         {/* Blocked Sites List */}
//         <div className="space-y-2">
//           <div className="flex justify-between items-center">
//             <h3 className="font-medium">Blocked Websites</h3>
//             <Badge variant="secondary">
//               {blockedSites.length} sites
//             </Badge>
//           </div>
          
//           {blockedSites.length === 0 ? (
//             <div className="text-center py-6 text-muted-foreground border rounded-lg">
//               <Globe className="w-8 h-8 mx-auto mb-2 opacity-50" />
//               <p>No websites blocked</p>
//               <p className="text-sm">
//                 {isInstalled && isResponding 
//                   ? "Add sites above to block them during focus sessions" 
//                   : "Install extension to block websites"}
//               </p>
//             </div>
//           ) : (
//             <div className="border rounded-lg max-h-60 overflow-y-auto">
//               {blockedSites.map(site => (
//                 <div 
//                   key={site} 
//                   className="flex items-center justify-between p-3 border-b last:border-b-0 hover:bg-muted/50"
//                 >
//                   <div className="flex items-center gap-2">
//                     <div className="w-2 h-2 rounded-full bg-destructive" />
//                     <span className="font-mono text-sm">{site}</span>
//                   </div>
//                   <Button
//                     variant="ghost"
//                     size="sm"
//                     onClick={() => removeBlockedSite(site)}
//                     className="h-8 w-8 p-0"
//                     disabled={!isInstalled || !isResponding}
//                   >
//                     <X className="w-4 h-4" />
//                   </Button>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Stats */}
//         <div className="grid grid-cols-2 gap-4 pt-4 border-t">
//           <div className="text-center">
//             <p className="text-2xl font-bold">{blockedSites.length}</p>
//             <p className="text-sm text-muted-foreground">Blocked sites</p>
//           </div>
//           <div className="text-center">
//             <p className="text-2xl font-bold">
//               {isInstalled && isResponding 
//                 ? (focusModeStatus ? "Active" : "Inactive")
//                 : "N/A"}
//             </p>
//             <p className="text-sm text-muted-foreground">Focus mode</p>
//           </div>
//         </div>
        
//         {/* Debug info (remove in production) */}
//         <div className="text-xs text-muted-foreground pt-2 border-t">
//           Extension Status: {JSON.stringify(status)}
//         </div>
//       </CardContent>
//     </Card>
//   );
// }

// src/components/WebsiteBlockingSettings.tsx - FIXED
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { X, Plus, Shield, Globe, Chrome, Download } from "lucide-react";
import { toast } from "sonner";
import { useChromeExtension } from "@/hooks/useChromeExtension";

export function WebsiteBlockingSettings() {
  const [blockedSites, setBlockedSites] = useState<string[]>([]);
  const [newSite, setNewSite] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [focusModeStatus, setFocusModeStatus] = useState(false);
  
  // Use the custom hook
  const { isAvailable, isInstalled, isResponding, sendToExtension, lastError } = useChromeExtension();
  
  // Load data when extension is available
  useEffect(() => {
    if (isInstalled && isResponding) {
      loadBlockedSites();
      loadFocusModeStatus();
    }
  }, [isInstalled, isResponding]);

  // Remove type arguments from sendToExtension calls
  const loadBlockedSites = async () => {
    const response = await sendToExtension({ action: 'getBlockedSites' });
    
    if (response?.sites) {
      setBlockedSites(response.sites);
    }
  };

  const loadFocusModeStatus = async () => {
    const response = await sendToExtension({ action: 'getFocusModeStatus' });
    
    if (response?.enabled !== undefined) {
      setFocusModeStatus(response.enabled);
    }
  };

  const addBlockedSite = async () => {
    const site = newSite.trim().toLowerCase();
    if (!site) return;
    
    if (!site.includes('.')) {
      toast.error("Please enter a valid domain (e.g., youtube.com)");
      return;
    }

    if (blockedSites.includes(site)) {
      toast.error("This site is already blocked");
      return;
    }

    setIsLoading(true);
    
    const response = await sendToExtension({ action: 'addBlockedSite', site });
    
    if (response?.success) {
      setBlockedSites(prev => [...prev, site]);
      setNewSite('');
      toast.success(`Added ${site} to blocked list`);
    } else {
      toast.error("Failed to add site");
    }
    
    setIsLoading(false);
  };

  const removeBlockedSite = async (site: string) => {
    const response = await sendToExtension({ action: 'removeBlockedSite', site });
    
    if (response?.success) {
      setBlockedSites(prev => prev.filter(s => s !== site));
      toast.success(`Removed ${site} from blocked list`);
    } else {
      toast.error("Failed to remove site");
    }
  };

  const toggleFocusMode = async () => {
    const newStatus = !focusModeStatus;
    
    const response = await sendToExtension({ action: 'toggleFocusMode', enabled: newStatus });
    
    if (response?.success) {
      setFocusModeStatus(newStatus);
      toast.success(
        newStatus 
          ? "Focus mode enabled - distracting sites are blocked" 
          : "Focus mode disabled - all sites accessible"
      );
    } else {
      toast.error("Failed to toggle focus mode");
    }
  };

  // Common distracting sites
  const commonSites = [
    "https://www.instagram.com/",
    "youtube.com",
    "instagram.com",
    "facebook.com",
    "twitter.com",
    "reddit.com",
    "tiktok.com",
    "netflix.com",
    "twitch.tv"
  ];

  // Installation instructions component
  const InstallationInstructions = () => (
    <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg mb-4">
      <div className="flex items-start gap-3">
        <Download className="w-6 h-6 text-blue-600 mt-0.5" />
        <div>
          <h3 className="font-medium text-blue-800 mb-2">
            Install Chrome Extension
          </h3>
          <ol className="list-decimal list-inside text-sm text-blue-700 space-y-1">
            <li>Go to <code>chrome://extensions/</code></li>
            <li>Enable "Developer mode" (top right toggle)</li>
            <li>Click "Load unpacked"</li>
            <li>Select the FocusExtension folder</li>
            <li>Refresh this page after installation</li>
          </ol>
        </div>
      </div>
    </div>
  );

  return (
    <Card variant="elevated">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Shield className="w-5 h-5" />
          Website Blocking
          {isInstalled && isResponding && (
            <Badge variant="default" className="ml-2 bg-green-500">
              <Chrome className="w-3 h-3 mr-1" />
              Extension Active
            </Badge>
          )}
          {lastError && (
            <Badge variant="outline" className="ml-2 text-red-500 border-red-200">
              Error
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Show installation instructions if extension not installed */}
        {!isInstalled && <InstallationInstructions />}
        
        {/* Show connection status */}
        {isAvailable && !isResponding && (
          <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <p className="text-yellow-800 text-sm">
              ⚠️ Extension API available but not responding. Try refreshing the page.
              {lastError && <span className="block mt-1">Error: {lastError}</span>}
            </p>
          </div>
        )}

        {/* Focus Mode Toggle */}
        <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
          <div>
            <h3 className="font-medium">Focus Mode</h3>
            <p className="text-sm text-muted-foreground">
              {focusModeStatus 
                ? "Distracting websites are currently blocked" 
                : "All websites are accessible"}
            </p>
          </div>
          <Button 
            variant={focusModeStatus ? "default" : "outline"}
            onClick={toggleFocusMode}
            disabled={!isInstalled || !isResponding}
          >
            {focusModeStatus ? "Disable" : "Enable"}
          </Button>
        </div>

        {/* Add New Site */}
        <div className="space-y-2">
          <h3 className="font-medium">Add Website to Block</h3>
          <div className="flex gap-2">
            <Input
              placeholder="Enter domain (e.g., youtube.com)"
              value={newSite}
              onChange={(e) => setNewSite(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addBlockedSite()}
              disabled={!isInstalled || !isResponding}
            />
            <Button 
              onClick={addBlockedSite}
              disabled={isLoading || !newSite.trim() || !isInstalled || !isResponding}
            >
              <Plus className="w-4 h-4 mr-1" />
              Add
            </Button>
          </div>
          
          {/* Quick Add Suggestions */}
          <div className="text-sm text-muted-foreground mt-2">
            <p>Quick add:</p>
            <div className="flex flex-wrap gap-1 mt-1">
              {commonSites.map(site => (
                <Badge
                  key={site}
                  variant="outline"
                  className="cursor-pointer hover:bg-secondary"
                  onClick={() => {
                    if (isInstalled && isResponding) {
                      setNewSite(site);
                    } else {
                      toast.error("Install and enable extension first");
                    }
                  }}
                >
                  {site}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* Blocked Sites List */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <h3 className="font-medium">Blocked Websites</h3>
            <Badge variant="secondary">
              {blockedSites.length} sites
            </Badge>
          </div>
          
          {blockedSites.length === 0 ? (
            <div className="text-center py-6 text-muted-foreground border rounded-lg">
              <Globe className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>No websites blocked</p>
              <p className="text-sm">
                {isInstalled && isResponding 
                  ? "Add sites above to block them during focus sessions" 
                  : "Install extension to block websites"}
              </p>
            </div>
          ) : (
            <div className="border rounded-lg max-h-60 overflow-y-auto">
              {blockedSites.map(site => (
                <div 
                  key={site} 
                  className="flex items-center justify-between p-3 border-b last:border-b-0 hover:bg-muted/50"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-destructive" />
                    <span className="font-mono text-sm">{site}</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeBlockedSite(site)}
                    className="h-8 w-8 p-0"
                    disabled={!isInstalled || !isResponding}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div className="text-center">
            <p className="text-2xl font-bold">{blockedSites.length}</p>
            <p className="text-sm text-muted-foreground">Blocked sites</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold">
              {isInstalled && isResponding 
                ? (focusModeStatus ? "Active" : "Inactive")
                : "N/A"}
            </p>
            <p className="text-sm text-muted-foreground">Focus mode</p>
          </div>
        </div>
        
        {/* Debug info (remove in production) */}
        <div className="text-xs text-muted-foreground pt-2 border-t">
          <div>Extension Status: Available={isAvailable.toString()}, Installed={isInstalled.toString()}, Responding={isResponding.toString()}</div>
          {lastError && <div className="text-red-500">Error: {lastError}</div>}
        </div>
      </CardContent>
    </Card>
  );
}