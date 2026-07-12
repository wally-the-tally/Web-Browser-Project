const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        titleBarOverlay: true,
        titleBarStyle: 'hidden',
        // movable: true,
        // webPreferences: {
        //     preload: path.join(__dirname, 'preload.js')
        // }
    })

    win.loadFile('BrowserWindow.html')
    win.setMenuBarVisibility(false);  
    // win.setTitleBarOverlay(false);                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   
}

app.whenReady().then(createWindow);

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
    }
  })

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
})