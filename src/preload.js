const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('busspotte', { pickImage: () => ipcRenderer.invoke('pick-image') });
