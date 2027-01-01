<p align="right"><a href="README.md">English</a></p>

# Telefonía IP con Issabel

## Central telefónica Issabel en Rocky Linux

Dos arranques se detuvieron en el temporizador. Con `noapic` pude abrir el instalador de Issabel 5. En otra máquina QEMU instalé el sistema, comprobé el acceso al formulario web y verifiqué una llamada con audio en ambos sentidos en una instancia temporal de Asterisk. La administración de extensiones desde Issabel quedó pendiente en esa instalación.

### 1. Localizar el fallo de arranque en Q35

Al arrancar la ISO de Issabel 5 en QEMU, el kernel se detuvo antes de presentar el instalador. La consola identifica `Q35 + ICH9` y muestra `8254 timer not connected to IO-APIC`. Guardé esa línea para compararla con el segundo arranque.

![Localizar el fallo de arranque en Q35](issabel/images/q35-timer-panic.png)

### 2. Repetir el arranque con otro chipset virtual

Probé el tipo de máquina `pc`. La línea de hardware cambió a `i440FX + PIIX` y volvió a aparecer `IO-APIC + timer doesn't work!`. Cambiar únicamente el chipset virtual no permitió superar ese punto.

![Repetir el arranque con otro chipset virtual](issabel/images/pc-timer-panic.png)

### 3. Cambiar los parámetros para un solo arranque

El mensaje del kernel sugería probar `noapic`. En el menú de la ISO edité la entrada seleccionada, añadí un espacio y `noapic` después de `quiet` y arranqué con esa entrada. La última línea muestra el parámetro temporal. La prueba no modificó el gestor de arranque de un sistema instalado.

![Cambiar los parámetros para un solo arranque](issabel/images/one-time-noapic.png)

### 4. Leer el registro del instalador

Esta vez arrancó Anaconda y ejecutó los scripts previos a la instalación. Avisó de un dispositivo de red ya definido en Kickstart. Conviene revisar el adaptador seleccionado antes de configurar la red. El aviso no permite atribuirle el fallo anterior.

![Leer el registro del instalador](issabel/images/anaconda-kickstart-warning.png)

### 5. Abrir el selector de idioma

Anaconda llegó a `WELCOME TO ISSABEL 5.` y ofreció el selector de idioma. Aquí terminó la prueba gráfica. Las dos pantallas siguientes de VirtualBox sirven de referencia para reconocer las opciones del instalador. La instalación en mi segundo disco virtual empieza en el paso 8.

![Abrir el selector de idioma](issabel/images/issabel-language-selection.png)

[Abrir la imagen a tamaño completo](issabel/images/issabel-language-selection.png)

### 6. Distinguir los discos del ejemplo y del laboratorio

