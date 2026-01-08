// // src/hooks/useChromeExtension.ts
// import { useState, useEffect, useCallback } from 'react';

// interface ExtensionStatus {
//   isAvailable: boolean;
//   isInstalled: boolean;
//   isResponding: boolean;
//   extensionId?: string;
// }

// export const useChromeExtension = () => {
//   const [status, setStatus] = useState<ExtensionStatus>({
//     isAvailable: false,
//     isInstalled: false,
//     isResponding: false
//   })

//   // Check if extension API is available
//   const isChromeExtensionAvailable = useCallback((): boolean => {
//     const available = !!(window.chrome && window.chrome.runtime);
//     console.log("🔍 Chrome extension available?", available);
//     return available;
//   }, []);

//   // // Send message to extension
//   // const sendToExtension = useCallback(<T>(
//   //   message: any,
//   //   callback?: (response: T) => void
//   // ): Promise<T | null> => {
//   //   return new Promise((resolve) => {
//   //     if (!isChromeExtensionAvailable()) {
//   //       if (callback) callback(null as any);
//   //       resolve(null);
//   //       return;
//   //     }

//   //     try {
//   //       chrome.runtime.sendMessage(message, (response) => {
//   //         if (callback) callback(response);
//   //         resolve(response);
//   //       });
//   //     } catch (error) {
//   //       console.error('Error sending to extension:', error);
//   //       if (callback) callback(null as any);
//   //       resolve(null);
//   //     }
//   //   });
//   // }, [isChromeExtensionAvailable]);
//     // Send message to extension
//   const sendToExtension = useCallback(<T>(
//     message: any,
//     callback?: (response: T) => void
//   ): Promise<T | null> => {
//     return new Promise((resolve) => {
//       if (!isChromeExtensionAvailable()) {
//         console.log("❌ Chrome API not available");
//         if (callback) callback(null as any);
//         resolve(null);
//         return;
//       }

//       try {
//         console.log("📤 Sending to extension:", message);
//         chrome.runtime.sendMessage(message, (response) => {
//           console.log("📥 Received from extension:", response);
//           if (callback) callback(response);
//           resolve(response);
//         });
//       } catch (error) {
//         console.error('❌ Error sending to extension:', error);
//         if (callback) callback(null as any);
//         resolve(null);
//       }
//     });
//   }, [isChromeExtensionAvailable]);


//   // // Check extension status
//   // const checkExtension = useCallback(async () => {
//   //   const available = isChromeExtensionAvailable();
    
//   //   if (!available) {
//   //     setStatus({
//   //       isAvailable: false,
//   //       isInstalled: false,
//   //       isResponding: false
//   //     });
//   //     return;
//   //   }

//   //   // Extension API is available
//   //   setStatus(prev => ({ ...prev, isAvailable: true }));

//   //   // Try to ping the extension
//   //   try {
//   //     const response = await sendToExtension<{ success: boolean }>({ action: 'ping' });
      
//   //     if (response?.success) {
//   //       setStatus({
//   //         isAvailable: true,
//   //         isInstalled: true,
//   //         isResponding: true
//   //       });
//   //     } else {
//   //       setStatus({
//   //         isAvailable: true,
//   //         isInstalled: false,
//   //         isResponding: false
//   //       });
//   //     }
//   //   } catch (error) {
//   //     setStatus({
//   //       isAvailable: true,
//   //       isInstalled: false,
//   //       isResponding: false
//   //     });
//   //   }
//   // }, [isChromeExtensionAvailable, sendToExtension]);

//     // Check extension status
//   const checkExtension = useCallback(async () => {
//     console.log("🔄 Checking extension status...");
//     const available = isChromeExtensionAvailable();
    
//     if (!available) {
//       console.log("❌ Chrome extension API not available");
//       setStatus({
//         isAvailable: false,
//         isInstalled: false,
//         isResponding: false
//       });
//       return;
//     }

