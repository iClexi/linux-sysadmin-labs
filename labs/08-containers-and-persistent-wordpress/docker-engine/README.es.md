<p align="right"><a href="README.md">English</a></p>

# Docker Engine en Ubuntu

#### 1. Servicio Docker en Ubuntu

`sudo systemctl enable --now docker` inicia el servicio y lo habilita para el siguiente arranque. `sudo systemctl status docker` devuelve `active (running)`.

![Servicio Docker en Ubuntu](images/docker-service-on-ubuntu.png)

#### 2. Versiones del cliente y del servidor

`sudo docker version` muestra Docker Engine Community `28.3.2` y la API `1.51` tanto en el cliente como en el servidor.

![Versiones del cliente y del servidor](images/client-and-server-versions.png)

#### 3. NGINX en el puerto 8888 del servidor

El contenedor `mi-nginx` usa `nginx:latest` y la publicación de puertos `-p 8888:80`. El directorio `/home/website` se monta en modo de solo lectura en `/usr/share/nginx/html`. `sudo docker ps` confirma que el contenedor está activo y muestra los puertos.

![NGINX en el puerto 8888 del servidor](images/nginx-on-host-port-8888.png)

[Video](https://youtu.be/NU4SpaCJSgE) · [Comandos](commands.es.txt)
