<p align="right"><a href="README.md">English</a></p>

# Administración de contenedores con Portainer

Antes de iniciar el contenedor, revisa qué puertos publica en el servidor. La asignación `8000:8000` será importante en la prueba de WordPress.

## 1. Identificar la imagen de Portainer

Revisa la última línea de la descarga. Docker resuelve `portainer/portainer-ce:latest` como `docker.io/portainer/portainer-ce:latest`. La siguiente orden crea un volumen independiente para los datos de la aplicación.

![Identificar la imagen de Portainer](images/download-portainer-image.png)

## 2. Datos persistentes de Portainer

`sudo docker volume create portainer_data` crea el volumen persistente. El contenedor de Portainer lo monta en `/data` y se conecta al socket local de Docker.

![Datos persistentes de Portainer](images/persistent-portainer-data.png)

## 3. Conexión local a Docker

Portainer detecta el entorno local de Docker. La pantalla inicial permite abrir ese equipo o conectar un entorno adicional.

![Conexión local a Docker](images/local-docker-connection.png)

## 4. Estados de los contenedores en Portainer

Portainer figura como `running`. En este momento `mi-nginx` está detenido con código de salida `0`. La vista distingue el servicio de administración de la aplicación que administra.

![Estados de los contenedores en Portainer](images/container-states-in-portainer.png)

[Video](https://youtu.be/HE86PGQovWc) · [Apuntes y comandos](commands.es.txt)

[Contenedores y almacenamiento persistente](../README.es.md) · [Colección](../../../README.es.md#containers-and-persistent-wordpress)
