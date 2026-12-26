[English](README.md) &nbsp; / &nbsp; **Español**

## 08 &nbsp; / &nbsp; Contenedores y persistencia en WordPress

Un blog sobrevive al reinicio de un contenedor. ¿Sobrevivirá a su recreación? Ubica los archivos web y la base de datos en volúmenes persistentes separados.

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Repositorio original](https://github.com/iClexi/Laboratorio-8-Adrian-Alcantara)

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Motor de Docker

Distingue un cliente de línea de comandos instalado de un motor accesible. Anota la versión devuelta por el servidor.

```sh
docker version
docker info --format '{{.ServerVersion}}'
docker ps
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-8-Adrian-Alcantara/blob/main/Practica%201%20-%20Instalacion%20y%20configuracion%20de%20Docker)

### 2. Portainer y Nginx

Compara el destino del proxy con el puerto publicado por el contenedor. Comprueba que solo los clientes autorizados alcancen la consola.

```sh
docker ps --format 'table {{.Names}}\t{{.Ports}}'
sudo nginx -t
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-8-Adrian-Alcantara/blob/main/Practica%202%20-%20Instalacion%20de%20Portainer)

### 3. WordPress con Compose

Desde el directorio de Compose identifica la aplicación y la base de datos. Tras un reinicio controlado verifica una entrada de prueba y sus archivos.

```sh
docker compose config --services
docker compose ps
docker volume ls
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-8-Adrian-Alcantara/blob/main/Practica%203%20-%20Despliegue%20de%20contenedor%20de%20Wordpress%20utilizando%20Docker-Compose)

### Qué registrar

Anota los nombres de los volúmenes y crea una copia antes de recrear nada. Mantén la consola de administración en una red aislada.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · Infraestructura como código y equipos mixtos](../09-infrastructure-as-code-and-mixed-fleets/README.es.md)
