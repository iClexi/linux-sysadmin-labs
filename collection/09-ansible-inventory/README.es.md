<p align="right"><a href="README.md">English</a></p>

# Administración de servidores Linux

**Página 6 de 8** · [Índice](../../README.es.md) · [Siguiente · Comandos y playbooks](../09-ansible-automation/README.es.md)

## Aprovisionamiento y automatización

### Nodo de control e inventario de Ansible

#### Paquetes del controlador y Python

##### 1. Actualizar los paquetes del controlador

En la sesión de Ubuntu del controlador, actualiza el índice de paquetes. La terminal enumera los repositorios de Noble y sus canales de actualización.

```bash
sudo apt update && sudo apt upgrade -y
```

![Actualizar los paquetes del controlador](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/refresh-the-controller-packages.png)

##### 2. Leer el resultado de la actualización gradual

Hay siete paquetes con actualizaciones disponibles. APT las aplaza por el despliegue gradual. Después comprueba Ansible y pip.

![Leer el resultado de la actualización gradual](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-phased-upgrade-result.png)

##### 3. Comprobar el paquete de Ansible y sus dependencias

El paquete `ansible` de Ubuntu ya está actualizado. APT enumera nueve paquetes que se instalarán, entre ellos `python3-pip` y sus dependencias.

```bash
sudo apt install -y ansible python3-pip
```

![Comprobar el paquete de Ansible y sus dependencias](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-ansible-package-and-dependencies.png)

##### 4. Confirmar la instalación de pip

El registro indica `Setting up python3-pip`. La comprobación del kernel también confirma que la versión en uso está actualizada.

![Confirmar la instalación de pip](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-pip-setup.png)

##### 5. Reconocer el error de Python administrado

El intento de instalar `pywinrm` con `pip3` se detiene con `externally-managed-environment`. El gestor de paquetes de Ubuntu administra el Python del sistema.

![Reconocer el error de Python administrado](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-managed-python-error.png)

##### 6. Consultar la alternativa del entorno virtual

El mensaje explica cómo aislar paquetes ajenos a la distribución en un entorno virtual. En este equipo Ubuntu ya ofrece un paquete de WinRM.

![Consultar la alternativa del entorno virtual](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-virtual-environment-alternative.png)

##### 7. Usar el paquete de WinRM de Ubuntu

APT confirma que `python3-winrm` está instalado en la versión `0.4.3-2` y lo marca como instalado manualmente.

```bash
sudo apt install -y python3-winrm
```

![Usar el paquete de WinRM de Ubuntu](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/use-the-ubuntu-winrm-package.png)

##### 8. Interpretar el atributo de versión ausente

La importación funciona. Consultar `winrm.__version__` provoca `AttributeError` porque el módulo carece de ese atributo. La salida anterior de APT ya muestra la versión instalada.

```bash
python3 -c "import winrm; print(winrm.__version__)"
```

![Interpretar el atributo de versión ausente](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/interpret-the-missing-version-attribute.png)

#### Identidad SSH y versión de Ansible

##### 9. Identificar la ruta de la clave SSH

La herramienta de claves SSH apunta a `~/.ssh/id_rsa`. El aviso siguiente es importante porque en este controlador ya existe una clave en esa ruta.

![Identificar la ruta de la clave SSH](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-existing-key-path.png)

##### 10. Conservar la clave SSH original

Ante la pregunta `Overwrite (y/n)?`, se respondió `n`. Así se conserva la identidad existente.

![Conservar la clave SSH original](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/keep-the-original-ssh-key.png)

##### 11. Comprobar el entorno de Ansible

La terminal muestra `ansible [core 2.16.3]` y Python 3.12.3. La versión del paquete de Ubuntu y la del motor de Ansible identifican componentes diferentes.

```bash
ansible --version
```

![Comprobar el entorno de Ansible](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-ansible-runtime.png)

##### 12. Reconocer la errata en clear

La terminal no encuentra `cleazr` y sugiere `clear`. Corrige la escritura para limpiar la pantalla.

![Reconocer la errata en clear](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-clear-typo.png)

#### Acceso por SSH y actualización de Ubuntu

##### 13. Detectar un destino SSH vacío

Hay un espacio después de `root@`. SSH interpreta el primer argumento como un destino vacío y falla antes de autenticar. El usuario y el destino deben quedar unidos como `usuario@equipo`.

![Detectar un destino SSH vacío](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/diagnose-an-empty-ssh-hostname.png)

##### 14. Reintentar la conexión al controlador local

La sesión de PowerShell apunta a `holi@10.0.0.201`. SSH responde `Permission denied, please try again` y vuelve a solicitar las credenciales.

```powershell
ssh holi@10.0.0.201
```

![Reintentar la conexión al controlador local](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/retry-the-local-controller-login.png)

##### 15. Verificar la dirección al iniciar sesión

Tras la autenticación, el mensaje de Ubuntu identifica la interfaz `enp0s3` y la dirección IPv4 local `10.0.0.201`.

![Verificar la dirección al iniciar sesión](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-address-after-login.png)

##### 16. Abrir la sesión remota de Ubuntu