En el [tutorial de instalación de Issabel](https://www.youtube.com/watch?v=1Rp6VzMY4fw), el autor marca `ATA VBOX HARDDISK` y la opción `Custom`. El disco de 12,22 GiB pertenece a su máquina de VirtualBox. Antes de confirmar una instalación, comprueba el modelo y la capacidad del destino. En mi segunda prueba usé otro disco vacío.

![Distinguir los discos del ejemplo y del laboratorio](issabel/images/virtualbox-installation-destination.png)

[Abrir la imagen a tamaño completo](issabel/images/virtualbox-installation-destination.png) · Fotograma recortado de [Issabel 5 Installation](https://www.youtube.com/watch?v=1Rp6VzMY4fw) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 7. Comprobar qué versión ofrece la ISO

En la pantalla `SOFTWARE SELECTION` del vídeo está marcado Asterisk 18. El instalador de mi prueba permitía elegir Asterisk 20. Para saber qué versión acabó en el disco consulté el paquete y el ejecutable tras arrancar.

![Comprobar qué versión ofrece la ISO](issabel/images/virtualbox-asterisk-selection.png)

[Abrir la imagen a tamaño completo](issabel/images/virtualbox-asterisk-selection.png) · Fotograma recortado de [Issabel 5 Installation](https://www.youtube.com/watch?v=1Rp6VzMY4fw) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 8. Instalar desde el medio local en un disco vacío

Abrí una segunda máquina QEMU con dos CPU virtuales, 3056 MiB de RAM y un disco de 26 GiB. Arranqué el núcleo y la imagen inicial de la ISO con `inst.text`, `noapic` y un archivo Kickstart separado. Limité el destino al disco virtual `vda`. Anaconda indica `Local media`, conecta `ens3` y crea sistemas ext4.

![Instalar desde el medio local en un disco vacío](issabel/images/isolated-installation-target.png)

[Abrir la imagen a tamaño completo](issabel/images/isolated-installation-target.png)

### 9. Localizar los paquetes de telefonía

Seleccioné el entorno `@^issabelast20`. En la lista aparecen `asterisk20`, `asterisk20-core` e `issabelPBX`. La última línea de la captura corresponde al paquete 904 de 1140. Todavía faltaba verificar el arranque del servicio.

![Localizar los paquetes de telefonía](issabel/images/asterisk-and-issabel-packages.png)

[Abrir la imagen a tamaño completo](issabel/images/asterisk-and-issabel-packages.png)

### 10. Esperar a que termine la verificación

Anaconda verificó el paquete 1140 de 1140, pasó al gestor de arranque y ejecutó la posinstalación. La máquina se apagó al terminar. Para el siguiente arranque retiré la ISO y el medio de Kickstart.

![Esperar a que termine la verificación](issabel/images/boot-loader-and-final-checks.png)

[Abrir la imagen a tamaño completo](issabel/images/boot-loader-and-final-checks.png)

### 11. Resolver la aparente ausencia de Asterisk

El sistema del disco arrancó con `noapic`. La raíz estaba en `/dev/vda5` y `ens3` aparecía conectada. La consulta `rpm -q asterisk` devolvió `package asterisk is not installed`. Busqué el paquete dueño del ejecutable con `rpm -qf /usr/sbin/asterisk` y obtuve `asterisk20-core`. Después `asterisk -V` confirmó la versión 20.12.0.

![Resolver la aparente ausencia de Asterisk](issabel/images/rocky-linux-package-provider.png)

[Abrir la imagen a tamaño completo](issabel/images/rocky-linux-package-provider.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 12. Identificar la cuenta que pide el asistente

La pantalla 1 de 4 pide configurar la cuenta de administración de MariaDB. Es la contraseña de la base de datos. Guardé la imagen con el campo vacío y utilicé un valor temporal exclusivo de la máquina de prueba.

![Identificar la cuenta que pide el asistente](issabel/images/mariadb-first-boot.png)

[Abrir la imagen a tamaño completo](issabel/images/mariadb-first-boot.png)

### 13. Repetir una confirmación que quedó a medias

Al retomar el asistente en la segunda pantalla, introduje una confirmación diferente. Apareció `Password and confirmation do not match!`. Acepté el aviso, volví al primer campo y escribí el mismo valor nuevo en ambas pantallas. El asistente avanzó al paso 3.

![Repetir una confirmación que quedó a medias](issabel/images/mariadb-confirmation-mismatch.png)

[Abrir la imagen a tamaño completo](issabel/images/mariadb-confirmation-mismatch.png)

### 14. Separar el acceso web del acceso a la base

En el paso 3 configuré una contraseña distinta para `admin` de Issabel y la confirmé en el paso 4. Terminar los diálogos solo indica que el asistente aceptó los campos. A continuación comprobé qué servicios habían arrancado.

![Separar el acceso web del acceso a la base](issabel/images/issabel-web-admin-setup.png)

[Abrir la imagen a tamaño completo](issabel/images/issabel-web-admin-setup.png)

### 15. Distinguir el servidor web de la aplicación

Consulté cada servicio con `systemctl is-active`. MariaDB y Apache estaban activos. Asterisk seguía en `activating` y la consola no conectaba. La petición HTTP recibió una redirección 302 y la petición HTTPS devolvió 500. La unidad `issabel-firstboot` también figuraba como fallida.

![Distinguir el servidor web de la aplicación](issabel/images/first-boot-and-web-failure.png)

[Abrir la imagen a tamaño completo](issabel/images/first-boot-and-web-failure.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 16. Comprobar el directorio de ejecución

Al comparar `rpm -V asterisk20-core` con `stat /run/asterisk` vi diferencias de propietario, grupo y modo. Usé `systemd-tmpfiles` para crear el directorio con los atributos del paquete y `restorecon` para recuperar la etiqueta esperada. `matchpathcon -V /run/asterisk` ya lo reconocía, pero la unidad volvía a `auto-restart`.

![Comprobar el directorio de ejecución](issabel/images/runtime-verified-still-restarting.png)

[Abrir la imagen a tamaño completo](issabel/images/runtime-verified-still-restarting.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 17. Seguir la denegación hasta la base local

El registro de auditoría mostraba denegaciones de `map` para `astdb.sqlite3-shm` incluso con la etiqueta correcta. En esta VM añadí una regla local para esa operación de `asterisk_t` sobre archivos del tipo `asterisk_var_lib_t`. El permiso se aplica a ese tipo de archivo. Comprobé que Asterisk permanecía en `running` con SELinux en `Enforcing`. El contador acumulado dejó de aumentar en 204.

![Seguir la denegación hasta la base local](issabel/images/asterisk-service-running.png)

[Abrir la imagen a tamaño completo](issabel/images/asterisk-service-running.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 18. Comprobar la respuesta del formulario

PHP-FPM registró denegaciones de escritura en el directorio de plantillas y las bases `settings.db` y `acl.db`. Ajusté las etiquetas de esas rutas y sus archivos auxiliares con `semanage` y `restorecon`. Repetí la consulta local. El título `Issabel - Login page` y el código 200 identifican la página de entrada. La consulta `pjsip show endpoints` todavía devolvía `No objects found.`

![Comprobar la respuesta del formulario](issabel/images/web-login-response.png)

[Abrir la imagen a tamaño completo](issabel/images/web-login-response.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 19. Reconocer la entrada de Issabel

Esta imagen del [tutorial de instalación por terminal](https://www.youtube.com/watch?v=5e3jHq2TEPs) muestra el formulario vacío. Busca los campos de usuario y contraseña. En mi comprobación anterior consulté el HTML desde la máquina de prueba. La imagen de referencia procede del vídeo.

![Reconocer la entrada de Issabel](issabel/images/issabel-login-reference.png)

[Abrir la imagen a tamaño completo](issabel/images/issabel-login-reference.png) · Fotograma recortado de [Instalación de Issabel 5 en Rocky Linux 8 \| Guía Completa con Script en Terminal](https://www.youtube.com/watch?v=5e3jHq2TEPs) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 20. Diferenciar el idioma de la central

El vídeo de instalación con VirtualBox muestra `Select PBX language` con `English` marcado. Este menú corresponde a la central. La pantalla de idioma del paso 5 pertenecía al instalador del sistema operativo.

![Diferenciar el idioma de la central](issabel/images/pbx-language-reference.png)

[Abrir la imagen a tamaño completo](issabel/images/pbx-language-reference.png) · Fotograma recortado de [Issabel 5 Installation](https://www.youtube.com/watch?v=1Rp6VzMY4fw) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 21. Leer qué controlador SIP está marcado

En el segundo tutorial, la fila resaltada es `chan_sip`, pero el asterisco de selección está junto a `chan_pjsip`. El cuadro indica los puertos 5060 y 5066. En la prueba de software usé PJSIP y un puerto local separado para no interferir con el servicio principal.

![Leer qué controlador SIP está marcado](issabel/images/sip-driver-reference.png)

[Abrir la imagen a tamaño completo](issabel/images/sip-driver-reference.png) · Fotograma recortado de [Instalación de Issabel 5 en Rocky Linux 8 \| Guía Completa con Script en Terminal](https://www.youtube.com/watch?v=5e3jHq2TEPs) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 22. Corregir el inicio de la instancia temporal

Probé el binario instalado con un directorio temporal y una configuración separada. Aunque estaban presentes los módulos solicitados, apareció `Stasis initialization failed.  ASTERISK EXITING!`. El registro también indicaba que faltaba documentación XML. Al enlazar el directorio instalado `/var/lib/asterisk/documentation` en los datos de la prueba, la instancia terminó de arrancar.

![Corregir el inicio de la instancia temporal](issabel/images/stasis-startup-failure.png)

[Abrir la imagen a tamaño completo](issabel/images/stasis-startup-failure.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 23. Registrar dos terminales de software

Creé las extensiones temporales 2221 y 2220 con credenciales distintas. Ambos clientes se registraron por UDP en `127.0.0.1:15060` dentro de la máquina. Cada registro recibió 200. La extensión 2221 llamó a la 2220, recibió `200 OK` y al colgar se confirmó `BYE` en ambos canales.

![Registrar dos terminales de software](issabel/images/sip-registration-and-dialog.png)

[Abrir la imagen a tamaño completo](issabel/images/sip-registration-and-dialog.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 24. Comprobar el audio en las dos direcciones

El registro de llamada (CDR) indica `ANSWERED` y cuatro segundos desde que se contestó. Para verificar el audio envié un tono diferente desde cada extensión. La 2221 recibió los 200 paquetes de 950 Hz y la 2220 recibió los 200 de 600 Hz. Se decodificó el audio PCMU y en cada extremo se midió el tono del otro.

![Comprobar el audio en las dos direcciones](issabel/images/rtp-tones-and-call-record.png)

[Abrir la imagen a tamaño completo](issabel/images/rtp-tones-and-call-record.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 25. Esperar a que termine el arranque desde el disco

Apagué la máquina y volví a arrancar sin la ISO. Aunque la unidad ya aparecía activa, algunas consultas de consola todavía devolvían `No such command`. Esperé a `asterisk -rx 'core waitfullybooted'` y repetí la comprobación. El servicio respondió con `NRestarts=0`, la etiqueta del directorio seguía siendo correcta y HTTPS volvió a responder con 200.

![Esperar a que termine el arranque desde el disco](issabel/images/asterisk-after-restart.png)

[Abrir la imagen a tamaño completo](issabel/images/asterisk-after-restart.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 26. Comparar la llamada después del reinicio

Volví a crear los dos terminales temporales. De 2220 a 2221 recibí 199 de 200 paquetes. En sentido inverso recibí 200 de 200. El audio llegó a ambos lados y el registro volvió a marcar cuatro segundos. El recuento por sí solo no identifica por qué faltó un paquete. Al terminar se cerró la instancia de prueba y se retiró su configuración temporal.

![Comparar la llamada después del reinicio](issabel/images/call-after-restart.png)

[Abrir la imagen a tamaño completo](issabel/images/call-after-restart.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 27. Delimitar lo que funcionó en esta instalación

En el servicio principal seguían faltando los archivos de gestión de la PBX. Las unidades `issabel-firstboot`, `amportal-reload` y `fail2ban` aparecían fallidas. La llamada anterior prueba el motor de telefonía con dos clientes de software dentro de una VM. Quedan por comprobar el alta desde la interfaz de Issabel, la red entre equipos y los teléfonos físicos.

![Delimitar lo que funcionó en esta instalación](issabel/images/management-still-incomplete.png)

[Abrir la imagen a tamaño completo](issabel/images/management-still-incomplete.png) · Extracto del registro local, maquetado para facilitar la lectura.

Consulté la [especificación de registros de llamada de Asterisk](https://docs.asterisk.org/Configuration/Reporting/Call-Detail-Records-CDR/CDR-Specification/) para distinguir el tiempo desde la respuesta (`billsec`) de la duración total. Para interpretar las denegaciones usé la [guía de diagnóstico de SELinux de Red Hat](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/8/html/using_selinux/troubleshooting-problems-related-to-selinux_using-selinux). Los cambios de política corresponden a esta VM.

Los fotogramas atribuidos a Issabel Unified Communications conservan su licencia CC BY. La licencia MIT del repositorio se aplica al material propio.

[Comandos, resultados y pruebas con teléfonos pendientes](issabel/commands.es.txt) · [Guía del tema](issabel/README.es.md)

[Apuntes del laboratorio](notes/overview.es.md) · [Colección](../../README.es.md#issabel)
