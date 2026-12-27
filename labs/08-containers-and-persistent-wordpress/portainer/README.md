<p align="right"><a href="README.es.md">Español</a></p>

# Container management with Portainer

#### 1. Persistent Portainer data

`sudo docker volume create portainer_data` creates the persistent volume. The Portainer container mounts it at `/data` and connects to the local Docker socket.

![Persistent Portainer data](images/persistent-portainer-data.png)

#### 2. Local Docker connection

Portainer detects the local Docker environment. The setup screen offers direct access to that host or a connection to an additional environment.

![Local Docker connection](images/local-docker-connection.png)

#### 3. Container states in Portainer

Portainer is `running`. At this point `mi-nginx` is stopped with exit code `0`. The view distinguishes the management service from the application it manages.

![Container states in Portainer](images/container-states-in-portainer.png)

[Video](https://youtu.be/HE86PGQovWc) · [Commands](commands.en.txt)