El destino corregido de SSH forma un solo argumento. El servidor remoto responde con Ubuntu 22.04.5 LTS y el kernel `5.15.0-113-generic`.

```bash
ssh root@<IP_DEL_SERVIDOR>
```

![Abrir la sesión remota de Ubuntu](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/open-the-remote-ubuntu-session.png)

##### 17. Seguir el desempaquetado

En la máquina remota ya se están desempaquetando paquetes. La barra de progreso permite distinguir este proceso de las actualizaciones aplazadas del controlador.

![Seguir el desempaquetado](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/follow-package-unpacking.png)

##### 18. Identificar los paquetes del nuevo kernel

El gestor desempaqueta las cabeceras y los módulos de `5.15.0-151`. La versión en ejecución cambiará cuando el sistema arranque con ese kernel.

![Identificar los paquetes del nuevo kernel](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-new-kernel-packages.png)

##### 19. Interpretar el aviso de directorio de dpkg

`dpkg` no puede eliminar un directorio de configuración del servicio porque contiene archivos. El proceso continúa con los paquetes siguientes.

![Interpretar el aviso de directorio de dpkg](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-dpkg-directory-warning.png)

#### Configuración de OpenSSH y actualización del kernel

##### 20. Revisar la configuración local de sshd

OpenSSH detecta cambios locales en `/etc/ssh/sshd_config`. Al principio, el cuadro resalta la opción de conservar el archivo instalado.

![Revisar la configuración local de sshd](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-the-local-sshd-configuration.png)

##### 21. Localizar las opciones de comparación

Usa las flechas para revisar las opciones de comparación. Antes de sustituir los ajustes de SSH, comprueba las reglas locales necesarias para volver a entrar y conserva la sesión actual abierta.

![Localizar las opciones de comparación](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-comparison-options.png)

##### 22. Identificar la versión de OpenSSH seleccionada

La selección vuelve a la versión del mantenedor del paquete. El registro siguiente confirma lo que ocurrió con el archivo.

![Identificar la versión de OpenSSH seleccionada](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-selected-openssh-version.png)

##### 23. Distinguir el aviso EFI del cambio de SSH

GRUB advierte que no puede guardar variables EFI. El instalador termina y OpenSSH informa que sustituyó `sshd_config`. Ante un aviso de arranque conviene verificar el acceso por consola antes de reiniciar a distancia.

![Distinguir el aviso EFI del cambio de SSH](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/separate-the-efi-warning-from-the-ssh-change.png)

##### 24. Confirmar la cuenta de Linux administrada

La entrada de `ansible` muestra UID y GID 1000, directorio personal `/home/ansible` e intérprete `/bin/bash`.

![Confirmar la cuenta de Linux administrada](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-managed-linux-user.png)

##### 25. Comprobar los enlaces del kernel

Durante la configuración, el instalador actualiza los enlaces `vmlinuz` e `initrd.img` a la versión `5.15.0-151-generic`.

![Comprobar los enlaces del kernel](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-kernel-links.png)

##### 26. Leer el resultado de la detección de GRUB

GRUB detecta ambas imágenes de Linux. El aviso de `os-prober` se refiere a la detección de otros sistemas arrancables. La generación termina con `done`.

![Leer el resultado de la detección de GRUB](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-grub-detection-results.png)

##### 27. Comprobar el resumen de reinicios

La actualización enumera los servicios reiniciados y devuelve el control al indicador `root@OS3vm`.

![Comprobar el resumen de reinicios](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-restart-summary.png)

#### Acceso de la cuenta administrada mediante clave pública

##### 28. Reconocer texto descriptivo pegado en PowerShell

PowerShell interpreta la primera palabra de una nota como una orden. `CommandNotFoundException` señala `Crea`. En la terminal se introducen únicamente las líneas de comandos.

![Reconocer texto descriptivo pegado en PowerShell](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-prose-pasted-into-powershell.png)

##### 29. Seleccionar la clave pública para el cliente Linux

Desde el controlador, `ssh-copy-id` apunta a la cuenta `ansible`. El archivo de origen termina en `.pub`. La clave privada permanece en el controlador.

```bash
ssh-copy-id -i ~/.ssh/id_rsa.pub ansible@<IP_CLIENTE_LINUX>
```

![Seleccionar la clave pública para el cliente Linux](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/select-the-public-key-for-the-linux-client.png)

##### 30. Interpretar el aviso de clave duplicada

La cuenta remota ya contiene esta clave pública. `ssh-copy-id` la omite y vuelve al indicador sin añadir una segunda copia.

![Interpretar el aviso de clave duplicada](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-duplicate-key-warning.png)

##### 31. Identificar el cambio en el cortafuegos

La consola indica que UFW se detuvo y quedó deshabilitado al arrancar. El cambio afecta a todos los servicios. En una instalación permanente conviene limitar SSH al controlador y mantener activo el filtrado.

![Identificar el cambio en el cortafuegos](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-firewall-change.png)

##### 32. Comprobar la autenticación SSH por clave pública

La sesión detallada indica `Authenticated` mediante `publickey` en el puerto 22. Así se comprueba la clave que ya estaba en el servidor.

