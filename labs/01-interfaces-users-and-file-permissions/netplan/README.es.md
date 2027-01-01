<p align="right"><a href="README.md">English</a></p>

# Dirección IP estática con Netplan

> Las franjas oscuras ocultan datos de cuenta o de contacto en las capturas.

## 1. Identificar las dos direcciones IPv4

Ejecuta `ip a` en la consola de la máquina virtual. La misma interfaz `enp0s3` tiene `10.0.0.200/24` y una segunda dirección obtenida por DHCP, `10.0.0.154/24`. Esta combinación explica por qué hay que revisar la configuración.

![Identificar las dos direcciones IPv4](images/identify-the-two-ipv4-addresses.png)

## 2. Vaciar la configuración activa de la interfaz en la máquina virtual

La sesión ejecuta `ip addr flush dev enp0s3` desde la consola de VirtualBox. Al repetir `ip a`, el enlace está activo y sin dirección IPv4. Este cambio interrumpe las conexiones que usan la interfaz.

![Vaciar la configuración activa de la interfaz en la máquina virtual](images/clear-the-live-interface-in-the-vm.png)

## 3. Volver a consultar las direcciones

En la siguiente consulta aparecen de nuevo las dos direcciones IPv4. Conviene comprobar tanto el estado activo de la interfaz como los archivos que lee Netplan.

![Volver a consultar las direcciones](images/check-the-addresses-again.png)

## 4. Indicar la interfaz al retirar una dirección

`ip addr del 10.0.0.200/24` devuelve `"dev" argument is required`. La orden completa es `ip addr del 10.0.0.200/24 dev enp0s3`.

![Indicar la interfaz al retirar una dirección](images/specify-the-device-when-removing-an-address.png)

## 5. Retirar la otra dirección de la interfaz de prueba

Tras la primera eliminación queda la dirección dinámica. El siguiente comando es `ip addr del 10.0.0.154/24 dev enp0s3`. En el listado posterior desaparece la línea `inet` del adaptador.

![Retirar la otra dirección de la interfaz de prueba](images/remove-the-remaining-lease-from-the-test-interface.png)

## 6. Revisar la configuración estática

Abre `nano /etc/netplan/01-netcfg.yaml`. Este archivo contiene la IP `10.0.0.200/24`, la puerta de enlace `10.0.0.1` y dos servidores DNS.

![Revisar la configuración estática](images/inspect-the-static-configuration.png)

## 7. Localizar el archivo de cloud-init

El directorio contiene un segundo archivo YAML. Ábrelo con `nano /etc/netplan/50-cloud-init.yaml` para comprobar si también define la misma interfaz.

![Localizar el archivo de cloud-init](images/locate-the-cloud-init-file.png)

## 8. Localizar la interfaz que falta

En este borrador, `dhcp4` aparece directamente bajo `ethernets`. Falta el nombre de la interfaz y el intérprete no puede asociar el ajuste a `enp0s3`.

![Localizar la interfaz que falta](images/find-the-missing-network-interface.png)

## 9. Error de sangría en YAML

`netplan apply` se detiene en `50-cloud-init.yaml:5:12` con `expected mapping (check indentation)`. Los avisos de permisos y de `gateway4` son independientes del error de sintaxis.

![Error de sangría en YAML](images/yaml-indentation-error.png)

## 10. Añadir el bloque de la interfaz

Añade `enp0s3:` bajo `ethernets:`. Alinea las propiedades de la interfaz al mismo nivel. En esta captura la línea de DNS sigue demasiado a la derecha.

![Añadir el bloque de la interfaz](images/add-the-interface-block.png)

## 11. Corregir la sangría irregular

En el segundo intento, `netplan apply` señala la línea 7, columna 21, con `Invalid YAML: inconsistent indentation`. Alinea la clave de DNS con `dhcp4`.

![Corregir la sangría irregular](images/correct-inconsistent-indentation.png)

## 12. Error al escribir la clave de DNS

Tras ajustar la sangría, el siguiente intento muestra `unknown key 'namerservers'` en la línea 7.

![Error al escribir la clave de DNS](images/a-misspelled-dns-key.png)

## 13. Lista de servidores DNS corregida

La clave corregida es `nameservers`. La lista `addresses` contiene `8.8.8.8` y `8.8.4.4`.

![Lista de servidores DNS corregida](images/corrected-nameserver-list.png)

## 14. Comprobar el resultado con DHCP activado

El YAML ya se interpreta correctamente, pero `ip a` sigue mostrando dos direcciones. La dirección estática de un archivo convive con `dhcp4: true` en el otro.

![Comprobar el resultado con DHCP activado](images/check-the-result-with-dhcp-enabled.png)

## 15. Desactivar DHCP en el segundo archivo

Cambia `dhcp4` a `false` en `50-cloud-init.yaml`, guarda el archivo y vuelve a ejecutar `netplan apply` desde la consola de la máquina.

![Desactivar DHCP en el segundo archivo](images/disable-dhcp-in-the-second-file.png)

## 16. Confirmar que queda una sola dirección

Ahora solo aparece `10.0.0.200/24` en `enp0s3`. La dirección dinámica ya no figura en el listado.

![Confirmar que queda una sola dirección](images/verify-the-single-address.png)

## 17. IP estática y puerta de enlace

En un archivo distinto, `01-netcfg.yaml`, se configura `dhcp4: false` y se asigna `192.168.1.100/24` con la puerta de enlace `192.168.1.1`.

![IP estática y puerta de enlace](images/static-ip-and-gateway.png)

## 18. Guardar el segundo ejemplo de direccionamiento

El editor confirma el destino `/etc/netplan/01-netcfg.yaml`. La dirección del segundo ejemplo pertenece a otra subred y cambia también la puerta de enlace.

![Guardar el segundo ejemplo de direccionamiento](images/save-the-second-addressing-example.png)

## 19. Revisar la puerta de enlace y los DNS

El archivo guardado contiene `192.168.1.100/24`, `192.168.1.1` y la lista de DNS en una línea, `[8.8.8.8, 8.8.4.4]`.

![Revisar la puerta de enlace y los DNS](images/review-the-gateway-and-dns-list.png)

## 20. Distinguir los avisos pendientes

Netplan advierte sobre los permisos de `01-netcfg.yaml` y el uso obsoleto de `gateway4`. Los avisos continúan después de resolver los errores de YAML.

![Distinguir los avisos pendientes](images/separate-the-remaining-warnings.png)

## 21. Dirección confirmada en enp0s3

`ip a` muestra la dirección estática en `enp0s3`. Sigue visible el aviso de que `gateway4` está obsoleto. La dirección por sí sola no confirma el funcionamiento de DNS ni el acceso a Internet.

![Dirección confirmada en enp0s3](images/address-confirmed-on-enp0s3.png)

[Video](https://youtu.be/d91AZTRsiFU) · [Comandos](commands.es.txt)

[Guía del módulo](../README.es.md) · [Colección](../../../README.es.md#interfaces-users-and-file-permissions)
