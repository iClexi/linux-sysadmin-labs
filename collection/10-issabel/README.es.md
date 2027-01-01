<p align="right"><a href="README.md">English</a></p>

# Administración de servidores Linux

**Página 8 de 8** · [Índice](../../README.es.md) · [Anterior · Comandos y playbooks](../09-ansible-automation/README.es.md)

<a id="issabel"></a>

## Telefonía IP con Issabel

En QEMU, `noapic` me permitió superar el fallo del temporizador y abrir el instalador de Issabel 5. Primero probé el audio con una instancia temporal. En otra instalación di de alta dos extensiones desde Issabel, recuperé la central tras un reinicio y comprobé una llamada con audio en ambos sentidos. Las pruebas se hicieron con clientes de software dentro de una sola máquina virtual.

### 1. Localizar el fallo de arranque en Q35

Al arrancar la ISO de Issabel 5 en QEMU, el kernel se detuvo antes de presentar el instalador. La consola identifica `Q35 + ICH9` y muestra `8254 timer not connected to IO-APIC`. Guardé esa línea para compararla con el segundo arranque.

![Localizar el fallo de arranque en Q35](../../labs/10-issabel-on-rocky-linux/issabel/images/q35-timer-panic.png)

### 2. Repetir el arranque con otro chipset virtual

Probé el tipo de máquina `pc`. La línea de hardware cambió a `i440FX + PIIX` y volvió a aparecer `IO-APIC + timer doesn't work!`. Cambiar únicamente el chipset virtual no permitió superar ese punto.

![Repetir el arranque con otro chipset virtual](../../labs/10-issabel-on-rocky-linux/issabel/images/pc-timer-panic.png)

### 3. Cambiar los parámetros para un solo arranque

El mensaje del kernel sugería probar `noapic`. En el menú de la ISO edité la entrada seleccionada, añadí un espacio y `noapic` después de `quiet` y arranqué con esa entrada. La última línea muestra el parámetro temporal. La prueba no modificó el gestor de arranque de un sistema instalado.

![Cambiar los parámetros para un solo arranque](../../labs/10-issabel-on-rocky-linux/issabel/images/one-time-noapic.png)

### 4. Leer el registro del instalador

Esta vez arrancó Anaconda y ejecutó los scripts previos a la instalación. Avisó de un dispositivo de red ya definido en Kickstart. Conviene revisar el adaptador seleccionado antes de configurar la red. El aviso no permite atribuirle el fallo anterior.

![Leer el registro del instalador](../../labs/10-issabel-on-rocky-linux/issabel/images/anaconda-kickstart-warning.png)

### 5. Abrir el selector de idioma

Anaconda llegó a `WELCOME TO ISSABEL 5.` y ofreció el selector de idioma. Aquí terminó la prueba gráfica. Las dos pantallas siguientes de VirtualBox sirven de referencia para reconocer las opciones del instalador. La instalación en mi segundo disco virtual empieza en el paso 8.

![Abrir el selector de idioma](../../labs/10-issabel-on-rocky-linux/issabel/images/issabel-language-selection.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/issabel-language-selection.png)

### 6. Distinguir los discos del ejemplo y del laboratorio

