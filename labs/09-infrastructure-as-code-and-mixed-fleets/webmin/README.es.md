<p align="right"><a href="README.md">English</a></p>

# Administración de servidores con Webmin

> Las franjas oscuras ocultan datos de cuenta o de contacto en las capturas.

## Instalación del paquete y acceso

### 1. Revisar la actualización del kernel

La actualización termina con `Pending kernel upgrade`. Ubuntu usa `6.8.0-64-generic` y anuncia `6.8.0-71-generic` como nuevo kernel. Hace falta reiniciar para cargarlo.

![Revisar la actualización del kernel](images/check-the-kernel-update.png)

### 2. Descargar el paquete de Webmin

Ejecuta `wget https://www.webmin.com/download/deb/webmin-current.deb` desde el directorio personal.

![Descargar el paquete de Webmin](images/download-the-webmin-package.png)

### 3. Comprobar el nombre de la descarga

La descarga sigue varias redirecciones y recibe `200 OK`. Wget guarda `webmin-current.deb.1` porque el archivo sin sufijo ya existe.

![Comprobar el nombre de la descarga](images/read-the-saved-filename.png)

### 4. Identificar el paquete que recibe dpkg

`sudo dpkg -i webmin-current.deb` usa el archivo que ya existía. La terminal indica que se está desempaquetando Webmin `2.402` sobre la misma versión.

![Identificar el paquete que recibe dpkg](images/identify-the-package-passed-to-dpkg.png)

### 5. Interpretar la interrupción de la configuración

`^C` interrumpe el script de posinstalación. El comando siguiente, `sudo apt --fix-broken install -y`, se detiene porque dpkg quedó pendiente. APT recomienda `sudo dpkg --configure -a`. La grabación pasa al navegador sin mostrar la ejecución de ese comando.

![Interpretar la interrupción de la configuración](images/read-the-interrupted-configuration-error.png)

### 6. Abrir el acceso a Webmin

Abre `https://10.0.0.202:10000` en la red privada. El formulario identifica el servidor de destino antes de iniciar sesión.

![Abrir el acceso a Webmin](images/open-the-webmin-sign-in-screen.png)

### 7. Confirmar el servidor y la versión

El panel identifica Ubuntu Linux `24.04.3` y Webmin `2.402`. El aviso de reinicio sigue visible aunque la consola ya esté disponible.

![Confirmar el servidor y la versión](images/verify-the-host-and-version.png)

## Usuarios locales y directorios personales

### 8. Abrir las cuentas locales

En **System**, entra en **Users and Groups**. La tabla de usuarios locales muestra cada cuenta, su identificador y su grupo principal.

![Abrir las cuentas locales](images/open-the-local-accounts-module.png)

### 9. Consultar las cuentas de Unix

En una segunda sesión usa `cat /etc/passwd` para comparar las cuentas de la consola con las de Webmin.

![Consultar las cuentas de Unix](images/read-the-unix-account-database.png)

### 10. Comprobar las cuentas iniciales

La lista termina con `hola` y `holi`. Sus identificadores son `1001` y `1002`.

![Comprobar las cuentas iniciales](images/establish-the-starting-account-list.png)

### 11. Crear el usuario de prueba holo

Elige **Create a new user**, escribe `holo` y deja el identificador en automático. Webmin propone `1003` y muestra `/bin/sh` como intérprete.

![Crear el usuario de prueba holo](images/create-the-test-user-holo.png)

### 12. Crear el directorio personal

En **Upon Creation**, deja activada la creación del directorio personal y confirma con **Create**.

![Crear el directorio personal](images/create-the-home-directory.png)

### 13. Verificar la nueva línea en passwd

La última entrada ya contiene `holo`, UID `1003`, grupo `100`, directorio `/home/holo` e intérprete `/bin/sh`.

![Verificar la nueva línea en passwd](images/verify-the-new-line-in-passwd.png)

### 14. Seleccionar solo la cuenta de prueba

De vuelta en **Local Users**, marca la fila de `holo`. Su grupo es `users`. Las demás cuentas quedan sin marcar.

![Seleccionar solo la cuenta de prueba](images/select-only-the-test-account.png)

### 15. Comprobar el alcance de la eliminación

El diálogo indica un usuario seleccionado y `16 KiB` en su directorio. **Delete Users and Home Directories** elimina tanto la cuenta de prueba como sus archivos.

