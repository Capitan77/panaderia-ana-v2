# Panadería Ana — Portafolio UX/UI y Full Stack local

Proyecto de tienda artesanal inspirado en los wireframes de Ismael. Conserva la identidad de Ana, la carta, la colección de la casa, la historia, el carrito, el registro en dos etapas, las direcciones, los pedidos, los comprobantes, los puntos Bonus y el panel de administración.

## Dos formas de abrir el mismo proyecto

| | En tu computadora | En GitHub Pages |
|---|---|---|
| Interfaz | React + TypeScript + CSS | Misma interfaz |
| Lógica | API HTTP Node.js | Misma lógica de negocio, ejecutada en el navegador |
| Persistencia | SQLite (`data/ana.sqlite`) | Datos aislados en el almacenamiento del navegador de cada visitante |
| Pagos | Pago de prueba sin cobro real | Pago de prueba sin cobro real |
| Administración | Cuenta con permiso concedido por terminal | Acceso de exploración aislado |
| Servicios contratados | Ninguno | Ninguno, repositorio público con GitHub Free |

No requiere Supabase, Vercel, una base de datos remota, una pasarela de pago, SMS ni correo externo. No hay credenciales de servicios ni tarifas por pedido. La versión pública es una presentación de portafolio, no una tienda comercial: los visitantes no comparten la base de datos y no pueden cambiar la información de otros usuarios o la de tu computadora. El almacenamiento del navegador puede perderse si se borran los datos del sitio.

## 1. Abrir la aplicación en Windows

1. Detén el servidor del proyecto anterior con `Ctrl+C`.
2. Descomprime el nuevo ZIP en una carpeta separada. No mezcles archivos con la versión anterior.
3. Abre la carpeta `panaderia-ana` en Visual Studio Code. Debe contener `package.json`, `server`, `components`, `lib` y `docs`.
4. En la terminal de PowerShell ejecuta:

```powershell
node -v
npm.cmd run dev
```

Se requiere Node.js 22.16 o superior con el módulo integrado `node:sqlite`. El proyecto incluye la interfaz compilada y no necesita `npm install` para arrancar. Si Node muestra una advertencia experimental sobre SQLite, no es un error.

5. Abre http://localhost:3000 en tu navegador. El servidor crea la base de datos automáticamente en `data/ana.sqlite`. Mantén la terminal abierta mientras lo uses.

Si el puerto está ocupado, cierra el servidor anterior. Alternativamente:

```powershell
$env:PORT = '3001'
npm.cmd run dev
```

En ese caso abre http://localhost:3001.

## 2. Acceso al panel administrador local

1. En la web pulsa **Iniciar sesión → Crear cuenta**. Utiliza una cuenta de ejemplo y una contraseña única de al menos 8 caracteres (solo para esta edición local/de portafolio). La dirección puede omitirse.
2. Guarda la clave de recuperación que aparece al finalizar el registro. No se envían correos ni SMS.
3. Sin detener el servidor, abre una segunda terminal desde la misma carpeta y ejecuta (sustituye el correo por el que registraste):

```powershell
npm.cmd run admin -- ana@example.com
```

4. Cierra sesión y vuelve a entrar. En **Mi cuenta** aparecerá **Administración**.
5. Desde el panel puedes gestionar productos, variantes y SKU, stock, precios, categorías, fotografías, banners, historia, preguntas, zonas, horarios, puntos, pedidos, mensajes y configuración. En Productos → Editar se gestionan nombre, descripción, imagen, precio, puntos y stock de la presentación principal en un mismo formulario. En Banners se puede elegir imagen sola o texto superpuesto. Los productos archivados dejan de venderse y se preserva el historial.

El servidor escucha solo en tu propio equipo (loopback), comprueba los permisos, mantiene sesiones mediante cookies HttpOnly y valida los pedidos antes de guardarlos. La contraseña se deriva con PBKDF2 y sal. La clave de recuperación también se guarda derivada. Guarda una copia local de la base de datos con el servidor detenido; no la subas a GitHub ni a una carpeta compartida públicamente.

## 3. Publicación gratuita para el portafolio

1. Crea un repositorio **público** llamado, por ejemplo, `panaderia-ana` en GitHub. Sube los archivos de la carpeta `panaderia-ana` (no subas el ZIP como único archivo, ni `data`, `node_modules`, claves o información personal).
2. En el repositorio abre **Settings → Pages**.
3. En **Source** selecciona **Deploy from a branch**. En **Branch** elige `main` y `/docs`. Guarda con **Save**.
4. Cuando GitHub termine de publicar, copia la URL que aparece en Pages. Tendrá la forma `https://TU-USUARIO.github.io/panaderia-ana/`. No será necesario mantener tu PC encendida para esta versión.
5. En tu CV o Drive coloca el enlace público y el enlace al repositorio. El visitante puede pulsar Iniciar sesión → Explorar tienda y administración para recorrer la tienda y el panel sin usar datos reales. Los cambios solo se guardan en su navegador.

