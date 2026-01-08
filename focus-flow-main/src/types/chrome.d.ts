// src/types/chrome.d.ts
declare global {
  interface Window {
    chrome?: {
      runtime: {
        id?: string;
        sendMessage: (
          extensionId: string | any,
          message?: any,
          options?: any,
          callback?: (response: any) => void
        ) => void;
        onMessage: {
          addListener: (callback: (message: any, sender: any, sendResponse: any) => void) => void;
        };
        lastError?: {
          message?: string;
        };
        connect?: () => any;
      };
    };
  }
  
  // Add global chrome variable
  const chrome: Window['chrome'];
}

export {};