//     console.log("✅ Chrome API available, pinging extension...");
    
//     // Try to ping the extension
//     try {
//       const response = await sendToExtension<{ success: boolean }>({ action: 'ping' });
//       console.log("🏓 Ping response:", response);
      
//       if (response?.success) {
//         console.log("✅ Extension is installed and responding");
//         setStatus({
//           isAvailable: true,
//           isInstalled: true,
//           isResponding: true
//         });
//       } else {
//         console.log("⚠️ Extension not responding to ping");
//         setStatus({
//           isAvailable: true,
//           isInstalled: false,
//           isResponding: false
//         });
//       }
//     } catch (error) {
//       console.log("❌ Extension check failed:", error);
//       setStatus({
//         isAvailable: true,
//         isInstalled: false,
//         isResponding: false
//       });
//     }
//   }, [isChromeExtensionAvailable, sendToExtension]);

// //   // Initial check and periodic updates
// //   useEffect(() => {
// //     checkExtension();
    
// //     const interval = setInterval(checkExtension, 5000);
// //     return () => clearInterval(interval);
// //   }, [checkExtension]);

// //   return {
// //     status,
// //     sendToExtension,
// //     checkExtension,
// //     isAvailable: status.isAvailable,
// //     isInstalled: status.isInstalled,
// //     isResponding: status.isResponding
// //   };
// // };
//   // Initial check and periodic updates
//   useEffect(() => {
//     console.log("🎯 useChromeExtension hook mounted");
//     checkExtension();
    
//     const interval = setInterval(checkExtension, 5000);
//     return () => clearInterval(interval);
//   }, [checkExtension]);

//   return {
//     status,
//     sendToExtension,
//     checkExtension,
//     isAvailable: status.isAvailable,
//     isInstalled: status.isInstalled,
//     isResponding: status.isResponding
//   };
// };

// // src/hooks/useChromeExtension.ts - FIXED
// import { useState, useEffect, useCallback } from 'react';

// interface ExtensionStatus {
//   isAvailable: boolean;
//   isInstalled: boolean;
//   isResponding: boolean;
//   extensionId?: string;
// }

// export const useChromeExtension = () => {
//   const [status, setStatus] = useState<ExtensionStatus>({
//     isAvailable: false,
//     isInstalled: false,
//     isResponding: false
//   });
//   const [extensionId, setExtensionId] = useState<string>('');

//   // Check if extension API is available
//   const isChromeExtensionAvailable = useCallback((): boolean => {
//     const available = !!(window.chrome && window.chrome.runtime);
//     console.log("🔍 Chrome extension available?", available);
//     return available;
//   }, []);


//   const findExtensionId = useCallback(async (): Promise<string | null> => {
//     // Try to get extension ID from chrome.runtime.id (only works in extension context)
//     if (window.chrome?.runtime?.id) {
//       console.log("✅ Found extension ID in runtime.id:", window.chrome.runtime.id);
//       return window.chrome.runtime.id;
//     }

//     // Common extension IDs to try (you'll need to update this with your actual ID)
//     const possibleIds = [
//       'pfegdfphmilibelgbbocldlgkikeljpi', 
//       chrome.runtime?.id, // This might work in some contexts
//     ].filter(Boolean);

//     // Try each ID
//     for (const id of possibleIds) {
//       try {
//         const response = await new Promise<any>((resolve) => {
//           chrome.runtime.sendMessage(id, { action: 'ping' }, (response) => {
//             resolve(response);
//           });
//         });
        
//         if (response?.success) {
//           console.log("✅ Found working extension ID:", id);
//           setExtensionId(id);
//           return id;
//         }
//       } catch (error) {
//         // Continue trying other IDs
//         continue;
//       }
//     }

//     console.log("❌ Could not find extension ID");
//     return null;
//   }, []);