![Comprobar la autenticación SSH por clave pública](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-ssh-public-key-authentication.png)

##### 33. Verificar el indicador de la cuenta remota

El indicador remoto ahora muestra `ansible@OS3vm`. Los mensajes de depuración que lo rodean pertenecen al cliente SSH.

![Verificar el indicador de la cuenta remota](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-remote-account-prompt.png)

##### 34. Revisar el cierre de sesión

Al salir de la sesión, SSH imprime los últimos mensajes del canal y devuelve el control a la terminal local.

![Revisar el cierre de sesión](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-the-session-close.png)

##### 35. Identificar el marcador del equipo

El ejemplo pegado aún contiene `<IP_CLIENT_LINUX>`. Sustituye el marcador completo por la dirección real del inventario antes de conectar.

![Identificar el marcador del equipo](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-host-placeholder.png)

##### 36. Conectar con la cuenta de automatización

La siguiente conexión usa directamente `ssh ansible@…`. La máquina remota acepta la clave existente.

```bash
ssh ansible@<IP_CLIENTE_LINUX>
```

![Conectar con la cuenta de automatización](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/connect-as-the-automation-account.png)

##### 37. Confirmar el saludo de Ubuntu

El mensaje de bienvenida de Ubuntu confirma que SSH abre otra sesión después del cambio de configuración.

![Confirmar el saludo de Ubuntu](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-ubuntu-greeting.png)

#### Ubicación de las características de Windows

##### 38. Localizar la búsqueda de Configuración

En la máquina Windows, abre Configuración y localiza el buscador que aparece encima de las categorías.

![Localizar la búsqueda de Configuración](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/find-windows-settings-search.png)

##### 39. Buscar la configuración de aplicaciones

Escribe el inicio de «Aplicaciones». La pantalla siguiente muestra dónde aparece esa categoría en la lista.

![Buscar la configuración de aplicaciones](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/search-for-the-app-settings.png)

##### 40. Seleccionar Aplicaciones

Entra en la categoría que agrupa las aplicaciones instaladas, las predeterminadas y las características opcionales.

![Seleccionar Aplicaciones](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/select-apps.png)

##### 41. Reconocer la pantalla de aplicaciones predeterminadas

Windows muestra las aplicaciones predeterminadas. Pulsa **Aplicaciones y características** en el panel izquierdo para consultar el software instalado.

![Reconocer la pantalla de aplicaciones predeterminadas](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-default-apps-page.png)

##### 42. Localizar las características opcionales

En esta versión de Windows, **Características opcionales** aparece por encima del filtro de aplicaciones instaladas. Un aviso indica que la organización administra algunos ajustes.

![Localizar las características opcionales](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-optional-features.png)

##### 43. Abrir el enlace al Panel de control

Desplázate hasta las opciones de configuración relacionadas y abre **Programas y características**.

![Abrir el enlace al Panel de control](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/follow-the-control-panel-link.png)

##### 44. Revisar los programas instalados

El Panel de control enumera los programas instalados. Las características de Windows como OpenSSH también tienen una consulta de estado específica en PowerShell.

![Revisar los programas instalados](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-installed-desktop-software.png)

##### 45. Comprobar el resultado de la búsqueda de OpenSSH

El filtro de aplicaciones no encuentra coincidencias para `openss`. Para determinar qué componente falta, consulta directamente las características de Windows.

![Comprobar el resultado de la búsqueda de OpenSSH](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-openssh-search-result.png)

#### Consola administrativa y ajustes de teclado

##### 46. Abrir el menú administrativo de Windows

Usa Win+X para localizar **Windows PowerShell (Administrador)**.

![Abrir el menú administrativo de Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/open-the-windows-administrative-menu.png)

##### 47. Confirmar la consola elevada

La barra de título identifica la sesión de administrador. PowerShell se abre en `C:\Windows\system32`.

![Confirmar la consola elevada](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-elevated-shell.png)

##### 48. Localizar las opciones de teclado

La búsqueda de Windows muestra el teclado en pantalla y enlaces a los ajustes de idioma y teclado.

![Localizar las opciones de teclado](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-keyboard-options.png)

##### 49. Abrir el selector de idioma

En Idioma, elige la opción de agregar un idioma. Windows muestra una lista con buscador.

![Abrir el selector de idioma](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/open-the-language-selector.png)

##### 50. Seleccionar Inglés (Estados Unidos)

Selecciona la entrada de inglés de Estados Unidos y pasa a sus componentes opcionales.

![Seleccionar Inglés (Estados Unidos)](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/select-english-united-states.png)

##### 51. Revisar las características de idioma

La casilla del paquete de idioma está marcada. La opción para usarlo como idioma de visualización de Windows queda desmarcada.

![Revisar las características de idioma](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-language-features.png)

##### 52. Confirmar los idiomas preferidos

En la lista de idiomas preferidos ya aparecen español e inglés de Estados Unidos. Vuelve a la consola de administrador.

![Confirmar los idiomas preferidos](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-preferred-languages.png)

#### Diagnóstico de la ausencia del servicio sshd

