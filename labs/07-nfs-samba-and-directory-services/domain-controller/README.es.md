<p align="right"><a href="README.md">English</a></p>

# Controlador de dominio Samba para Windows

#### 1. Identidad del dominio

Samba indica el rol `active directory domain controller`, el nombre de equipo `dc`, el dominio NetBIOS `SO3` y el dominio DNS `so3.inet`.

![Identidad del dominio](images/domain-identity.png)

#### 2. Comprobación de la configuración de Samba

`testparm` carga `/etc/samba/smb.conf` y devuelve `ROLE_ACTIVE_DIRECTORY_DC`. La misma salida advierte que la configuración de compatibilidad admite criptografía antigua.

![Comprobación de la configuración de Samba](images/samba-configuration-check.png)

#### 3. Selección de cuenta en Windows

El asistente de Windows muestra la cuenta del dominio y el tipo de cuenta local seleccionado.

![Selección de cuenta en Windows](images/account-selection-in-windows.png)

#### 4. Sesión del dominio después del reinicio

Después del reinicio, `whoami` devuelve un nombre con el prefijo `so3\`. Ese prefijo identifica el dominio de la sesión de Windows.

![Sesión del dominio después del reinicio](images/domain-session-after-restart.png)

[Video](https://youtu.be/YQltBDej7a0) · [Comandos](commands.es.txt)
