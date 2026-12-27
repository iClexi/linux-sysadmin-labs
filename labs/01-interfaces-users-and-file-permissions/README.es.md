[English](README.md) &nbsp; / &nbsp; **Español**

## 01 &nbsp; / &nbsp; Interfaces, usuarios y permisos

Una cuenta nueva puede iniciar sesión, pero no leer un archivo compartido. ¿Falla la red, la cuenta o algún directorio superior?

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Resumen de la práctica](notes/overview.es.md)

Los apuntes conservan la secuencia original de la práctica. Las comprobaciones adicionales de esta guía están separadas del video. Sustituye los marcadores de credenciales por valores propios en una máquina de prueba.

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1.1 · Instalar Ubuntu Server en VirtualBox

[![Instalar Ubuntu Server en VirtualBox](evidence/01-01-0177.png)](evidence/01-01.es.md)

[Ver 5 capturas y marcas de tiempo](evidence/01-01.es.md)

**Comprobación adicional · Estado inicial de la red**

Localiza el adaptador activo por su nombre y estado. Compara el prefijo asignado con la subred de la puerta de enlace.

```sh
ip -br link
ip -br addr
ip route show
```

**1.1 · Instalación de Ubuntu Server**. El primer archivo reúne apuntes de las prácticas 1.2 a 1.4. La instalación está en el video.

[Video 1.1](https://youtu.be/eeVui2rOAEc) · [English notes](notes/01-01.en.txt) · [Apuntes en español](notes/01-01.es.txt)

### 1.2 · Diagnosticar una configuración de Netplan

[![Diagnosticar una configuración de Netplan](evidence/01-02-0301.png)](evidence/01-02.es.md)

[Ver 5 capturas y marcas de tiempo](evidence/01-02.es.md)

**Comprobación adicional · Dirección persistente**

Revisa la interfaz y la dirección de origen que elegiría el núcleo. En una máquina de prueba, compara el resultado antes y después de reiniciar desde consola.

```sh
netplan status --all
ip route get 192.0.2.1
```

[Video 1.2](https://youtu.be/d91AZTRsiFU) · [English notes](notes/01-02.en.txt) · [Apuntes en español](notes/01-02.es.txt)

### 1.3 · Verificar grupos y retirar usuarios de prueba

[![Verificar grupos y retirar usuarios de prueba](evidence/01-03-0201.png)](evidence/01-03.es.md)

[Ver 3 capturas y marcas de tiempo](evidence/01-03.es.md)

**Comprobación adicional · Identidades locales**

Compara el usuario y los grupos efectivos con el rol esperado. Revisa tanto los accesos innecesarios como los que faltan.

```sh
whoami
id
getent group sudo
```

[Video 1.3](https://youtu.be/iDIosMptXyA) · [English notes](notes/01-03.en.txt) · [Apuntes en español](notes/01-03.es.txt)

### 1.4 · Permisos y rutas relativas al directorio personal

[![Permisos y rutas relativas al directorio personal](evidence/01-04-0253.png)](evidence/01-04.es.md)

[Ver 3 capturas y marcas de tiempo](evidence/01-04.es.md)

**Comprobación adicional · Acceso a directorios**

Revisa los directorios en orden. El usuario necesita permiso de búsqueda en cada directorio de la ruta para llegar al archivo.

```sh
namei -l /etc/hosts
stat -c '%A %U:%G %n' /etc/hosts
```

[Video 1.4](https://youtu.be/j5EJpazgL2g) · [English notes](notes/01-04.en.txt) · [Apuntes en español](notes/01-04.es.txt)

### Qué registrar

Una sesión iniciada antes de cambiar un grupo puede conservar los permisos anteriores. Compara un inicio de sesión nuevo con la base de usuarios.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · Paquetes, tareas programadas y discos](../02-packages-scheduled-jobs-and-disks/README.es.md)