##### 53. Comparar el estado del cliente y del servidor OpenSSH

La consulta indica `Installed` para el cliente y `NotPresent` para el servidor. El cliente inicia conexiones SSH salientes. El servidor recibe las entrantes.

```powershell
Get-WindowsCapability -Online | Where-Object Name -Like 'OpenSSH*'
```

![Comparar el estado del cliente y del servidor OpenSSH](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-openssh-client-and-server-state.png)

##### 54. Solicitar la característica del servidor

El comando de instalación devuelve `Online: True` y `RestartNeeded: False`. El siguiente paso comprueba el servicio por separado.

```powershell
Add-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0
```

![Solicitar la característica del servidor](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/request-the-server-capability.png)

##### 55. Comprobar si existe sshd

`Get-Service` no encuentra un servicio llamado `sshd`. La respuesta anterior de instalación no confirmaba que el servicio estuviera disponible.

```powershell
Get-Service sshd
```

![Comprobar si existe sshd](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-whether-sshd-exists.png)

##### 56. Interpretar el fallo al iniciar sshd

La solicitud de inicio falla con `NoServiceFoundForGivenName`. En ese momento no hay un servicio registrado con ese nombre.

```powershell
Start-Service sshd
```

![Interpretar el fallo al iniciar sshd](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-failed-sshd-startup.png)

##### 57. Comparar los dos nombres de servicio

Probar `ssh` y volver a intentar `sshd` produce el mismo error. El ejecutable para conexiones salientes y el servicio del servidor tienen funciones distintas.

![Comparar los dos nombres de servicio](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-both-service-names.png)

##### 58. Buscar el script de instalación del servicio

La búsqueda de PowerShell recorre System32 para localizar un archivo llamado `install-sshd.ps1`.

```powershell
Get-ChildItem -Path 'C:\Windows\System32' -Filter install-sshd.ps1 -Recurse
```

![Buscar el script de instalación del servicio](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/look-for-the-service-installation-script.png)

##### 59. Identificar la ruta con acceso denegado

La búsqueda recursiva encuentra el directorio protegido `LogFiles\WMI\RtBackup`. La denegación de acceso corresponde a esa carpeta y deja incompleta la búsqueda.

![Identificar la ruta con acceso denegado](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-access-denied-path.png)

#### Instalador histórico de OpenSSH que aparece en el video

##### 60. Reconocer el instalador histórico

