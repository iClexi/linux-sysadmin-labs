<p align="right"><a href="README.md">English</a></p>

# Clúster de dos nodos con Heartbeat

Compara las dos direcciones fijas con la compartida. Una respuesta de la dirección compartida por sí sola no indica qué nodo contestó.

## 1. Nodos e intervalos de supervisión

En `/etc/ha.d/ha.cf`, `keepalive 2` establece un intervalo de dos segundos. El clúster considera que un nodo dejó de responder tras los 15 segundos de `deadtime 15`. Ambos usan `enp0s3` y el retorno automático está desactivado.

![Nodos e intervalos de supervisión](images/node-names-and-heartbeat-intervals.png)

## 2. Relacionar los nombres de los nodos con sus direcciones

En `/etc/hosts`, `10.0.0.201` corresponde al clon y `10.0.0.200` al primer nodo. Compara los nombres locales con las dos entradas `node` de Heartbeat. Oculté los nombres en las capturas.

![Relacionar los nombres de los nodos con sus direcciones](images/map-heartbeat-nodes.png)

## 3. Dirección IP compartida

La entrada de `haresources` asigna el recurso `IPaddr2::10.0.0.101/24/enp0s3` al nodo preferido.

![Dirección IP compartida](images/shared-ip-address.png)

## 4. Recuperación de la conectividad

En Windows, `ping -t 10.0.0.101` registra varios tiempos de espera agotados antes de volver a recibir respuestas de la misma IP. La interrupción se aprecia desde el cliente.

![Recuperación de la conectividad](images/replies-resume-after-an-interruption.png)

## 5. Destino inalcanzable en una segunda prueba

En otra prueba, `10.0.0.92` devuelve `Destination host unreachable`. Esa dirección pertenece al equipo que informa del error. La IP compartida sigue siendo `10.0.0.101`.

![Destino inalcanzable en una segunda prueba](images/an-unreachable-destination-in-a-second-test.png)

[Video](https://youtu.be/NeWZ7Mn8Fic) · [Apuntes y comandos](commands.es.txt)

[Replicación y disponibilidad de servicios](../README.es.md) · [Colección](../../../README.es.md#file-replication-and-http-failover)
