[English](README.md) &nbsp; / &nbsp; **Español**

## 00 &nbsp; / &nbsp; Referencia de comandos de Ubuntu

Un servidor que no conoces responde lento. Averigua qué recurso está bajo presión antes de reiniciar nada.

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Resumen de la práctica](notes/overview.es.md)

Este módulo se basa en los apuntes del laboratorio. No hay una grabación identificada para este módulo. Usa valores propios en lugar de los marcadores.

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Carga del sistema

Compara los tres promedios de carga con la cantidad de CPU que indica nproc. Anota la memoria disponible y el proceso más activo.

```sh
uptime
free -h
ps -eo pid,comm,%cpu,%mem --sort=-%cpu | head
```

[English notes](notes/00-01.en.txt) · [Apuntes en español](notes/00-01.es.txt)

### 2. Almacenamiento

Identifica el sistema de archivos y los inodos libres. Muchos archivos pequeños pueden impedir nuevas escrituras aunque todavía queden bytes disponibles.

```sh
df -hT
df -i
lsblk -f
```

[English notes](notes/00-01.en.txt) · [Apuntes en español](notes/00-01.es.txt)

### 3. Conectividad

Distingue una dirección ausente de una ruta ausente. Resolver localhost solo comprueba la resolución local.

```sh
ip -br addr
ip route
getent hosts localhost
```

[English notes](notes/00-01.en.txt) · [Apuntes en español](notes/00-01.es.txt)

### 4. Servicios y registros

Busca el primer error del intervalo y revisa la unidad que falló. Oculta los nombres internos antes de compartir registros.

```sh
systemctl --failed
journalctl -p err -b -n 20 --no-pager
```

[English notes](notes/00-01.en.txt) · [Apuntes en español](notes/00-01.es.txt)

### Qué registrar

Un proceso puede esperar al disco aunque el uso de CPU sea bajo. Compara la misma carga en dos momentos distintos.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · Interfaces, usuarios y permisos](../01-interfaces-users-and-file-permissions/README.es.md)
