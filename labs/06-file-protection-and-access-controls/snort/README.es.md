<p align="right"><a href="README.md">English</a></p>

# Alertas de red con Snort

#### 1. Reglas locales por protocolo

Las reglas locales distinguen ICMP del tráfico TCP de los puertos 21, 22 y 80. Cada regla tiene su propio identificador para relacionar las alertas con el protocolo.

![Reglas locales por protocolo](images/local-protocol-rules.png)

#### 2. Alertas ICMP en tiempo real

`sudo snort -A console -q -i enp0s3 -c /etc/snort/snort.conf` envía las alertas a la consola. Las primeras entradas ICMP corresponden a la regla `1000001`, revisión 2.

![Alertas ICMP en tiempo real](images/live-icmp-alerts.png)

#### 3. Alertas de HTTP y FTP

Las pruebas de HTTP y FTP activan la regla `1000004` para el puerto 80 y la `1000002` para el 21. Los mensajes identifican el tráfico que detectó Snort.

![Alertas de HTTP y FTP](images/http-and-ftp-alerts.png)

[Video](https://youtu.be/IR3yOwuf90I) · [Comandos](commands.es.txt)