GitHub Pages sirve los archivos estáticos de `docs`; no ejecuta Node.js ni SQLite. No subas el contenido de `data`. La aplicación utiliza rutas con `#` para que funcionen también en repositorios GitHub Pages. La permanencia del sitio depende de que el repositorio y el servicio sigan disponibles.

Documentación oficial: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## 4. Modificar el código y publicar cambios

- `components/`: pantallas y componentes React.
- `lib/local/engine.mjs`: reglas de negocio compartidas por servidor y navegador.
- `lib/local/seed.mjs`: contenido inicial de ejemplo. Modificar este archivo y compilar cambia las instalaciones nuevas, no sobrescribe bases de datos existentes.
- `lib/local/pdf.mjs`: comprobante PDF.
- `lib/domain/`: reglas de dinero, cobertura y horarios.
- `server/`: servidor HTTP, persistencia SQLite y creación del administrador.
- `docs/`: interfaz compilada, CSS, logo, fotografías y recursos estáticos que publica GitHub Pages.

Para cambiar textos, imágenes, banners o precios de tu versión local utiliza el administrador. Los cambios en SQLite no se publican automáticamente en GitHub Pages, y los cambios que un visitante haga allí son privados de su navegador. Para actualizar el catálogo inicial público cambia `lib/local/seed.mjs`, coloca los archivos fotográficos en `docs/images` y vuelve a compilar.

El proyecto ya incluye un bundle ejecutable; para recompilar los archivos TSX, instala una vez TypeScript desde npm (paquete libre, sin suscripción):

```powershell
npm.cmd install
npm.cmd run build
npm.cmd test
```

El build incluye React/ReactDOM 16 vendorizados para poder ejecutarse sin conexión. No equivale a una revisión de dependencias de producción; se recomienda modernizar el runtime antes de una publicación comercial. Las pruebas se ejecutan sin instalar dependencias. Los recursos vendorizados y su licencia están en `docs/`.

## 5. Estado de esta versión

- 14 productos iniciales con precios, stock y valores en puntos editables de ejemplo. No representan inventario o precios de una panadería real.
- Se incluyeron las dos imágenes de referencia proporcionadas (croissant y pan); no son Full HD. Las demás tarjetas tienen espacios identificados para añadir fotografías. Las puedes subir desde el administrador. No hay URLs remotas de fotografías ni imágenes inventadas de un negocio real.
- Pagos locales de prueba: los pedidos sí modifican stock, saldo, historial y comprobantes; no solicitan tarjeta, no mueven dinero y no constituyen ventas reales. La pasarela comercial y la recuperación por correo/SMS requerirían otro despliegue e integración en el futuro.
- Base SQLite transaccional con entidades almacenadas como registros JSON separados por colección y clave primaria, no como el esquema relacional PostgreSQL de la edición anterior. Permisos, validaciones y relaciones se verifican en el motor de negocio. La edición es local y de portafolio; no se ha auditado como sistema multiusuario comercial.
- 30 pruebas automatizadas aprobadas (28 reglas del proyecto original y dos escenarios integrados del nuevo motor/SQLite), además de pruebas HTTP locales y una revisión aislada de interfaz. La compilación del bundle se realizó mediante transpilación; no se ejecutó una comprobación integral de tipos TypeScript. No se publicó aún en GitHub ni se verificó el flujo completo en el sitio público real.


### Actualización de interfaz 2.1
Filtro superpuesto sin reducir columnas; footer al borde de la ventana; aviso de éxito/error/información; pantalla inicial animada y contraseña mínima de 8 caracteres. No sustituye una política de seguridad de producción. La base de datos anterior se conserva si mantienes la carpeta `data` y los datos de navegador del mismo origen.


## Actualización 2.2
Consulta `ACTUALIZACION_2.2.txt` para la migración, las fuentes visuales, el catálogo incluido y las instrucciones de actualización. Las imágenes se almacenan en el proyecto; ninguna fotografía de catálogo requiere una URL externa.

## Actualización 2.3
Consulta `ACTUALIZACION_2.3.txt` para los ajustes del carrusel, navegación estable y menú móvil vertical. No hay cambios en la base de datos ni dependencias de ejecución.
