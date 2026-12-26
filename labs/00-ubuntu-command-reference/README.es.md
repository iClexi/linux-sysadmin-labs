[English](README.md) &nbsp; / &nbsp; **Español**

## 00 &nbsp; / &nbsp; Referencia de comandos de Ubuntu

Un servidor que no conoces responde lento. Averigua qué recurso está bajo presión antes de reiniciar nada.

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Repositorio original](https://github.com/iClexi/COMANDOS-ESENCIALES)

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Carga del sistema

Compara los tres promedios de carga con la cantidad de CPU que indica nproc. Anota la memoria disponible y el proceso más activo.

```sh
uptime
free -h
ps -eo pid,comm,%cpu,%mem --sort=-%cpu | head
```

[Apuntes de la práctica](https://github.com/iClexi/COMANDOS-ESENCIALES/blob/main/COMANDOS%20ESENCIALES)

### 2. Almacenamiento

Identifica el sistema de archivos y los inodos libres. Muchos archivos pequeños pueden impedir nuevas escrituras aunque todavía queden bytes disponibles.

```sh
df -hT
df -i
lsblk -f
```

[Apuntes de la práctica](https://github.com/iClexi/COMANDOS-ESENCIALES/blob/main/COMANDOS%20ESENCIALES)

### 3. Conectividad

Distingue una dirección ausente de una ruta ausente. Resolver localhost solo comprueba la resolución local.

```sh
ip -br addr
ip route
getent hosts localhost
```

[Apuntes de la práctica](https://github.com/iClexi/COMANDOS-ESENCIALES/blob/main/COMANDOS%20ESENCIALES)

### 4. Servicios y registros

Busca el primer error del intervalo y revisa la unidad que falló. Oculta los nombres internos antes de compartir registros.

```sh
systemctl --failed
journalctl -p err -b -n 20 --no-pager
```

[Apuntes de la práctica](https://github.com/iClexi/COMANDOS-ESENCIALES/blob/main/COMANDOS%20ESENCIALES)

### Qué registrar

Un proceso puede esperar al disco aunque el uso de CPU sea bajo. Compara la misma carga en dos momentos distintos.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · Interfaces, usuarios y permisos](../01-interfaces-users-and-file-permissions/README.es.md)
