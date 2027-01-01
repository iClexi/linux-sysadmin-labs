<p align="right"><a href="README.md">English</a></p>

# Aprovisionamiento y automatización

> Las franjas oscuras ocultan datos de cuenta o de contacto en las capturas.

## Administración de servidores con Webmin

### Instalación del paquete y acceso

#### 1. Revisar la actualización del kernel

La actualización termina con `Pending kernel upgrade`. Ubuntu usa `6.8.0-64-generic` y anuncia `6.8.0-71-generic` como nuevo kernel. Hace falta reiniciar para cargarlo.

![Revisar la actualización del kernel](webmin/images/check-the-kernel-update.png)

#### 2. Descargar el paquete de Webmin

Ejecuta `wget https://www.webmin.com/download/deb/webmin-current.deb` desde el directorio personal.

![Descargar el paquete de Webmin](webmin/images/download-the-webmin-package.png)

#### 3. Comprobar el nombre de la descarga

La descarga sigue varias redirecciones y recibe `200 OK`. Wget guarda `webmin-current.deb.1` porque el archivo sin sufijo ya existe.

![Comprobar el nombre de la descarga](webmin/images/read-the-saved-filename.png)

#### 4. Identificar el paquete que recibe dpkg

`sudo dpkg -i webmin-current.deb` usa el archivo que ya existía. La terminal indica que se está desempaquetando Webmin `2.402` sobre la misma versión.

![Identificar el paquete que recibe dpkg](webmin/images/identify-the-package-passed-to-dpkg.png)

#### 5. Interpretar la interrupción de la configuración

`^C` interrumpe el script de posinstalación. El comando siguiente, `sudo apt --fix-broken install -y`, se detiene porque dpkg quedó pendiente. APT recomienda `sudo dpkg --configure -a`. La grabación pasa al navegador sin mostrar la ejecución de ese comando.

![Interpretar la interrupción de la configuración](webmin/images/read-the-interrupted-configuration-error.png)

#### 6. Abrir el acceso a Webmin

Abre `https://10.0.0.202:10000` en la red privada. El formulario identifica el servidor de destino antes de iniciar sesión.

![Abrir el acceso a Webmin](webmin/images/open-the-webmin-sign-in-screen.png)

#### 7. Confirmar el servidor y la versión

El panel identifica Ubuntu Linux `24.04.3` y Webmin `2.402`. El aviso de reinicio sigue visible aunque la consola ya esté disponible.

![Confirmar el servidor y la versión](webmin/images/verify-the-host-and-version.png)

### Usuarios locales y directorios personales

#### 8. Abrir las cuentas locales

En **System**, entra en **Users and Groups**. La tabla de usuarios locales muestra cada cuenta, su identificador y su grupo principal.

![Abrir las cuentas locales](webmin/images/open-the-local-accounts-module.png)

#### 9. Consultar las cuentas de Unix

En una segunda sesión usa `cat /etc/passwd` para comparar las cuentas de la consola con las de Webmin.

![Consultar las cuentas de Unix](webmin/images/read-the-unix-account-database.png)

#### 10. Comprobar las cuentas iniciales

La lista termina con `hola` y `holi`. Sus identificadores son `1001` y `1002`.

![Comprobar las cuentas iniciales](webmin/images/establish-the-starting-account-list.png)

#### 11. Crear el usuario de prueba holo

Elige **Create a new user**, escribe `holo` y deja el identificador en automático. Webmin propone `1003` y muestra `/bin/sh` como intérprete.

![Crear el usuario de prueba holo](webmin/images/create-the-test-user-holo.png)

#### 12. Crear el directorio personal

En **Upon Creation**, deja activada la creación del directorio personal y confirma con **Create**.

![Crear el directorio personal](webmin/images/create-the-home-directory.png)

#### 13. Verificar la nueva línea en passwd

La última entrada ya contiene `holo`, UID `1003`, grupo `100`, directorio `/home/holo` e intérprete `/bin/sh`.

![Verificar la nueva línea en passwd](webmin/images/verify-the-new-line-in-passwd.png)

#### 14. Seleccionar solo la cuenta de prueba

De vuelta en **Local Users**, marca la fila de `holo`. Su grupo es `users`. Las demás cuentas quedan sin marcar.

![Seleccionar solo la cuenta de prueba](webmin/images/select-only-the-test-account.png)

#### 15. Comprobar el alcance de la eliminación

El diálogo indica un usuario seleccionado y `16 KiB` en su directorio. **Delete Users and Home Directories** elimina tanto la cuenta de prueba como sus archivos.

![Comprobar el alcance de la eliminación](webmin/images/check-the-deletion-scope.png)

#### 16. Confirmar que holo ya no figura

La lista de cuentas vuelve a terminar en `holi`. La entrada con UID `1003` ha desaparecido.

![Confirmar que holo ya no figura](webmin/images/confirm-that-holo-is-gone.png)

### Servicios SSH y acceso remoto

#### 17. Localizar las coincidencias de SSH

Abre **Bootup and Shutdown** y busca `ssh`. Una coincidencia es `rescue-ssh.target`. El servicio y el socket tienen sus propias filas más abajo.

![Localizar las coincidencias de SSH](webmin/images/find-all-matches-for-ssh.png)

#### 18. Identificar las unidades de OpenSSH

`ssh.service` ejecuta el servidor. `ssh.socket` puede iniciarlo bajo demanda. Conviene disponer de una consola independiente al modificar el único acceso remoto.

![Identificar las unidades de OpenSSH](webmin/images/identify-the-openssh-units.png)

#### 19. Detener las unidades seleccionadas

La acción **Stop** afecta a todas las filas marcadas. Esta prueba interrumpe temporalmente las nuevas conexiones SSH a la máquina virtual.

![Detener las unidades seleccionadas](webmin/images/stop-the-selected-units.png)

#### 20. Leer el aviso de activación por socket

El registro incluye `rescue-ssh.target`, `ssh.service` y `ssh.socket`. El aviso indica que el socket sigue activo cuando se detiene el servicio. La última línea registra la detención del socket.

![Leer el aviso de activación por socket](webmin/images/read-the-socket-activation-warning.png)

#### 21. Intentar una sesión nueva desde Windows

En PowerShell, `ssh holi@10.0.0.202` vuelve al indicador local sin abrir una consola remota. En este intento no aparece un mensaje de error.

![Intentar una sesión nueva desde Windows](webmin/images/try-a-new-session-from-windows.png)

#### 22. Volver a iniciar los servicios

Webmin muestra el arranque del objetivo, el servicio y el socket. Cada acción termina en `done`.

![Volver a iniciar los servicios](webmin/images/start-the-services-again.png)

#### 23. Distinguir un acceso rechazado de un servicio detenido

La conexión vuelve a pedir la contraseña. Tras `Permission denied, please try again`, el intento siguiente muestra la bienvenida de Ubuntu. Esa respuesta confirma que se recuperó el acceso.

![Distinguir un acceso rechazado de un servicio detenido](webmin/images/distinguish-a-rejected-login-from-a-stopped-service.png)

### Configuración de red estática

#### 24. Consultar la interfaz de arranque

Abre **Network Interfaces** y selecciona **Activated at Boot**. La fila configurada de `enp0s3` muestra `10.0.0.202` con máscara `255.255.255.0`.

![Consultar la interfaz de arranque](webmin/images/inspect-the-boot-time-interface.png)

#### 25. Revisar los valores de IPv4 estática

Abre la entrada Ethernet y revisa **Static configuration**. La dirección original termina en `.202` y la dirección de difusión automática es `10.0.0.255`.

![Revisar los valores de IPv4 estática](webmin/images/check-the-static-ipv4-settings.png)

#### 26. Cambiar el último octeto

Sustituye `10.0.0.202` por `10.0.0.201` dentro de la misma subred. La máscara sigue siendo `255.255.255.0`.

![Cambiar el último octeto](webmin/images/change-the-last-octet.png)

#### 27. Verificar el acceso por la segunda dirección

La grabación prueba `ssh holi@10.0.0.201` antes de volver a los controles de guardado. La bienvenida de Ubuntu confirma que esa dirección responde en ese momento.

![Verificar el acceso por la segunda dirección](webmin/images/verify-access-on-the-second-address.png)

#### 28. Revisar las opciones para guardar y aplicar

Webmin ofrece **Save** y **Save and Apply**. Aplicar los cambios de red puede interrumpir la sesión del navegador.

![Revisar las opciones para guardar y aplicar](webmin/images/review-save-and-apply-options.png)

#### 29. Verificar la dirección de arranque guardada

La tabla de arranque ya muestra `10.0.0.201` para `enp0s3`. Esta tabla corresponde al inicio del sistema. El estado activo se consulta por separado en **Active Now**.

![Verificar la dirección de arranque guardada](webmin/images/check-the-address-stored-for-startup.png)

#### 30. Localizar la acción para aplicar la red

En la configuración de red, **Apply Configuration** vuelve a cargar las interfaces y las rutas. La página advierte que un cambio incorrecto puede desconectar Webmin.

![Localizar la acción para aplicar la red](webmin/images/locate-the-network-apply-action.png)

### Desinstalación y reinstalación de Bashtop

#### 31. Buscar bashtop en los paquetes de software

Busca `bashtop` en la pestaña **Installed packages**. Esta consulta revisa la base de datos local.

![Buscar bashtop en los paquetes de software](webmin/images/find-bashtop-in-software-packages.png)

#### 32. Consultar los datos del paquete instalado

La sesión abierta de Webmin muestra la versión `0.9.25-1` y el botón **Uninstall**. A continuación se consulta por separado la sesión de terminal.

![Consultar los datos del paquete instalado](webmin/images/read-the-installed-package-details.png)

#### 33. Revisar la desinstalación de bashtop

La demostración desinstala `bashtop` antes de volver a instalarlo. La confirmación enumera hasta 24 archivos. Las opciones para purgar la configuración y eliminar dependencias sin uso permanecen en **No**.

![Revisar la desinstalación de bashtop](webmin/images/review-the-bashtop-removal-dialog.png)

#### 34. Comprobar que falta el comando en la consola

Al ejecutar `bashtop` aparece `Command 'bashtop' not found`. La consola propone Snap o APT. La instalación grabada usa APT desde Webmin.

![Comprobar que falta el comando en la consola](webmin/images/confirm-the-missing-command-in-the-shell.png)

#### 35. Elegir APT como origen del paquete

Abre **Install a new package**, elige **Package from APT**, escribe `bashtop` y pulsa **Install**.

![Elegir APT como origen del paquete](webmin/images/choose-the-apt-package-source.png)

#### 36. Confirmar la lista de paquetes

Webmin prepara la lista y pide confirmación antes de instalar el paquete y sus dependencias. Continúa con **Install Now**.

![Confirmar la lista de paquetes](webmin/images/confirm-the-package-list.png)

#### 37. Observar cómo Webmin ejecuta APT

El registro de progreso muestra `apt-get -y install bashtop`. La primera línea visible de configuración es `Setting up webmin (2.402)`.

![Observar cómo Webmin ejecuta APT](webmin/images/watch-webmin-invoke-apt.png)

#### 38. Revisar el plan de instalación

APT enumera un paquete nuevo, `bashtop`. Indica que no eliminará paquetes y que usará `255 kB` adicionales de disco.

![Revisar el plan de instalación](webmin/images/review-the-installation-plan.png)

#### 39. Interpretar el monitor en ejecución

La terminal ya muestra Bashtop. El monitor separa la memoria, el intercambio, los discos, la actividad de red y los procesos.

![Interpretar el monitor en ejecución](webmin/images/read-the-live-monitor.png)

#### 40. Revisar la configuración del paquete y el aviso de servicio

