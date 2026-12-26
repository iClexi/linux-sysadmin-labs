[English](README.md) &nbsp; / &nbsp; **Español**

## 07 &nbsp; / &nbsp; NFS, Samba y servicios de directorio

Un recurso funciona en Linux, pero el cliente Windows no entra al dominio. Revisa primero la identidad y los nombres antes de cambiar permisos.

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Repositorio original](https://github.com/iClexi/Laboratorio-7-Adrian-Alcantara)

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Recursos NFS

Compara la exportación del servidor con el montaje del cliente. Comprueba el propietario numérico de un archivo de prueba en ambos equipos.

```sh
sudo exportfs -v
findmnt -t nfs,nfs4
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-7-Adrian-Alcantara/blob/main/Practica%201%20-%20Compartir%20archivos%20entre%20linux%20utilizando%20NFS.txt)

### 2. Archivos compartidos con Windows

Compara la ruta y el grupo del recurso con el directorio real. Verifica por separado lectura y escritura desde un perfil Windows de prueba.

```sh
testparm -s
systemctl is-active smbd
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-7-Adrian-Alcantara/blob/main/Practica%202%20-%20Creacion%20de%20fileserver%20compatible%20con%20Windows%20utilizando%20SAMBA.txt)

### 3. Controlador de dominio Samba

Ejecuta esto en el controlador. Verifica que Windows use el DNS del laboratorio y compara el dominio y el sitio detectados con los previstos.

```sh
hostname -f
timedatectl status
sudo samba-tool domain info 127.0.0.1
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-7-Adrian-Alcantara/blob/main/Practica%203%20-%20%20Creacion%20de%20controlador%20de%20Dominio%20con%20cliente%20Windows.txt)

### Qué registrar

Anota la hora del cliente y del servidor. El DNS o un desfase del reloj pueden impedir el inicio de sesión aunque la carpeta sea accesible.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · Contenedores y persistencia en WordPress](../08-containers-and-persistent-wordpress/README.es.md)