//   // Send message to extension
//   const sendToExtension = useCallback(<T>(
//     message: any,
//     callback?: (response: T) => void
//   ): Promise<T | null> => {
//     return new Promise((resolve) => {
//       if (!isChromeExtensionAvailable()) {
//         console.log("❌ Chrome API not available");
//         if (callback) callback(null as any);
//         resolve(null);
//         return;
//       }

//       // Method 1: Try without extension ID (works in some contexts)
//       try {
//         console.log("📤 Sending to extension (method 1 - no ID):", message);
//         chrome.runtime.sendMessage(message, (response) => {
//           console.log("📥 Received from extension:", response);
//           if (callback) callback(response);
//           resolve(response);
//         });
//         return;
//       } catch (error) {
//         console.log("Method 1 failed:", error.message);
//       }

//       // Method 2: Try with extension ID
//       if (extensionId) {
//         try {
//           console.log("📤 Sending to extension (method 2 - with ID):", message);
//           chrome.runtime.sendMessage(extensionId, message, (response) => {
//             console.log("📥 Received from extension:", response);
//             if (callback) callback(response);
//             resolve(response);
//           });
//           return;
//         } catch (error) {
//           console.log("Method 2 failed:", error.message);
//         }
//       }

//       // Method 3: Use postMessage via content script
//       try {
//         console.log("📤 Sending to extension (method 3 - postMessage):", message);
//         const channel = new MessageChannel();
        
//         channel.port1.onmessage = (event) => {
//           console.log("📥 Received via postMessage:", event.data);
//           if (callback) callback(event.data);
//           resolve(event.data);
//           channel.port1.close();
//         };
        
//         window.postMessage({
//           type: 'FROM_PAGE_TO_EXTENSION',
//           message: message
//         }, '*', [channel.port2]);
//       } catch (error) {
//         console.error('❌ All methods failed:', error);
//         if (callback) callback(null as any);
//         resolve(null);
//       }
//     });
//   }, [isChromeExtensionAvailable, extensionId]);

//   // Check extension status
//   const checkExtension = useCallback(async () => {
//     console.log("🔄 Checking extension status...");
//     const available = isChromeExtensionAvailable();
    
//     if (!available) {
//       console.log("❌ Chrome extension API not available");
//       setStatus({
//         isAvailable: false,
//         isInstalled: false,
//         isResponding: false
//       });
//       return;
//     }

//     console.log("✅ Chrome API available, finding extension...");
    
//     // Try to find extension ID
//     const id = await findExtensionId();
    
//     if (!id) {
//       console.log("❌ Could not find extension ID");
//       setStatus({
//         isAvailable: true,
//         isInstalled: false,
//         isResponding: false
//       });
//       return;
//     }

//     // Try to ping the extension
//     try {
//       const response = await sendToExtension<{ success: boolean }>({ action: 'ping' });
//       console.log("🏓 Ping response:", response);
      
//       if (response?.success) {
//         console.log("✅ Extension is installed and responding");
//         setStatus({
//           isAvailable: true,
//           isInstalled: true,
//           isResponding: true,
//           extensionId: id
//         });
//       } else {
//         console.log("⚠️ Extension not responding to ping");
//         setStatus({
//           isAvailable: true,
//           isInstalled: true, 
//           isResponding: false,
//           extensionId: id
//         });
//       }
//     } catch (error) {
//       console.log("❌ Extension check failed:", error);
//       setStatus({
//         isAvailable: true,
//         isInstalled: false,
//         isResponding: false
//       });
//     }
//   }, [isChromeExtensionAvailable, findExtensionId, sendToExtension]);

//   // Initial check and periodic updates
//   useEffect(() => {
//     console.log("🎯 useChromeExtension hook mounted");
//     checkExtension();
    
//     const interval = setInterval(checkExtension, 5000);
//     return () => clearInterval(interval);
//   }, [checkExtension]);

