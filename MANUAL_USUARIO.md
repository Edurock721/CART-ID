# Manual de usuario de CART-ID

CART-ID permite preparar un carnet institucional por ambos lados y descargarlo como una imagen PNG. La vista previa se actualiza mientras se editan los datos.

## Guía rápida para el folleto

1. **Solicita tu cuenta:** no hay registro público. El administrador debe crearla y entregarte el correo y la contraseña inicial.
2. **Ingresa:** acepta los Términos y condiciones, escribe tus credenciales y pulsa **Ingresar**.
3. **Prepara el carnet:** completa los datos, añade la foto y el logo, y revisa el frente y el reverso.
4. **Descarga:** pulsa **Exportar Carnet** y guarda el archivo PNG antes de salir.

**¿Error al crear una cuenta?** La creación se realiza desde **Admin** y la contraseña inicial debe tener al menos **10 caracteres**. Si cumple ese requisito y el error continúa, comparte con el administrador el mensaje exacto que muestra CART-ID; puede revisar si el correo ya está registrado o si el servicio de cuentas está disponible. No envíes tu contraseña por mensaje.

## 1. Acceso

1. Abre CART-ID en el navegador o en la aplicación Android.
2. Lee los [Términos y condiciones](./terminos-condiciones.html), marca la casilla de aceptación y luego escribe el correo y la contraseña asignados por el administrador. Pulsa **Ingresar**; también puedes pulsar Enter desde el campo de contraseña una vez habilitado el botón.
3. La aceptación se recuerda en el dispositivo y navegador donde se hizo. Si borras sus datos, tendrás que aceptar los términos nuevamente.
4. Para salir, pulsa **Cerrar sesión** en la parte superior.

No hay registro público ni opción de recuperar la contraseña desde la pantalla de acceso. Si no tienes una cuenta o no puedes ingresar, contacta al administrador.

## 2. Crear un carnet

Completa el panel **Datos del Estudiante/Personal**. Los cambios se reflejan inmediatamente en la vista previa del frente y del reverso.

### Datos de identificación

- **Nombres** y **Apellidos**: escribe el nombre que debe aparecer en el carnet.
- **Fecha de Nacimiento**: selecciónala en el calendario.
- **C.I. (Cédula)**: elige el prefijo **V** o **E** e introduce entre 6 y 8 dígitos. No escribas letras, espacios ni signos; el campo elimina los caracteres que no sean dígitos.
- **Rol / Puesto**: selecciona Estudiante, Profesor, Administrativo, Obrero o Visitante.
- **Jerarquía / Nivel**: es opcional; por ejemplo, Pregrado o Director.

Aunque el formulario marca algunos datos como obligatorios, antes de exportar revisa que nombres, apellidos, fecha, rol y cédula estén completos. La exportación comprueba específicamente el formato de la cédula.

### Textos del carnet

- **Encabezado Frontal**: personaliza la línea del frente. De forma predeterminada aparece “REPUBLICA BOLIVARIANA DE VENEZUELA”.
- **Información Posterior**: escribe las condiciones u otra información que quieras mostrar en el reverso. Si lo dejas vacío, se mostrará el texto predeterminado sobre el uso personal e intransferible del carnet.

### Emergencia y salud

- Introduce el **Número de Emergencia** y los detalles de **¿Es Alérgico?** si corresponde.
- Estos campos se incorporan al código QR del reverso. Si se dejan vacíos, el QR indicará “N/A”.

**Privacidad:** el QR contiene el nombre completo, el número de emergencia y la información de alergias como texto que puede leer cualquier persona que lo escanee. No incluyas información que no deba quedar visible para quien tenga acceso al carnet.

### Foto y logo

- En **Foto de Perfil**, pulsa **Subir** para elegir una imagen del dispositivo, o **Tomar** para abrir la cámara.
- Al usar la cámara, concede permiso si el navegador o el dispositivo lo solicita. Pulsa **Capturar** para usar la imagen o **Cancelar** para cerrar.
- En **Logo de Institución**, pulsa **Subir Logo** y selecciona la imagen correspondiente.

