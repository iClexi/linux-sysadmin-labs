<p align="right"><a href="README.es.md">Español</a></p>

# Docker Engine on Ubuntu

## 1. Docker service on Ubuntu

`sudo systemctl enable --now docker` starts the daemon and enables it at boot. `sudo systemctl status docker` reports `active (running)`.

![Docker service on Ubuntu](images/docker-service-on-ubuntu.png)

## 2. Client and server versions

`sudo docker version` reports Docker Engine Community `28.3.2` and API `1.51` on both the client and server.

![Client and server versions](images/client-and-server-versions.png)

## 3. Download the NGINX image

Run `sudo docker pull nginx:latest`. The message `Downloaded newer image for nginx:latest` identifies the image Docker fetched. The next step publishes the web port when creating the container.

![Download the NGINX image](images/download-nginx-image.png)

## 4. NGINX on host port 8888

The `mi-nginx` container uses `nginx:latest` with `-p 8888:80`. The host directory `/home/website` is mounted read-only at `/usr/share/nginx/html`. `sudo docker ps` confirms the running container and port mapping.

![NGINX on host port 8888](images/nginx-on-host-port-8888.png)

[Video](https://youtu.be/NU4SpaCJSgE) · [Notes and commands](commands.en.txt)

[Containers and persistent storage](../README.md) · [Collection](../../../README.md#containers-and-persistent-wordpress)