//   return {
//     status,
//     sendToExtension,
//     checkExtension,
//     isAvailable: status.isAvailable,
//     isInstalled: status.isInstalled,
//     isResponding: status.isResponding,
//     extensionId: status.extensionId
//   };
//   // Add this debug function to test manually
// const testExtensionManually = async () => {
//   console.log("🧪 Manual extension test:");
  
//   // Test 1: Direct sendMessage with ID
//   console.log("1. Testing direct sendMessage with ID...");
//   try {
//     const response = await new Promise((resolve) => {
//       chrome.runtime.sendMessage('pfegdfphmilibelgbbocldlgkikeljpi', 
//         { action: 'ping' }, 
//         (response) => {
//           console.log("Direct response:", response);
//           resolve(response);
//         }
//       );
//     });
//     console.log("✅ Direct method result:", response);
//   } catch (error) {
//     console.log("❌ Direct method error:", error.message);
//   }
  
//   // Test 2: PostMessage via content script
//   console.log("2. Testing postMessage...");
//   try {
//     const response = await new Promise((resolve) => {
//       const channel = new MessageChannel();
//       channel.port1.onmessage = (event) => {
//         console.log("PostMessage response:", event.data);
//         resolve(event.data);
//         channel.port1.close();
//       };
      
//       window.postMessage({
//         type: 'FROM_PAGE_TO_EXTENSION',
//         message: { action: 'ping' }
//       }, '*', [channel.port2]);
//     });
//     console.log("✅ PostMessage result:", response);
//   } catch (error) {
//     console.log("❌ PostMessage error:", error);
//   }
// };

// };

// // src/hooks/useChromeExtension.ts - FIXED
// import { useState, useEffect } from 'react';

// const EXTENSION_ID = 'pfegdfphmilibelgbbocldlgkikeljpi';

// export const useChromeExtension = () => {
//   const [isAvailable, setIsAvailable] = useState(false);
//   const [isInstalled, setIsInstalled] = useState(false);
//   const [isResponding, setIsResponding] = useState(false);
//   const [lastError, setLastError] = useState('');

//   // Simple send function
//   const sendToExtension = (message: any): Promise<any> => {
//     return new Promise((resolve) => {
//       // Safely access chrome
//       const chrome = (window as any).chrome;
      
//       if (!chrome?.runtime?.sendMessage) {
//         setLastError('Chrome API not available');
//         resolve(null);
//         return;
//       }

//       console.log("📤 Sending to extension:", message);
      
//       // Try with extension ID
//       try {
//         chrome.runtime.sendMessage(EXTENSION_ID, message, (response: any) => {
//           console.log("📥 Extension response:", response);
          
//           // Check for Chrome runtime errors
//           if (chrome.runtime.lastError) {
//             const errorMsg = chrome.runtime.lastError.message || 'Unknown Chrome error';
//             console.error("❌ Chrome error:", errorMsg);
//             setLastError(errorMsg);
//           }
          
//           resolve(response);
//         });
//       } catch (error: any) {
//         console.error("❌ Send error:", error);
//         setLastError(error.message || 'Unknown error');
//         resolve(null);
//       }
//     });
//   };

//   // Check extension
//   const checkExtension = async () => {
//     console.log("🔄 Checking extension...");
    
//     // Safely access chrome
//     const chrome = (window as any).chrome;
    
//     // Check if Chrome API is available
//     const chromeAvailable = !!(chrome && chrome.runtime);
//     setIsAvailable(chromeAvailable);
    
//     if (!chromeAvailable) {
//       setLastError('Chrome extension API not available');
//       return;
//     }
    
//     // Try to ping the extension
//     try {
//       const response = await sendToExtension({ action: 'ping' });
//       console.log("🏓 Ping result:", response);
      
