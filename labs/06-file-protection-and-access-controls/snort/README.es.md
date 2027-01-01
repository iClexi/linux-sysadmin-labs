<p align="right"><a href="README.md">English</a></p>

# Alertas de red con Snort

## 1. Comprobar el inicio de Snort

La salida llega a `Initialization Complete` e identifica Snort `2.9.20 GRE (Build 82)`. A continuación compara los identificadores de las reglas locales con las alertas de consola.

![Comprobar el inicio de Snort](images/snort-initialization.png)

## 2. Reglas locales por protocolo

Las reglas locales distinguen ICMP del tráfico TCP de los puertos 21, 22 y 80. Cada regla tiene su propio identificador para relacionar las alertas con el protocolo.

![Reglas locales por protocolo](images/local-protocol-rules.png)

## 3. Alertas ICMP en tiempo real

`sudo snort -A console -q -i enp0s3 -c /etc/snort/snort.conf` envía las alertas a la consola. Las primeras entradas ICMP corresponden a la regla `1000001`, revisión 2.

![Alertas ICMP en tiempo real](images/live-icmp-alerts.png)

## 4. Alertas de HTTP y FTP

Las pruebas de HTTP y FTP activan la regla `1000004` para el puerto 80 y la `1000002` para el 21. Los mensajes identifican el tráfico que detectó Snort.

![Alertas de HTTP y FTP](images/http-and-ftp-alerts.png)

[Video](https://youtu.be/IR3yOwuf90I) · [Apuntes y comandos](commands.es.txt)

[Protección de archivos y control de acceso](../README.es.md) · [Colección](../../../README.es.md#file-protection-and-access-controls)