En el [tutorial de instalación de Issabel](https://www.youtube.com/watch?v=1Rp6VzMY4fw), el autor marca `ATA VBOX HARDDISK` y la opción `Custom`. El disco de 12,22 GiB pertenece a su máquina de VirtualBox. Antes de confirmar una instalación, comprueba el modelo y la capacidad del destino. En mi segunda prueba usé otro disco vacío.

![Distinguir los discos del ejemplo y del laboratorio](../../labs/10-issabel-on-rocky-linux/issabel/images/virtualbox-installation-destination.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/virtualbox-installation-destination.png) · Fotograma recortado de [Issabel 5 Installation](https://www.youtube.com/watch?v=1Rp6VzMY4fw) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 7. Comprobar qué versión ofrece la ISO

En la pantalla `SOFTWARE SELECTION` del vídeo está marcado Asterisk 18. El instalador de mi prueba permitía elegir Asterisk 20. Para saber qué versión acabó en el disco consulté el paquete y el ejecutable tras arrancar.

![Comprobar qué versión ofrece la ISO](../../labs/10-issabel-on-rocky-linux/issabel/images/virtualbox-asterisk-selection.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/virtualbox-asterisk-selection.png) · Fotograma recortado de [Issabel 5 Installation](https://www.youtube.com/watch?v=1Rp6VzMY4fw) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 8. Instalar desde el medio local en un disco vacío

Abrí una segunda máquina QEMU con dos CPU virtuales, 3056 MiB de RAM y un disco de 26 GiB. Arranqué el núcleo y la imagen inicial de la ISO con `inst.text`, `noapic` y un archivo Kickstart separado. Limité el destino al disco virtual `vda`. Anaconda indica `Local media`, conecta `ens3` y crea sistemas ext4.

![Instalar desde el medio local en un disco vacío](../../labs/10-issabel-on-rocky-linux/issabel/images/isolated-installation-target.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/isolated-installation-target.png)

### 9. Localizar los paquetes de telefonía

Seleccioné el entorno `@^issabelast20`. En la lista aparecen `asterisk20`, `asterisk20-core` e `issabelPBX`. La última línea de la captura corresponde al paquete 904 de 1140. Todavía faltaba verificar el arranque del servicio.

![Localizar los paquetes de telefonía](../../labs/10-issabel-on-rocky-linux/issabel/images/asterisk-and-issabel-packages.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/asterisk-and-issabel-packages.png)

### 10. Esperar a que termine la verificación

Anaconda verificó el paquete 1140 de 1140, pasó al gestor de arranque y ejecutó la posinstalación. La máquina se apagó al terminar. Para el siguiente arranque retiré la ISO y el medio de Kickstart.

![Esperar a que termine la verificación](../../labs/10-issabel-on-rocky-linux/issabel/images/boot-loader-and-final-checks.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/boot-loader-and-final-checks.png)

### 11. Resolver la aparente ausencia de Asterisk

El sistema del disco arrancó con `noapic`. La raíz estaba en `/dev/vda5` y `ens3` aparecía conectada. La consulta `rpm -q asterisk` devolvió `package asterisk is not installed`. Busqué el paquete dueño del ejecutable con `rpm -qf /usr/sbin/asterisk` y obtuve `asterisk20-core`. Después `asterisk -V` confirmó la versión 20.12.0.

![Resolver la aparente ausencia de Asterisk](../../labs/10-issabel-on-rocky-linux/issabel/images/rocky-linux-package-provider.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/rocky-linux-package-provider.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 12. Identificar la cuenta que pide el asistente

La pantalla 1 de 4 pide configurar la cuenta de administración de MariaDB. Es la contraseña de la base de datos. Guardé la imagen con el campo vacío y utilicé un valor temporal exclusivo de la máquina de prueba.

![Identificar la cuenta que pide el asistente](../../labs/10-issabel-on-rocky-linux/issabel/images/mariadb-first-boot.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/mariadb-first-boot.png)

### 13. Repetir una confirmación que quedó a medias

Al retomar el asistente en la segunda pantalla, introduje una confirmación diferente. Apareció `Password and confirmation do not match!`. Acepté el aviso, volví al primer campo y escribí el mismo valor nuevo en ambas pantallas. El asistente avanzó al paso 3.

![Repetir una confirmación que quedó a medias](../../labs/10-issabel-on-rocky-linux/issabel/images/mariadb-confirmation-mismatch.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/mariadb-confirmation-mismatch.png)

### 14. Separar el acceso web del acceso a la base

En el paso 3 configuré una contraseña distinta para `admin` de Issabel y la confirmé en el paso 4. Terminar los diálogos solo indica que el asistente aceptó los campos. A continuación comprobé qué servicios habían arrancado.

![Separar el acceso web del acceso a la base](../../labs/10-issabel-on-rocky-linux/issabel/images/issabel-web-admin-setup.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/issabel-web-admin-setup.png)

### 15. Distinguir el servidor web de la aplicación

Consulté cada servicio con `systemctl is-active`. MariaDB y Apache estaban activos. Asterisk seguía en `activating` y la consola no conectaba. La petición HTTP recibió una redirección 302 y la petición HTTPS devolvió 500. La unidad `issabel-firstboot` también figuraba como fallida.

![Distinguir el servidor web de la aplicación](../../labs/10-issabel-on-rocky-linux/issabel/images/first-boot-and-web-failure.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/first-boot-and-web-failure.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 16. Comprobar el directorio de ejecución

Al comparar `rpm -V asterisk20-core` con `stat /run/asterisk` vi diferencias de propietario, grupo y modo. Usé `systemd-tmpfiles` para crear el directorio con los atributos del paquete y `restorecon` para recuperar la etiqueta esperada. `matchpathcon -V /run/asterisk` ya lo reconocía, pero la unidad volvía a `auto-restart`.

![Comprobar el directorio de ejecución](../../labs/10-issabel-on-rocky-linux/issabel/images/runtime-verified-still-restarting.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/runtime-verified-still-restarting.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 17. Seguir la denegación hasta la base local

El registro de auditoría mostraba denegaciones de `map` para `astdb.sqlite3-shm` incluso con la etiqueta correcta. En esta VM añadí una regla local para esa operación de `asterisk_t` sobre archivos del tipo `asterisk_var_lib_t`. El permiso se aplica a ese tipo de archivo. Comprobé que Asterisk permanecía en `running` con SELinux en `Enforcing`. El contador acumulado dejó de aumentar en 204.

![Seguir la denegación hasta la base local](../../labs/10-issabel-on-rocky-linux/issabel/images/asterisk-service-running.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/asterisk-service-running.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 18. Comprobar la respuesta del formulario

PHP-FPM registró denegaciones de escritura en el directorio de plantillas y las bases `settings.db` y `acl.db`. Ajusté las etiquetas de esas rutas y sus archivos auxiliares con `semanage` y `restorecon`. Repetí la consulta local. El título `Issabel - Login page` y el código 200 identifican la página de entrada. La consulta `pjsip show endpoints` todavía devolvía `No objects found.`

![Comprobar la respuesta del formulario](../../labs/10-issabel-on-rocky-linux/issabel/images/web-login-response.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/web-login-response.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 19. Reconocer la entrada de Issabel

Esta imagen del [tutorial de instalación por terminal](https://www.youtube.com/watch?v=5e3jHq2TEPs) muestra el formulario vacío. Busca los campos de usuario y contraseña. En mi comprobación anterior consulté el HTML desde la máquina de prueba. La imagen de referencia procede del vídeo.

![Reconocer la entrada de Issabel](../../labs/10-issabel-on-rocky-linux/issabel/images/issabel-login-reference.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/issabel-login-reference.png) · Fotograma recortado de [Instalación de Issabel 5 en Rocky Linux 8 \| Guía Completa con Script en Terminal](https://www.youtube.com/watch?v=5e3jHq2TEPs) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 20. Diferenciar el idioma de la central

El vídeo de instalación con VirtualBox muestra `Select PBX language` con `English` marcado. Este menú corresponde a la central. La pantalla de idioma del paso 5 pertenecía al instalador del sistema operativo.

![Diferenciar el idioma de la central](../../labs/10-issabel-on-rocky-linux/issabel/images/pbx-language-reference.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/pbx-language-reference.png) · Fotograma recortado de [Issabel 5 Installation](https://www.youtube.com/watch?v=1Rp6VzMY4fw) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 21. Leer qué controlador SIP está marcado

En el segundo tutorial, la fila resaltada es `chan_sip`, pero el asterisco de selección está junto a `chan_pjsip`. El cuadro indica los puertos 5060 y 5066. En la prueba de software usé PJSIP y un puerto local separado para no interferir con el servicio principal.

![Leer qué controlador SIP está marcado](../../labs/10-issabel-on-rocky-linux/issabel/images/sip-driver-reference.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/sip-driver-reference.png) · Fotograma recortado de [Instalación de Issabel 5 en Rocky Linux 8 \| Guía Completa con Script en Terminal](https://www.youtube.com/watch?v=5e3jHq2TEPs) · Issabel Unified Communications · [CC BY](https://creativecommons.org/licenses/by/4.0/).

### 22. Corregir el inicio de la instancia temporal

Probé el binario instalado con un directorio temporal y una configuración separada. Aunque estaban presentes los módulos solicitados, apareció `Stasis initialization failed.  ASTERISK EXITING!`. El registro también indicaba que faltaba documentación XML. Al enlazar el directorio instalado `/var/lib/asterisk/documentation` en los datos de la prueba, la instancia terminó de arrancar.

![Corregir el inicio de la instancia temporal](../../labs/10-issabel-on-rocky-linux/issabel/images/stasis-startup-failure.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/stasis-startup-failure.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 23. Registrar dos terminales de software

Creé las extensiones temporales 2221 y 2220 con credenciales distintas. Ambos clientes se registraron por UDP en `127.0.0.1:15060` dentro de la máquina. Cada registro recibió 200. La extensión 2221 llamó a la 2220, recibió `200 OK` y al colgar se confirmó `BYE` en ambos canales.

![Registrar dos terminales de software](../../labs/10-issabel-on-rocky-linux/issabel/images/sip-registration-and-dialog.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/sip-registration-and-dialog.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 24. Comprobar el audio en las dos direcciones

El registro de llamada (CDR) indica `ANSWERED` y cuatro segundos desde que se contestó. Para verificar el audio envié un tono diferente desde cada extensión. La 2221 recibió los 200 paquetes de 950 Hz y la 2220 recibió los 200 de 600 Hz. Se decodificó el audio PCMU y en cada extremo se midió el tono del otro.

![Comprobar el audio en las dos direcciones](../../labs/10-issabel-on-rocky-linux/issabel/images/rtp-tones-and-call-record.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/rtp-tones-and-call-record.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 25. Esperar a que termine el arranque desde el disco

Apagué la máquina y volví a arrancar sin la ISO. Aunque la unidad ya aparecía activa, algunas consultas de consola todavía devolvían `No such command`. Esperé a `asterisk -rx 'core waitfullybooted'` y repetí la comprobación. El servicio respondió con `NRestarts=0`, la etiqueta del directorio seguía siendo correcta y HTTPS volvió a responder con 200.

![Esperar a que termine el arranque desde el disco](../../labs/10-issabel-on-rocky-linux/issabel/images/asterisk-after-restart.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/asterisk-after-restart.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 26. Comparar la llamada después del reinicio

Volví a crear los dos terminales temporales. De 2220 a 2221 recibí 199 de 200 paquetes. En sentido inverso recibí 200 de 200. El audio llegó a ambos lados y el registro volvió a marcar cuatro segundos. El recuento por sí solo no identifica por qué faltó un paquete. Al terminar se cerró la instancia de prueba y se retiró su configuración temporal.

![Comparar la llamada después del reinicio](../../labs/10-issabel-on-rocky-linux/issabel/images/call-after-restart.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/call-after-restart.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 27. Delimitar lo que funcionó en esta instalación

En el servicio principal seguían faltando los archivos de gestión de la PBX. Las unidades `issabel-firstboot`, `amportal-reload` y `fail2ban` aparecían fallidas. La llamada anterior prueba el motor de telefonía con dos clientes de software dentro de una VM. Para comprobar el alta desde Issabel preparé otra instalación. Las pruebas siguientes corresponden a esa máquina.

![Delimitar lo que funcionó en esta instalación](../../labs/10-issabel-on-rocky-linux/issabel/images/management-still-incomplete.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/management-still-incomplete.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 28. Separar el primer arranque del asistente

Para probar la central de Issabel preparé una tercera VM aislada. Hice que el asistente esperara una condición local. Con `systemctl show asterisk -p NRestarts` vi 1128 reinicios aunque el servicio figuraba activo. Faltaba el socket de control, la página devolvía 500 y el instalador aún estaba pendiente.

![Separar el primer arranque del asistente](../../labs/10-issabel-on-rocky-linux/issabel/images/third-installation-preflight.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/third-installation-preflight.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 29. Esperar a que Asterisk acepte consultas

Contrasté las denegaciones con las del ensayo anterior y apliqué en la VM los ajustes de la base local y las rutas de la aplicación. Esperé a que MariaDB respondiera, a que `asterisk -rx 'core waitfullybooted'` confirmara el arranque y a que apareciera el formulario. Con el contador estable en 1130, cumplí la condición del laboratorio e inicié `issabel-firstboot.service`.

![Esperar a que Asterisk acepte consultas](../../labs/10-issabel-on-rocky-linux/issabel/images/firstboot-readiness-check.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/firstboot-readiness-check.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 30. Identificar el inicio de la instalación de IssabelPBX

En la consola del huésped apareció `Installing IssabelPBX, please wait...`. Dejé que avanzara antes de consultar los archivos. El mensaje confirma que la instalación empezó.

![Identificar el inicio de la instalación de IssabelPBX](../../labs/10-issabel-on-rocky-linux/issabel/images/install-pbx-console.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/install-pbx-console.png)

### 31. Seguir la instalación de las tablas

El asistente pasó a `Applying MariaDB script` e identificó `endpointconfig_install.sql`. Dejé que el propio asistente ejecutara el script. Esta pantalla muestra la fase de carga de la base de datos.

![Seguir la instalación de las tablas](../../labs/10-issabel-on-rocky-linux/issabel/images/endpoint-schema-console.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/endpoint-schema-console.png)

### 32. Comprobar qué archivos aparecieron

Busqué `amportal`, el archivo de entrada del administrador y la configuración de Asterisk. En esta VM ya existían `config.php`, `extensions.conf` y `pjsip.conf`. Comprobé la presencia de las dos carpetas de MariaDB sin mostrar su contenido. El asistente seguía en curso.

![Comprobar qué archivos aparecieron](../../labs/10-issabel-on-rocky-linux/issabel/images/pbx-management-files.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/pbx-management-files.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 33. Elegir el idioma de la central

En `Select PBX language` marqué `Spanish` y confirmé con `OK`. El asterisco señala la selección de esta máquina. El ejemplo anterior de VirtualBox mostraba la selección del autor del vídeo.

![Elegir el idioma de la central](../../labs/10-issabel-on-rocky-linux/issabel/images/spanish-selected-console.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/spanish-selected-console.png)

### 34. Seleccionar el controlador predeterminado

Elegí `chan_pjsip`. La pantalla anuncia el puerto principal 5060 y el secundario 5066. Comprobé después cuál utilizaba realmente el transporte UDP antes de configurar los clientes.

![Seleccionar el controlador predeterminado](../../labs/10-issabel-on-rocky-linux/issabel/images/pjsip-selected-console.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/pjsip-selected-console.png)

### 35. Localizar el registro que necesita Fail2Ban

Durante la instalación consulté `systemctl is-active fail2ban` y probé la configuración con `fail2ban-client -t`. El mensaje identifica el filtro de Asterisk. Faltaba un registro utilizable en `/var/log/asterisk/messages`.

![Localizar el registro que necesita Fail2Ban](../../labs/10-issabel-on-rocky-linux/issabel/images/asterisk-log-required.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/asterisk-log-required.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 36. Registrar cómo terminó el asistente

La marca `/installamp` desapareció, pero `journalctl -b -u issabel-firstboot` mostró `status=1/HUP`. Conservé ese resultado y comprobé cada servicio por separado. En esta consulta todavía no había extensiones PJSIP.

![Registrar cómo terminó el asistente](../../labs/10-issabel-on-rocky-linux/issabel/images/wizard-service-hangup.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/wizard-service-hangup.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 37. Seguir los enlaces de configuración

Con `readlink -e` comparé las rutas de Asterisk con sus destinos. Quince enlaces llevaban a archivos de configuración con etiquetas de contenido web. Ajusté únicamente esos destinos en la VM, recargué el registro y comprobé con `asterisk -rx 'logger show channels'` que aparecieran `messages`, `security` y `full`.

![Seguir los enlaces de configuración](../../labs/10-issabel-on-rocky-linux/issabel/images/pbx-log-files-enabled.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/pbx-log-files-enabled.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 38. Comprobar Fail2Ban después de recuperar el registro

Repetí `fail2ban-client -t` e inicié el servicio. Tras recibir `pong` de `fail2ban-client ping`, consulté `fail2ban-client status asterisk` y `fail2ban-client status apache-auth`. Ambas consultas devolvieron el estado del filtro solicitado.

![Comprobar Fail2Ban después de recuperar el registro](../../labs/10-issabel-on-rocky-linux/issabel/images/verify-two-jails.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/verify-two-jails.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 39. Llegar al formulario de extensiones

La dirección directa había devuelto 500. Con una cuenta de prueba inicié sesión en el panel, seguí **PBX → Configuración PBX → Extensiones** y encontré el dispositivo PJSIP genérico. En esta VM usé un cliente local que envió los formularios del panel. Este registro resume el recorrido. No pude aislar la causa del primer 500.

![Llegar al formulario de extensiones](../../labs/10-issabel-on-rocky-linux/issabel/images/extension-menu-device.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/extension-menu-device.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 40. Detectar un alta que no se guardó

Seleccioné PJSIP genérico e introduje `2220` y el nombre `Lab 2220`. Dejé el buzón desactivado. El envío terminó, pero al consultar de nuevo la lista seguía habiendo cero extensiones. La última línea corresponde a la comprobación que exigía ver el número guardado.

![Detectar un alta que no se guardó](../../labs/10-issabel-on-rocky-linux/issabel/images/first-save-no-extension.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/first-save-no-extension.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 41. Comprobar la lectura de la plantilla del buzón

El error apuntaba al guardado de una configuración vacía en el módulo de buzón. El registro de auditoría confirmó que PHP no podía leer `voicemail.conf`. Verifiqué que la plantilla solo incluía dos archivos locales y ninguna cuenta de abonado. Apliqué la etiqueta de lectura de la VM a esa plantilla y conservé propietario, grupo y modo.

![Comprobar la lectura de la plantilla del buzón](../../labs/10-issabel-on-rocky-linux/issabel/images/empty-voicemail-template.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/empty-voicemail-template.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 42. Guardar 2220 y 2221 desde el panel

Repetí el alta de 2220. Una nueva visita al menú confirmó el número, aunque mi primer informe de respuesta había fallado al mostrar caracteres. Añadí 2221 con otro nombre y una clave distinta. Al volver a abrir Extensiones aparecieron ambos números. Los dos usan el contexto `from-internal`.

![Guardar 2220 y 2221 desde el panel](../../labs/10-issabel-on-rocky-linux/issabel/images/two-managed-extensions.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/two-managed-extensions.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 43. Leer el selector y la lista de extensiones

A la izquierda se ve `Dispositivo PJSIP genérico - Port:5060`. A la derecha aparecen `2220: Lab 2220` y `2221: Lab 2221`. Tomé estos dos fragmentos del panel tras el reinicio, cuando los números ya estaban guardados. Para comprobar si los clientes están registrados hace falta consultar los contactos.

![Leer el selector y la lista de extensiones](../../labs/10-issabel-on-rocky-linux/issabel/images/extension-panel-detail.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/extension-panel-detail.png) · Vista parcial del formulario y del menú de la VM. Rendericé juntos los dos fragmentos con sus estilos locales, sin controles de envío ni datos de acceso.

### 44. Aplicar la configuración guardada

Comprobé que no hubiera canales activos e inicié `amportal-reload.service`. La unidad terminó con `ExecMainStatus=0`. En `asterisk -rx 'pjsip show transports'` conté cuatro transportes. El que usé para la prueba fue UDP 5060.

![Aplicar la configuración guardada](../../labs/10-issabel-on-rocky-linux/issabel/images/apply-two-extensions.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/apply-two-extensions.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 45. Comprobar los números en el plan de marcado

`pjsip show endpoints` ya incluía 2220 y 2221. Consulté `dialplan show 2220@from-internal` y repetí la consulta para 2221. Ninguno tenía una ruta de marcado activa. El panel ya había guardado los dos dispositivos.

![Comprobar los números en el plan de marcado](../../labs/10-issabel-on-rocky-linux/issabel/images/internal-route-missing.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/internal-route-missing.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 46. Identificar qué módulo faltaba

`extensions_additional.conf` contenía los números. Sin embargo, `module show like pbx_config.so` devolvió `Not Running`. El controlador PJSIP y la aplicación de marcado estaban activos. Al intentar recargar el módulo, la consola indicó que primero debía cargarlo.

![Identificar qué módulo faltaba](../../labs/10-issabel-on-rocky-linux/issabel/images/text-dialplan-module.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/text-dialplan-module.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 47. Cargar el plan de marcado

Con la central sin llamadas ejecuté `asterisk -rx 'module load pbx_config.so'`. Aparecieron `from-internal` y `ext-local`. El resumen de 363 extensiones cuenta las entradas del plan completo, incluidas las internas de la aplicación. Solo creé dos cuentas de prueba.

![Cargar el plan de marcado](../../labs/10-issabel-on-rocky-linux/issabel/images/pbx-config-start.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/pbx-config-start.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 48. Llamar a través de la central de Issabel

Registré dos clientes de software en `127.0.0.1:5060` y llamé de 2221 a 2220. Los dos registros y la invitación recibieron una respuesta 200. Tras colgar comprobé los tonos PCMU. Llegaron 199 de 200 paquetes con el tono de 950 Hz y los 200 con el de 600 Hz.

![Llamar a través de la central de Issabel](../../labs/10-issabel-on-rocky-linux/issabel/images/managed-call.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/managed-call.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 49. Volver a arrancar desde el disco

Apagué la VM y arranqué la misma instalación sin la ISO. El panel volvió a responder con 200, pero `systemctl show asterisk -p NRestarts` pasó de 2 a 3 durante la consulta y acabó en 13 antes de detener el servicio. El asistente había quedado fuera de este arranque por la condición del laboratorio.

![Volver a arrancar desde el disco](../../labs/10-issabel-on-rocky-linux/issabel/images/first-boot-after-setup.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/first-boot-after-setup.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 50. Aislar el fallo de arranque

Guardé `modules.conf`. Probé por separado el orden de carga, el reconocimiento de voz, los componentes de medios y otros módulos opcionales. El fallo persistió. Al apartar temporalmente los siete módulos ODBC en la copia de laboratorio, Asterisk terminó de arrancar. Esta fue una prueba de diagnóstico y restauré la lista original más adelante.

![Aislar el fallo de arranque](../../labs/10-issabel-on-rocky-linux/issabel/images/odbc-comparison.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/odbc-comparison.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 51. Seguir la referencia a la carpeta ODBC

Al abrir de nuevo el panel encontré los dos números y repetí la llamada. El CSV local ya contabilizaba dos llamadas contestadas. Seguí la directiva `#include odbc/*.conf` de `func_odbc.conf`. La carpeta era un enlace a un directorio del módulo web con un solo archivo de configuración.

![Seguir la referencia a la carpeta ODBC](../../labs/10-issabel-on-rocky-linux/issabel/images/odbc-path.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/odbc-path.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 52. Restaurar los módulos de la central

La auditoría registró una denegación de lectura de Asterisk sobre ese directorio. Comprobé el destino con `readlink -e` y las etiquetas con `matchpathcon`. Ajusté las etiquetas de la carpeta y de su único archivo en la VM. Con cero canales activos recuperé el `modules.conf` original y lo comparé byte a byte con la copia.

![Restaurar los módulos de la central](../../labs/10-issabel-on-rocky-linux/issabel/images/odbc-restore.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/odbc-restore.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 53. Buscar una regresión en el acceso web

Asterisk arrancó con la configuración original y los módulos ODBC, pero el formulario web volvió a dar 500. La traza de `index.php` apuntó al listado del directorio. El registro de auditoría confirmó que esta vez quien no podía leerlo era PHP.

![Buscar una regresión en el acceso web](../../labs/10-issabel-on-rocky-linux/issabel/images/web-and-pbx-diverge.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/web-and-pbx-diverge.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 54. Comprobar el acceso de los dos servicios

Apliqué una etiqueta específica a ese directorio de la VM para permitir su lectura por los dos servicios. No añadí reglas de escritura. El archivo incluido conservó la etiqueta de Asterisk. Repetí la consulta web, obtuve 200 y comprobé que el contador de reinicios seguía a cero con SELinux en `Enforcing`.

![Comprobar el acceso de los dos servicios](../../labs/10-issabel-on-rocky-linux/issabel/images/odbc-web-read.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/odbc-web-read.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 55. Reiniciar Asterisk con su configuración original

Comprobé que no hubiera llamadas y reinicié el servicio con `systemctl restart asterisk`. Esperé a `core waitfullybooted`. Volvieron los siete módulos ODBC y `pbx_config.so`. Verifiqué por separado la respuesta HTTPS y `fail2ban-client ping`. En este punto aún no había clientes registrados.

![Reiniciar Asterisk con su configuración original](../../labs/10-issabel-on-rocky-linux/issabel/images/restart-with-all-modules.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/restart-with-all-modules.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 56. Revisar de nuevo las rutas de 2220 y 2221

Abrí otra sesión en el panel y confirmé que conservaba las extensiones. Consulté ambos números en `from-internal` y en `ext-local`. Las cuatro consultas devolvieron rutas. El total de tres objetos PJSIP incluye un objeto adicional de la central. Los dos números de este ensayo fueron 2220 y 2221.

![Revisar de nuevo las rutas de 2220 y 2221](../../labs/10-issabel-on-rocky-linux/issabel/images/internal-routes-ready.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/internal-routes-ready.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 57. Medir el audio tras restaurar los módulos

Registré de nuevo los clientes y repetí la llamada. Los dos extremos confirmaron el cierre. Cada lado recibió 200 de 200 paquetes RTP con el tono generado por el otro. Esta medición corresponde al bucle local de la VM. Una llamada entre equipos puede recorrer una red distinta.

![Medir el audio tras restaurar los módulos](../../labs/10-issabel-on-rocky-linux/issabel/images/managed-call-restored.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/managed-call-restored.png) · Extracto del registro local, maquetado para facilitar la lectura.

### 58. Contrastar la duración y el estado final

Filtré el CSV local por origen 2221, destino 2220 y estado `ANSWERED`. Encontré tres llamadas en esta instalación. La última registró cuatro segundos tras la respuesta. El contador de canales quedó a cero. Comprobé el audio con los tonos y los paquetes, y la duración con el registro de llamadas.

![Contrastar la duración y el estado final](../../labs/10-issabel-on-rocky-linux/issabel/images/final-local-call-record.png)

[Abrir la imagen a tamaño completo](../../labs/10-issabel-on-rocky-linux/issabel/images/final-local-call-record.png) · Extracto del registro local, maquetado para facilitar la lectura.

El último reinicio fue del servicio Asterisk. No repetí un arranque completo de la máquina después del ajuste final. `issabel-firstboot` había terminado con `HUP` y `fixfonts.service` seguía fallando por la ausencia de `hyla.conf`. Quedan por comprobar dos teléfonos en equipos separados. No se probaron troncales, fax ni llamadas externas.

Para interpretar el formulario usé la [guía de extensiones de Issabel](https://ccmanual.issabel.com/es/pbx-setup/extensions-creation.html). Para revisar el arranque consulté la documentación de Asterisk sobre [carga de módulos](https://docs.asterisk.org/Configuration/Core-Configuration/Configuring-the-Asterisk-Module-Loader/) y [conexiones ODBC](https://docs.asterisk.org/Configuration/Interfaces/Back-end-Database-and-Realtime-Connectivity/ODBC/Configuring-res_odbc/).

Consulté la [especificación de registros de llamada de Asterisk](https://docs.asterisk.org/Configuration/Reporting/Call-Detail-Records-CDR/CDR-Specification/) para distinguir el tiempo desde la respuesta (`billsec`) de la duración total. Para interpretar las denegaciones usé la [guía de diagnóstico de SELinux de Red Hat](https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/8/html/using_selinux/troubleshooting-problems-related-to-selinux_using-selinux). Los cambios de política corresponden a esta VM.

Los fotogramas atribuidos a Issabel Unified Communications conservan su licencia CC BY. La licencia MIT del repositorio se aplica al material propio.

[Comandos, resultados y pruebas con teléfonos pendientes](../../labs/10-issabel-on-rocky-linux/issabel/commands.es.txt) · [Guía del tema](../../labs/10-issabel-on-rocky-linux/issabel/README.es.md)

[Guía del módulo](../../labs/10-issabel-on-rocky-linux/README.es.md)

---

Michael Robles · [Licencia MIT](../../docs/LICENSE.es.md)

---

[Anterior · Comandos y playbooks](../09-ansible-automation/README.es.md) · [Índice](../../README.es.md)