La cámara puede requerir que CART-ID se abra mediante HTTPS o desde la aplicación Android. Si no se abre, revisa los permisos de cámara o utiliza la opción **Subir**.

### Firma del reverso

- En la pestaña **Dibujar**, firma con el mouse o con el dedo y pulsa **Aplicar** para incorporar la firma a la vista previa.
- Pulsa **Limpiar** para borrar el dibujo y empezar de nuevo.
- En **Subir**, selecciona una imagen de firma; se recomienda un PNG con fondo transparente.

## 3. Revisar y exportar

1. Comprueba el frente y el reverso en **Vista Previa (En Vivo)**. Verifica especialmente nombres, cédula, fecha, foto, logo, texto posterior y QR.
2. Pulsa **Exportar Carnet**.
3. CART-ID descarga un archivo PNG con ambos lados uno al lado del otro. El nombre comienza con `Carnet_UPTBAL_` y utiliza el nombre ingresado.
4. En la aplicación Android, la imagen se guarda mediante la función de descargas del dispositivo. En el navegador, aparecerá en las descargas habituales; el navegador puede pedir permiso.

CART-ID no guarda automáticamente los datos del formulario ni los recursos seleccionados. Descarga el PNG antes de cerrar o recargar la página; al volver, tendrás que volver a introducir la información y seleccionar las imágenes.

## 4. Funciones de administración

El botón **Admin** solo aparece para cuentas con permisos de administrador. Desde el panel se puede:

- **Crear** una cuenta de usuario con correo y contraseña inicial. La contraseña debe tener al menos 10 caracteres.
- Consultar el correo y el estado de cada cuenta: activa, bloqueada o administradora.
- **Bloquear** o **Desbloquear** cuentas de usuario. La aplicación pide confirmar la acción.
- **Cambiar contraseña** de una cuenta. Se solicita una nueva contraseña de al menos 10 caracteres.
- **Eliminar** permanentemente una cuenta, previa confirmación.
- **Cambiar mi contraseña** para actualizar la contraseña del administrador que inició sesión; debe tener al menos 10 caracteres.

Las cuentas administradoras no se pueden bloquear ni eliminar desde este panel. Para salir del panel, pulsa **Cerrar**; para finalizar la sesión, pulsa **Cerrar sesión** en la pantalla principal.

## 5. Solución de problemas

- **No puedo iniciar sesión:** comprueba el correo y la contraseña. Si no tienes credenciales o la contraseña no funciona, contacta al administrador.
- **No puedo crear un usuario o aparece un error de contraseña:** solo una cuenta administradora puede crear usuarios. La contraseña inicial debe tener al menos 10 caracteres. Si el error persiste con una contraseña que cumple la longitud, anota el mensaje exacto y comunícalo al administrador; no compartas la contraseña.
- **Aparece un mensaje de configuración de Supabase:** el servicio de acceso no está configurado correctamente; debe revisarlo quien administra CART-ID.
- **No puedo usar la cámara:** permite el acceso a la cámara y abre el sitio mediante HTTPS o usa la aplicación Android. También puedes subir una foto existente.
- **No se descarga el carnet:** permite las descargas en el navegador, comprueba el espacio disponible y vuelve a pulsar **Exportar Carnet**. Si aparece un error, revisa que la cédula tenga de 6 a 8 dígitos.
- **El logo, la foto o la firma desaparecen al recargar:** es el comportamiento esperado; CART-ID no conserva esos archivos ni los datos del formulario entre visitas.
- **El panel de administración no carga:** verifica la conexión a Internet y solicita al administrador que compruebe el servicio de gestión de usuarios.

## 6. Uso en Android

La aplicación Android necesita conexión a Internet para cargar la versión publicada. Si no logra cargarla, puede mostrar la versión incluida en la aplicación. Una sesión que ya está abierta no se actualiza automáticamente cuando se publica una nueva versión; vuelve a abrir la aplicación para cargar los cambios.