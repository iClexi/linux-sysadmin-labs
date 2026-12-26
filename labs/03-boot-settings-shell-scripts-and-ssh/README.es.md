[English](README.md) &nbsp; / &nbsp; **Español**

## 03 &nbsp; / &nbsp; Arranque, scripts de Bash y SSH

Recupera el acceso a una máquina de prueba diferenciando el arranque, la ejecución de Bash y el servicio SSH.

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Repositorio original](https://github.com/iClexi/Laboratorio-3-Adrian-Alcantara)

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Valores de GRUB

Compara las opciones solicitadas con las del arranque actual. Conserva una copia de la configuración anterior antes de probar el menú.

```sh
grep '^GRUB_' /etc/default/grub
cat /proc/cmdline
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-3-Adrian-Alcantara/blob/main/Practica%201%20-%20Editando%20GRUB)

### 2. Sintaxis de Bash

Un cero indica que Bash entendió la sintaxis. Todavía quedan por comprobar los permisos, las variables de entorno y los programas necesarios.

```sh
printf '%s\\n' 'echo "Lab ready"' | bash -n
echo "$?"
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-3-Adrian-Alcantara/blob/main/Practica%202%20-%20Shell%20Scripting%20en%20Ubuntu%20Server)

### 3. Servicio SSH

Revisa la sintaxis antes de recargar. Compara el puerto configurado con el socket y prueba una segunda sesión desde un cliente autorizado.

```sh
systemctl is-active ssh
sudo sshd -t
ss -ltn
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-3-Adrian-Alcantara/blob/main/Practica%203%20-%20Configuracion%20de%20SSH)

### Qué registrar

Mantén disponible la consola de la máquina. Una sesión de SSH abierta no demuestra que puedas iniciar otra.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · Servicios web, correo e impresión](../04-web-mail-and-print-services/README.es.md)
