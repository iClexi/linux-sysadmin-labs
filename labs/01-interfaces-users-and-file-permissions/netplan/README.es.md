<p align="right"><a href="README.md">English</a></p>

# Dirección IP estática con Netplan

**Error de sangría en YAML**

`netplan apply` se detiene en `50-cloud-init.yaml:5:12` con `expected mapping (check indentation)`. Los avisos de permisos y de `gateway4` son independientes del error de sintaxis.

![Error de sangría en YAML](images/yaml-indentation-error.png)

**Error al escribir la clave de DNS**

Tras ajustar la sangría, el siguiente intento muestra `unknown key 'namerservers'` en la línea 7.

![Error al escribir la clave de DNS](images/a-misspelled-dns-key.png)

**Lista de servidores DNS corregida**

La clave corregida es `nameservers`. La lista `addresses` contiene `8.8.8.8` y `8.8.4.4`.

![Lista de servidores DNS corregida](images/corrected-nameserver-list.png)

**IP estática y puerta de enlace**

En un archivo distinto, `01-netcfg.yaml`, se configura `dhcp4: false` y se asigna `192.168.1.100/24` con la puerta de enlace `192.168.1.1`.

![IP estática y puerta de enlace](images/static-ip-and-gateway.png)

**Dirección confirmada en enp0s3**

`ip a` muestra la dirección estática en `enp0s3`. Sigue visible el aviso de que `gateway4` está obsoleto. La dirección por sí sola no confirma el funcionamiento de DNS ni el acceso a Internet.

![Dirección confirmada en enp0s3](images/address-confirmed-on-enp0s3.png)

[Video](https://youtu.be/d91AZTRsiFU) · [Comandos](commands.es.txt)
