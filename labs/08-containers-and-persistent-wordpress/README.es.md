[English](README.md) &nbsp; / &nbsp; **Español**

## 08 &nbsp; / &nbsp; Contenedores y persistencia en WordPress

Un blog sobrevive al reinicio de un contenedor. ¿Sobrevivirá a su recreación? Ubica los archivos web y la base de datos en volúmenes persistentes separados.

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Resumen de la práctica](notes/overview.es.md)

Los apuntes conservan la secuencia original de la práctica. Las comprobaciones adicionales de esta guía están separadas del video. Sustituye los marcadores de credenciales por valores propios en una máquina de prueba.

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Motor de Docker

Distingue un cliente de línea de comandos instalado de un motor accesible. Anota la versión devuelta por el servidor.

```sh
docker version
docker info --format '{{.ServerVersion}}'
docker ps
```

[Video 8.1](https://youtu.be/NU4SpaCJSgE) · [English notes](notes/08-01.en.txt) · [Apuntes en español](notes/08-01.es.txt)

### 2. Portainer y Nginx

Compara el destino del proxy con el puerto publicado por el contenedor. Comprueba que solo los clientes autorizados alcancen la consola.

```sh
docker ps --format 'table {{.Names}}\t{{.Ports}}'
sudo nginx -t
```

[Video 8.2](https://youtu.be/HE86PGQovWc) · [English notes](notes/08-02.en.txt) · [Apuntes en español](notes/08-02.es.txt)

### 3. WordPress con Compose

Desde el directorio de Compose identifica la aplicación y la base de datos. Tras un reinicio controlado verifica una entrada de prueba y sus archivos.

```sh
docker compose config --services
docker compose ps
docker volume ls
```

[Video 8.3](https://youtu.be/eQ6FjgvSb0M) · [English notes](notes/08-03.en.txt) · [Apuntes en español](notes/08-03.es.txt)

### Qué registrar

Anota los nombres de los volúmenes y crea una copia antes de recrear nada. Mantén la consola de administración en una red aislada.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · Infraestructura como código y equipos mixtos](../09-infrastructure-as-code-and-mixed-fleets/README.es.md)
