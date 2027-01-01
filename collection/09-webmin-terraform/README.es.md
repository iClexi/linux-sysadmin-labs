<p align="right"><a href="README.md">English</a></p>

# Administración de servidores Linux

**Página 5 de 8** · [Índice](../../README.es.md) · [Siguiente · Inventario de Ansible](../09-ansible-inventory/README.es.md)

<a id="infrastructure-as-code-and-mixed-fleets"></a>

## Aprovisionamiento y automatización

### Administración de servidores con Webmin

#### Instalación del paquete y acceso

##### 1. Revisar la actualización del kernel

La actualización termina con `Pending kernel upgrade`. Ubuntu usa `6.8.0-64-generic` y anuncia `6.8.0-71-generic` como nuevo kernel. Hace falta reiniciar para cargarlo.

![Revisar la actualización del kernel](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-kernel-update.png)

##### 2. Descargar el paquete de Webmin

Ejecuta `wget https://www.webmin.com/download/deb/webmin-current.deb` desde el directorio personal.

![Descargar el paquete de Webmin](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/download-the-webmin-package.png)

##### 3. Comprobar el nombre de la descarga

La descarga sigue varias redirecciones y recibe `200 OK`. Wget guarda `webmin-current.deb.1` porque el archivo sin sufijo ya existe.

![Comprobar el nombre de la descarga](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-saved-filename.png)

##### 4. Identificar el paquete que recibe dpkg

`sudo dpkg -i webmin-current.deb` usa el archivo que ya existía. La terminal indica que se está desempaquetando Webmin `2.402` sobre la misma versión.

![Identificar el paquete que recibe dpkg](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/identify-the-package-passed-to-dpkg.png)

##### 5. Interpretar la interrupción de la configuración

`^C` interrumpe el script de posinstalación. El comando siguiente, `sudo apt --fix-broken install -y`, se detiene porque dpkg quedó pendiente. APT recomienda `sudo dpkg --configure -a`. La grabación pasa al navegador sin mostrar la ejecución de ese comando.

![Interpretar la interrupción de la configuración](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-interrupted-configuration-error.png)

##### 6. Abrir el acceso a Webmin

Abre `https://10.0.0.202:10000` en la red privada. El formulario identifica el servidor de destino antes de iniciar sesión.

![Abrir el acceso a Webmin](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/open-the-webmin-sign-in-screen.png)

##### 7. Confirmar el servidor y la versión

El panel identifica Ubuntu Linux `24.04.3` y Webmin `2.402`. El aviso de reinicio sigue visible aunque la consola ya esté disponible.

![Confirmar el servidor y la versión](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/verify-the-host-and-version.png)

#### Usuarios locales y directorios personales

##### 8. Abrir las cuentas locales

En **System**, entra en **Users and Groups**. La tabla de usuarios locales muestra cada cuenta, su identificador y su grupo principal.

![Abrir las cuentas locales](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/open-the-local-accounts-module.png)

##### 9. Consultar las cuentas de Unix

En una segunda sesión usa `cat /etc/passwd` para comparar las cuentas de la consola con las de Webmin.

![Consultar las cuentas de Unix](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-unix-account-database.png)

##### 10. Comprobar las cuentas iniciales

La lista termina con `hola` y `holi`. Sus identificadores son `1001` y `1002`.

![Comprobar las cuentas iniciales](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/establish-the-starting-account-list.png)

##### 11. Crear el usuario de prueba holo

Elige **Create a new user**, escribe `holo` y deja el identificador en automático. Webmin propone `1003` y muestra `/bin/sh` como intérprete.

![Crear el usuario de prueba holo](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/create-the-test-user-holo.png)

##### 12. Crear el directorio personal

En **Upon Creation**, deja activada la creación del directorio personal y confirma con **Create**.

![Crear el directorio personal](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/create-the-home-directory.png)

##### 13. Verificar la nueva línea en passwd

La última entrada ya contiene `holo`, UID `1003`, grupo `100`, directorio `/home/holo` e intérprete `/bin/sh`.

![Verificar la nueva línea en passwd](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/verify-the-new-line-in-passwd.png)

##### 14. Seleccionar solo la cuenta de prueba

De vuelta en **Local Users**, marca la fila de `holo`. Su grupo es `users`. Las demás cuentas quedan sin marcar.

![Seleccionar solo la cuenta de prueba](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/select-only-the-test-account.png)

