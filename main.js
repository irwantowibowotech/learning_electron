const { app, BrowserWindow } = require("electron");
const url = require("url");
const path = require("node:path");

function createMainWindow() {
    const mainWindow = new BrowserWindow({
        title: "Electron App",
        width: 1000,
        height: 600,
    });

    const startUrl = url.format({
        pathname: path.join(__dirname, "./app/dist/index.html"),
        protocol: "file",
    });

    mainWindow.webContents.openDevTools();

    mainWindow.loadURL(startUrl);
}

app.whenReady().then(createMainWindow);