

# Fix: Copiar imagen faltante al directorio público

## Problema
La imagen `/0cb866d7-4956-4276-956c-37b0224500cd.jpg` del primer bloque ("Acompañamos vidas y territorios") no se muestra porque el archivo nunca fue copiado a la carpeta `public/`. En ediciones anteriores se cambió la referencia en el código pero no se guardó el archivo.

## Solución
1. **Copiar la imagen** desde `user-uploads://0cb866d7-4956-4276-956c-37b0224500cd.jpg` a `public/0cb866d7-4956-4276-956c-37b0224500cd.jpg`

No se necesitan cambios en el código — la ruta ya apunta correctamente a ese archivo.