La grabación pasa a un instalador independiente de OpenSSH para Windows 3.8.1p1-1. Esta versión obsoleta se muestra como contexto. Para un sistema actual, consulta la [instalación de OpenSSH compatible con Windows](https://learn.microsoft.com/es-es/windows-server/administration/openssh/openssh_install_firstuse).

![Reconocer el instalador histórico](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-historical-setup-wizard.png)

##### 61. Identificar la licencia del instalador antiguo

La pantalla de licencia corresponde al instalador independiente. Las características opcionales de Windows siguen otro proceso.

![Identificar la licencia del instalador antiguo](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-legacy-license-page.png)

##### 62. Comprobar los componentes seleccionados

El asistente enumera herramientas compartidas, cliente, servidor y accesos directos del menú Inicio.

![Comprobar los componentes seleccionados](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-which-installer-components-are-selected.png)

##### 63. Identificar el directorio de destino antiguo

El destino está en `Program Files (x86)`. Esa ubicación explica la ruta que se ve después en el Explorador.

![Identificar el directorio de destino antiguo](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-legacy-destination.png)

##### 64. Comprobar la carpeta de accesos directos

La pantalla siguiente indica la carpeta de OpenSSH para Windows en el menú Inicio.

![Comprobar la carpeta de accesos directos](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-shortcut-folder.png)

##### 65. Seguir el progreso de la instalación

El cuadro de progreso muestra la generación de claves de equipo. En la imagen se ve la operación y el nombre del archivo de destino.

![Seguir el progreso de la instalación](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/follow-the-installer-progress.png)

##### 66. Leer la advertencia sobre cuentas del instalador antiguo

El instalador advierte que su propio archivo de cuentas requiere configuración. El aviso corresponde al paquete histórico.

![Leer la advertencia sobre cuentas del instalador antiguo](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-legacy-account-warning.png)

##### 67. Distinguir el fin de la instalación de la prueba del servicio

El asistente llega a **Finish**. Para verificar el servidor de forma independiente aún haría falta una conexión SSH entrante.

![Distinguir el fin de la instalación de la prueba del servicio](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/distinguish-setup-completion-from-a-service-test.png)

##### 68. Abrir el disco del sistema Windows

Desde **Este equipo**, localiza la unidad del sistema `C:`.

![Abrir el disco del sistema Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/open-the-windows-system-drive.png)

##### 69. Localizar el directorio de configuración de OpenSSH

En la instalación antigua de OpenSSH, selecciona `etc` junto a `bin` y `docs`.

![Localizar el directorio de configuración de OpenSSH](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-openssh-configuration-directory.png)

##### 70. Comparar ssh_config y sshd_config

El directorio muestra `ssh_config` para el cliente y `sshd_config` para el servidor. Para distinguirlos basta con los nombres de archivo.

![Comparar ssh_config y sshd_config](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-ssh-config-and-sshd-config.png)

#### Conexión SSH desde Windows hacia Ubuntu

##### 71. Revisar la identidad del equipo Linux

Desde Windows, SSH inicia una conexión hacia `10.0.0.201`. Verifica la huella del servidor por un canal de confianza antes de aceptarla. Después se solicitan las credenciales.

![Revisar la identidad del equipo Linux](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-the-linux-host-identity.png)

##### 72. Identificar el inicio de sesión interrumpido

El primer intento vuelve al indicador de PowerShell. Las entradas `^C` indican interrupciones antes de la siguiente conexión.

![Identificar el inicio de sesión interrumpido](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-interrupted-login.png)

##### 73. Reintentar SSH desde PowerShell

Ejecuta de nuevo el cliente con la cuenta `holi` del controlador y su dirección privada.

```powershell
ssh holi@10.0.0.201
```

![Reintentar SSH desde PowerShell](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/retry-ssh-from-powershell.png)

##### 74. Comprobar la versión del controlador

El mensaje remoto muestra Ubuntu 24.04.3 LTS. Esta sesión comprueba el cliente SSH de Windows y el servidor SSH de Linux.

![Comprobar la versión del controlador](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-controller-release.png)

##### 75. Localizar la clave pública del controlador

La terminal Linux consulta el archivo con extensión `.pub`. La captura termina en el comando para preservar el contenido de la clave.

```bash
cat ~/.ssh/id_rsa.pub
```

![Localizar la clave pública del controlador](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-controller-public-key.png)

#### Cuenta local y directorio SSH de Windows

##### 76. Crear la cuenta de automatización de Windows

De nuevo en PowerShell, Windows confirma la creación de la cuenta local `ansible`. Usa la solicitud interactiva para evitar que la contraseña quede escrita en la línea de comandos.

```powershell
net user ansible * /add
```

![Crear la cuenta de automatización de Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/create-the-windows-automation-account.png)

##### 77. Verificar el cambio de grupo local

El laboratorio incorpora la cuenta al grupo local Administradores y Windows confirma el cambio. En un entorno permanente concede únicamente los permisos que necesitan las tareas.

```powershell
net localgroup Administradores ansible /add
```

![Verificar el cambio de grupo local](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-local-group-change.png)

##### 78. Detectar la ruta relativa en PowerShell

El comando empieza con `C\Users` y omite los dos puntos después de `C`. PowerShell crea `.ssh` bajo `C:\Windows\system32\C\Users\ansible`. Revisa el directorio principal que muestra la salida.

![Detectar la ruta relativa en PowerShell](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/spot-the-relative-path-in-powershell.png)

##### 79. Comparar la ruta absoluta en el Bloc de notas

El comando del Bloc de notas usa `C:\Users\ansible\.ssh\authorized_keys`. Esta ruta es distinta de la carpeta que se acaba de crear.

```powershell
notepad C:\Users\ansible\.ssh\authorized_keys
```

![Comparar la ruta absoluta en el Bloc de notas](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-the-absolute-path-in-notepad.png)

##### 80. Leer el error de ruta

Windows indica que no encuentra la ruta especificada. Comprueba la carpeta superior antes de crear el archivo de claves autorizadas.

![Leer el error de ruta](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-path-error.png)

##### 81. Localizar la carpeta C inesperada

El cuadro Guardar como se encuentra en `System32`. En la lista aparece una carpeta llamada `C`, coherente con la ruta relativa anterior.

![Localizar la carpeta C inesperada](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-unexpected-c-directory.png)

##### 82. Examinar la carpeta de programas

La instalación de OpenSSH está en Archivos de programa. La ubicación de las claves de usuario depende de la cuenta y de la configuración del servidor.

![Examinar la carpeta de programas](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/inspect-the-program-folder.png)

##### 83. Reconocer la ruta incorrecta repetida

El siguiente comando todavía omite los dos puntos de la unidad. Para indicar una ruta absoluta en Windows, el prefijo debe ser `C:\`.

![Reconocer la ruta incorrecta repetida](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/catch-the-repeated-directory-typo.png)

##### 84. Comprobar los perfiles reales de Windows

En Usuarios solo se ven el perfil público y el de la sesión de escritorio. La grabación pasa a WinRM para administrar Windows.

![Comprobar los perfiles reales de Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-actual-windows-profiles.png)

#### WinRM, estado del cortafuegos y comprobaciones locales

##### 85. Preparar la configuración de WinRM

El controlador contiene los comandos en `cdf.txt`. El destino es la terminal de Windows. La grabación usa HTTP en un laboratorio aislado. En producción utiliza un transporte protegido como HTTPS con validación de certificado.

![Preparar la configuración de WinRM](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/prepare-the-winrm-configuration.png)

##### 86. Iniciar la configuración de WinRM en Windows

Tras salir de SSH, vuelve a PowerShell con privilegios de administrador e inicializa el servicio WinRM.

```powershell
winrm quickconfig -q
```

![Iniciar la configuración de WinRM en Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/start-winrm-configuration-in-windows.png)

##### 87. Comprobar el inicio del servicio

La salida indica el inicio automático retrasado y confirma que se inició el servicio WinRM.

![Comprobar el inicio del servicio](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-service-startup.png)

##### 88. Distinguir el resultado del cortafuegos de los errores de sintaxis

La excepción del cortafuegos quedó habilitada. Dos operaciones posteriores devuelven `Invalid use of command line`. El inicio correcto del servicio no verifica esos ajustes.

![Distinguir el resultado del cortafuegos de los errores de sintaxis](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/separate-the-firewall-result-from-command-errors.png)

##### 89. Comprobar la regla de entrada

La regla `WinRM HTTP` está habilitada y acepta tráfico de entrada. Su perfil es `Any`. En una red administrada limita el acceso a los controladores autorizados.

![Comprobar la regla de entrada](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-inbound-rule.png)

##### 90. Identificar la cuenta y la pertenencia existentes

Windows indica que la cuenta ya existe. El error de sistema 1378 confirma por separado que la cuenta ya pertenece al grupo indicado.

![Identificar la cuenta y la pertenencia existentes](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-existing-account-and-membership.png)

##### 91. Seguir el reinicio de WinRM

Los avisos repetidos indican que PowerShell espera a que se detenga Administración remota de Windows. Espera a que termine antes de consultar el estado del servicio.

![Seguir el reinicio de WinRM](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/follow-the-winrm-restart.png)

##### 92. Leer el error de regla de cortafuegos duplicada

El segundo intento de crear la regla devuelve el error 183 de Windows. La salida anterior ya mostraba esa regla en el almacén de directivas.

![Leer el error de regla de cortafuegos duplicada](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-duplicate-firewall-rule-error.png)

##### 93. Verificar que WinRM está en ejecución

`Get-Service WinRM` devuelve `Running`. Esta comprobación consulta el servicio local de Windows.

```powershell
Get-Service WinRM
```

![Verificar que WinRM está en ejecución](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-that-winrm-is-running.png)

##### 94. Consultar el servicio WS-Management local

`Test-WSMan localhost` devuelve el proveedor Microsoft y la versión 3.0 de la pila. Falta comprobar desde Ubuntu la conexión de Ansible.

```powershell
Test-WSMan localhost
```

![Consultar el servicio WS-Management local](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/query-the-local-ws-management-endpoint.png)

#### Creación del inventario en el directorio correcto

##### 95. Volver a comprobar las dependencias del controlador

De vuelta en Linux, APT informa que tanto `ansible` como `python3-winrm` ya están instalados.

```bash
sudo apt install -y ansible python3-winrm
```

![Volver a comprobar las dependencias del controlador](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recheck-the-controller-dependencies.png)

##### 96. Leer el aviso de directorio inexistente en Nano

Al abrir `/etc/ansible/hosts`, Nano indica que todavía no existe el directorio superior `/etc/ansible`.

![Leer el aviso de directorio inexistente en Nano](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-missing-directory-message-in-nano.png)

##### 97. Reconocer el error de permisos del directorio

Crear un directorio bajo `/etc` sin permisos administrativos da `Permission denied`. El siguiente intento usa `sudo`, pero incluye el nombre del archivo en la ruta del directorio.

![Reconocer el error de permisos del directorio](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-directory-permission-error.png)

##### 98. Distinguir el archivo de inventario de un directorio

La respuesta `Is a directory` revela el segundo problema. Solo `/etc/ansible` debe ser un directorio. El último componente, `hosts`, debe ser un archivo.

![Distinguir el archivo de inventario de un directorio](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/distinguish-the-inventory-file-from-a-directory.png)

##### 99. Corregir la carpeta vacía y volver a abrir el archivo

El primer `rmdir` tiene una errata. El siguiente carece de permisos. El último comando elevado quita el directorio vacío creado por error. En una instalación nueva, crea solo el directorio superior.

```bash
sudo mkdir -p /etc/ansible
```

![Corregir la carpeta vacía y volver a abrir el archivo](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/correct-the-empty-folder-and-reopen-the-file.png)

##### 100. Comprobar el nombre del inventario en Nano

Nano ya abre `/etc/ansible/hosts` como archivo nuevo. Verifica la ruta completa en el título.

```bash
sudo nano /etc/ansible/hosts
```

![Comprobar el nombre del inventario en Nano](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-inventory-filename-in-nano.png)

##### 101. Confirmar el estado de archivo nuevo

La línea de estado indica `New File`. Ya se puede escribir el inventario en la ruta correcta.

![Confirmar el estado de archivo nuevo](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-new-file-state.png)

#### Diagnóstico del primer error de lectura del inventario

##### 102. Localizar la barra de continuación al final de línea

La primera entrada de `[win]` usa una barra invertida al final de la línea del equipo. Esa continuación propia de la terminal impedirá que el analizador INI lea el inventario.

![Localizar la barra de continuación al final de línea](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/spot-the-trailing-continuation-character.png)

##### 103. Ejecutar el primer ping de Windows

El controlador ejecuta el módulo de Windows. El análisis falla antes de intentar una conexión WinRM. El aviso señala la segunda línea del inventario.

```bash
ansible win -m ansible.windows.win_ping
```

![Ejecutar el primer ping de Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/run-the-first-windows-ping.png)

##### 104. Interpretar el error del analizador INI

`No escaped character` identifica la barra invertida final. Ansible solo dispone del equipo local implícito y no encuentra equipos en `win`.

![Interpretar el error del analizador INI](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-ini-parser-error.png)

#### Conexiones rechazadas en 5986, 5985 y 22

##### 105. Distinguir un fallo de lectura de una conexión rechazada

Tras editar el inventario, Ansible encuentra `clientwin`. El primer intento por HTTPS apunta a `10.0.0.201:5986` y devuelve `Connection refused`. Antes se vio que esa dirección pertenece a Ubuntu.

![Distinguir un fallo de lectura de una conexión rechazada](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/distinguish-parsing-from-a-refused-connection.png)

##### 106. Comprobar el puerto de WinRM seleccionado

Se edita el inventario para usar HTTP en el puerto 5985 del servicio Windows del laboratorio. La autenticación básica sobre HTTP puede exponer credenciales. Fuera de una red aislada usa una conexión protegida.

![Comprobar el puerto de WinRM seleccionado](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-selected-winrm-port.png)

##### 107. Comparar el segundo rechazo de conexión

El error ahora menciona el puerto 5985. El destino sigue siendo `10.0.0.201` y vuelve a rechazar la conexión.

![Comparar el segundo rechazo de conexión](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-the-second-port-failure.png)

##### 108. Detectar el cambio a SSH por el puerto 22

El error siguiente ya indica la dirección de Windows `10.0.0.124`, pero el transporte volvió a SSH por el puerto 22. Elegir el módulo de Ansible por sí solo no selecciona WinRM.

![Detectar el cambio a SSH por el puerto 22](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-a-switch-to-ssh-on-port-22.png)

##### 109. Revisar el cambio del perfil de dominio del cortafuegos

La consola de Windows registra un cambio en todo el perfil de dominio del cortafuegos. El efecto va más allá de WinRM. En equipos permanentes conserva el filtrado y limita la regla de administración al controlador.

![Revisar el cambio del perfil de dominio del cortafuegos](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-the-domain-firewall-change.png)

##### 110. Confirmar por separado el rechazo de SSH

Un intento directo de SSH desde PowerShell también recibe `Connection refused` en el puerto 22 de `10.0.0.124`.

![Confirmar por separado el rechazo de SSH](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-refused-ssh-connection-separately.png)

##### 111. Comprobar el transporte utilizado al reintentar

El nuevo intento sigue mostrando SSH. A continuación se comprueba directamente el servicio de escucha WinRM en la máquina Windows.

![Comprobar el transporte utilizado al reintentar](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-transport-used-on-retry.png)

#### Servicio de escucha WinRM y reparación del inventario

##### 112. Verificar la creación del servicio de escucha en Windows

La respuesta de Windows contiene `ResourceCreated`. El selector identifica el transporte HTTP del nuevo servicio de escucha.

![Verificar la creación del servicio de escucha en Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-that-windows-created-the-listener.png)

##### 113. Inspeccionar el servicio de escucha de Windows

La consulta muestra `Transport = HTTP`, `Port = 5985` y `Enabled = true`. Estos valores identifican el punto de conexión de la máquina virtual.

```powershell
winrm enumerate winrm/config/listener
```

![Inspeccionar el servicio de escucha de Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/inspect-the-windows-listener.png)

##### 114. Reconocer el nuevo conflicto de reglas

El intento de crear la regla del cortafuegos vuelve a dar `ResourceExists`. Comprueba la regla existente antes de aplicar más cambios.

![Reconocer el nuevo conflicto de reglas](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-repeated-rule-conflict.png)

##### 115. Reconocer la reaparición del fallo de inventario

Una edición posterior vuelve a provocar el aviso de análisis. Comprueba que cada equipo ocupe una línea INI o coloca los ajustes comunes en una sección de variables del grupo.

![Reconocer la reaparición del fallo de inventario](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-inventory-regression.png)

##### 116. Comprobar el efecto de una lista de equipos vacía

Ansible indica que no pudo leer el inventario. Hasta corregirlo, el módulo carece de un destino Windows.

![Comprobar el efecto de una lista de equipos vacía](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-effect-of-an-empty-host-list.png)

#### Pruebas independientes de Linux y Windows

##### 117. Separar el grupo de Linux en el inventario

Define el alias de Linux `client01` con el usuario SSH `ansible` y el archivo de identidad del controlador. El equipo Windows pertenece a otro grupo.

![Separar el grupo de Linux en el inventario](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/separate-the-linux-inventory-group.png)

##### 118. Verificar el intérprete Python de Linux

`client01` devuelve `SUCCESS`, `/usr/bin/python3`, `changed: false` y `pong`. El módulo ping de Ansible se ejecuta en la máquina administrada.

```bash
ansible linux -m ping
```

![Verificar el intérprete Python de Linux](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-linux-python-interpreter.png)

##### 119. Comparar el resultado del grupo de Windows

La prueba de Windows todavía apunta a la dirección del controlador por el puerto 5985. El rechazo de esa conexión es independiente del éxito en Linux.

![Comparar el resultado del grupo de Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-the-windows-group-result.png)

##### 120. Comprobar WinRM después de reiniciarlo

Después de `Restart-Service WinRM`, el servicio vuelve a `Running`. Verifica la dirección de escucha antes de repetir la prueba de Ansible.

```powershell
Restart-Service WinRM
Get-Service WinRM
```

![Comprobar WinRM después de reiniciarlo](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-winrm-after-its-restart.png)

##### 121. Verificar el prefijo de URL de WS-Management

El servicio sigue habilitado en el puerto 5985. El valor de `URLPrefix` es `wsman`, que coincide con la ruta de los errores de conexión de Ansible.

![Verificar el prefijo de URL de WS-Management](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-ws-management-url-prefix.png)

##### 122. Leer la dirección de escucha

La lista de escucha incluye `10.0.0.124`. Compara este valor con la dirección terminada en `.201` que aparecía en las solicitudes fallidas.

![Leer la dirección de escucha](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-listener-address.png)

#### Corrección del destino y comprobación de la autenticación

##### 123. Reconocer el nuevo error de autenticación

El servidor devuelve `The specified credentials were rejected by the server`. La conexión ya llega a la fase de autenticación.

![Reconocer el nuevo error de autenticación](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-new-authentication-failure.png)

##### 124. Verificar la conectividad TCP hacia Windows

Netcat muestra `succeeded` en `10.0.0.124:5985`. El puerto acepta conexiones independientemente de la cuenta que utiliza Ansible.

```bash
nc -vz 10.0.0.124 5985
```

![Verificar la conectividad TCP hacia Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-tcp-connectivity-to-windows.png)

##### 125. Comparar ambos grupos del inventario

Desde el mismo controlador, `client01` responde `pong` y `clientwin` rechaza las credenciales. La conexión de Linux sigue funcionando.

![Comparar ambos grupos del inventario](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-both-inventory-groups-together.png)

##### 126. Verificar la dirección IPv4 en Windows

El adaptador Ethernet indica `10.0.0.124` con máscara `255.255.255.0`. Así se confirma la dirección de la prueba TCP que respondió correctamente.

```powershell
ipconfig
```

![Verificar la dirección IPv4 en Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-ipv4-directly-on-windows.png)

##### 127. Confirmar el destino Windows corregido

En Nano, el grupo `[win]` ya asocia `clientwin` con `10.0.0.124`. Los demás datos de la cuenta se mantienen privados.

```ini
[win]
clientwin ansible_host=10.0.0.124 ansible_user=ansible ansible_connection=winrm ansible_winrm_transport=basic ansible_winrm_scheme=http ansible_port=5985
```

![Confirmar el destino Windows corregido](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-corrected-windows-destination.png)

##### 128. Guardar y reintentar el módulo de Windows

Después de editar el inventario, vuelve a ejecutar `ansible.windows.win_ping`. El módulo utiliza el equipo y el transporte definidos para `win`.

```bash
ansible win -m ansible.windows.win_ping
```

![Guardar y reintentar el módulo de Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/save-and-retry-the-windows-module.png)

##### 129. Confirmar el primer pong de Windows

`clientwin` ya devuelve `SUCCESS`, `changed: false` y `ping: pong`. El resultado confirma que el módulo se puede ejecutar mediante la conexión de Windows configurada.

![Confirmar el primer pong de Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-first-windows-pong.png)

#### Comprobación final de ambos sistemas

##### 130. Verificar la ruta absoluta de la clave de Linux

La última entrada de Linux muestra `/home/holi/.ssh/id_rsa` como ruta de la clave en el controlador. En el inventario basta con la ruta.

```ini
[linux]
client01 ansible_host=<IP_CLIENTE_LINUX> ansible_user=ansible ansible_ssh_private_key_file=/home/holi/.ssh/id_rsa
```

![Verificar la ruta absoluta de la clave de Linux](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-absolute-linux-key-path.png)

##### 131. Confirmar la lectura del inventario en Nano

El editor indica `Read 5 lines` al leer el inventario compacto de dos grupos.

![Confirmar la lectura del inventario en Nano](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-that-nano-read-the-inventory.png)

##### 132. Repetir la comprobación de Windows

La última ejecución de Windows vuelve a devolver `pong` sin cambios. Así se verifica la conexión después de la última edición del inventario.

![Repetir la comprobación de Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/repeat-the-windows-check.png)

##### 133. Confirmar que Linux sigue respondiendo

Termina comprobando de nuevo `linux`. El mismo controlador ya puede ejecutar módulos en ambos sistemas.

```bash
ansible linux -m ping
```

![Confirmar que Linux sigue respondiendo](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-linux-still-responds.png)

[Video](https://youtu.be/V73lVDKVRG8) · [Comandos](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/commands.es.txt)

---

[Anterior · Webmin y Terraform](../09-webmin-terraform/README.es.md) · [Índice](../../README.es.md) · [Siguiente · Comandos y playbooks](../09-ansible-automation/README.es.md)