![Comprobar el alcance de la eliminación](images/check-the-deletion-scope.png)

### 16. Confirmar que holo ya no figura

La lista de cuentas vuelve a terminar en `holi`. La entrada con UID `1003` ha desaparecido.

![Confirmar que holo ya no figura](images/confirm-that-holo-is-gone.png)

## Servicios SSH y acceso remoto

### 17. Localizar las coincidencias de SSH

Abre **Bootup and Shutdown** y busca `ssh`. Una coincidencia es `rescue-ssh.target`. El servicio y el socket tienen sus propias filas más abajo.

![Localizar las coincidencias de SSH](images/find-all-matches-for-ssh.png)

### 18. Identificar las unidades de OpenSSH

`ssh.service` ejecuta el servidor. `ssh.socket` puede iniciarlo bajo demanda. Conviene disponer de una consola independiente al modificar el único acceso remoto.

![Identificar las unidades de OpenSSH](images/identify-the-openssh-units.png)

### 19. Detener las unidades seleccionadas

La acción **Stop** afecta a todas las filas marcadas. Esta prueba interrumpe temporalmente las nuevas conexiones SSH a la máquina virtual.

![Detener las unidades seleccionadas](images/stop-the-selected-units.png)

### 20. Leer el aviso de activación por socket

El registro incluye `rescue-ssh.target`, `ssh.service` y `ssh.socket`. El aviso indica que el socket sigue activo cuando se detiene el servicio. La última línea registra la detención del socket.

![Leer el aviso de activación por socket](images/read-the-socket-activation-warning.png)

### 21. Intentar una sesión nueva desde Windows

En PowerShell, `ssh holi@10.0.0.202` vuelve al indicador local sin abrir una consola remota. En este intento no aparece un mensaje de error.

![Intentar una sesión nueva desde Windows](images/try-a-new-session-from-windows.png)

### 22. Volver a iniciar los servicios

Webmin muestra el arranque del objetivo, el servicio y el socket. Cada acción termina en `done`.

![Volver a iniciar los servicios](images/start-the-services-again.png)

### 23. Distinguir un acceso rechazado de un servicio detenido

La conexión vuelve a pedir la contraseña. Tras `Permission denied, please try again`, el intento siguiente muestra la bienvenida de Ubuntu. Esa respuesta confirma que se recuperó el acceso.

![Distinguir un acceso rechazado de un servicio detenido](images/distinguish-a-rejected-login-from-a-stopped-service.png)

## Configuración de red estática

### 24. Consultar la interfaz de arranque

Abre **Network Interfaces** y selecciona **Activated at Boot**. La fila configurada de `enp0s3` muestra `10.0.0.202` con máscara `255.255.255.0`.

![Consultar la interfaz de arranque](images/inspect-the-boot-time-interface.png)

### 25. Revisar los valores de IPv4 estática

Abre la entrada Ethernet y revisa **Static configuration**. La dirección original termina en `.202` y la dirección de difusión automática es `10.0.0.255`.

![Revisar los valores de IPv4 estática](images/check-the-static-ipv4-settings.png)

### 26. Cambiar el último octeto

Sustituye `10.0.0.202` por `10.0.0.201` dentro de la misma subred. La máscara sigue siendo `255.255.255.0`.

![Cambiar el último octeto](images/change-the-last-octet.png)

### 27. Verificar el acceso por la segunda dirección

La grabación prueba `ssh holi@10.0.0.201` antes de volver a los controles de guardado. La bienvenida de Ubuntu confirma que esa dirección responde en ese momento.

![Verificar el acceso por la segunda dirección](images/verify-access-on-the-second-address.png)

### 28. Revisar las opciones para guardar y aplicar

Webmin ofrece **Save** y **Save and Apply**. Aplicar los cambios de red puede interrumpir la sesión del navegador.

![Revisar las opciones para guardar y aplicar](images/review-save-and-apply-options.png)

### 29. Verificar la dirección de arranque guardada

La tabla de arranque ya muestra `10.0.0.201` para `enp0s3`. Esta tabla corresponde al inicio del sistema. El estado activo se consulta por separado en **Active Now**.

![Verificar la dirección de arranque guardada](images/check-the-address-stored-for-startup.png)

### 30. Localizar la acción para aplicar la red

