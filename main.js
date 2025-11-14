// Importa los módulos necesarios de Electron
const { app, BrowserWindow } = require('electron');
const path = require('path'); // Para manejar rutas de archivos

let appWin; // Variable global para almacenar la referencia de la ventana

const createWindow = () => {
    // Crea una nueva ventana del navegador con configuración específica
    appWin = new BrowserWindow({
        width: 1200,        // Ancho de la ventana en píxeles
        height: 800,        // Alto de la ventana en píxeles
        title: 'Proyecto Angular', // Título de la ventana
        resizable: true,    // Permite redimensionar la ventana
        webPreferences: {   // Configuración de seguridad y características
            contextIsolation: true,
            nodeIntegration: false,
            enableRemoteModule: false,
            preload: path.join(__dirname, 'preload.js')
        }
    });

    // ⚠️ CAMBIA CRÍTICO: Ajusta esta ruta según la estructura de tu nuevo proyecto
    // La ruta actual asume una estructura específica de Angular
    // la estrutura del codigo es           dist , "NOMBRE DEL PROYECTO", 
    const indexPath = path.join(__dirname, 'dist', 'proyecto-frontend', 'browser', 'index.html');
    console.log('Intentando cargar:', indexPath); // Debug: muestra la ruta

    // Intenta cargar el archivo HTML
    appWin.loadFile(indexPath).catch(error => {
        console.error('Error cargando archivo:', error);

        // Si falla, muestra una página de error con información útil
        appWin.loadURL(`data:text/html;charset=utf-8,
            <html>
                <body>
                    <h1>Error cargando Angular</h1>
                    <p>Error: ${error.toString()}</p>
                    <p>Ruta intentada: ${indexPath}</p>
                    <p>Verifica que 'npm run build' se ejecutó correctamente</p>
                </body>
            </html>
        `);
    });

    appWin.setMenu(null); // Elimina la barra de menú por defecto

    // Evento cuando la ventana se cierra
    appWin.on('closed', () => {
        appWin = null; // Libera la referencia de la ventana
    });
};

// Cuando Electron termina de inicializar, crea la ventana
app.on('ready', createWindow);

// Evento cuando todas las ventanas se cierran
app.on('window-all-closed', () => {
    // En macOS es común que las apps permanezcan activas incluso sin ventanas
    if (process.platform !== 'darwin') {
        app.quit(); // Cierra la aplicación en Windows/Linux
    }
});