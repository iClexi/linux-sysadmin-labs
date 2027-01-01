<p align="right"><a href="README.md">English</a></p>

# Servidor Samba para clientes Windows

> Para proteger los datos personales, esta guía usa nombres de ejemplo en las cuentas, rutas y archivos afectados. Las capturas ocultan esos datos. Conserva las mayúsculas y usa el mismo nombre en cada paso.

Comprobé el recurso `OS3`. `lab01` sustituye a la cuenta local. Los apuntes también incluyen un ejemplo con otro nombre de recurso.

## 1. Habilitar el arranque de los servicios de Samba

Ejecuta `sudo systemctl enable smbd nmbd`. Los dos mensajes muestran cómo systemd sincroniza la configuración de arranque de cada servicio. Comprueba el acceso desde Windows después de configurar el recurso.

![Habilitar el arranque de los servicios de Samba](images/enable-samba-services.png)

## 2. Reglas de acceso a OS3

El recurso `[OS3]` corresponde a `/srv/samba/OS3`. La configuración limita el acceso a `@sambashare`, permite escritura y excluye el acceso de invitados.

![Reglas de acceso a OS3](images/access-rules-for-os3.png)

## 3. Error de red en Windows

Windows informa que no puede acceder a `\\10.0.0.200\OS3`. El cuadro de diálogo identifica la ruta afectada sin precisar la causa.

![Error de red en Windows](images/windows-network-error.png)

## 4. Carpeta compartida en el Explorador

Más adelante, el Explorador de archivos abre el recurso de `10.0.0.200` y muestra, entre otros, los documentos de prueba desde `sample81.txt` hasta `sample87.txt`.

![Carpeta compartida en el Explorador](images/the-shared-folder-in-file-explorer.png)

## 5. Recursos anunciados por Samba

En Ubuntu, `smbclient -L localhost -U lab01` enumera `OS3` como recurso de disco junto a `print$` e `IPC$`.

![Recursos anunciados por Samba](images/services-advertised-by-samba.png)

[Video](https://youtu.be/TQyzKhZ2USY) · [Apuntes y comandos](commands.es.txt)

[Archivos compartidos y servicios de directorio](../README.es.md) · [Colección](../../../README.es.md#nfs-samba-and-directory-services)
