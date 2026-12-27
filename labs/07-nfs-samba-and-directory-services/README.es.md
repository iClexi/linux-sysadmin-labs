[English](README.md) &nbsp; / &nbsp; **Español**

## 07 &nbsp; / &nbsp; NFS, Samba y servicios de directorio

Un recurso funciona en Linux, pero el cliente Windows no entra al dominio. Revisa primero la identidad y los nombres antes de cambiar permisos.

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Resumen de la práctica](notes/overview.es.md)

Los apuntes conservan la secuencia original de la práctica. Las comprobaciones adicionales de esta guía están separadas del video. Sustituye los marcadores de credenciales por valores propios en una máquina de prueba.

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Recursos NFS

Compara la exportación del servidor con el montaje del cliente. Comprueba el propietario numérico de un archivo de prueba en ambos equipos.

```sh
sudo exportfs -v
findmnt -t nfs,nfs4
```

[Video 7.1](https://youtu.be/EsyWZVW4ZCY) · [English notes](notes/07-01.en.txt) · [Apuntes en español](notes/07-01.es.txt)

### 2. Archivos compartidos con Windows

Compara la ruta y el grupo del recurso con el directorio real. Verifica por separado lectura y escritura desde un perfil Windows de prueba.

```sh
testparm -s
systemctl is-active smbd
```

[Video 7.2](https://youtu.be/TQyzKhZ2USY) · [English notes](notes/07-02.en.txt) · [Apuntes en español](notes/07-02.es.txt)

### 3. Controlador de dominio Samba

Ejecuta esto en el controlador. Verifica que Windows use el DNS del laboratorio y compara el dominio y el sitio detectados con los previstos.

```sh
hostname -f
timedatectl status
sudo samba-tool domain info 127.0.0.1
```

[Video 7.3](https://youtu.be/YQltBDej7a0) · [English notes](notes/07-03.en.txt) · [Apuntes en español](notes/07-03.es.txt)

### Qué registrar

Anota la hora del cliente y del servidor. El DNS o un desfase del reloj pueden impedir el inicio de sesión aunque la carpeta sea accesible.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · Contenedores y persistencia en WordPress](../08-containers-and-persistent-wordpress/README.es.md)