El registro muestra el desempaquetado y la configuración de `bashtop`. El aviso de reinicio aplazado se refiere a `webmin.service`.

![Revisar la configuración del paquete y el aviso de servicio](webmin/images/verify-the-package-setup-and-service-notice.png)

#### 41. Confirmar la instalación

Webmin indica que se instaló correctamente un paquete y actualiza la lista de paquetes disponibles.

![Confirmar la instalación](webmin/images/confirm-successful-installation.png)

### Estado del sistema y sistemas de archivos

#### 42. Confirmar la dirección al volver al panel

La información del sistema ya muestra `10.0.0.201`. También indica que hay seis paquetes con actualizaciones disponibles.

![Confirmar la dirección al volver al panel](webmin/images/confirm-the-host-address-after-reconnecting.png)

#### 43. Consultar el panel de Webmin en modo oscuro

El panel oscuro conserva los datos del servidor y muestra el uso de CPU, memoria y almacenamiento junto al aviso de reinicio pendiente.

![Consultar el panel de Webmin en modo oscuro](webmin/images/compare-the-webmin-dashboard-in-dark-mode.png)

#### 44. Localizar las herramientas de administración

Despliega **Tools** para localizar **File Manager**, **Terminal** y **Upload and Download**.

![Localizar las herramientas de administración](webmin/images/locate-the-administration-tools.png)

#### 45. Consultar los sistemas de archivos montados

La lista de montajes distingue la raíz, los sistemas de archivos temporales y la memoria virtual. Comprueba juntos el punto de montaje y el tipo de sistema de archivos.

![Consultar los sistemas de archivos montados](webmin/images/review-mounted-filesystems.png)

#### 46. Abrir la raíz del sistema

En **File Manager**, empieza en `/` y abre `home`. El árbol de la izquierda permite seguir la ubicación actual.

![Abrir la raíz del sistema](webmin/images/open-the-filesystem-root.png)

### Edición de un archivo en nano y Webmin

#### 47. Crear un archivo desde la terminal

Comprueba que estás en `/home/holi` con `pwd` y abre un archivo de prueba con `sudo nano adsa`.

![Crear un archivo desde la terminal](webmin/images/create-a-file-from-the-terminal.png)

#### 48. Escribir la primera línea en nano

La primera línea aparece en el editor. La barra superior identifica el archivo.

![Escribir la primera línea en nano](webmin/images/write-the-first-line-in-nano.png)

#### 49. Confirmar la escritura

Nano muestra `Wrote 1 line`. Actualiza el directorio en Webmin para ver el archivo.

![Confirmar la escritura](webmin/images/confirm-the-write.png)

#### 50. Seleccionar el archivo en el directorio personal

En `/home/holi`, selecciona `adsa`. En el mismo directorio se ven `webmin-current.deb` y la segunda descarga, `webmin-current.deb.1`.

![Seleccionar el archivo en el directorio personal](webmin/images/select-the-file-in-the-home-directory.png)

#### 51. Editar el archivo en Webmin

Abre `adsa` en el editor integrado y añade una línea. La pestaña indica el directorio donde se guardará.

![Editar el archivo en Webmin](webmin/images/edit-the-file-in-webmin.png)

#### 52. Guardar y cerrar el editor

El editor avisa de los cambios pendientes. Selecciona **Save and close** antes de consultar el mismo archivo en la terminal.

![Guardar y cerrar el editor](webmin/images/save-and-close-the-editor.png)

#### 53. Comparar con GNU nano

GNU nano abre `adsa` y muestra la misma línea escrita en Webmin. Así se comprueba el contenido guardado desde otra interfaz.

![Comparar con GNU nano](webmin/images/compare-with-gnu-nano.png)

#### 54. Eliminar solo el archivo temporal

La confirmación corresponde a `adsa` en `/home/holi`. **Permanently delete** elimina ese archivo de prueba del servidor.

![Eliminar solo el archivo temporal](webmin/images/delete-only-the-temporary-file.png)

#### 55. Volver a abrir la misma ruta desde la consola

Vuelve a ejecutar `sudo nano adsa` desde el mismo directorio de trabajo después de eliminar el archivo.

![Volver a abrir la misma ruta desde la consola](webmin/images/reopen-the-same-path-in-the-shell.png)

#### 56. Reconocer un archivo nuevo en el editor

Más adelante, nano abre el mismo nombre con el aviso `New File`. El editor aparece vacío y ya no muestra la línea de la comprobación anterior.

![Reconocer un archivo nuevo en el editor](webmin/images/recognize-a-new-buffer.png)

#### 57. Consultar de nuevo el directorio

La lista actualizada ya no incluye `adsa`. Los dos paquetes de Webmin siguen presentes.

![Consultar de nuevo el directorio](webmin/images/check-the-directory-again.png)

### Procesos activos y actualizaciones disponibles

#### 58. Consultar la memoria de los procesos

En **Running Processes**, selecciona **Memory**. La tabla identifica el proceso, el propietario, el consumo de memoria y el comando.

![Consultar la memoria de los procesos](webmin/images/inspect-process-memory.png)

#### 59. Cambiar al consumo de CPU

Selecciona **CPU** para comparar los procesos activos mediante sus identificadores y propietarios. Los porcentajes corresponden a esta lectura del servidor.

![Cambiar al consumo de CPU](webmin/images/switch-to-cpu-consumption.png)

#### 60. Revisar las actualizaciones disponibles

La pantalla de actualizaciones muestra seis entradas seleccionadas, entre ellas `python3-apt` y `snapd`. **Update Selected Packages** abre la comparación de versiones.

![Revisar las actualizaciones disponibles](webmin/images/review-the-available-updates.png)

#### 61. Comparar las versiones actuales y las propuestas

La última pantalla muestra las versiones actuales y propuestas y ofrece **Install Now**. El video termina en esa confirmación, antes de mostrar el resultado de la actualización.

![Comparar las versiones actuales y las propuestas](webmin/images/compare-current-and-proposed-versions.png)

