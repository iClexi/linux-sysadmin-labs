[English](README.md) &nbsp; / &nbsp; **Español**

## 01 &nbsp; / &nbsp; Interfaces, usuarios y permisos

Una cuenta nueva puede iniciar sesión, pero no leer un archivo compartido. ¿Falla la red, la cuenta o algún directorio superior?

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Repositorio original](https://github.com/iClexi/Laboratorio-1-Adrian-Alcantara)

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Estado inicial de la red

Localiza el adaptador activo por su nombre y estado. Compara el prefijo asignado con la subred de la puerta de enlace.

```sh
ip -br link
ip -br addr
ip route show
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-1-Adrian-Alcantara/blob/main/Laboratorio%201%20Modulo%201.txt)

### 2. Dirección persistente

Revisa la interfaz y la dirección de origen que elegiría el núcleo. En una máquina de prueba, compara el resultado antes y después de reiniciar desde consola.

```sh
netplan status --all
ip route get 192.0.2.1
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-1-Adrian-Alcantara/blob/main/Practica%202%20-%20Configuraci%C3%B3n%20de%20parametros%20de%20red.txt)

### 3. Identidades locales

Compara el usuario y los grupos efectivos con el rol esperado. Revisa tanto los accesos innecesarios como los que faltan.

```sh
whoami
id
getent group sudo
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-1-Adrian-Alcantara/blob/main/Practica%203%20-%20Gestion%20de%20usuarios)

### 4. Acceso a directorios

Revisa los directorios en orden. El usuario necesita permiso de búsqueda en cada directorio de la ruta para llegar al archivo.

```sh
namei -l /etc/hosts
stat -c '%A %U:%G %n' /etc/hosts
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-1-Adrian-Alcantara/blob/main/Practica%204%20-%20Gestion%20de%20Permisos%20de%20archivos)

### Qué registrar

Una sesión iniciada antes de cambiar un grupo puede conservar los permisos anteriores. Compara un inicio de sesión nuevo con la base de usuarios.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · Paquetes, tareas programadas y discos](../02-packages-scheduled-jobs-and-disks/README.es.md)