##### 15. Comprobar el alcance de la eliminación

El diálogo indica un usuario seleccionado y `16 KiB` en su directorio. **Delete Users and Home Directories** elimina tanto la cuenta de prueba como sus archivos.

![Comprobar el alcance de la eliminación](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-deletion-scope.png)

##### 16. Confirmar que holo ya no figura

La lista de cuentas vuelve a terminar en `holi`. La entrada con UID `1003` ha desaparecido.

![Confirmar que holo ya no figura](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-that-holo-is-gone.png)

#### Servicios SSH y acceso remoto

##### 17. Localizar las coincidencias de SSH

Abre **Bootup and Shutdown** y busca `ssh`. Una coincidencia es `rescue-ssh.target`. El servicio y el socket tienen sus propias filas más abajo.

![Localizar las coincidencias de SSH](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/find-all-matches-for-ssh.png)

##### 18. Identificar las unidades de OpenSSH

`ssh.service` ejecuta el servidor. `ssh.socket` puede iniciarlo bajo demanda. Conviene disponer de una consola independiente al modificar el único acceso remoto.

![Identificar las unidades de OpenSSH](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/identify-the-openssh-units.png)

##### 19. Detener las unidades seleccionadas

La acción **Stop** afecta a todas las filas marcadas. Esta prueba interrumpe temporalmente las nuevas conexiones SSH a la máquina virtual.

![Detener las unidades seleccionadas](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/stop-the-selected-units.png)

##### 20. Leer el aviso de activación por socket

El registro incluye `rescue-ssh.target`, `ssh.service` y `ssh.socket`. El aviso indica que el socket sigue activo cuando se detiene el servicio. La última línea registra la detención del socket.

![Leer el aviso de activación por socket](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-socket-activation-warning.png)

##### 21. Intentar una sesión nueva desde Windows

En PowerShell, `ssh holi@10.0.0.202` vuelve al indicador local sin abrir una consola remota. En este intento no aparece un mensaje de error.

![Intentar una sesión nueva desde Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/try-a-new-session-from-windows.png)

##### 22. Volver a iniciar los servicios

Webmin muestra el arranque del objetivo, el servicio y el socket. Cada acción termina en `done`.

![Volver a iniciar los servicios](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/start-the-services-again.png)

##### 23. Distinguir un acceso rechazado de un servicio detenido

La conexión vuelve a pedir la contraseña. Tras `Permission denied, please try again`, el intento siguiente muestra la bienvenida de Ubuntu. Esa respuesta confirma que se recuperó el acceso.

![Distinguir un acceso rechazado de un servicio detenido](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/distinguish-a-rejected-login-from-a-stopped-service.png)

#### Configuración de red estática

##### 24. Consultar la interfaz de arranque

Abre **Network Interfaces** y selecciona **Activated at Boot**. La fila configurada de `enp0s3` muestra `10.0.0.202` con máscara `255.255.255.0`.

![Consultar la interfaz de arranque](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/inspect-the-boot-time-interface.png)

##### 25. Revisar los valores de IPv4 estática

Abre la entrada Ethernet y revisa **Static configuration**. La dirección original termina en `.202` y la dirección de difusión automática es `10.0.0.255`.

![Revisar los valores de IPv4 estática](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-static-ipv4-settings.png)

##### 26. Cambiar el último octeto

Sustituye `10.0.0.202` por `10.0.0.201` dentro de la misma subred. La máscara sigue siendo `255.255.255.0`.

![Cambiar el último octeto](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/change-the-last-octet.png)

##### 27. Verificar el acceso por la segunda dirección

La grabación prueba `ssh holi@10.0.0.201` antes de volver a los controles de guardado. La bienvenida de Ubuntu confirma que esa dirección responde en ese momento.

![Verificar el acceso por la segunda dirección](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/verify-access-on-the-second-address.png)

##### 28. Revisar las opciones para guardar y aplicar

Webmin ofrece **Save** y **Save and Apply**. Aplicar los cambios de red puede interrumpir la sesión del navegador.

![Revisar las opciones para guardar y aplicar](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-save-and-apply-options.png)

##### 29. Verificar la dirección de arranque guardada

La tabla de arranque ya muestra `10.0.0.201` para `enp0s3`. Esta tabla corresponde al inicio del sistema. El estado activo se consulta por separado en **Active Now**.

