# EMPORIUMZAPI

LInk del repositorio: "https://github.com/Kevin5-alt/EMPORIUMZAPI.GIT"

CONTEXTUALIZACION
Nuestro proyecto EmporiumZ arrancó montando un servidor con Node.js, Express y MongoDB para ofrecer dos grandes bloques de funcionalidad: el primero, permitir que los usuarios se registren, confirmen su cuenta y gestionen su propio perfil; el segundo, dejar que un administrador cree, edite y elimine promociones de productos. Con esto cubrimos tanto el flujo de usuario final como las herramientas de gestión interna de la tienda.

Para los usuarios implementamos un registro que envía un código de verificación, validamos ese código y luego guardamos su cuenta con contraseña segura. Después añadimos el login habitual: tras ingresar email o teléfono y contraseña reciben un JWT que usan para consultar su perfil, actualizar datos o incluso eliminar su propia cuenta. Cada ruta de usuario está protegida con middleware que revisa el token y garantiza que nadie ajeno pueda manipular datos ajenos.

Del lado del administrador creamos un adminId fijo y un password inicial, y al hacer login también devolvemos un JWT con un rol. Todas las rutas que listan usuarios o muestran detalles de cada uno están protegidas con este token de administrador, de forma que solo el admin validado puede acceder. Esto nos da una capa extra de seguridad para la gestión de cuentas.

Por último dedicamos un módulo completo a las promociones: cualquier visitante puede ver el catálogo de ofertas y consultar cada promoción por ID, mientras que crear, actualizar o borrar promociones requiere el token de administrador.
