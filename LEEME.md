# Página web ApplyNet

## Probarla en GitHub Pages
1. Crea un repositorio nuevo en GitHub (por ejemplo `applynet`).
2. Sube TODO el contenido de esta carpeta (menos `apps-script/`, que va en Google).
3. En el repositorio: Settings → Pages → Source: "Deploy from a branch" → rama `main`, carpeta `/ (root)` → Save.
4. En 1–2 minutos queda en `https://TU-USUARIO.github.io/applynet/`.

## Conectar el formulario de contacto (llega a applynet.salamanca@gmail.com)
1. Crea una Hoja de cálculo de Google → Extensiones → Apps Script → pega `apps-script/Codigo.gs`.
2. Ejecuta `probarCorreo` una vez (acepta los permisos): debe llegar un correo de prueba.
3. Implementar → Nueva implementación → Aplicación web (Ejecutar como: Yo · Acceso: Cualquier usuario).
4. Copia la URL que termina en `/exec` y pégala en `js/planes.js`, en `urlFormulario: ''`.
Mientras no esté conectado, el formulario abre WhatsApp con los datos escritos.

## Cambiar precios, zonas, teléfonos u horario
Todo está en `js/planes.js`. Después de cambiarlo, en `index.html` sube el número de `planes.js?v=2` (a v=3, v=4…) para que los celulares carguen la versión nueva al tiro.

## Logo
El logo (`icons/logo-navy.png`, `icons/logo-white.png`) y los íconos de la app (`icons/*.png`) son los oficiales de APPLY-NET. Si cambian, reemplázalos
(mismos nombres; íconos cuadrados de 192×192 y 512×512).

## Dominio propio
Cuando tengan dominio, en Settings → Pages → Custom domain se escribe (ej: `www.applynet.cl`)
y en el proveedor del dominio se crea un registro CNAME apuntando a `TU-USUARIO.github.io`.
