<p align="right"><a href="README.md">English</a></p>

# Administración de contenedores con Portainer

#### 1. Datos persistentes de Portainer

`sudo docker volume create portainer_data` crea el volumen persistente. El contenedor de Portainer lo monta en `/data` y se conecta al socket local de Docker.

![Datos persistentes de Portainer](images/persistent-portainer-data.png)

#### 2. Conexión local a Docker

Portainer detecta el entorno local de Docker. La pantalla inicial permite abrir ese equipo o conectar un entorno adicional.

![Conexión local a Docker](images/local-docker-connection.png)

#### 3. Estados de los contenedores en Portainer

Portainer figura como `running`. En este momento `mi-nginx` está detenido con código de salida `0`. La vista distingue el servicio de administración de la aplicación que administra.

![Estados de los contenedores en Portainer](images/container-states-in-portainer.png)

[Video](https://youtu.be/HE86PGQovWc) · [Comandos](commands.es.txt)