![Verificar la dirección de arranque guardada](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-address-stored-for-startup.png)

##### 30. Localizar la acción para aplicar la red

En la configuración de red, **Apply Configuration** vuelve a cargar las interfaces y las rutas. La página advierte que un cambio incorrecto puede desconectar Webmin.

![Localizar la acción para aplicar la red](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/locate-the-network-apply-action.png)

#### Desinstalación y reinstalación de Bashtop

##### 31. Buscar bashtop en los paquetes de software

Busca `bashtop` en la pestaña **Installed packages**. Esta consulta revisa la base de datos local.

![Buscar bashtop en los paquetes de software](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/find-bashtop-in-software-packages.png)

##### 32. Consultar los datos del paquete instalado

La sesión abierta de Webmin muestra la versión `0.9.25-1` y el botón **Uninstall**. A continuación se consulta por separado la sesión de terminal.

![Consultar los datos del paquete instalado](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-installed-package-details.png)

##### 33. Revisar la desinstalación de bashtop

La demostración desinstala `bashtop` antes de volver a instalarlo. La confirmación enumera hasta 24 archivos. Las opciones para purgar la configuración y eliminar dependencias sin uso permanecen en **No**.

![Revisar la desinstalación de bashtop](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-the-bashtop-removal-dialog.png)

##### 34. Comprobar que falta el comando en la consola

Al ejecutar `bashtop` aparece `Command 'bashtop' not found`. La consola propone Snap o APT. La instalación grabada usa APT desde Webmin.

![Comprobar que falta el comando en la consola](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-the-missing-command-in-the-shell.png)

##### 35. Elegir APT como origen del paquete

Abre **Install a new package**, elige **Package from APT**, escribe `bashtop` y pulsa **Install**.

![Elegir APT como origen del paquete](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/choose-the-apt-package-source.png)

##### 36. Confirmar la lista de paquetes

Webmin prepara la lista y pide confirmación antes de instalar el paquete y sus dependencias. Continúa con **Install Now**.

![Confirmar la lista de paquetes](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-the-package-list.png)

##### 37. Observar cómo Webmin ejecuta APT

El registro de progreso muestra `apt-get -y install bashtop`. La primera línea visible de configuración es `Setting up webmin (2.402)`.

![Observar cómo Webmin ejecuta APT](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/watch-webmin-invoke-apt.png)

##### 38. Revisar el plan de instalación

APT enumera un paquete nuevo, `bashtop`. Indica que no eliminará paquetes y que usará `255 kB` adicionales de disco.

![Revisar el plan de instalación](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-the-installation-plan.png)

##### 39. Interpretar el monitor en ejecución

La terminal ya muestra Bashtop. El monitor separa la memoria, el intercambio, los discos, la actividad de red y los procesos.

![Interpretar el monitor en ejecución](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-live-monitor.png)

##### 40. Revisar la configuración del paquete y el aviso de servicio

El registro muestra el desempaquetado y la configuración de `bashtop`. El aviso de reinicio aplazado se refiere a `webmin.service`.

![Revisar la configuración del paquete y el aviso de servicio](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/verify-the-package-setup-and-service-notice.png)

##### 41. Confirmar la instalación

Webmin indica que se instaló correctamente un paquete y actualiza la lista de paquetes disponibles.

![Confirmar la instalación](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-successful-installation.png)

#### Estado del sistema y sistemas de archivos

##### 42. Confirmar la dirección al volver al panel

La información del sistema ya muestra `10.0.0.201`. También indica que hay seis paquetes con actualizaciones disponibles.

![Confirmar la dirección al volver al panel](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-the-host-address-after-reconnecting.png)

##### 43. Consultar el panel de Webmin en modo oscuro

El panel oscuro conserva los datos del servidor y muestra el uso de CPU, memoria y almacenamiento junto al aviso de reinicio pendiente.

![Consultar el panel de Webmin en modo oscuro](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/compare-the-webmin-dashboard-in-dark-mode.png)

##### 44. Localizar las herramientas de administración

Despliega **Tools** para localizar **File Manager**, **Terminal** y **Upload and Download**.

![Localizar las herramientas de administración](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/locate-the-administration-tools.png)

##### 45. Consultar los sistemas de archivos montados

La lista de montajes distingue la raíz, los sistemas de archivos temporales y la memoria virtual. Comprueba juntos el punto de montaje y el tipo de sistema de archivos.

