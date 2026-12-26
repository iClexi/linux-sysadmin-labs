[English](README.md) &nbsp; / &nbsp; **Español**

## 01 &nbsp; / &nbsp; Interfaces, usuarios y permisos

Una cuenta nueva puede iniciar sesión, pero no leer un archivo compartido. ¿Falla la red, la cuenta o algún directorio superior?

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Resumen de la práctica](notes/overview.es.md)

Los apuntes conservan la secuencia original de la práctica. Las comprobaciones adicionales de esta guía están separadas del video. Sustituye los marcadores de credenciales por valores propios en una máquina de prueba.

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Estado inicial de la red

Localiza el adaptador activo por su nombre y estado. Compara el prefijo asignado con la subred de la puerta de enlace.

```sh
ip -br link
ip -br addr
ip route show
```

**1.1 · Instalación de Ubuntu Server**. El primer archivo reúne apuntes de las prácticas 1.2 a 1.4. La instalación está en el video.

[Video 1.1](https://youtu.be/eeVui2rOAEc) · [Apuntes en español](notes/01-01.es.txt)

### 2. Dirección persistente

Revisa la interfaz y la dirección de origen que elegiría el núcleo. En una máquina de prueba, compara el resultado antes y después de reiniciar desde consola.

```sh
netplan status --all
ip route get 192.0.2.1
```

[Video 1.2](https://youtu.be/d91AZTRsiFU) · [Apuntes en español](notes/01-02.es.txt)

### 3. Identidades locales

Compara el usuario y los grupos efectivos con el rol esperado. Revisa tanto los accesos innecesarios como los que faltan.

```sh
whoami
id
getent group sudo
```

[Video 1.3](https://youtu.be/iDIosMptXyA) · [Apuntes en español](notes/01-03.es.txt)

### 4. Acceso a directorios

Revisa los directorios en orden. El usuario necesita permiso de búsqueda en cada directorio de la ruta para llegar al archivo.

```sh
namei -l /etc/hosts
stat -c '%A %U:%G %n' /etc/hosts
```

[Video 1.4](https://youtu.be/j5EJpazgL2g) · [Apuntes en español](notes/01-04.es.txt)

### Qué registrar

Una sesión iniciada antes de cambiar un grupo puede conservar los permisos anteriores. Compara un inicio de sesión nuevo con la base de usuarios.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · Paquetes, tareas programadas y discos](../02-packages-scheduled-jobs-and-disks/README.es.md)
