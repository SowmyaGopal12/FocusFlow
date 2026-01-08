// src/lib/chrome-extension.ts - SIMPLE VERSION
// This is just a utility file, not a hook

export const isChromeExtensionAvailable = (): boolean => {
  const chrome = (window as any).chrome;
  return !!(chrome && chrome.runtime);
};

export const sendToChromeExtension = (message: any, extensionId?: string): Promise<any> => {
  return new Promise((resolve) => {
    const chrome = (window as any).chrome;
    const id = extensionId || 'pfegdfphmilibelgbbocldlgkikeljpi';
    
    if (!chrome?.runtime?.sendMessage) {
      resolve(null);
      return;
    }

    chrome.runtime.sendMessage(id, message, (response: any) => {
      resolve(response);
    });
  });
};