<p align="right"><a href="README.md">English</a></p>

# Controlador de dominio Samba para Windows

## 1. Habilitar el servicio del controlador de dominio

En el equipo dedicado al controlador de dominio, ejecuta `sudo systemctl unmask samba-ad-dc` y después `sudo systemctl enable --now samba-ad-dc`. La salida muestra la configuración de arranque. Las siguientes comprobaciones identifican el dominio configurado y la función del servidor.

![Habilitar el servicio del controlador de dominio](images/enable-samba-ad-dc.png)

## 2. Identidad del dominio

Samba indica el rol `active directory domain controller`, el nombre de equipo `dc`, el dominio NetBIOS `SO3` y el dominio DNS `so3.inet`.

![Identidad del dominio](images/domain-identity.png)

## 3. Comprobación de la configuración de Samba

`testparm` carga `/etc/samba/smb.conf` y devuelve `ROLE_ACTIVE_DIRECTORY_DC`. La misma salida advierte que la configuración de compatibilidad admite criptografía antigua.

![Comprobación de la configuración de Samba](images/samba-configuration-check.png)

## 4. Selección de cuenta en Windows

El asistente de Windows muestra la cuenta del dominio y el tipo de cuenta local seleccionado.

![Selección de cuenta en Windows](images/account-selection-in-windows.png)

## 5. Sesión del dominio después del reinicio

Después del reinicio, `whoami` devuelve un nombre con el prefijo `so3\`. Ese prefijo identifica el dominio de la sesión de Windows.

![Sesión del dominio después del reinicio](images/domain-session-after-restart.png)

[Video](https://youtu.be/YQltBDej7a0) · [Apuntes y comandos](commands.es.txt)

[Archivos compartidos y servicios de directorio](../README.es.md) · [Colección](../../../README.es.md#nfs-samba-and-directory-services)
