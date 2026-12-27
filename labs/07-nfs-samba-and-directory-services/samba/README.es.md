<p align="right"><a href="README.md">English</a></p>

# Servidor Samba para clientes Windows

#### 1. Reglas de acceso a OS3

El recurso `[OS3]` corresponde a `/srv/samba/OS3`. La configuración limita el acceso a `@sambashare`, permite escritura y excluye el acceso de invitados.

![Reglas de acceso a OS3](images/access-rules-for-os3.png)

#### 2. Error de red en Windows

Windows informa que no puede acceder a `\\10.0.0.200\OS3`. El cuadro de diálogo identifica la ruta afectada sin precisar la causa.

![Error de red en Windows](images/windows-network-error.png)

#### 3. Carpeta compartida en el Explorador

Más adelante, el Explorador de archivos abre el recurso de `10.0.0.200` y muestra, entre otros, los documentos de prueba desde `adrian81.txt` hasta `adrian87.txt`.

![Carpeta compartida en el Explorador](images/the-shared-folder-in-file-explorer.png)

#### 4. Recursos anunciados por Samba

En Ubuntu, `smbclient -L localhost -U michael20250845` enumera `OS3` como recurso de disco junto a `print$` e `IPC$`.

![Recursos anunciados por Samba](images/services-advertised-by-samba.png)

[Video](https://youtu.be/TQyzKhZ2USY) · [Comandos](commands.es.txt)