![Consultar los sistemas de archivos montados](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-mounted-filesystems.png)

##### 46. Abrir la raíz del sistema

En **File Manager**, empieza en `/` y abre `home`. El árbol de la izquierda permite seguir la ubicación actual.

![Abrir la raíz del sistema](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/open-the-filesystem-root.png)

#### Edición de un archivo en nano y Webmin

##### 47. Crear un archivo desde la terminal

Comprueba que estás en `/home/holi` con `pwd` y abre un archivo de prueba con `sudo nano adsa`.

![Crear un archivo desde la terminal](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/create-a-file-from-the-terminal.png)

##### 48. Escribir la primera línea en nano

La primera línea aparece en el editor. La barra superior identifica el archivo.

![Escribir la primera línea en nano](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/write-the-first-line-in-nano.png)

##### 49. Confirmar la escritura

Nano muestra `Wrote 1 line`. Actualiza el directorio en Webmin para ver el archivo.

![Confirmar la escritura](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-the-write.png)

##### 50. Seleccionar el archivo en el directorio personal

En `/home/holi`, selecciona `adsa`. En el mismo directorio se ven `webmin-current.deb` y la segunda descarga, `webmin-current.deb.1`.

![Seleccionar el archivo en el directorio personal](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/select-the-file-in-the-home-directory.png)

##### 51. Editar el archivo en Webmin

Abre `adsa` en el editor integrado y añade una línea. La pestaña indica el directorio donde se guardará.

![Editar el archivo en Webmin](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/edit-the-file-in-webmin.png)

##### 52. Guardar y cerrar el editor

El editor avisa de los cambios pendientes. Selecciona **Save and close** antes de consultar el mismo archivo en la terminal.

![Guardar y cerrar el editor](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/save-and-close-the-editor.png)

##### 53. Comparar con GNU nano

GNU nano abre `adsa` y muestra la misma línea escrita en Webmin. Así se comprueba el contenido guardado desde otra interfaz.

![Comparar con GNU nano](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/compare-with-gnu-nano.png)

##### 54. Eliminar solo el archivo temporal

La confirmación corresponde a `adsa` en `/home/holi`. **Permanently delete** elimina ese archivo de prueba del servidor.

![Eliminar solo el archivo temporal](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/delete-only-the-temporary-file.png)

##### 55. Volver a abrir la misma ruta desde la consola

Vuelve a ejecutar `sudo nano adsa` desde el mismo directorio de trabajo después de eliminar el archivo.

![Volver a abrir la misma ruta desde la consola](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/reopen-the-same-path-in-the-shell.png)

##### 56. Reconocer un archivo nuevo en el editor

Más adelante, nano abre el mismo nombre con el aviso `New File`. El editor aparece vacío y ya no muestra la línea de la comprobación anterior.

![Reconocer un archivo nuevo en el editor](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/recognize-a-new-buffer.png)

##### 57. Consultar de nuevo el directorio

La lista actualizada ya no incluye `adsa`. Los dos paquetes de Webmin siguen presentes.

![Consultar de nuevo el directorio](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-directory-again.png)

#### Procesos activos y actualizaciones disponibles

##### 58. Consultar la memoria de los procesos

En **Running Processes**, selecciona **Memory**. La tabla identifica el proceso, el propietario, el consumo de memoria y el comando.

![Consultar la memoria de los procesos](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/inspect-process-memory.png)

##### 59. Cambiar al consumo de CPU

Selecciona **CPU** para comparar los procesos activos mediante sus identificadores y propietarios. Los porcentajes corresponden a esta lectura del servidor.

![Cambiar al consumo de CPU](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/switch-to-cpu-consumption.png)

##### 60. Revisar las actualizaciones disponibles

La pantalla de actualizaciones muestra seis entradas seleccionadas, entre ellas `python3-apt` y `snapd`. **Update Selected Packages** abre la comparación de versiones.

![Revisar las actualizaciones disponibles](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-the-available-updates.png)

##### 61. Comparar las versiones actuales y las propuestas

La última pantalla muestra las versiones actuales y propuestas y ofrece **Install Now**. El video termina en esa confirmación, antes de mostrar el resultado de la actualización.

![Comparar las versiones actuales y las propuestas](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/compare-current-and-proposed-versions.png)

