[English](README.md) &nbsp; / &nbsp; **Español**

## 02 &nbsp; / &nbsp; Paquetes, tareas programadas y discos

Una tarea manual funciona, pero de madrugada no encuentra el volumen montado. Revisa por separado el programa, el horario y el destino.

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Repositorio original](https://github.com/iClexi/Laboratorio-2-Adrian-Alcantara)

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Estado de paquetes

Compara la versión instalada y la candidata. Si falta at, distingue entre un paquete ausente y un servicio detenido.

```sh
apt-cache policy cron at
dpkg-query -W cron at
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-2-Adrian-Alcantara/blob/main/Practica%201%20Laboratorio%202)

### 2. Cron y at

Comprueba la hora, el usuario y las rutas absolutas. Es normal que la cola de at quede vacía al terminar una tarea puntual.

```sh
timedatectl status
systemctl is-active cron
crontab -l
atq
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-2-Adrian-Alcantara/blob/main/Practica%202%20Laboratorio%202)

### 3. Verificación de montajes

Compara el UUID de un disco virtual de prueba con el dispositivo montado. Si aparece la raíz, es posible que /mnt sea solo un directorio.

```sh
lsblk -o NAME,SIZE,FSTYPE,UUID,MOUNTPOINTS
findmnt -T /mnt
df -hT /mnt
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-2-Adrian-Alcantara/blob/main/Practica%203%20Laboratorio%202)

### Qué registrar

Una tarea puede escribir en el directorio local si falta el montaje. Verifica el dispositivo de origen antes de confiar en un código de salida correcto.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · Arranque, scripts de Bash y SSH](../03-boot-settings-shell-scripts-and-ssh/README.es.md)
