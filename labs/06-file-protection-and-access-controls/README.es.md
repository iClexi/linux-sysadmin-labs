[English](README.md) &nbsp; / &nbsp; **Español**

## 06 &nbsp; / &nbsp; Protección de archivos y controles de acceso

¿Qué control protege un archivo, cuál controla una conexión y cuál registra lo ocurrido? Comprueba cada capa por separado.

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Repositorio original](https://github.com/iClexi/Laboratorio-6-Adrian-Alcantara)

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Comprobación con GnuPG

En la práctica, protege un texto de prueba con GnuPG y recupéralo con tu propia frase de paso. Compara los archivos byte por byte. Si son idénticos, cmp no imprime nada.

```sh
gpg --version
cmp original.txt restored.txt
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-6-Adrian-Alcantara/blob/main/Practica%201%20-%20Cifrado)

### 2. Filtrado local

Compara los servicios permitidos con los puertos en escucha. Identifica el motor del cortafuegos antes de interpretar los dos listados como reglas independientes.

```sh
sudo ufw status verbose
sudo iptables -S
ss -ltn
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-6-Adrian-Alcantara/blob/main/Practica%202%20-%20IP%20tables%20y%20ufw)

### 3. Visibilidad con Snort

Comprueba que la versión corresponda con la configuración. Usa una captura de muestra autorizada y compara la hora del evento con el registro del sensor.

```sh
snort -V
systemctl status snort --no-pager
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-6-Adrian-Alcantara/blob/main/Practica%203%20-%20IDS%20Snort)

### 4. SSH y PAM

Revisa la configuración efectiva de la cuenta de prueba, incluidos los bloques Match. Verifica un acceso nuevo y el rechazo de un segundo factor incorrecto.

```sh
sudo sshd -t
sudo sshd -T | grep -E '^(usepam|kbdinteractiveauthentication|authenticationmethods) '
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-6-Adrian-Alcantara/blob/main/Practica%204%20-%20Configurar%202FA%20con%20google%20authenticator%20Modulo%20PAM%20para%20Acceso%20SSH)

### Qué registrar

Ten una consola de recuperación y una cuenta de prueba antes de cambiar la autenticación. Nunca incluyas códigos de recuperación entre las evidencias.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · NFS, Samba y servicios de directorio](../07-nfs-samba-and-directory-services/README.es.md)