[Video](https://youtu.be/iwKF5mHQSPQ) · [Comandos](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/commands.es.txt)

### Creación de una VM en DigitalOcean con Terraform

#### Paquetes de Ubuntu y repositorio de HashiCorp

##### 1. Actualizar los paquetes de Ubuntu

Ejecuta `sudo apt-get update && sudo apt-get upgrade -y`. La salida enumera los repositorios de Ubuntu Noble e indica que no quedan actualizaciones pendientes.

![Actualizar los paquetes de Ubuntu](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/refresh-the-ubuntu-package-lists.png)

##### 2. Instalar las herramientas para el repositorio

Usa `sudo apt-get install -y gnupg software-properties-common curl lsb-release` para preparar APT e identificar la versión de Ubuntu.

![Instalar las herramientas para el repositorio](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/install-the-repository-tools.png)

##### 3. Verificar las dependencias instaladas

APT informa que GnuPG, curl y las demás herramientas ya están actualizadas. Marca los paquetes solicitados como instalados manualmente.

![Verificar las dependencias instaladas](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/check-the-installed-dependencies.png)

##### 4. Añadir la clave de firma de HashiCorp

Descarga la clave pública de firma con `curl -fsSL` y usa `gpg --dearmor` para crear el llavero de APT. La entrada del repositorio hará referencia a ese archivo.

```bash
curl -fsSL https://apt.releases.hashicorp.com/gpg \
  | sudo gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg
```

![Añadir la clave de firma de HashiCorp](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/add-the-hashicorp-signing-key.png)

##### 5. Diagnosticar el fallo de búsqueda del paquete

El primer `sudo apt-get update && sudo apt-get install -y terraform` termina con `Unable to locate package terraform`. Ya existe el llavero, pero todavía falta añadir el repositorio de HashiCorp a APT.

![Diagnosticar el fallo de búsqueda del paquete](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/diagnose-the-package-lookup-failure.png)

##### 6. Leer el aviso de confinamiento de Snap

`terraform version` devuelve inicialmente `Command 'terraform' not found`. La sugerencia `sudo snap install terraform` se detiene ante el aviso de confinamiento clásico. La instalación continúa por APT.

![Leer el aviso de confinamiento de Snap](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-snap-confinement-warning.png)

##### 7. Repetir la búsqueda antes de añadir el origen

Una segunda actualización solo enumera los orígenes de Ubuntu y devuelve el mismo error. El paso que falta es registrar el origen de paquetes.

![Repetir la búsqueda antes de añadir el origen](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/repeat-the-lookup-before-adding-the-source.png)

##### 8. Registrar el repositorio firmado

Usa `signed-by` para indicar el llavero, resuelve la versión con `lsb_release -cs` y escribe el origen en `/etc/apt/sources.list.d/hashicorp.list`.

```bash
echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] \
https://apt.releases.hashicorp.com $(lsb_release -cs) main" \
  | sudo tee /etc/apt/sources.list.d/hashicorp.list
```

![Registrar el repositorio firmado](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/register-the-signed-repository.png)

##### 9. Confirmar el índice de paquetes de Noble

El mismo comando de APT ya obtiene `noble InRelease` y la lista de paquetes `amd64` desde `apt.releases.hashicorp.com`.

```bash
sudo apt-get update && sudo apt-get install -y terraform
```

![Confirmar el índice de paquetes de Noble](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/confirm-the-noble-package-index.png)

##### 10. Instalar el paquete de Terraform

APT selecciona un paquete nuevo, descarga `terraform` y termina con `Setting up terraform (1.12.2-1)`.

![Instalar el paquete de Terraform](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/install-the-terraform-package.png)

##### 11. Verificar el ejecutable

`terraform version` muestra `Terraform v1.12.2` y `linux_amd64`. Esta es la versión utilizada para el despliegue.

![Verificar el ejecutable](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/verify-the-binary.png)

##### 12. Verificar el nombre de la versión de Ubuntu

`lsb_release -cs` muestra `noble` después del mensaje `No LSB modules are available`. El nombre coincide con la entrada de APT.

![Verificar el nombre de la versión de Ubuntu](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/verify-the-ubuntu-codename.png)

#### Acceso a DigitalOcean y credenciales SSH

##### 13. Abrir la configuración de la API de DigitalOcean

En **Applications & API**, abre **Tokens**. La tabla muestra el nombre, el alcance y el uso de los tokens existentes.

![Abrir la configuración de la API de DigitalOcean](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/open-the-digitalocean-api-settings.png)

##### 14. Definir una fecha de caducidad

El formulario de creación permite asignar nombre, caducidad y permisos. En la grabación se ve una duración de 90 días.

![Definir una fecha de caducidad](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/set-an-expiration-period.png)

##### 15. Revisar los permisos elegidos

El video selecciona **Full Access**. Para un despliegue nuevo, limita los permisos a las operaciones necesarias sobre Droplets y claves SSH. No reutilices una credencial que aparezca en una grabación.

![Revisar los permisos elegidos](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/review-the-selected-permissions.png)

##### 16. Mantener el token fuera del repositorio

La terminal escribe `do_token` en un archivo local `terraform.tfvars`. El valor se ha ocultado. La consola aún está en el directorio personal, lo que explica que Terraform pida la variable al ejecutarse después desde el proyecto.

![Mantener el token fuera del repositorio](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/keep-the-token-out-of-source-control.png)

#### Directorio del proyecto y main.tf

##### 17. Generar el par de claves SSH

El comando `ssh-keygen` de la grabación genera `id_rsa` e `id_rsa.pub` para esta máquina. Solo la clave pública se incorpora al proyecto. Si ya existe una clave, usa otra ruta.

```bash
ssh-keygen -t rsa -b 4096 -f ~/.ssh/id_rsa -C "terraform-os3vm" -N ""
```

![Generar el par de claves SSH](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/generate-the-ssh-key-pair.png)

##### 18. Crear el directorio de trabajo de OS3vm

Comprueba la clave pública con `ls -l`, crea `~/terraform/os3vm` y entra en él. Copia `/home/holi/.ssh/id_rsa.pub` a ese directorio. El `ls` final muestra el archivo público.

```bash
ls -l /home/holi/.ssh/id_rsa.pub
mkdir -p ~/terraform/os3vm
cd ~/terraform/os3vm
cp /home/holi/.ssh/id_rsa.pub .
ls
```

![Crear el directorio de trabajo de OS3vm](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/create-a-working-directory-for-os3vm.png)

##### 19. Abrir main.tf en nano

En el nuevo directorio, ejecuta `sudo nano main.tf`. Las rutas relativas a `path.module` apuntan a este proyecto.

![Abrir main.tf en nano](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/open-main-tf-in-nano.png)

##### 20. Declarar el proveedor y la variable del token

La configuración selecciona `digitalocean/digitalocean` con la restricción de versión `~> 2.0`. Una variable independiente, `do_token`, proporciona la credencial de la API.

```hcl
terraform {
  required_providers {
    digitalocean = {
      source  = "digitalocean/digitalocean"
      version = "~> 2.0"
    }
  }
}

variable "do_token" {}
```

![Declarar el proveedor y la variable del token](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/declare-the-provider-and-token-variable.png)

##### 21. Registrar la clave pública en DigitalOcean

El proveedor lee `var.do_token`. El recurso `ansible_controller` carga `id_rsa.pub` desde el directorio del módulo y lo registra con el nombre `ansible-controller`.

```hcl
provider "digitalocean" {
  token = var.do_token
}

resource "digitalocean_ssh_key" "ansible_controller" {
  name       = "ansible-controller"
  public_key = file("${path.module}/id_rsa.pub")
}
```

![Registrar la clave pública en DigitalOcean](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/register-the-public-key-with-digitalocean.png)

##### 22. Definir el Droplet

El recurso `os3vm` usa Ubuntu 22.04 x64, la región `nyc1` y el tamaño `s-1vcpu-1gb`. La lista de claves SSH referencia la huella del recurso anterior.

```hcl
resource "digitalocean_droplet" "os3vm" {
  image    = "ubuntu-22-04-x64"
  name     = "OS3vm"
  region   = "nyc1"
  size     = "s-1vcpu-1gb"
  ssh_keys = [digitalocean_ssh_key.ansible_controller.fingerprint]
}
```

![Definir el Droplet](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/define-the-droplet.png)

##### 23. Definir la dirección asignada como salida

Nombra la salida `droplet_ip` y referencia `digitalocean_droplet.os3vm.ipv4_address`. Más adelante el comando SSH lee directamente esa salida.

```hcl
output "droplet_ip" {
  value = digitalocean_droplet.os3vm.ipv4_address
}
```

![Definir la dirección asignada como salida](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/expose-the-assigned-address-as-an-output.png)

#### Instalación del proveedor y plan de ejecución

##### 24. Inicializar el directorio

`terraform init` inicializa el backend, busca versiones compatibles del proveedor e inicia la instalación de `digitalocean/digitalocean v2.62.0`.

![Inicializar el directorio](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/initialize-the-directory.png)

##### 25. Verificar el archivo de bloqueo del proveedor

La inicialización registra la versión elegida en `.terraform.lock.hcl`. A continuación, Terraform confirma que el proceso terminó correctamente.

![Verificar el archivo de bloqueo del proveedor](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/check-the-provider-lock-file.png)

##### 26. Generar el plan e identificar el dato pendiente

`terraform plan` pide `var.do_token`. Terraform no carga automáticamente un archivo de variables guardado en el directorio personal cuando se ejecuta desde esta carpeta.

![Generar el plan e identificar el dato pendiente](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/run-the-plan-and-identify-the-missing-input.png)

##### 27. Revisar los atributos previstos del Droplet

El símbolo `+` identifica un recurso nuevo. Terraform ya conoce la imagen, pero la dirección asignada y otros datos aparecen como `known after apply`.

![Revisar los atributos previstos del Droplet](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-planned-droplet-attributes.png)

##### 28. Comprobar el segundo recurso

El plan enumera `OS3vm` en `nyc1` y un segundo recurso, `digitalocean_ssh_key.ansible_controller`, para la clave pública.

![Comprobar el segundo recurso](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/check-the-second-resource.png)

##### 29. Verificar el recuento de recursos

El plan indica `2 to add, 0 to change, 0 to destroy`. La dirección de salida aún está pendiente.

![Verificar el recuento de recursos](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/check-the-resource-count.png)

#### Aprobación, interrupción y creación de recursos

##### 30. Iniciar la aplicación interactiva

La primera ejecución usa `terraform apply`. Vuelve a pedir la variable porque se trata de una invocación nueva.

![Iniciar la aplicación interactiva](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/start-an-interactive-apply.png)

##### 31. Revisar la solicitud de aprobación

Terraform vuelve a presentar el plan y solicita autorización para ejecutar los cambios. El indicador acepta `yes` como confirmación explícita.

![Revisar la solicitud de aprobación](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/inspect-the-approval-prompt.png)

##### 32. Interpretar la aprobación interrumpida

La sesión recibe `^C` en la confirmación. Terraform detiene el proceso y muestra `Error: error asking for approval: interrupted`.

![Interpretar la aprobación interrumpida](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-interrupted-approval-error.png)

##### 33. Identificar el reintento con aprobación automática

El reintento grabado usa `terraform apply -auto-approve`. Omite la confirmación y puede crear recursos con coste. Revisa primero el plan.

![Identificar el reintento con aprobación automática](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/identify-the-retry-with-automatic-approval.png)

[Abrir la captura a tamaño completo](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/identify-the-retry-with-automatic-approval.png)

##### 34. Observar la creación de la clave antes de la VM

El primer mensaje de creación corresponde a `digitalocean_ssh_key.ansible_controller`. La definición del Droplet depende de la huella de esa clave.

![Observar la creación de la clave antes de la VM](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/observe-the-key-being-created-first.png)

##### 35. Confirmar que se crearon ambos recursos

La clave SSH se crea primero. Tras tres avisos de progreso, el Droplet termina en 34 segundos. El recuento final es `2 added, 0 changed, 0 destroyed`.

![Confirmar que se crearon ambos recursos](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/verify-that-both-resources-completed.png)

#### Dos Droplets con el mismo nombre

##### 36. Consultar el tamaño de la máquina creada

El proyecto de DigitalOcean muestra dos Droplets. La fila desplegada de `OS3vm` indica Ubuntu 22.04 LTS, una vCPU, 1 GB de memoria y 25 GB de disco.

![Consultar el tamaño de la máquina creada](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-provisioned-machine-size.png)

##### 37. Distinguir las dos entradas de OS3vm

Las dos filas comparten el nombre `OS3vm`. Compara el identificador y la dirección asignada antes de actuar sobre máquinas con el mismo nombre.

![Distinguir las dos entradas de OS3vm](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/distinguish-the-two-os3vm-entries.png)

##### 38. Revisar la pantalla de eliminación del Droplet seleccionado

En la grabación se abre **Destroy** desde el panel de DigitalOcean. Esta acción manual se realiza fuera de Terraform y puede desincronizar el estado guardado.

![Revisar la pantalla de eliminación del Droplet seleccionado](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/inspect-the-selected-droplet-s-removal-screen.png)

##### 39. Revisar la acción irreversible de la grabación

La confirmación muestra `OS3vm` y advierte de la pérdida de los datos del Droplet. El nombre por sí solo no permite distinguir las dos instancias.

![Revisar la acción irreversible de la grabación](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/review-the-irreversible-action-shown-in-the-recording.png)

##### 40. Contar las instancias restantes

Tras la acción manual, el proyecto muestra un único Droplet llamado `OS3vm`. La siguiente prueba comprueba qué máquina responde a través de la salida de Terraform.

![Contar las instancias restantes](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/count-the-remaining-instances.png)

#### Consola web y acceso SSH

##### 41. Localizar el acceso del Droplet

La página del Droplet se abre en **Graphs**. Selecciona **Access** para consultar las opciones de consola web.

![Localizar el acceso del Droplet](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/locate-access-on-the-droplet.png)

##### 42. Identificar el control de la consola web

El panel **Droplet Console** indica `root` como usuario y ofrece **Launch Droplet Console**. Este es el panel utilizado para la sesión del navegador.

![Identificar el control de la consola web](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/identify-the-console-launch-control.png)

##### 43. Esperar a la consola web

El navegador muestra `Waiting for console` mientras establece la sesión. La consola queda disponible más adelante en la grabación.

![Esperar a la consola web](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/wait-for-the-browser-console.png)

##### 44. Consultar la salida de Terraform

Terraform asigna la dirección a `droplet_ip`. La dirección se oculta porque corresponde a la asignación original.

![Consultar la salida de Terraform](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-terraform-output.png)

##### 45. Conectarse mediante el valor de salida

La consola ejecuta `ssh root@$(terraform output -raw droplet_ip)`. La bienvenida remota identifica Ubuntu `22.04.4 LTS`.

![Conectarse mediante el valor de salida](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/connect-using-the-output-value.png)

##### 46. Leer la primera confirmación del servidor

El cliente SSH solicita confirmar el servidor nuevo. Tras la confirmación registra la clave de host ED25519. En un servidor nuevo, verifica la huella por un canal independiente antes de aceptarla.

![Leer la primera confirmación del servidor](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-first-host-confirmation.png)

##### 47. Confirmar el indicador remoto de la consola web

La consola web ya muestra `root@OS3vm`. El nombre de equipo coincide con el de la sesión SSH.

![Confirmar el indicador remoto de la consola web](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/confirm-the-remote-prompt-in-the-web-console.png)

##### 48. Volver al directorio de Terraform

Tras `logout`, la consola local vuelve a `~/terraform/os3vm`. Cerrar SSH deja la máquina remota en ejecución.

![Volver al directorio de Terraform](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/return-to-the-terraform-directory.png)

#### Comprobaciones de archivos en el servidor remoto

##### 49. Interrumpir cat cuando no se indica archivo

En la siguiente sesión remota, `cat` espera datos por la entrada estándar. `Ctrl+C` devuelve el control a la consola.

![Interrumpir cat cuando no se indica archivo](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/interrupt-cat-when-no-file-is-supplied.png)

##### 50. Enumerar los archivos remotos

`ls` muestra `jj` y `snap`. Esta comprobación se realiza en `OS3vm`.

![Enumerar los archivos remotos](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/list-the-remote-files.png)

##### 51. Consultar el archivo de prueba en nano

El editor abre `jj`. El asterisco en nano indica una modificación aún sin guardar.

![Consultar el archivo de prueba en nano](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/inspect-the-test-file-with-nano.png)

##### 52. Volver a la consola remota

El historial muestra `sudo nano jj` seguido del indicador `root@OS3vm`. La grabación no muestra una operación final de eliminación con Terraform.

![Volver a la consola remota](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/return-to-the-remote-shell.png)

[Video](https://youtu.be/xD0Umh3cSxg) · [Variante con el ZIP de Terraform 1.9.8](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/commands.es.txt)

---

[Anterior · Servicios y contenedores](../03-services-and-containers/README.es.md) · [Índice](../../README.es.md) · [Siguiente · Inventario de Ansible](../09-ansible-inventory/README.es.md)
