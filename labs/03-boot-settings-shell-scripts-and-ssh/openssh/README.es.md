<p align="right"><a href="README.md">English</a></p>

# Administración remota con OpenSSH

`lab01` representa la cuenta oculta en las capturas. Sustitúyela por tu usuario de la máquina virtual.

## 1. OpenSSH escucha en el puerto 22

`systemctl enable ssh`, `systemctl start ssh` y `systemctl status ssh` distinguen la activación al arrancar del inicio inmediato. El estado muestra `active (running)` y el puerto 22.

![OpenSSH escucha en el puerto 22](images/openssh-listening-on-port-22.png)

## 2. Comprobar el paquete de OpenSSH

Más adelante, `apt install -y openssh-server` indica que la versión `1:9.6p1-3ubuntu13.12` ya está al día. Esta consulta comprueba la versión del paquete. La anterior, `systemctl status ssh`, mostraba el servicio en ejecución.

![Comprobar el paquete de OpenSSH](images/check-openssh-package.png)

## 3. El directorio oculto .ssh

`chmod` no encuentra `~/ssh/authorized_keys`. Falta el punto del directorio oculto. El siguiente intento usa `~/.ssh/authorized_keys`, con permisos 700 para el directorio y 600 para el archivo.

![El directorio oculto .ssh](images/the-hidden-ssh-directory.png)

## 4. Archivo de identidad en PowerShell

El cliente de Windows selecciona la identidad del laboratorio con `ssh -i "$env:USERPROFILE\.ssh\id_rsa_vm" lab01@10.0.0.154`.

![Archivo de identidad en PowerShell](images/identity-file-in-powershell.png)

## 5. Regla del cortafuegos y permisos de administración

En la sesión remota, `ufw allow ssh` devuelve primero `You need to be root to run this script`. Después de `sudo su`, el mismo comando responde `Rules updated` para IPv4 e IPv6.

![Regla del cortafuegos y permisos de administración](images/firewall-rule-and-administrator-privileges.png)

[Video](https://youtu.be/AWlR5x99_SU) · [Apuntes y comandos](commands.es.txt)

[Arranque, Bash y SSH](../README.es.md) · [Colección](../../../README.es.md#boot-settings-shell-scripts-and-ssh)
