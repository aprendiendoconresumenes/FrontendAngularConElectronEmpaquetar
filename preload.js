const { contextBridge } = require('electron');

// Script de Preload (Comunicación Segura)
contextBridge.exposeInMainWorld('electronAPI', {
});