En la configuración de red, **Apply Configuration** vuelve a cargar las interfaces y las rutas. La página advierte que un cambio incorrecto puede desconectar Webmin.

![Localizar la acción para aplicar la red](images/locate-the-network-apply-action.png)

## Desinstalación y reinstalación de Bashtop

### 31. Buscar bashtop en los paquetes de software

Busca `bashtop` en la pestaña **Installed packages**. Esta consulta revisa la base de datos local.

![Buscar bashtop en los paquetes de software](images/find-bashtop-in-software-packages.png)

### 32. Consultar los datos del paquete instalado

La sesión abierta de Webmin muestra la versión `0.9.25-1` y el botón **Uninstall**. A continuación se consulta por separado la sesión de terminal.

![Consultar los datos del paquete instalado](images/read-the-installed-package-details.png)

### 33. Revisar la desinstalación de bashtop

La demostración desinstala `bashtop` antes de volver a instalarlo. La confirmación enumera hasta 24 archivos. Las opciones para purgar la configuración y eliminar dependencias sin uso permanecen en **No**.

![Revisar la desinstalación de bashtop](images/review-the-bashtop-removal-dialog.png)

### 34. Comprobar que falta el comando en la consola

Al ejecutar `bashtop` aparece `Command 'bashtop' not found`. La consola propone Snap o APT. La instalación grabada usa APT desde Webmin.

![Comprobar que falta el comando en la consola](images/confirm-the-missing-command-in-the-shell.png)

### 35. Elegir APT como origen del paquete

Abre **Install a new package**, elige **Package from APT**, escribe `bashtop` y pulsa **Install**.

![Elegir APT como origen del paquete](images/choose-the-apt-package-source.png)

### 36. Confirmar la lista de paquetes

Webmin prepara la lista y pide confirmación antes de instalar el paquete y sus dependencias. Continúa con **Install Now**.

![Confirmar la lista de paquetes](images/confirm-the-package-list.png)

### 37. Observar cómo Webmin ejecuta APT

El registro de progreso muestra `apt-get -y install bashtop`. La primera línea visible de configuración es `Setting up webmin (2.402)`.

![Observar cómo Webmin ejecuta APT](images/watch-webmin-invoke-apt.png)

### 38. Revisar el plan de instalación

APT enumera un paquete nuevo, `bashtop`. Indica que no eliminará paquetes y que usará `255 kB` adicionales de disco.

![Revisar el plan de instalación](images/review-the-installation-plan.png)

### 39. Interpretar el monitor en ejecución

La terminal ya muestra Bashtop. El monitor separa la memoria, el intercambio, los discos, la actividad de red y los procesos.

![Interpretar el monitor en ejecución](images/read-the-live-monitor.png)

### 40. Revisar la configuración del paquete y el aviso de servicio

El registro muestra el desempaquetado y la configuración de `bashtop`. El aviso de reinicio aplazado se refiere a `webmin.service`.

![Revisar la configuración del paquete y el aviso de servicio](images/verify-the-package-setup-and-service-notice.png)

### 41. Confirmar la instalación

Webmin indica que se instaló correctamente un paquete y actualiza la lista de paquetes disponibles.

![Confirmar la instalación](images/confirm-successful-installation.png)

## Estado del sistema y sistemas de archivos

### 42. Confirmar la dirección al volver al panel

La información del sistema ya muestra `10.0.0.201`. También indica que hay seis paquetes con actualizaciones disponibles.

![Confirmar la dirección al volver al panel](images/confirm-the-host-address-after-reconnecting.png)

### 43. Consultar el panel de Webmin en modo oscuro

El panel oscuro conserva los datos del servidor y muestra el uso de CPU, memoria y almacenamiento junto al aviso de reinicio pendiente.

![Consultar el panel de Webmin en modo oscuro](images/compare-the-webmin-dashboard-in-dark-mode.png)

### 44. Localizar las herramientas de administración

Despliega **Tools** para localizar **File Manager**, **Terminal** y **Upload and Download**.

![Localizar las herramientas de administración](images/locate-the-administration-tools.png)

### 45. Consultar los sistemas de archivos montados

La lista de montajes distingue la raíz, los sistemas de archivos temporales y la memoria virtual. Comprueba juntos el punto de montaje y el tipo de sistema de archivos.

![Consultar los sistemas de archivos montados](images/review-mounted-filesystems.png)

### 46. Abrir la raíz del sistema

