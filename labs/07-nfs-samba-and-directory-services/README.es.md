<p align="right"><a href="README.md">English</a></p>

# Archivos compartidos y servicios de directorio

## Archivos compartidos entre equipos Linux con NFS

#### 1. Expansión de nombres mediante llaves

Al escapar las llaves, la terminal interpreta `Adrian{1..100}.txt` como un solo nombre. Tras el error `No such file or directory`, `touch Adrian{1..100}.txt` expande el intervalo en 100 nombres.

![Expansión de nombres mediante llaves](nfs/images/brace-expansion-for-test-filenames.png)

#### 2. Exportación NFS para un cliente

El servidor exporta `/home/michael20250845/OS3` al cliente `10.0.0.201` con las opciones `rw,sync,no_subtree_check`.

![Exportación NFS para un cliente](nfs/images/nfs-export-restricted-to-one-client.png)

#### 3. Montaje del recurso

El cliente monta el recurso con `sudo mount 10.0.0.200:/home/michael20250845/OS3 /home/holi/mnt/OS3`.

![Montaje del recurso](nfs/images/mounting-the-share.png)

#### 4. Montaje persistente

La entrada de `/etc/fstab` conserva la misma ruta remota y el mismo punto de montaje con el tipo de sistema de archivos `nfs`.

![Montaje persistente](nfs/images/persistent-mount-entry.png)

#### 5. Propiedad de los archivos en el cliente

El cliente enumera los archivos. El propietario y el grupo aparecen como `nobody` y `nogroup`, un detalle importante al comparar identidades entre equipos.

![Propiedad de los archivos en el cliente](nfs/images/ownership-on-the-client.png)

[Video](https://youtu.be/EsyWZVW4ZCY) · [Comandos](nfs/commands.es.txt)

## Servidor Samba para clientes Windows

#### 1. Reglas de acceso a OS3

El recurso `[OS3]` corresponde a `/srv/samba/OS3`. La configuración limita el acceso a `@sambashare`, permite escritura y excluye el acceso de invitados.

![Reglas de acceso a OS3](samba/images/access-rules-for-os3.png)

#### 2. Error de red en Windows

Windows informa que no puede acceder a `\\10.0.0.200\OS3`. El cuadro de diálogo identifica la ruta afectada sin precisar la causa.

![Error de red en Windows](samba/images/windows-network-error.png)

#### 3. Carpeta compartida en el Explorador

Más adelante, el Explorador de archivos abre el recurso de `10.0.0.200` y muestra, entre otros, los documentos de prueba desde `adrian81.txt` hasta `adrian87.txt`.

![Carpeta compartida en el Explorador](samba/images/the-shared-folder-in-file-explorer.png)

#### 4. Recursos anunciados por Samba

En Ubuntu, `smbclient -L localhost -U michael20250845` enumera `OS3` como recurso de disco junto a `print$` e `IPC$`.

![Recursos anunciados por Samba](samba/images/services-advertised-by-samba.png)

[Video](https://youtu.be/TQyzKhZ2USY) · [Comandos](samba/commands.es.txt)

## Controlador de dominio Samba para Windows

#### 1. Identidad del dominio

Samba indica el rol `active directory domain controller`, el nombre de equipo `dc`, el dominio NetBIOS `SO3` y el dominio DNS `so3.inet`.

![Identidad del dominio](domain-controller/images/domain-identity.png)

#### 2. Comprobación de la configuración de Samba

`testparm` carga `/etc/samba/smb.conf` y devuelve `ROLE_ACTIVE_DIRECTORY_DC`. La misma salida advierte que la configuración de compatibilidad admite criptografía antigua.

![Comprobación de la configuración de Samba](domain-controller/images/samba-configuration-check.png)

#### 3. Selección de cuenta en Windows

El asistente de Windows muestra la cuenta del dominio y el tipo de cuenta local seleccionado.

![Selección de cuenta en Windows](domain-controller/images/account-selection-in-windows.png)

#### 4. Sesión del dominio después del reinicio

Después del reinicio, `whoami` devuelve un nombre con el prefijo `so3\`. Ese prefijo identifica el dominio de la sesión de Windows.

![Sesión del dominio después del reinicio](domain-controller/images/domain-session-after-restart.png)

[Video](https://youtu.be/YQltBDej7a0) · [Comandos](domain-controller/commands.es.txt)
