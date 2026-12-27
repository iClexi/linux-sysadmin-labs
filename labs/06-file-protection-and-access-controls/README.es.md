[English](README.md) &nbsp; / &nbsp; **Español**

## 06 &nbsp; / &nbsp; Protección de archivos y controles de acceso

¿Qué control protege un archivo, cuál controla una conexión y cuál registra lo ocurrido? Comprueba cada capa por separado.

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Resumen de la práctica](notes/overview.es.md)

Los apuntes conservan la secuencia original de la práctica. Las comprobaciones adicionales de esta guía están separadas del video. Sustituye los marcadores de credenciales por valores propios en una máquina de prueba.

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Comprobación con GnuPG

En la práctica, protege un texto de prueba con GnuPG y recupéralo con tu propia frase de paso. Compara los archivos byte por byte. Si son idénticos, cmp no imprime nada.

```sh
gpg --version
cmp original.txt restored.txt
```

[Video 6.1](https://youtu.be/L_KQGVYKEIA) · [English notes](notes/06-01.en.txt) · [Apuntes en español](notes/06-01.es.txt)

### 2. Filtrado local

Compara los servicios permitidos con los puertos en escucha. Identifica el motor del cortafuegos antes de interpretar los dos listados como reglas independientes.

```sh
sudo ufw status verbose
sudo iptables -S
ss -ltn
```

[Video 6.2](https://youtu.be/rWNp0gQYzog) · [English notes](notes/06-02.en.txt) · [Apuntes en español](notes/06-02.es.txt)

### 3. Visibilidad con Snort

Comprueba que la versión corresponda con la configuración. Usa una captura de muestra autorizada y compara la hora del evento con el registro del sensor.

```sh
snort -V
systemctl status snort --no-pager
```

[Video 6.3](https://youtu.be/IR3yOwuf90I) · [English notes](notes/06-03.en.txt) · [Apuntes en español](notes/06-03.es.txt)

### 4. SSH y PAM

Revisa la configuración efectiva de la cuenta de prueba, incluidos los bloques Match. Verifica un acceso nuevo y el rechazo de un segundo factor incorrecto.

```sh
sudo sshd -t
sudo sshd -T | grep -E '^(usepam|kbdinteractiveauthentication|authenticationmethods) '
```

[Video 6.4](https://youtu.be/b1b7la-8czM) · [English notes](notes/06-04.en.txt) · [Apuntes en español](notes/06-04.es.txt)

### Qué registrar

Ten una consola de recuperación y una cuenta de prueba antes de cambiar la autenticación. Nunca incluyas códigos de recuperación entre las evidencias.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · NFS, Samba y servicios de directorio](../07-nfs-samba-and-directory-services/README.es.md)
