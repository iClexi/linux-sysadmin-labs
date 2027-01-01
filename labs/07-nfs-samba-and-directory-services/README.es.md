<p align="right"><a href="README.md">English</a></p>

# Archivos compartidos y servicios de directorio

> Para proteger los datos personales, esta guía usa nombres de ejemplo en las cuentas, rutas y archivos afectados. Las capturas ocultan esos datos. Conserva las mayúsculas y usa el mismo nombre en cada paso.

## Archivos compartidos entre equipos Linux con NFS

El vídeo usa directorios personales. `lab01` y `lab02` sustituyen a las cuentas del servidor y del cliente. El ejemplo alternativo de los apuntes usa `/srv/nfs/OS3`. Mantén la misma ruta de exportación durante cada prueba.

### 1. Expansión de nombres mediante llaves

Al escapar las llaves, la terminal interpreta `sample{1..100}.txt` como un solo nombre. Tras el error `No such file or directory`, `touch sample{1..100}.txt` expande el intervalo en 100 nombres.

![Expansión de nombres mediante llaves](nfs/images/brace-expansion-for-test-filenames.png)

### 2. Exportación NFS para un cliente

El servidor exporta `/home/lab01/OS3` al cliente `10.0.0.201` con las opciones `rw,sync,no_subtree_check`.

![Exportación NFS para un cliente](nfs/images/nfs-export-restricted-to-one-client.png)

### 3. Aplicar la exportación NFS con el comando correcto

`sudo exports -a` devuelve `command not found`. El archivo se llama `exports` y la orden es `sudo exportfs -a`. Después de `sudo systemctl restart nfs-kernel-server`, la consulta `sudo systemctl status nfs-kernel-server` muestra `active (exited)` con `status=0/SUCCESS`. Comprueba ahora el montaje desde el cliente.

![Aplicar la exportación NFS con el comando correcto](nfs/images/correct-exportfs.png)

### 4. Montaje del recurso

El cliente monta el recurso con `sudo mount 10.0.0.200:/home/lab01/OS3 /home/lab02/mnt/OS3`.

![Montaje del recurso](nfs/images/mounting-the-share.png)

### 5. Montaje persistente

La entrada de `/etc/fstab` conserva la misma ruta remota y el mismo punto de montaje con el tipo de sistema de archivos `nfs`.

![Montaje persistente](nfs/images/persistent-mount-entry.png)

### 6. Propiedad de los archivos en el cliente

El cliente enumera los archivos. El propietario y el grupo aparecen como `nobody` y `nogroup`, un detalle importante al comparar identidades entre equipos.

![Propiedad de los archivos en el cliente](nfs/images/ownership-on-the-client.png)

[Video](https://youtu.be/EsyWZVW4ZCY) · [Apuntes y comandos](nfs/commands.es.txt) · [Guía del tema](nfs/README.es.md)

## Servidor Samba para clientes Windows

Comprobé el recurso `OS3`. `lab01` sustituye a la cuenta local. Los apuntes también incluyen un ejemplo con otro nombre de recurso.

### 1. Habilitar el arranque de los servicios de Samba

Ejecuta `sudo systemctl enable smbd nmbd`. Los dos mensajes muestran cómo systemd sincroniza la configuración de arranque de cada servicio. Comprueba el acceso desde Windows después de configurar el recurso.

![Habilitar el arranque de los servicios de Samba](samba/images/enable-samba-services.png)

### 2. Reglas de acceso a OS3

El recurso `[OS3]` corresponde a `/srv/samba/OS3`. La configuración limita el acceso a `@sambashare`, permite escritura y excluye el acceso de invitados.

![Reglas de acceso a OS3](samba/images/access-rules-for-os3.png)

### 3. Error de red en Windows

Windows informa que no puede acceder a `\\10.0.0.200\OS3`. El cuadro de diálogo identifica la ruta afectada sin precisar la causa.

![Error de red en Windows](samba/images/windows-network-error.png)

### 4. Carpeta compartida en el Explorador

Más adelante, el Explorador de archivos abre el recurso de `10.0.0.200` y muestra, entre otros, los documentos de prueba desde `sample81.txt` hasta `sample87.txt`.

![Carpeta compartida en el Explorador](samba/images/the-shared-folder-in-file-explorer.png)

### 5. Recursos anunciados por Samba

En Ubuntu, `smbclient -L localhost -U lab01` enumera `OS3` como recurso de disco junto a `print$` e `IPC$`.

![Recursos anunciados por Samba](samba/images/services-advertised-by-samba.png)

[Video](https://youtu.be/TQyzKhZ2USY) · [Apuntes y comandos](samba/commands.es.txt) · [Guía del tema](samba/README.es.md)

## Controlador de dominio Samba para Windows

### 1. Habilitar el servicio del controlador de dominio

En el equipo dedicado al controlador de dominio, ejecuta `sudo systemctl unmask samba-ad-dc` y después `sudo systemctl enable --now samba-ad-dc`. La salida muestra la configuración de arranque. Las siguientes comprobaciones identifican el dominio configurado y la función del servidor.

![Habilitar el servicio del controlador de dominio](domain-controller/images/enable-samba-ad-dc.png)

### 2. Identidad del dominio

Samba indica el rol `active directory domain controller`, el nombre de equipo `dc`, el dominio NetBIOS `SO3` y el dominio DNS `so3.inet`.

![Identidad del dominio](domain-controller/images/domain-identity.png)

### 3. Comprobación de la configuración de Samba

`testparm` carga `/etc/samba/smb.conf` y devuelve `ROLE_ACTIVE_DIRECTORY_DC`. La misma salida advierte que la configuración de compatibilidad admite criptografía antigua.

![Comprobación de la configuración de Samba](domain-controller/images/samba-configuration-check.png)

### 4. Selección de cuenta en Windows

El asistente de Windows muestra la cuenta del dominio y el tipo de cuenta local seleccionado.

![Selección de cuenta en Windows](domain-controller/images/account-selection-in-windows.png)

### 5. Sesión del dominio después del reinicio

Después del reinicio, `whoami` devuelve un nombre con el prefijo `so3\`. Ese prefijo identifica el dominio de la sesión de Windows.

![Sesión del dominio después del reinicio](domain-controller/images/domain-session-after-restart.png)

[Video](https://youtu.be/YQltBDej7a0) · [Apuntes y comandos](domain-controller/commands.es.txt) · [Guía del tema](domain-controller/README.es.md)

[Apuntes del laboratorio](notes/overview.es.md) · [Colección](../../README.es.md#nfs-samba-and-directory-services)