[Video](https://youtu.be/iwKF5mHQSPQ) · [Comandos](webmin/commands.es.txt)

## Creación de una VM en DigitalOcean con Terraform

### Paquetes de Ubuntu y repositorio de HashiCorp

#### 1. Actualizar los paquetes de Ubuntu

Ejecuta `sudo apt-get update && sudo apt-get upgrade -y`. La salida enumera los repositorios de Ubuntu Noble e indica que no quedan actualizaciones pendientes.

![Actualizar los paquetes de Ubuntu](terraform/images/refresh-the-ubuntu-package-lists.png)

#### 2. Instalar las herramientas para el repositorio

Usa `sudo apt-get install -y gnupg software-properties-common curl lsb-release` para preparar APT e identificar la versión de Ubuntu.

![Instalar las herramientas para el repositorio](terraform/images/install-the-repository-tools.png)

#### 3. Verificar las dependencias instaladas

APT informa que GnuPG, curl y las demás herramientas ya están actualizadas. Marca los paquetes solicitados como instalados manualmente.

![Verificar las dependencias instaladas](terraform/images/check-the-installed-dependencies.png)

#### 4. Añadir la clave de firma de HashiCorp

Descarga la clave pública de firma con `curl -fsSL` y usa `gpg --dearmor` para crear el llavero de APT. La entrada del repositorio hará referencia a ese archivo.

```bash
curl -fsSL https://apt.releases.hashicorp.com/gpg \
  | sudo gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg
```

![Añadir la clave de firma de HashiCorp](terraform/images/add-the-hashicorp-signing-key.png)

#### 5. Diagnosticar el fallo de búsqueda del paquete

El primer `sudo apt-get update && sudo apt-get install -y terraform` termina con `Unable to locate package terraform`. Ya existe el llavero, pero todavía falta añadir el repositorio de HashiCorp a APT.

![Diagnosticar el fallo de búsqueda del paquete](terraform/images/diagnose-the-package-lookup-failure.png)

#### 6. Leer el aviso de confinamiento de Snap

`terraform version` devuelve inicialmente `Command 'terraform' not found`. La sugerencia `sudo snap install terraform` se detiene ante el aviso de confinamiento clásico. La instalación continúa por APT.

![Leer el aviso de confinamiento de Snap](terraform/images/read-the-snap-confinement-warning.png)

#### 7. Repetir la búsqueda antes de añadir el origen

Una segunda actualización solo enumera los orígenes de Ubuntu y devuelve el mismo error. El paso que falta es registrar el origen de paquetes.

![Repetir la búsqueda antes de añadir el origen](terraform/images/repeat-the-lookup-before-adding-the-source.png)

#### 8. Registrar el repositorio firmado

Usa `signed-by` para indicar el llavero, resuelve la versión con `lsb_release -cs` y escribe el origen en `/etc/apt/sources.list.d/hashicorp.list`.

```bash
echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] \
https://apt.releases.hashicorp.com $(lsb_release -cs) main" \
  | sudo tee /etc/apt/sources.list.d/hashicorp.list
```

![Registrar el repositorio firmado](terraform/images/register-the-signed-repository.png)

#### 9. Confirmar el índice de paquetes de Noble

El mismo comando de APT ya obtiene `noble InRelease` y la lista de paquetes `amd64` desde `apt.releases.hashicorp.com`.

```bash
sudo apt-get update && sudo apt-get install -y terraform
```

![Confirmar el índice de paquetes de Noble](terraform/images/confirm-the-noble-package-index.png)

#### 10. Instalar el paquete de Terraform

APT selecciona un paquete nuevo, descarga `terraform` y termina con `Setting up terraform (1.12.2-1)`.

![Instalar el paquete de Terraform](terraform/images/install-the-terraform-package.png)

#### 11. Verificar el ejecutable

`terraform version` muestra `Terraform v1.12.2` y `linux_amd64`. Esta es la versión utilizada para el despliegue.

![Verificar el ejecutable](terraform/images/verify-the-binary.png)

#### 12. Verificar el nombre de la versión de Ubuntu

`lsb_release -cs` muestra `noble` después del mensaje `No LSB modules are available`. El nombre coincide con la entrada de APT.

![Verificar el nombre de la versión de Ubuntu](terraform/images/verify-the-ubuntu-codename.png)

### Acceso a DigitalOcean y credenciales SSH

#### 13. Abrir la configuración de la API de DigitalOcean

En **Applications & API**, abre **Tokens**. La tabla muestra el nombre, el alcance y el uso de los tokens existentes.

![Abrir la configuración de la API de DigitalOcean](terraform/images/open-the-digitalocean-api-settings.png)

#### 14. Definir una fecha de caducidad

El formulario de creación permite asignar nombre, caducidad y permisos. En la grabación se ve una duración de 90 días.

![Definir una fecha de caducidad](terraform/images/set-an-expiration-period.png)

#### 15. Revisar los permisos elegidos

El video selecciona **Full Access**. Para un despliegue nuevo, limita los permisos a las operaciones necesarias sobre Droplets y claves SSH. No reutilices una credencial que aparezca en una grabación.

![Revisar los permisos elegidos](terraform/images/review-the-selected-permissions.png)

#### 16. Mantener el token fuera del repositorio

La terminal escribe `do_token` en un archivo local `terraform.tfvars`. El valor se ha ocultado. La consola aún está en el directorio personal, lo que explica que Terraform pida la variable al ejecutarse después desde el proyecto.

![Mantener el token fuera del repositorio](terraform/images/keep-the-token-out-of-source-control.png)

### Directorio del proyecto y main.tf

#### 17. Generar el par de claves SSH

El comando `ssh-keygen` de la grabación genera `id_rsa` e `id_rsa.pub` para esta máquina. Solo la clave pública se incorpora al proyecto. Si ya existe una clave, usa otra ruta.

```bash
ssh-keygen -t rsa -b 4096 -f ~/.ssh/id_rsa -C "terraform-os3vm" -N ""
```

![Generar el par de claves SSH](terraform/images/generate-the-ssh-key-pair.png)

#### 18. Crear el directorio de trabajo de OS3vm

Comprueba la clave pública con `ls -l`, crea `~/terraform/os3vm` y entra en él. Copia `/home/holi/.ssh/id_rsa.pub` a ese directorio. El `ls` final muestra el archivo público.

```bash
ls -l /home/holi/.ssh/id_rsa.pub
mkdir -p ~/terraform/os3vm
cd ~/terraform/os3vm
cp /home/holi/.ssh/id_rsa.pub .
ls
```

![Crear el directorio de trabajo de OS3vm](terraform/images/create-a-working-directory-for-os3vm.png)

#### 19. Abrir main.tf en nano

En el nuevo directorio, ejecuta `sudo nano main.tf`. Las rutas relativas a `path.module` apuntan a este proyecto.

![Abrir main.tf en nano](terraform/images/open-main-tf-in-nano.png)

#### 20. Declarar el proveedor y la variable del token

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

![Declarar el proveedor y la variable del token](terraform/images/declare-the-provider-and-token-variable.png)

#### 21. Registrar la clave pública en DigitalOcean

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

![Registrar la clave pública en DigitalOcean](terraform/images/register-the-public-key-with-digitalocean.png)

#### 22. Definir el Droplet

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

![Definir el Droplet](terraform/images/define-the-droplet.png)

#### 23. Definir la dirección asignada como salida

Nombra la salida `droplet_ip` y referencia `digitalocean_droplet.os3vm.ipv4_address`. Más adelante el comando SSH lee directamente esa salida.

```hcl
output "droplet_ip" {
  value = digitalocean_droplet.os3vm.ipv4_address
}
```

![Definir la dirección asignada como salida](terraform/images/expose-the-assigned-address-as-an-output.png)

### Instalación del proveedor y plan de ejecución

#### 24. Inicializar el directorio

`terraform init` inicializa el backend, busca versiones compatibles del proveedor e inicia la instalación de `digitalocean/digitalocean v2.62.0`.

![Inicializar el directorio](terraform/images/initialize-the-directory.png)

#### 25. Verificar el archivo de bloqueo del proveedor

La inicialización registra la versión elegida en `.terraform.lock.hcl`. A continuación, Terraform confirma que el proceso terminó correctamente.

![Verificar el archivo de bloqueo del proveedor](terraform/images/check-the-provider-lock-file.png)

#### 26. Generar el plan e identificar el dato pendiente

`terraform plan` pide `var.do_token`. Terraform no carga automáticamente un archivo de variables guardado en el directorio personal cuando se ejecuta desde esta carpeta.

![Generar el plan e identificar el dato pendiente](terraform/images/run-the-plan-and-identify-the-missing-input.png)

#### 27. Revisar los atributos previstos del Droplet

El símbolo `+` identifica un recurso nuevo. Terraform ya conoce la imagen, pero la dirección asignada y otros datos aparecen como `known after apply`.

![Revisar los atributos previstos del Droplet](terraform/images/read-the-planned-droplet-attributes.png)

#### 28. Comprobar el segundo recurso

El plan enumera `OS3vm` en `nyc1` y un segundo recurso, `digitalocean_ssh_key.ansible_controller`, para la clave pública.

![Comprobar el segundo recurso](terraform/images/check-the-second-resource.png)

#### 29. Verificar el recuento de recursos

El plan indica `2 to add, 0 to change, 0 to destroy`. La dirección de salida aún está pendiente.

![Verificar el recuento de recursos](terraform/images/check-the-resource-count.png)

### Aprobación, interrupción y creación de recursos

#### 30. Iniciar la aplicación interactiva

La primera ejecución usa `terraform apply`. Vuelve a pedir la variable porque se trata de una invocación nueva.

![Iniciar la aplicación interactiva](terraform/images/start-an-interactive-apply.png)

#### 31. Revisar la solicitud de aprobación

Terraform vuelve a presentar el plan y solicita autorización para ejecutar los cambios. El indicador acepta `yes` como confirmación explícita.

![Revisar la solicitud de aprobación](terraform/images/inspect-the-approval-prompt.png)

#### 32. Interpretar la aprobación interrumpida

La sesión recibe `^C` en la confirmación. Terraform detiene el proceso y muestra `Error: error asking for approval: interrupted`.

![Interpretar la aprobación interrumpida](terraform/images/read-the-interrupted-approval-error.png)

#### 33. Identificar el reintento con aprobación automática

El reintento grabado usa `terraform apply -auto-approve`. Omite la confirmación y puede crear recursos con coste. Revisa primero el plan.

![Identificar el reintento con aprobación automática](terraform/images/identify-the-retry-with-automatic-approval.png)

[Abrir la captura a tamaño completo](terraform/images/identify-the-retry-with-automatic-approval.png)

#### 34. Observar la creación de la clave antes de la VM

El primer mensaje de creación corresponde a `digitalocean_ssh_key.ansible_controller`. La definición del Droplet depende de la huella de esa clave.

![Observar la creación de la clave antes de la VM](terraform/images/observe-the-key-being-created-first.png)

#### 35. Confirmar que se crearon ambos recursos

La clave SSH se crea primero. Tras tres avisos de progreso, el Droplet termina en 34 segundos. El recuento final es `2 added, 0 changed, 0 destroyed`.

![Confirmar que se crearon ambos recursos](terraform/images/verify-that-both-resources-completed.png)

### Dos Droplets con el mismo nombre

#### 36. Consultar el tamaño de la máquina creada

El proyecto de DigitalOcean muestra dos Droplets. La fila desplegada de `OS3vm` indica Ubuntu 22.04 LTS, una vCPU, 1 GB de memoria y 25 GB de disco.

![Consultar el tamaño de la máquina creada](terraform/images/read-the-provisioned-machine-size.png)

#### 37. Distinguir las dos entradas de OS3vm

Las dos filas comparten el nombre `OS3vm`. Compara el identificador y la dirección asignada antes de actuar sobre máquinas con el mismo nombre.

![Distinguir las dos entradas de OS3vm](terraform/images/distinguish-the-two-os3vm-entries.png)

#### 38. Revisar la pantalla de eliminación del Droplet seleccionado

En la grabación se abre **Destroy** desde el panel de DigitalOcean. Esta acción manual se realiza fuera de Terraform y puede desincronizar el estado guardado.

![Revisar la pantalla de eliminación del Droplet seleccionado](terraform/images/inspect-the-selected-droplet-s-removal-screen.png)

#### 39. Revisar la acción irreversible de la grabación

La confirmación muestra `OS3vm` y advierte de la pérdida de los datos del Droplet. El nombre por sí solo no permite distinguir las dos instancias.

![Revisar la acción irreversible de la grabación](terraform/images/review-the-irreversible-action-shown-in-the-recording.png)

#### 40. Contar las instancias restantes

Tras la acción manual, el proyecto muestra un único Droplet llamado `OS3vm`. La siguiente prueba comprueba qué máquina responde a través de la salida de Terraform.

![Contar las instancias restantes](terraform/images/count-the-remaining-instances.png)

### Consola web y acceso SSH

#### 41. Localizar el acceso del Droplet

La página del Droplet se abre en **Graphs**. Selecciona **Access** para consultar las opciones de consola web.

![Localizar el acceso del Droplet](terraform/images/locate-access-on-the-droplet.png)

#### 42. Identificar el control de la consola web

El panel **Droplet Console** indica `root` como usuario y ofrece **Launch Droplet Console**. Este es el panel utilizado para la sesión del navegador.

![Identificar el control de la consola web](terraform/images/identify-the-console-launch-control.png)

#### 43. Esperar a la consola web

El navegador muestra `Waiting for console` mientras establece la sesión. La consola queda disponible más adelante en la grabación.

![Esperar a la consola web](terraform/images/wait-for-the-browser-console.png)

#### 44. Consultar la salida de Terraform

Terraform asigna la dirección a `droplet_ip`. La dirección se oculta porque corresponde a la asignación original.

![Consultar la salida de Terraform](terraform/images/read-the-terraform-output.png)

#### 45. Conectarse mediante el valor de salida

La consola ejecuta `ssh root@$(terraform output -raw droplet_ip)`. La bienvenida remota identifica Ubuntu `22.04.4 LTS`.

![Conectarse mediante el valor de salida](terraform/images/connect-using-the-output-value.png)

#### 46. Leer la primera confirmación del servidor

El cliente SSH solicita confirmar el servidor nuevo. Tras la confirmación registra la clave de host ED25519. En un servidor nuevo, verifica la huella por un canal independiente antes de aceptarla.

![Leer la primera confirmación del servidor](terraform/images/read-the-first-host-confirmation.png)

#### 47. Confirmar el indicador remoto de la consola web

La consola web ya muestra `root@OS3vm`. El nombre de equipo coincide con el de la sesión SSH.

![Confirmar el indicador remoto de la consola web](terraform/images/confirm-the-remote-prompt-in-the-web-console.png)

#### 48. Volver al directorio de Terraform

Tras `logout`, la consola local vuelve a `~/terraform/os3vm`. Cerrar SSH deja la máquina remota en ejecución.

![Volver al directorio de Terraform](terraform/images/return-to-the-terraform-directory.png)

### Comprobaciones de archivos en el servidor remoto

#### 49. Interrumpir cat cuando no se indica archivo

En la siguiente sesión remota, `cat` espera datos por la entrada estándar. `Ctrl+C` devuelve el control a la consola.

![Interrumpir cat cuando no se indica archivo](terraform/images/interrupt-cat-when-no-file-is-supplied.png)

#### 50. Enumerar los archivos remotos

`ls` muestra `jj` y `snap`. Esta comprobación se realiza en `OS3vm`.

![Enumerar los archivos remotos](terraform/images/list-the-remote-files.png)

#### 51. Consultar el archivo de prueba en nano

El editor abre `jj`. El asterisco en nano indica una modificación aún sin guardar.

![Consultar el archivo de prueba en nano](terraform/images/inspect-the-test-file-with-nano.png)

#### 52. Volver a la consola remota

El historial muestra `sudo nano jj` seguido del indicador `root@OS3vm`. La grabación no muestra una operación final de eliminación con Terraform.

![Volver a la consola remota](terraform/images/return-to-the-remote-shell.png)

[Video](https://youtu.be/xD0Umh3cSxg) · [Variante con el ZIP de Terraform 1.9.8](terraform/commands.es.txt)

## Nodo de control e inventario de Ansible

### Paquetes del controlador y Python

#### 1. Actualizar los paquetes del controlador

En la sesión de Ubuntu del controlador, actualiza el índice de paquetes. La terminal enumera los repositorios de Noble y sus canales de actualización.

```bash
sudo apt update && sudo apt upgrade -y
```

![Actualizar los paquetes del controlador](ansible/images/refresh-the-controller-packages.png)

#### 2. Leer el resultado de la actualización gradual

Hay siete paquetes con actualizaciones disponibles. APT las aplaza por el despliegue gradual. Después comprueba Ansible y pip.

![Leer el resultado de la actualización gradual](ansible/images/read-the-phased-upgrade-result.png)

#### 3. Comprobar el paquete de Ansible y sus dependencias

El paquete `ansible` de Ubuntu ya está actualizado. APT enumera nueve paquetes que se instalarán, entre ellos `python3-pip` y sus dependencias.

```bash
sudo apt install -y ansible python3-pip
```

![Comprobar el paquete de Ansible y sus dependencias](ansible/images/check-the-ansible-package-and-dependencies.png)

#### 4. Confirmar la instalación de pip

El registro indica `Setting up python3-pip`. La comprobación del kernel también confirma que la versión en uso está actualizada.

![Confirmar la instalación de pip](ansible/images/confirm-pip-setup.png)

#### 5. Reconocer el error de Python administrado

El intento de instalar `pywinrm` con `pip3` se detiene con `externally-managed-environment`. El gestor de paquetes de Ubuntu administra el Python del sistema.

![Reconocer el error de Python administrado](ansible/images/recognize-the-managed-python-error.png)

#### 6. Consultar la alternativa del entorno virtual

El mensaje explica cómo aislar paquetes ajenos a la distribución en un entorno virtual. En este equipo Ubuntu ya ofrece un paquete de WinRM.

![Consultar la alternativa del entorno virtual](ansible/images/read-the-virtual-environment-alternative.png)

#### 7. Usar el paquete de WinRM de Ubuntu

APT confirma que `python3-winrm` está instalado en la versión `0.4.3-2` y lo marca como instalado manualmente.

```bash
sudo apt install -y python3-winrm
```

![Usar el paquete de WinRM de Ubuntu](ansible/images/use-the-ubuntu-winrm-package.png)

#### 8. Interpretar el atributo de versión ausente

La importación funciona. Consultar `winrm.__version__` provoca `AttributeError` porque el módulo carece de ese atributo. La salida anterior de APT ya muestra la versión instalada.

```bash
python3 -c "import winrm; print(winrm.__version__)"
```

![Interpretar el atributo de versión ausente](ansible/images/interpret-the-missing-version-attribute.png)

### Identidad SSH y versión de Ansible

#### 9. Identificar la ruta de la clave SSH

La herramienta de claves SSH apunta a `~/.ssh/id_rsa`. El aviso siguiente es importante porque en este controlador ya existe una clave en esa ruta.

![Identificar la ruta de la clave SSH](ansible/images/identify-the-existing-key-path.png)

#### 10. Conservar la clave SSH original

Ante la pregunta `Overwrite (y/n)?`, se respondió `n`. Así se conserva la identidad existente.

![Conservar la clave SSH original](ansible/images/keep-the-original-ssh-key.png)

#### 11. Comprobar el entorno de Ansible

La terminal muestra `ansible [core 2.16.3]` y Python 3.12.3. La versión del paquete de Ubuntu y la del motor de Ansible identifican componentes diferentes.

```bash
ansible --version
```

![Comprobar el entorno de Ansible](ansible/images/check-the-ansible-runtime.png)

#### 12. Reconocer la errata en clear

La terminal no encuentra `cleazr` y sugiere `clear`. Corrige la escritura para limpiar la pantalla.

![Reconocer la errata en clear](ansible/images/recognize-the-clear-typo.png)

### Acceso por SSH y actualización de Ubuntu

#### 13. Detectar un destino SSH vacío

Hay un espacio después de `root@`. SSH interpreta el primer argumento como un destino vacío y falla antes de autenticar. El usuario y el destino deben quedar unidos como `usuario@equipo`.

![Detectar un destino SSH vacío](ansible/images/diagnose-an-empty-ssh-hostname.png)

#### 14. Reintentar la conexión al controlador local

La sesión de PowerShell apunta a `holi@10.0.0.201`. SSH responde `Permission denied, please try again` y vuelve a solicitar las credenciales.

```powershell
ssh holi@10.0.0.201
```

![Reintentar la conexión al controlador local](ansible/images/retry-the-local-controller-login.png)

#### 15. Verificar la dirección al iniciar sesión

Tras la autenticación, el mensaje de Ubuntu identifica la interfaz `enp0s3` y la dirección IPv4 local `10.0.0.201`.

![Verificar la dirección al iniciar sesión](ansible/images/verify-the-address-after-login.png)

#### 16. Abrir la sesión remota de Ubuntu

El destino corregido de SSH forma un solo argumento. El servidor remoto responde con Ubuntu 22.04.5 LTS y el kernel `5.15.0-113-generic`.

```bash
ssh root@<IP_DEL_SERVIDOR>
```

![Abrir la sesión remota de Ubuntu](ansible/images/open-the-remote-ubuntu-session.png)

#### 17. Seguir el desempaquetado

En la máquina remota ya se están desempaquetando paquetes. La barra de progreso permite distinguir este proceso de las actualizaciones aplazadas del controlador.

![Seguir el desempaquetado](ansible/images/follow-package-unpacking.png)

#### 18. Identificar los paquetes del nuevo kernel

El gestor desempaqueta las cabeceras y los módulos de `5.15.0-151`. La versión en ejecución cambiará cuando el sistema arranque con ese kernel.

![Identificar los paquetes del nuevo kernel](ansible/images/identify-the-new-kernel-packages.png)

#### 19. Interpretar el aviso de directorio de dpkg

`dpkg` no puede eliminar un directorio de configuración del servicio porque contiene archivos. El proceso continúa con los paquetes siguientes.

![Interpretar el aviso de directorio de dpkg](ansible/images/read-the-dpkg-directory-warning.png)

### Configuración de OpenSSH y actualización del kernel

#### 20. Revisar la configuración local de sshd

OpenSSH detecta cambios locales en `/etc/ssh/sshd_config`. Al principio, el cuadro resalta la opción de conservar el archivo instalado.

![Revisar la configuración local de sshd](ansible/images/review-the-local-sshd-configuration.png)

#### 21. Localizar las opciones de comparación

Usa las flechas para revisar las opciones de comparación. Antes de sustituir los ajustes de SSH, comprueba las reglas locales necesarias para volver a entrar y conserva la sesión actual abierta.

![Localizar las opciones de comparación](ansible/images/locate-the-comparison-options.png)

#### 22. Identificar la versión de OpenSSH seleccionada

La selección vuelve a la versión del mantenedor del paquete. El registro siguiente confirma lo que ocurrió con el archivo.

![Identificar la versión de OpenSSH seleccionada](ansible/images/identify-the-selected-openssh-version.png)

#### 23. Distinguir el aviso EFI del cambio de SSH

GRUB advierte que no puede guardar variables EFI. El instalador termina y OpenSSH informa que sustituyó `sshd_config`. Ante un aviso de arranque conviene verificar el acceso por consola antes de reiniciar a distancia.

![Distinguir el aviso EFI del cambio de SSH](ansible/images/separate-the-efi-warning-from-the-ssh-change.png)

#### 24. Confirmar la cuenta de Linux administrada

La entrada de `ansible` muestra UID y GID 1000, directorio personal `/home/ansible` e intérprete `/bin/bash`.

![Confirmar la cuenta de Linux administrada](ansible/images/confirm-the-managed-linux-user.png)

#### 25. Comprobar los enlaces del kernel

Durante la configuración, el instalador actualiza los enlaces `vmlinuz` e `initrd.img` a la versión `5.15.0-151-generic`.

![Comprobar los enlaces del kernel](ansible/images/check-the-kernel-links.png)

#### 26. Leer el resultado de la detección de GRUB

GRUB detecta ambas imágenes de Linux. El aviso de `os-prober` se refiere a la detección de otros sistemas arrancables. La generación termina con `done`.

![Leer el resultado de la detección de GRUB](ansible/images/read-the-grub-detection-results.png)

#### 27. Comprobar el resumen de reinicios

La actualización enumera los servicios reiniciados y devuelve el control al indicador `root@OS3vm`.

![Comprobar el resumen de reinicios](ansible/images/check-the-restart-summary.png)

### Acceso de la cuenta administrada mediante clave pública

#### 28. Reconocer texto descriptivo pegado en PowerShell

PowerShell interpreta la primera palabra de una nota como una orden. `CommandNotFoundException` señala `Crea`. En la terminal se introducen únicamente las líneas de comandos.

![Reconocer texto descriptivo pegado en PowerShell](ansible/images/recognize-prose-pasted-into-powershell.png)

#### 29. Seleccionar la clave pública para el cliente Linux

Desde el controlador, `ssh-copy-id` apunta a la cuenta `ansible`. El archivo de origen termina en `.pub`. La clave privada permanece en el controlador.

```bash
ssh-copy-id -i ~/.ssh/id_rsa.pub ansible@<IP_CLIENTE_LINUX>
```

![Seleccionar la clave pública para el cliente Linux](ansible/images/select-the-public-key-for-the-linux-client.png)

#### 30. Interpretar el aviso de clave duplicada

La cuenta remota ya contiene esta clave pública. `ssh-copy-id` la omite y vuelve al indicador sin añadir una segunda copia.

![Interpretar el aviso de clave duplicada](ansible/images/read-the-duplicate-key-warning.png)

#### 31. Identificar el cambio en el cortafuegos

La consola indica que UFW se detuvo y quedó deshabilitado al arrancar. El cambio afecta a todos los servicios. En una instalación permanente conviene limitar SSH al controlador y mantener activo el filtrado.

![Identificar el cambio en el cortafuegos](ansible/images/identify-the-firewall-change.png)

#### 32. Comprobar la autenticación SSH por clave pública

La sesión detallada indica `Authenticated` mediante `publickey` en el puerto 22. Así se comprueba la clave que ya estaba en el servidor.

![Comprobar la autenticación SSH por clave pública](ansible/images/check-ssh-public-key-authentication.png)

#### 33. Verificar el indicador de la cuenta remota

El indicador remoto ahora muestra `ansible@OS3vm`. Los mensajes de depuración que lo rodean pertenecen al cliente SSH.

![Verificar el indicador de la cuenta remota](ansible/images/verify-the-remote-account-prompt.png)

#### 34. Revisar el cierre de sesión

Al salir de la sesión, SSH imprime los últimos mensajes del canal y devuelve el control a la terminal local.

![Revisar el cierre de sesión](ansible/images/review-the-session-close.png)

#### 35. Identificar el marcador del equipo

El ejemplo pegado aún contiene `<IP_CLIENT_LINUX>`. Sustituye el marcador completo por la dirección real del inventario antes de conectar.

![Identificar el marcador del equipo](ansible/images/identify-the-host-placeholder.png)

#### 36. Conectar con la cuenta de automatización

La siguiente conexión usa directamente `ssh ansible@…`. La máquina remota acepta la clave existente.

```bash
ssh ansible@<IP_CLIENTE_LINUX>
```

![Conectar con la cuenta de automatización](ansible/images/connect-as-the-automation-account.png)

#### 37. Confirmar el saludo de Ubuntu

El mensaje de bienvenida de Ubuntu confirma que SSH abre otra sesión después del cambio de configuración.

![Confirmar el saludo de Ubuntu](ansible/images/confirm-the-ubuntu-greeting.png)

### Ubicación de las características de Windows

#### 38. Localizar la búsqueda de Configuración

En la máquina Windows, abre Configuración y localiza el buscador que aparece encima de las categorías.

![Localizar la búsqueda de Configuración](ansible/images/find-windows-settings-search.png)

#### 39. Buscar la configuración de aplicaciones

Escribe el inicio de «Aplicaciones». La pantalla siguiente muestra dónde aparece esa categoría en la lista.

![Buscar la configuración de aplicaciones](ansible/images/search-for-the-app-settings.png)

#### 40. Seleccionar Aplicaciones

Entra en la categoría que agrupa las aplicaciones instaladas, las predeterminadas y las características opcionales.

![Seleccionar Aplicaciones](ansible/images/select-apps.png)

#### 41. Reconocer la pantalla de aplicaciones predeterminadas

Windows muestra las aplicaciones predeterminadas. Pulsa **Aplicaciones y características** en el panel izquierdo para consultar el software instalado.

![Reconocer la pantalla de aplicaciones predeterminadas](ansible/images/identify-the-default-apps-page.png)

#### 42. Localizar las características opcionales

En esta versión de Windows, **Características opcionales** aparece por encima del filtro de aplicaciones instaladas. Un aviso indica que la organización administra algunos ajustes.

![Localizar las características opcionales](ansible/images/locate-optional-features.png)

#### 43. Abrir el enlace al Panel de control

Desplázate hasta las opciones de configuración relacionadas y abre **Programas y características**.

![Abrir el enlace al Panel de control](ansible/images/follow-the-control-panel-link.png)

#### 44. Revisar los programas instalados

El Panel de control enumera los programas instalados. Las características de Windows como OpenSSH también tienen una consulta de estado específica en PowerShell.

![Revisar los programas instalados](ansible/images/review-installed-desktop-software.png)

#### 45. Comprobar el resultado de la búsqueda de OpenSSH

El filtro de aplicaciones no encuentra coincidencias para `openss`. Para determinar qué componente falta, consulta directamente las características de Windows.

![Comprobar el resultado de la búsqueda de OpenSSH](ansible/images/check-the-openssh-search-result.png)

### Consola administrativa y ajustes de teclado

#### 46. Abrir el menú administrativo de Windows

Usa Win+X para localizar **Windows PowerShell (Administrador)**.

![Abrir el menú administrativo de Windows](ansible/images/open-the-windows-administrative-menu.png)

#### 47. Confirmar la consola elevada

La barra de título identifica la sesión de administrador. PowerShell se abre en `C:\Windows\system32`.

![Confirmar la consola elevada](ansible/images/confirm-the-elevated-shell.png)

#### 48. Localizar las opciones de teclado

La búsqueda de Windows muestra el teclado en pantalla y enlaces a los ajustes de idioma y teclado.

![Localizar las opciones de teclado](ansible/images/locate-the-keyboard-options.png)

#### 49. Abrir el selector de idioma

En Idioma, elige la opción de agregar un idioma. Windows muestra una lista con buscador.

![Abrir el selector de idioma](ansible/images/open-the-language-selector.png)

#### 50. Seleccionar Inglés (Estados Unidos)

Selecciona la entrada de inglés de Estados Unidos y pasa a sus componentes opcionales.

![Seleccionar Inglés (Estados Unidos)](ansible/images/select-english-united-states.png)

#### 51. Revisar las características de idioma

La casilla del paquete de idioma está marcada. La opción para usarlo como idioma de visualización de Windows queda desmarcada.

![Revisar las características de idioma](ansible/images/review-language-features.png)

#### 52. Confirmar los idiomas preferidos

En la lista de idiomas preferidos ya aparecen español e inglés de Estados Unidos. Vuelve a la consola de administrador.

![Confirmar los idiomas preferidos](ansible/images/confirm-the-preferred-languages.png)

### Diagnóstico de la ausencia del servicio sshd

#### 53. Comparar el estado del cliente y del servidor OpenSSH

La consulta indica `Installed` para el cliente y `NotPresent` para el servidor. El cliente inicia conexiones SSH salientes. El servidor recibe las entrantes.

```powershell
Get-WindowsCapability -Online | Where-Object Name -Like 'OpenSSH*'
```

![Comparar el estado del cliente y del servidor OpenSSH](ansible/images/compare-openssh-client-and-server-state.png)

#### 54. Solicitar la característica del servidor

El comando de instalación devuelve `Online: True` y `RestartNeeded: False`. El siguiente paso comprueba el servicio por separado.

```powershell
Add-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0
```

![Solicitar la característica del servidor](ansible/images/request-the-server-capability.png)

#### 55. Comprobar si existe sshd

`Get-Service` no encuentra un servicio llamado `sshd`. La respuesta anterior de instalación no confirmaba que el servicio estuviera disponible.

```powershell
Get-Service sshd
```

![Comprobar si existe sshd](ansible/images/check-whether-sshd-exists.png)

#### 56. Interpretar el fallo al iniciar sshd

La solicitud de inicio falla con `NoServiceFoundForGivenName`. En ese momento no hay un servicio registrado con ese nombre.

```powershell
Start-Service sshd
```

![Interpretar el fallo al iniciar sshd](ansible/images/read-the-failed-sshd-startup.png)

#### 57. Comparar los dos nombres de servicio

Probar `ssh` y volver a intentar `sshd` produce el mismo error. El ejecutable para conexiones salientes y el servicio del servidor tienen funciones distintas.

![Comparar los dos nombres de servicio](ansible/images/compare-both-service-names.png)

#### 58. Buscar el script de instalación del servicio

La búsqueda de PowerShell recorre System32 para localizar un archivo llamado `install-sshd.ps1`.

```powershell
Get-ChildItem -Path 'C:\Windows\System32' -Filter install-sshd.ps1 -Recurse
```

![Buscar el script de instalación del servicio](ansible/images/look-for-the-service-installation-script.png)

#### 59. Identificar la ruta con acceso denegado

La búsqueda recursiva encuentra el directorio protegido `LogFiles\WMI\RtBackup`. La denegación de acceso corresponde a esa carpeta y deja incompleta la búsqueda.

![Identificar la ruta con acceso denegado](ansible/images/identify-the-access-denied-path.png)

### Instalador histórico de OpenSSH que aparece en el video

#### 60. Reconocer el instalador histórico

La grabación pasa a un instalador independiente de OpenSSH para Windows 3.8.1p1-1. Esta versión obsoleta se muestra como contexto. Para un sistema actual, consulta la [instalación de OpenSSH compatible con Windows](https://learn.microsoft.com/es-es/windows-server/administration/openssh/openssh_install_firstuse).

![Reconocer el instalador histórico](ansible/images/recognize-the-historical-setup-wizard.png)

#### 61. Identificar la licencia del instalador antiguo

La pantalla de licencia corresponde al instalador independiente. Las características opcionales de Windows siguen otro proceso.

![Identificar la licencia del instalador antiguo](ansible/images/identify-the-legacy-license-page.png)

#### 62. Comprobar los componentes seleccionados

El asistente enumera herramientas compartidas, cliente, servidor y accesos directos del menú Inicio.

![Comprobar los componentes seleccionados](ansible/images/check-which-installer-components-are-selected.png)

#### 63. Identificar el directorio de destino antiguo

El destino está en `Program Files (x86)`. Esa ubicación explica la ruta que se ve después en el Explorador.

![Identificar el directorio de destino antiguo](ansible/images/identify-the-legacy-destination.png)

#### 64. Comprobar la carpeta de accesos directos

La pantalla siguiente indica la carpeta de OpenSSH para Windows en el menú Inicio.

![Comprobar la carpeta de accesos directos](ansible/images/check-the-shortcut-folder.png)

#### 65. Seguir el progreso de la instalación

El cuadro de progreso muestra la generación de claves de equipo. En la imagen se ve la operación y el nombre del archivo de destino.

![Seguir el progreso de la instalación](ansible/images/follow-the-installer-progress.png)

#### 66. Leer la advertencia sobre cuentas del instalador antiguo

El instalador advierte que su propio archivo de cuentas requiere configuración. El aviso corresponde al paquete histórico.

![Leer la advertencia sobre cuentas del instalador antiguo](ansible/images/read-the-legacy-account-warning.png)

#### 67. Distinguir el fin de la instalación de la prueba del servicio

El asistente llega a **Finish**. Para verificar el servidor de forma independiente aún haría falta una conexión SSH entrante.

![Distinguir el fin de la instalación de la prueba del servicio](ansible/images/distinguish-setup-completion-from-a-service-test.png)

#### 68. Abrir el disco del sistema Windows

Desde **Este equipo**, localiza la unidad del sistema `C:`.

![Abrir el disco del sistema Windows](ansible/images/open-the-windows-system-drive.png)

#### 69. Localizar el directorio de configuración de OpenSSH

En la instalación antigua de OpenSSH, selecciona `etc` junto a `bin` y `docs`.

![Localizar el directorio de configuración de OpenSSH](ansible/images/locate-the-openssh-configuration-directory.png)

#### 70. Comparar ssh_config y sshd_config

El directorio muestra `ssh_config` para el cliente y `sshd_config` para el servidor. Para distinguirlos basta con los nombres de archivo.

![Comparar ssh_config y sshd_config](ansible/images/compare-ssh-config-and-sshd-config.png)

### Conexión SSH desde Windows hacia Ubuntu

#### 71. Revisar la identidad del equipo Linux

Desde Windows, SSH inicia una conexión hacia `10.0.0.201`. Verifica la huella del servidor por un canal de confianza antes de aceptarla. Después se solicitan las credenciales.

![Revisar la identidad del equipo Linux](ansible/images/review-the-linux-host-identity.png)

#### 72. Identificar el inicio de sesión interrumpido

El primer intento vuelve al indicador de PowerShell. Las entradas `^C` indican interrupciones antes de la siguiente conexión.

![Identificar el inicio de sesión interrumpido](ansible/images/identify-the-interrupted-login.png)

#### 73. Reintentar SSH desde PowerShell

Ejecuta de nuevo el cliente con la cuenta `holi` del controlador y su dirección privada.

```powershell
ssh holi@10.0.0.201
```

![Reintentar SSH desde PowerShell](ansible/images/retry-ssh-from-powershell.png)

#### 74. Comprobar la versión del controlador

El mensaje remoto muestra Ubuntu 24.04.3 LTS. Esta sesión comprueba el cliente SSH de Windows y el servidor SSH de Linux.

![Comprobar la versión del controlador](ansible/images/verify-the-controller-release.png)

#### 75. Localizar la clave pública del controlador

La terminal Linux consulta el archivo con extensión `.pub`. La captura termina en el comando para preservar el contenido de la clave.

```bash
cat ~/.ssh/id_rsa.pub
```

![Localizar la clave pública del controlador](ansible/images/locate-the-controller-public-key.png)

### Cuenta local y directorio SSH de Windows

#### 76. Crear la cuenta de automatización de Windows

De nuevo en PowerShell, Windows confirma la creación de la cuenta local `ansible`. Usa la solicitud interactiva para evitar que la contraseña quede escrita en la línea de comandos.

```powershell
net user ansible * /add
```

![Crear la cuenta de automatización de Windows](ansible/images/create-the-windows-automation-account.png)

#### 77. Verificar el cambio de grupo local

El laboratorio incorpora la cuenta al grupo local Administradores y Windows confirma el cambio. En un entorno permanente concede únicamente los permisos que necesitan las tareas.

```powershell
net localgroup Administradores ansible /add
```

![Verificar el cambio de grupo local](ansible/images/check-the-local-group-change.png)

#### 78. Detectar la ruta relativa en PowerShell

El comando empieza con `C\Users` y omite los dos puntos después de `C`. PowerShell crea `.ssh` bajo `C:\Windows\system32\C\Users\ansible`. Revisa el directorio principal que muestra la salida.

![Detectar la ruta relativa en PowerShell](ansible/images/spot-the-relative-path-in-powershell.png)

#### 79. Comparar la ruta absoluta en el Bloc de notas

El comando del Bloc de notas usa `C:\Users\ansible\.ssh\authorized_keys`. Esta ruta es distinta de la carpeta que se acaba de crear.

```powershell
notepad C:\Users\ansible\.ssh\authorized_keys
```

![Comparar la ruta absoluta en el Bloc de notas](ansible/images/compare-the-absolute-path-in-notepad.png)

#### 80. Leer el error de ruta

Windows indica que no encuentra la ruta especificada. Comprueba la carpeta superior antes de crear el archivo de claves autorizadas.

![Leer el error de ruta](ansible/images/read-the-path-error.png)

#### 81. Localizar la carpeta C inesperada

El cuadro Guardar como se encuentra en `System32`. En la lista aparece una carpeta llamada `C`, coherente con la ruta relativa anterior.

![Localizar la carpeta C inesperada](ansible/images/locate-the-unexpected-c-directory.png)

#### 82. Examinar la carpeta de programas

La instalación de OpenSSH está en Archivos de programa. La ubicación de las claves de usuario depende de la cuenta y de la configuración del servidor.

![Examinar la carpeta de programas](ansible/images/inspect-the-program-folder.png)

#### 83. Reconocer la ruta incorrecta repetida

El siguiente comando todavía omite los dos puntos de la unidad. Para indicar una ruta absoluta en Windows, el prefijo debe ser `C:\`.

![Reconocer la ruta incorrecta repetida](ansible/images/catch-the-repeated-directory-typo.png)

#### 84. Comprobar los perfiles reales de Windows

En Usuarios solo se ven el perfil público y el de la sesión de escritorio. La grabación pasa a WinRM para administrar Windows.

![Comprobar los perfiles reales de Windows](ansible/images/check-the-actual-windows-profiles.png)

### WinRM, estado del cortafuegos y comprobaciones locales

#### 85. Preparar la configuración de WinRM

El controlador contiene los comandos en `cdf.txt`. El destino es la terminal de Windows. La grabación usa HTTP en un laboratorio aislado. En producción utiliza un transporte protegido como HTTPS con validación de certificado.

![Preparar la configuración de WinRM](ansible/images/prepare-the-winrm-configuration.png)

#### 86. Iniciar la configuración de WinRM en Windows

Tras salir de SSH, vuelve a PowerShell con privilegios de administrador e inicializa el servicio WinRM.

```powershell
winrm quickconfig -q
```

![Iniciar la configuración de WinRM en Windows](ansible/images/start-winrm-configuration-in-windows.png)

#### 87. Comprobar el inicio del servicio

La salida indica el inicio automático retrasado y confirma que se inició el servicio WinRM.

![Comprobar el inicio del servicio](ansible/images/check-service-startup.png)

#### 88. Distinguir el resultado del cortafuegos de los errores de sintaxis

La excepción del cortafuegos quedó habilitada. Dos operaciones posteriores devuelven `Invalid use of command line`. El inicio correcto del servicio no verifica esos ajustes.

![Distinguir el resultado del cortafuegos de los errores de sintaxis](ansible/images/separate-the-firewall-result-from-command-errors.png)

#### 89. Comprobar la regla de entrada

La regla `WinRM HTTP` está habilitada y acepta tráfico de entrada. Su perfil es `Any`. En una red administrada limita el acceso a los controladores autorizados.

![Comprobar la regla de entrada](ansible/images/check-the-inbound-rule.png)

#### 90. Identificar la cuenta y la pertenencia existentes

Windows indica que la cuenta ya existe. El error de sistema 1378 confirma por separado que la cuenta ya pertenece al grupo indicado.

![Identificar la cuenta y la pertenencia existentes](ansible/images/identify-the-existing-account-and-membership.png)

#### 91. Seguir el reinicio de WinRM

Los avisos repetidos indican que PowerShell espera a que se detenga Administración remota de Windows. Espera a que termine antes de consultar el estado del servicio.

![Seguir el reinicio de WinRM](ansible/images/follow-the-winrm-restart.png)

#### 92. Leer el error de regla de cortafuegos duplicada

El segundo intento de crear la regla devuelve el error 183 de Windows. La salida anterior ya mostraba esa regla en el almacén de directivas.

![Leer el error de regla de cortafuegos duplicada](ansible/images/read-the-duplicate-firewall-rule-error.png)

#### 93. Verificar que WinRM está en ejecución

`Get-Service WinRM` devuelve `Running`. Esta comprobación consulta el servicio local de Windows.

```powershell
Get-Service WinRM
```

![Verificar que WinRM está en ejecución](ansible/images/verify-that-winrm-is-running.png)

#### 94. Consultar el servicio WS-Management local

`Test-WSMan localhost` devuelve el proveedor Microsoft y la versión 3.0 de la pila. Falta comprobar desde Ubuntu la conexión de Ansible.

```powershell
Test-WSMan localhost
```

![Consultar el servicio WS-Management local](ansible/images/query-the-local-ws-management-endpoint.png)

### Creación del inventario en el directorio correcto

#### 95. Volver a comprobar las dependencias del controlador

De vuelta en Linux, APT informa que tanto `ansible` como `python3-winrm` ya están instalados.

```bash
sudo apt install -y ansible python3-winrm
```

![Volver a comprobar las dependencias del controlador](ansible/images/recheck-the-controller-dependencies.png)

#### 96. Leer el aviso de directorio inexistente en Nano

Al abrir `/etc/ansible/hosts`, Nano indica que todavía no existe el directorio superior `/etc/ansible`.

![Leer el aviso de directorio inexistente en Nano](ansible/images/read-the-missing-directory-message-in-nano.png)

#### 97. Reconocer el error de permisos del directorio

Crear un directorio bajo `/etc` sin permisos administrativos da `Permission denied`. El siguiente intento usa `sudo`, pero incluye el nombre del archivo en la ruta del directorio.

![Reconocer el error de permisos del directorio](ansible/images/recognize-the-directory-permission-error.png)

#### 98. Distinguir el archivo de inventario de un directorio

La respuesta `Is a directory` revela el segundo problema. Solo `/etc/ansible` debe ser un directorio. El último componente, `hosts`, debe ser un archivo.

![Distinguir el archivo de inventario de un directorio](ansible/images/distinguish-the-inventory-file-from-a-directory.png)

#### 99. Corregir la carpeta vacía y volver a abrir el archivo

El primer `rmdir` tiene una errata. El siguiente carece de permisos. El último comando elevado quita el directorio vacío creado por error. En una instalación nueva, crea solo el directorio superior.

```bash
sudo mkdir -p /etc/ansible
```

![Corregir la carpeta vacía y volver a abrir el archivo](ansible/images/correct-the-empty-folder-and-reopen-the-file.png)

#### 100. Comprobar el nombre del inventario en Nano

Nano ya abre `/etc/ansible/hosts` como archivo nuevo. Verifica la ruta completa en el título.

```bash
sudo nano /etc/ansible/hosts
```

![Comprobar el nombre del inventario en Nano](ansible/images/check-the-inventory-filename-in-nano.png)

#### 101. Confirmar el estado de archivo nuevo

La línea de estado indica `New File`. Ya se puede escribir el inventario en la ruta correcta.

![Confirmar el estado de archivo nuevo](ansible/images/confirm-the-new-file-state.png)

### Diagnóstico del primer error de lectura del inventario

#### 102. Localizar la barra de continuación al final de línea

La primera entrada de `[win]` usa una barra invertida al final de la línea del equipo. Esa continuación propia de la terminal impedirá que el analizador INI lea el inventario.

![Localizar la barra de continuación al final de línea](ansible/images/spot-the-trailing-continuation-character.png)

#### 103. Ejecutar el primer ping de Windows

El controlador ejecuta el módulo de Windows. El análisis falla antes de intentar una conexión WinRM. El aviso señala la segunda línea del inventario.

```bash
ansible win -m ansible.windows.win_ping
```

![Ejecutar el primer ping de Windows](ansible/images/run-the-first-windows-ping.png)

#### 104. Interpretar el error del analizador INI

`No escaped character` identifica la barra invertida final. Ansible solo dispone del equipo local implícito y no encuentra equipos en `win`.

![Interpretar el error del analizador INI](ansible/images/read-the-ini-parser-error.png)

### Conexiones rechazadas en 5986, 5985 y 22

#### 105. Distinguir un fallo de lectura de una conexión rechazada

Tras editar el inventario, Ansible encuentra `clientwin`. El primer intento por HTTPS apunta a `10.0.0.201:5986` y devuelve `Connection refused`. Antes se vio que esa dirección pertenece a Ubuntu.

![Distinguir un fallo de lectura de una conexión rechazada](ansible/images/distinguish-parsing-from-a-refused-connection.png)

#### 106. Comprobar el puerto de WinRM seleccionado

Se edita el inventario para usar HTTP en el puerto 5985 del servicio Windows del laboratorio. La autenticación básica sobre HTTP puede exponer credenciales. Fuera de una red aislada usa una conexión protegida.

![Comprobar el puerto de WinRM seleccionado](ansible/images/check-the-selected-winrm-port.png)

#### 107. Comparar el segundo rechazo de conexión

El error ahora menciona el puerto 5985. El destino sigue siendo `10.0.0.201` y vuelve a rechazar la conexión.

![Comparar el segundo rechazo de conexión](ansible/images/compare-the-second-port-failure.png)

#### 108. Detectar el cambio a SSH por el puerto 22

El error siguiente ya indica la dirección de Windows `10.0.0.124`, pero el transporte volvió a SSH por el puerto 22. Elegir el módulo de Ansible por sí solo no selecciona WinRM.

![Detectar el cambio a SSH por el puerto 22](ansible/images/identify-a-switch-to-ssh-on-port-22.png)

#### 109. Revisar el cambio del perfil de dominio del cortafuegos

La consola de Windows registra un cambio en todo el perfil de dominio del cortafuegos. El efecto va más allá de WinRM. En equipos permanentes conserva el filtrado y limita la regla de administración al controlador.

![Revisar el cambio del perfil de dominio del cortafuegos](ansible/images/review-the-domain-firewall-change.png)

#### 110. Confirmar por separado el rechazo de SSH

Un intento directo de SSH desde PowerShell también recibe `Connection refused` en el puerto 22 de `10.0.0.124`.

![Confirmar por separado el rechazo de SSH](ansible/images/confirm-the-refused-ssh-connection-separately.png)

#### 111. Comprobar el transporte utilizado al reintentar

El nuevo intento sigue mostrando SSH. A continuación se comprueba directamente el servicio de escucha WinRM en la máquina Windows.

![Comprobar el transporte utilizado al reintentar](ansible/images/check-the-transport-used-on-retry.png)

### Servicio de escucha WinRM y reparación del inventario

#### 112. Verificar la creación del servicio de escucha en Windows

La respuesta de Windows contiene `ResourceCreated`. El selector identifica el transporte HTTP del nuevo servicio de escucha.

![Verificar la creación del servicio de escucha en Windows](ansible/images/verify-that-windows-created-the-listener.png)

#### 113. Inspeccionar el servicio de escucha de Windows

La consulta muestra `Transport = HTTP`, `Port = 5985` y `Enabled = true`. Estos valores identifican el punto de conexión de la máquina virtual.

```powershell
winrm enumerate winrm/config/listener
```

![Inspeccionar el servicio de escucha de Windows](ansible/images/inspect-the-windows-listener.png)

#### 114. Reconocer el nuevo conflicto de reglas

El intento de crear la regla del cortafuegos vuelve a dar `ResourceExists`. Comprueba la regla existente antes de aplicar más cambios.

![Reconocer el nuevo conflicto de reglas](ansible/images/recognize-the-repeated-rule-conflict.png)

#### 115. Reconocer la reaparición del fallo de inventario

Una edición posterior vuelve a provocar el aviso de análisis. Comprueba que cada equipo ocupe una línea INI o coloca los ajustes comunes en una sección de variables del grupo.

![Reconocer la reaparición del fallo de inventario](ansible/images/recognize-the-inventory-regression.png)

#### 116. Comprobar el efecto de una lista de equipos vacía

Ansible indica que no pudo leer el inventario. Hasta corregirlo, el módulo carece de un destino Windows.

![Comprobar el efecto de una lista de equipos vacía](ansible/images/check-the-effect-of-an-empty-host-list.png)

### Pruebas independientes de Linux y Windows

#### 117. Separar el grupo de Linux en el inventario

Define el alias de Linux `client01` con el usuario SSH `ansible` y el archivo de identidad del controlador. El equipo Windows pertenece a otro grupo.

![Separar el grupo de Linux en el inventario](ansible/images/separate-the-linux-inventory-group.png)

#### 118. Verificar el intérprete Python de Linux

`client01` devuelve `SUCCESS`, `/usr/bin/python3`, `changed: false` y `pong`. El módulo ping de Ansible se ejecuta en la máquina administrada.

```bash
ansible linux -m ping
```

![Verificar el intérprete Python de Linux](ansible/images/verify-the-linux-python-interpreter.png)

#### 119. Comparar el resultado del grupo de Windows

La prueba de Windows todavía apunta a la dirección del controlador por el puerto 5985. El rechazo de esa conexión es independiente del éxito en Linux.

![Comparar el resultado del grupo de Windows](ansible/images/compare-the-windows-group-result.png)

#### 120. Comprobar WinRM después de reiniciarlo

Después de `Restart-Service WinRM`, el servicio vuelve a `Running`. Verifica la dirección de escucha antes de repetir la prueba de Ansible.

```powershell
Restart-Service WinRM
Get-Service WinRM
```

![Comprobar WinRM después de reiniciarlo](ansible/images/check-winrm-after-its-restart.png)

#### 121. Verificar el prefijo de URL de WS-Management

El servicio sigue habilitado en el puerto 5985. El valor de `URLPrefix` es `wsman`, que coincide con la ruta de los errores de conexión de Ansible.

![Verificar el prefijo de URL de WS-Management](ansible/images/verify-the-ws-management-url-prefix.png)

#### 122. Leer la dirección de escucha

La lista de escucha incluye `10.0.0.124`. Compara este valor con la dirección terminada en `.201` que aparecía en las solicitudes fallidas.

![Leer la dirección de escucha](ansible/images/read-the-listener-address.png)

### Corrección del destino y comprobación de la autenticación

#### 123. Reconocer el nuevo error de autenticación

El servidor devuelve `The specified credentials were rejected by the server`. La conexión ya llega a la fase de autenticación.

![Reconocer el nuevo error de autenticación](ansible/images/recognize-the-new-authentication-failure.png)

#### 124. Verificar la conectividad TCP hacia Windows

Netcat muestra `succeeded` en `10.0.0.124:5985`. El puerto acepta conexiones independientemente de la cuenta que utiliza Ansible.

```bash
nc -vz 10.0.0.124 5985
```

![Verificar la conectividad TCP hacia Windows](ansible/images/verify-tcp-connectivity-to-windows.png)

#### 125. Comparar ambos grupos del inventario

Desde el mismo controlador, `client01` responde `pong` y `clientwin` rechaza las credenciales. La conexión de Linux sigue funcionando.

![Comparar ambos grupos del inventario](ansible/images/compare-both-inventory-groups-together.png)

#### 126. Verificar la dirección IPv4 en Windows

El adaptador Ethernet indica `10.0.0.124` con máscara `255.255.255.0`. Así se confirma la dirección de la prueba TCP que respondió correctamente.

```powershell
ipconfig
```

![Verificar la dirección IPv4 en Windows](ansible/images/verify-ipv4-directly-on-windows.png)

#### 127. Confirmar el destino Windows corregido

En Nano, el grupo `[win]` ya asocia `clientwin` con `10.0.0.124`. Los demás datos de la cuenta se mantienen privados.

```ini
[win]
clientwin ansible_host=10.0.0.124 ansible_user=ansible ansible_connection=winrm ansible_winrm_transport=basic ansible_winrm_scheme=http ansible_port=5985
```

![Confirmar el destino Windows corregido](ansible/images/confirm-the-corrected-windows-destination.png)

#### 128. Guardar y reintentar el módulo de Windows

Después de editar el inventario, vuelve a ejecutar `ansible.windows.win_ping`. El módulo utiliza el equipo y el transporte definidos para `win`.

```bash
ansible win -m ansible.windows.win_ping
```

![Guardar y reintentar el módulo de Windows](ansible/images/save-and-retry-the-windows-module.png)

#### 129. Confirmar el primer pong de Windows

`clientwin` ya devuelve `SUCCESS`, `changed: false` y `ping: pong`. El resultado confirma que el módulo se puede ejecutar mediante la conexión de Windows configurada.

![Confirmar el primer pong de Windows](ansible/images/confirm-the-first-windows-pong.png)

### Comprobación final de ambos sistemas

#### 130. Verificar la ruta absoluta de la clave de Linux

La última entrada de Linux muestra `/home/holi/.ssh/id_rsa` como ruta de la clave en el controlador. En el inventario basta con la ruta.

```ini
[linux]
client01 ansible_host=<IP_CLIENTE_LINUX> ansible_user=ansible ansible_ssh_private_key_file=/home/holi/.ssh/id_rsa
```

![Verificar la ruta absoluta de la clave de Linux](ansible/images/check-the-absolute-linux-key-path.png)

#### 131. Confirmar la lectura del inventario en Nano

El editor indica `Read 5 lines` al leer el inventario compacto de dos grupos.

![Confirmar la lectura del inventario en Nano](ansible/images/confirm-that-nano-read-the-inventory.png)

#### 132. Repetir la comprobación de Windows

La última ejecución de Windows vuelve a devolver `pong` sin cambios. Así se verifica la conexión después de la última edición del inventario.

![Repetir la comprobación de Windows](ansible/images/repeat-the-windows-check.png)

#### 133. Confirmar que Linux sigue respondiendo

Termina comprobando de nuevo `linux`. El mismo controlador ya puede ejecutar módulos en ambos sistemas.

```bash
ansible linux -m ping
```

![Confirmar que Linux sigue respondiendo](ansible/images/confirm-linux-still-responds.png)

[Video](https://youtu.be/V73lVDKVRG8) · [Comandos](ansible/commands.es.txt)

## Comandos ad hoc de Ansible

### Preparación del archivo de prueba en Windows

#### 1. Abrir el perfil de Windows

En el Explorador de archivos, abre el perfil `ansible`. Las dos carpetas que intervienen en esta copia son `Desktop` y `Documents`.

![Abrir el perfil de Windows](ansible-ad-hoc/images/open-the-windows-user-profile.png)

#### 2. Comprobar el destino antes de copiar

Al principio, Documentos contiene `archivo1` y `archivo2`. El Explorador oculta las extensiones de los archivos de texto.

![Comprobar el destino antes de copiar](ansible-ad-hoc/images/check-the-destination-before-copying.png)

#### 3. Crear un documento de texto

En el menú contextual de Windows, selecciona **Nuevo** y **Documento de texto**. Así se crea el tercer archivo vacío de prueba.

![Crear un documento de texto](ansible-ad-hoc/images/create-a-text-document.png)

#### 4. Nombrar el archivo archivo3

Escribe `archivo3` en el campo de nombre. El nombre completo utilizado por Ansible es `archivo3.txt`.

![Nombrar el archivo archivo3](ansible-ad-hoc/images/name-the-file-archivo3.png)

#### 5. Mover el archivo nuevo a la carpeta del perfil

Arrastra el tercer documento hasta `ansible` en la barra de ruta. El indicador de Windows confirma que se moverá al directorio del perfil.

![Mover el archivo nuevo a la carpeta del perfil](ansible-ad-hoc/images/move-the-new-file-to-the-profile-folder.png)

#### 6. Localizar el archivo en el perfil

`archivo3` aparece junto a los subdirectorios del perfil. Su tamaño es cero bytes, igual que en la salida posterior del módulo.

![Localizar el archivo en el perfil](ansible-ad-hoc/images/find-the-file-in-the-profile.png)

#### 7. Mover el archivo a Desktop

Mueve el archivo seleccionado a `Desktop`. Este directorio será el origen en el equipo Windows remoto.

![Mover el archivo a Desktop](ansible-ad-hoc/images/move-the-file-to-desktop.png)

#### 8. Verificar la ruta de origen

Abre `Desktop`. Aparecen los tres archivos, incluido `archivo3`. Este es el origen que el módulo remoto debe poder leer.

![Verificar la ruta de origen](ansible-ad-hoc/images/verify-the-source-path.png)

### Copia dentro de Windows con win_copy

#### 9. Identificar el comando inicial de copia

El borrador usa `win_copy` sobre `clientwin`. Las dos rutas todavía apuntan a `archivo1.txt` y `remote_src=yes` le indica a Ansible que lea el origen en Windows.

![Identificar el comando inicial de copia](ansible-ad-hoc/images/identify-the-initial-copy-command.png)

#### 10. Cambiar el nombre de destino

El destino ya termina en `Documents/archivo3.txt`. El origen todavía apunta al primer archivo. La edición continúa antes de ejecutar el comando.

![Cambiar el nombre de destino](ansible-ad-hoc/images/change-the-destination-filename.png)

#### 11. Ajustar ambas rutas y ejecutar la copia

Ambas rutas ya indican `archivo3.txt`. El controlador Linux solicita al equipo Windows que copie el archivo de su propio escritorio a Documentos.

```bash
ansible clientwin \
  -m win_copy \
  -a "src=C:/Users/ansible/Desktop/archivo3.txt dest=C:/Users/ansible/Documents/archivo3.txt remote_src=yes"
```

![Ajustar ambas rutas y ejecutar la copia](ansible-ad-hoc/images/match-both-paths-and-run-the-copy.png)

#### 12. Interpretar el resultado de win_copy

`clientwin` devuelve `CHANGED`, `changed: true` y `operation: file_copy`. La salida muestra las dos rutas y un tamaño de cero bytes.

![Interpretar el resultado de win_copy](ansible-ad-hoc/images/read-the-win-copy-result.png)

#### 13. Comprobar la copia en Documentos

El destino ahora contiene `archivo3`. La información emergente confirma que es un documento de texto y que ocupa cero bytes, como indicó Ansible.

![Comprobar la copia en Documentos](ansible-ad-hoc/images/check-the-new-copy-in-documents.png)

#### 14. Comprobar que se conserva el original

Vuelve a `Desktop`. El archivo original `archivo3` sigue presente después de la copia.

![Comprobar que se conserva el original](ansible-ad-hoc/images/check-that-the-source-remains.png)

### Reinicio del equipo Linux administrado

#### 15. Ejecutar reboot sobre client01

Selecciona el equipo Linux `client01` del inventario. El módulo `reboot` usa `--become` para solicitar los privilegios necesarios para el reinicio.

```bash
ansible client01 \
  -m reboot \
  --become
```

![Ejecutar reboot sobre client01](ansible-ad-hoc/images/run-reboot-on-client01.png)

#### 16. Observar la desconexión de la consola

Durante el reinicio, la consola de DigitalOcean indica `Console Disconnected`. El comando de Ansible sigue en curso.

![Observar la desconexión de la consola](ansible-ad-hoc/images/observe-the-console-disconnect.png)

#### 17. Verificar el resultado del reinicio

Ansible informa `changed: true`, `elapsed: 42` y `rebooted: true`. El módulo completó la operación en 42 segundos.

![Verificar el resultado del reinicio](ansible-ad-hoc/images/verify-the-reboot-result.png)

#### 18. Volver a conectar con el Droplet

El navegador indica `Connecting to droplet` mientras la consola inicia otra sesión.

![Volver a conectar con el Droplet](ansible-ad-hoc/images/reconnect-to-the-droplet.png)

#### 19. Comprobar el estado conectado

El aviso de conexión de la consola web cambia a `Connected`.

![Comprobar el estado conectado](ansible-ad-hoc/images/read-the-connected-status.png)

#### 20. Comprobar la consola tras el reinicio

Vuelve a aparecer el indicador `root@OS3vm`. La consola está disponible tras el reinicio administrado.

![Comprobar la consola tras el reinicio](ansible-ad-hoc/images/check-the-shell-after-the-restart.png)

[Video](https://youtu.be/0vhrG8fQkJ0) · [Comandos](ansible-ad-hoc/commands.es.txt)

## Playbooks de Ansible para Windows y Linux

### Preparación de los dos playbooks

#### 1. Abrir el primer playbook de Windows

En el nodo de control, abre `install_notepadadd.yml` con Nano. La terminación `add` explica el error que aparece más adelante.

```bash
sudo nano install_notepadadd.yml
```

![Abrir el primer playbook de Windows](ansible-playbooks/images/open-the-first-windows-playbook.png)

#### 2. Seleccionar el grupo de Windows y el paquete

La primera versión usa el grupo `win`, omite la recopilación de datos y solicita `notepadplusplus`. También especifica `become_method: runas`. Más adelante cambian el módulo y la elevación de privilegios.

![Seleccionar el grupo de Windows y el paquete](ansible-playbooks/images/choose-the-windows-group-and-package.png)

#### 3. Confirmar el nombre del archivo de Windows

Pulsa Ctrl+O y revisa el nombre antes de pulsar Enter. Nano guarda `install_notepadadd.yml` en el directorio actual.

![Confirmar el nombre del archivo de Windows](ansible-playbooks/images/confirm-the-windows-filename.png)

#### 4. Abrir el playbook de Linux

Crea en la misma terminal un segundo archivo para instalar NGINX.

```bash
sudo nano install_nginx.yml
```

![Abrir el playbook de Linux](ansible-playbooks/images/open-the-linux-playbook.png)

#### 5. Actualizar APT en los equipos Linux

Selecciona `hosts: linux` y habilita `become` para todo el play. La primera tarea actualiza el índice de paquetes con `ansible.builtin.apt`.

![Actualizar APT en los equipos Linux](ansible-playbooks/images/refresh-apt-on-the-linux-hosts.png)

#### 6. Solicitar el paquete nginx

En la siguiente tarea de APT, indica `name: nginx` y `state: present`. Ansible comprueba si el paquete ya está instalado.

![Solicitar el paquete nginx](ansible-playbooks/images/request-the-nginx-package.png)

#### 7. Iniciar NGINX y habilitarlo al arrancar

La tarea del servicio usa `state: started` para la sesión actual y `enabled: yes` para los siguientes arranques.

![Iniciar NGINX y habilitarlo al arrancar](ansible-playbooks/images/start-nginx-and-enable-it-at-boot.png)

#### 8. Comprobar que se guardó el archivo

Nano confirma la escritura con `Wrote 19 lines`. Sal del editor con Ctrl+X.

![Comprobar que se guardó el archivo](ansible-playbooks/images/check-the-write-confirmation.png)

### Corrección del nombre y del directorio de trabajo

#### 9. Identificar por qué falta el playbook

La primera ejecución busca `install_notepadpp.yml`. El archivo guardado termina en `add.yml` y Ansible responde `could not be found`.

```bash
ansible-playbook install_notepadpp.yml
```

![Identificar por qué falta el playbook](ansible-playbooks/images/diagnose-the-missing-playbook.png)

#### 10. Comprobar la ruta de los playbooks

Al intentar entrar en `~/playbooks` aparece `No such file or directory`. La terminal sigue en el directorio personal.

![Comprobar la ruta de los playbooks](ansible-playbooks/images/check-the-playbooks-path.png)

#### 11. Crear el directorio y entrar en él

Crea la carpeta con `mkdir -p` y entra en ella. El indicador cambia a `~/playbooks`.

```bash
mkdir -p ~/playbooks
cd ~/playbooks
```

![Crear el directorio y entrar en él](ansible-playbooks/images/create-and-enter-the-directory.png)

#### 12. Interpretar los dos errores de copia

Los dos intentos con `cp` usan como origen el directorio personal completo. La barra final sigue apuntando a la carpeta. El origen que se necesita es un archivo YAML.

![Interpretar los dos errores de copia](ansible-playbooks/images/read-the-two-copy-errors.png)

#### 13. Corregir el editor y la extensión

La terminal rechaza `nanop`. El siguiente intento usa `nano`, pero el nombre todavía termina en `.ym`. En el paso siguiente se usa la extensión completa `.yml`.

![Corregir el editor y la extensión](ansible-playbooks/images/correct-the-editor-and-extension.png)

#### 14. Escribir el archivo de Windows en la carpeta correcta

El comando `cat > install_notepadpp.yml << 'EOF'` escribe el playbook en la carpeta actual. Cierra la entrada con `EOF` en una línea independiente.

![Escribir el archivo de Windows en la carpeta correcta](ansible-playbooks/images/write-the-windows-file-in-place.png)

#### 15. Guardar las tres tareas de NGINX

Guarda `install_nginx.yml` en el mismo directorio. Respeta la sangría bajo `tasks` para separar la actualización de APT, la instalación y el arranque del servicio.

```yaml
---
- name: Instalar y arrancar NGINX en la máquina Linux (client01)
  hosts: linux
  become: yes
  tasks:
    - name: Actualizar la caché de APT
      ansible.builtin.apt:
        update_cache: yes

    - name: Instalar el paquete NGINX
      ansible.builtin.apt:
        name: nginx
        state: present

    - name: Asegurar que el servicio NGINX esté iniciado y habilitado
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: yes
```

![Guardar las tres tareas de NGINX](ansible-playbooks/images/write-the-three-nginx-tasks.png)

### Diagnóstico del error de módulo

#### 16. Localizar el módulo que Ansible no encuentra

Ansible ya encuentra el archivo. Se detiene al analizar la tarea de Windows porque no logra resolver `ansible.windows.win_chocolatey`. El mensaje señala la línea 6.

![Localizar el módulo que Ansible no encuentra](ansible-playbooks/images/locate-the-unresolved-module.png)

#### 17. Listar los dos archivos

Ejecuta `ls`. En `~/playbooks` aparecen `install_nginx.yml` e `install_notepadpp.yml`.

![Listar los dos archivos](ansible-playbooks/images/list-both-files.png)

#### 18. Revisar la tarea guardada

Usa `cat` para revisar el nombre exacto del módulo y las dos opciones de elevación antes de volver a probar Windows.

```bash
cat install_notepadpp.yml
```

![Revisar la tarea guardada](ansible-playbooks/images/inspect-the-saved-task.png)

### Instalación de NGINX en client01

#### 19. Ejecutar el playbook de Linux

Ejecuta por separado el playbook de NGINX. La primera tarea recopila datos de `client01`.

```bash
ansible-playbook install_nginx.yml
```

![Ejecutar el playbook de Linux](ansible-playbooks/images/run-the-linux-playbook.png)

#### 20. Verificar la respuesta del equipo administrado

`ok: [client01]` confirma que terminó la recopilación de datos. Ansible ya puede actualizar APT en ese equipo.

![Verificar la respuesta del equipo administrado](ansible-playbooks/images/verify-the-managed-host-responded.png)

#### 21. Seguir el cambio de APT

La actualización de la caché devuelve `changed`. A continuación comienza la instalación de NGINX.

![Seguir el cambio de APT](ansible-playbooks/images/follow-the-apt-change.png)

#### 22. Comprobar la instalación y el servicio

La instalación del paquete modifica el equipo. La tarea del servicio responde `ok` porque ya se cumple el estado solicitado.

![Comprobar la instalación y el servicio](ansible-playbooks/images/check-installation-and-service-state.png)

#### 23. Interpretar el resumen de Linux

El resumen de `client01` muestra `ok=4`, `changed=2`, `unreachable=0` y `failed=0`.

![Interpretar el resumen de Linux](ansible-playbooks/images/read-the-linux-recap.png)

#### 24. Verificar NGINX en el destino

En el cliente Linux, consulta la unidad directamente. El servicio está habilitado y figura como `active (running)`. Se ven el proceso principal y el proceso de trabajo.

```bash
sudo systemctl status nginx
```

![Verificar NGINX en el destino](ansible-playbooks/images/verify-nginx-on-the-target.png)

### Corrección de los errores de instalación en Windows

#### 25. Separar nano del nombre del archivo

La terminal interpreta `nanoinstall_notepadpp.yml` como un solo comando. Inserta el espacio que falta para abrir el archivo.

```bash
sudo nano install_notepadpp.yml
```

![Separar nano del nombre del archivo](ansible-playbooks/images/separate-nano-from-the-filename.png)

#### 26. Usar el nombre corto del módulo

El archivo editado declara `collections` y llama a `win_chocolatey` por su nombre corto. Funcionó con las colecciones instaladas en este controlador. El nombre completo actual es `chocolatey.chocolatey.win_chocolatey`.

![Usar el nombre corto del módulo](ansible-playbooks/images/switch-to-the-short-module-name.png)

#### 27. Identificar el error de elevación

Ansible llega a `clientwin` e indica que falta un ajuste del complemento `become`. El resumen muestra `failed=1` y `unreachable=0`.

![Identificar el error de elevación](ansible-playbooks/images/identify-the-privilege-error.png)

#### 28. Localizar las opciones de runas

En Nano, ubica `become: yes` y `become_method: runas` debajo de la tarea de Windows. Estas opciones solicitan otro contexto de ejecución en Windows.

![Localizar las opciones de runas](ansible-playbooks/images/locate-the-runas-options.png)

#### 29. Usar la sesión actual de Windows

Retira esas dos líneas de la tarea de Windows. En esta demostración la cuenta de conexión ya tiene permiso para instalar el paquete.

```yaml
---
- name: Instalar Notepad++ en la máquina Windows (clientwin)
  hosts: win
  gather_facts: no
  collections:
    - ansible.windows

  tasks:
    - name: Instalar Notepad++ vía Chocolatey
      win_chocolatey:
        name: notepadplusplus
        state: present
```

![Usar la sesión actual de Windows](ansible-playbooks/images/use-the-current-windows-session.png)

#### 30. Guardar el playbook corregido

Comprueba que Nano todavía muestra `install_notepadpp.yml` y confirma la escritura.

![Guardar el playbook corregido](ansible-playbooks/images/save-the-corrected-playbook.png)

### Verificación del despliegue en Windows

#### 31. Ejecutar el play de Windows corregido

Ejecuta de nuevo el mismo comando. La tarea llega a la instalación del paquete en `clientwin`.

```bash
ansible-playbook install_notepadpp.yml
```

![Ejecutar el play de Windows corregido](ansible-playbooks/images/run-the-corrected-windows-play.png)

#### 32. Interpretar la advertencia de Chocolatey

La advertencia indica que faltaba Chocolatey y que se instaló durante la tarea. La línea siguiente indica `changed: [clientwin]`.

![Interpretar la advertencia de Chocolatey](ansible-playbooks/images/interpret-the-chocolatey-warning.png)

#### 33. Confirmar que Windows terminó el play

El resumen de Windows muestra un cambio aplicado, ningún equipo inaccesible y ningún fallo.

![Confirmar que Windows terminó el play](ansible-playbooks/images/confirm-windows-completed-the-play.png)

#### 34. Buscar Notepad++ en Windows

Escribe las primeras letras en el buscador de Windows. Selecciona la aplicación Notepad++ y pulsa **Abrir**.

![Buscar Notepad++ en Windows](ansible-playbooks/images/find-notepad-in-windows-search.png)

#### 35. Abrir Notepad++ en Windows

Abre Notepad++ en la máquina virtual de Windows. La barra de título, las herramientas del editor y la pestaña vacía `new 1` confirman que la aplicación abre.

![Abrir Notepad++ en Windows](ansible-playbooks/images/open-notepad-on-windows.png)

[Video](https://youtu.be/0zCXljvg0AY) · [Comandos](ansible-playbooks/commands.es.txt)

[Apuntes del módulo](notes/overview.es.md) · [Colección](../../README.es.md#infrastructure-as-code-and-mixed-fleets)