//       if (response?.success) {
//         console.log("✅ Extension is working!");
//         setIsInstalled(true);
//         setIsResponding(true);
//         setLastError('');
//       } else {
//         console.log("⚠️ Extension not responding properly");
//         setIsInstalled(true); // We can send message, so it's installed
//         setIsResponding(false);
//         setLastError('Extension not responding');
//       }
//     } catch (error: any) {
//       console.error("❌ Check failed:", error);
//       setIsInstalled(false);
//       setIsResponding(false);
//       setLastError(error.message || 'Unknown error');
//     }
//   };

//   useEffect(() => {
//     checkExtension();
    
//     // Check every 5 seconds
//     const interval = setInterval(checkExtension, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   return {
//     isAvailable,
//     isInstalled,
//     isResponding,
//     sendToExtension,
//     checkExtension,
//     lastError
//   };
// };


// src/hooks/useChromeExtension.ts - FIXED for webpage usage
import { useState, useEffect, useCallback, useRef } from 'react';

export const useChromeExtension = () => {
  const [isAvailable, setIsAvailable] = useState(false);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isResponding, setIsResponding] = useState(false);
  const [lastError, setLastError] = useState('');
  const [extensionId, setExtensionId] = useState<string>('');
  
  const pendingRequests = useRef<Map<string, (response: any) => void>>(new Map());

  // Listen for messages from content script
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Only accept messages from same origin
      if (event.origin !== window.location.origin) return;
      
      const { type, payload, requestId } = event.data;
      
      if (type === "EXTENSION_READY") {
        console.log("✅ Extension ready, ID:", payload);
        setExtensionId(event.data.extensionId);
        setIsAvailable(true);
        setIsInstalled(true);
      }
      
      if (type === "FROM_EXTENSION" && requestId) {
        const resolver = pendingRequests.current.get(requestId);
        if (resolver) {
          resolver(payload);
          pendingRequests.current.delete(requestId);
        }
      }
    };
    
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  // Send message to extension via content script
  const sendToExtension = useCallback((message: any): Promise<any> => {
    return new Promise((resolve) => {
      const requestId = `req_${Date.now()}_${Math.random()}`;
      
      console.log("📤 Sending to extension:", message);
      
      // Store the resolver
      pendingRequests.current.set(requestId, resolve);
      
      // Send via window.postMessage (content script will catch it)
      window.postMessage({
        type: "FROM_PAGE",
        payload: message,
        requestId
      }, "*");
      
      // Timeout after 5 seconds
      setTimeout(() => {
        if (pendingRequests.current.has(requestId)) {
          pendingRequests.current.delete(requestId);
          setLastError('Request timeout');
          resolve(null);
        }
      }, 5000);
    });
  }, []);

  // Check extension status
  const checkExtension = useCallback(async () => {
    console.log("🔄 Checking extension...");
    
    try {
      const response = await sendToExtension({ 
        action: 'ping',
        source: 'react-app',
        timestamp: Date.now()
      });
      
      console.log("🏓 Ping result:", response);
      
      if (response?.success) {
        console.log("✅ Extension is working! Version:", response.version);
        setIsInstalled(true);
        setIsResponding(true);
        setLastError('');
      } else {
        console.log("⚠️ Extension not responding properly");
        setIsResponding(false);
        setLastError('Extension not responding');
      }
    } catch (error: any) {
      console.error("❌ Check failed:", error);
      setIsInstalled(false);
      setIsResponding(false);
      setLastError(error.message || 'Unknown error');
    }
  }, [sendToExtension]);

  // Initial check
  useEffect(() => {
    // Small delay to let content script load
    const timer = setTimeout(checkExtension, 1000);
    return () => clearTimeout(timer);
  }, [checkExtension]);

  // Periodic check every 10 seconds
  useEffect(() => {
    const interval = setInterval(checkExtension, 10000);
    return () => clearInterval(interval);
  }, [checkExtension]);

  return {
    isAvailable,
    isInstalled,
    isResponding,
    sendToExtension,
    checkExtension,
    lastError,
    extensionId
  };
};