En **File Manager**, empieza en `/` y abre `home`. El árbol de la izquierda permite seguir la ubicación actual.

![Abrir la raíz del sistema](images/open-the-filesystem-root.png)

## Edición de un archivo en nano y Webmin

### 47. Crear un archivo desde la terminal

Comprueba que estás en `/home/holi` con `pwd` y abre un archivo de prueba con `sudo nano adsa`.

![Crear un archivo desde la terminal](images/create-a-file-from-the-terminal.png)

### 48. Escribir la primera línea en nano

La primera línea aparece en el editor. La barra superior identifica el archivo.

![Escribir la primera línea en nano](images/write-the-first-line-in-nano.png)

### 49. Confirmar la escritura

Nano muestra `Wrote 1 line`. Actualiza el directorio en Webmin para ver el archivo.

![Confirmar la escritura](images/confirm-the-write.png)

### 50. Seleccionar el archivo en el directorio personal

En `/home/holi`, selecciona `adsa`. En el mismo directorio se ven `webmin-current.deb` y la segunda descarga, `webmin-current.deb.1`.

![Seleccionar el archivo en el directorio personal](images/select-the-file-in-the-home-directory.png)

### 51. Editar el archivo en Webmin

Abre `adsa` en el editor integrado y añade una línea. La pestaña indica el directorio donde se guardará.

![Editar el archivo en Webmin](images/edit-the-file-in-webmin.png)

### 52. Guardar y cerrar el editor

El editor avisa de los cambios pendientes. Selecciona **Save and close** antes de consultar el mismo archivo en la terminal.

![Guardar y cerrar el editor](images/save-and-close-the-editor.png)

### 53. Comparar con GNU nano

GNU nano abre `adsa` y muestra la misma línea escrita en Webmin. Así se comprueba el contenido guardado desde otra interfaz.

![Comparar con GNU nano](images/compare-with-gnu-nano.png)

### 54. Eliminar solo el archivo temporal

La confirmación corresponde a `adsa` en `/home/holi`. **Permanently delete** elimina ese archivo de prueba del servidor.

![Eliminar solo el archivo temporal](images/delete-only-the-temporary-file.png)

### 55. Volver a abrir la misma ruta desde la consola

Vuelve a ejecutar `sudo nano adsa` desde el mismo directorio de trabajo después de eliminar el archivo.

![Volver a abrir la misma ruta desde la consola](images/reopen-the-same-path-in-the-shell.png)

### 56. Reconocer un archivo nuevo en el editor

Más adelante, nano abre el mismo nombre con el aviso `New File`. El editor aparece vacío y ya no muestra la línea de la comprobación anterior.

![Reconocer un archivo nuevo en el editor](images/recognize-a-new-buffer.png)

### 57. Consultar de nuevo el directorio

La lista actualizada ya no incluye `adsa`. Los dos paquetes de Webmin siguen presentes.

![Consultar de nuevo el directorio](images/check-the-directory-again.png)

## Procesos activos y actualizaciones disponibles

### 58. Consultar la memoria de los procesos

En **Running Processes**, selecciona **Memory**. La tabla identifica el proceso, el propietario, el consumo de memoria y el comando.

![Consultar la memoria de los procesos](images/inspect-process-memory.png)

### 59. Cambiar al consumo de CPU

Selecciona **CPU** para comparar los procesos activos mediante sus identificadores y propietarios. Los porcentajes corresponden a esta lectura del servidor.

![Cambiar al consumo de CPU](images/switch-to-cpu-consumption.png)

### 60. Revisar las actualizaciones disponibles

La pantalla de actualizaciones muestra seis entradas seleccionadas, entre ellas `python3-apt` y `snapd`. **Update Selected Packages** abre la comparación de versiones.

![Revisar las actualizaciones disponibles](images/review-the-available-updates.png)

### 61. Comparar las versiones actuales y las propuestas

La última pantalla muestra las versiones actuales y propuestas y ofrece **Install Now**. El video termina en esa confirmación, antes de mostrar el resultado de la actualización.

![Comparar las versiones actuales y las propuestas](images/compare-current-and-proposed-versions.png)

[Video](https://youtu.be/iwKF5mHQSPQ) · [Comandos](commands.es.txt)

[Guía del módulo](../README.es.md) · [Colección](../../../README.es.md#infrastructure-as-code-and-mixed-fleets)
