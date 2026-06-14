const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {
  getBibleVerse: (reference) => ipcRenderer.invoke('get-bible-verse', reference),
  searchBible: (query) => ipcRenderer.invoke('search-bible', query),
  // Agregar más funciones según sea necesario
})

// Exponer una API para manejar errores no capturados
contextBridge.exposeInMainWorld('errorHandler', {
  logError: (error) => {
    console.error('Uncaught error:', error)
    ipcRenderer.send('uncaught-error', error)
  }
})

// Interceptar errores no capturados
window.addEventListener('error', (event) => {
  event.preventDefault()
  window.errorHandler.logError(event.error)
})

window.addEventListener('unhandledrejection', (event) => {
  event.preventDefault()
  window.errorHandler.logError(event.reason)
})

