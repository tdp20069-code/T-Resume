const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('tResumeDesktop', {
  isElectron: true,
  exportPdf: (suggestedFilename) => ipcRenderer.invoke('tresume:exportPdf', suggestedFilename),
});
