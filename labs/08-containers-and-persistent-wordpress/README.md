**English** &nbsp; / &nbsp; [Español](README.es.md)

## 08 &nbsp; / &nbsp; Containers and persistent WordPress

A blog survives a container restart. Will it survive recreation? Trace the web files and the database to separate persistent volumes.

[Linux Sysadmin Labs](../../README.md) &nbsp; · &nbsp; [Original repository](https://github.com/iClexi/Laboratorio-8-Adrian-Alcantara)

Use a disposable VM with the tools from the source notes already installed. Run each check separately. Substitute your own device and file names.

### 1. Docker Engine

Distinguish a working command-line client from a reachable engine. Record the version returned by the server.

```sh
docker version
docker info --format '{{.ServerVersion}}'
docker ps
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-8-Adrian-Alcantara/blob/main/Practica%201%20-%20Instalacion%20y%20configuracion%20de%20Docker)

### 2. Portainer and Nginx

Match the configured upstream with the port published by the container. Check that the admin endpoint is restricted to trusted clients.

```sh
docker ps --format 'table {{.Names}}\t{{.Ports}}'
sudo nginx -t
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-8-Adrian-Alcantara/blob/main/Practica%202%20-%20Instalacion%20de%20Portainer)

### 3. WordPress with Compose

From the Compose directory, identify the app and database services. Confirm a test post and its media are still present after a controlled restart.

```sh
docker compose config --services
docker compose ps
docker volume ls
```

[Source notes · Spanish](https://github.com/iClexi/Laboratorio-8-Adrian-Alcantara/blob/main/Practica%203%20-%20Despliegue%20de%20contenedor%20de%20Wordpress%20utilizando%20Docker-Compose)

### What to record

Capture the volume names and take a backup before any recreation. Keep the management console on an isolated network.

[Lab report template](../../REPORT.md) &nbsp; · &nbsp; [Next · Infrastructure as code and mixed fleets](../09-infrastructure-as-code-and-mixed-fleets/README.md)
