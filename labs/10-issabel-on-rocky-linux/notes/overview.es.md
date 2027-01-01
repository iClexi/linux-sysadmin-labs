<p align="right"><a href="overview.en.md">English</a></p>

# Telefonía IP con Issabel

Prueba en QEMU con Rocky Linux 8.10, Issabel 5 y Asterisk 20.12.0. El parámetro `noapic` permitió superar el error de temporizador en este entorno. El sistema arrancó desde el disco con SELinux en modo `Enforcing`.

La respuesta HTTPS pasó de 500 a 200 y el formulario de acceso se hizo visible. Aún faltaban archivos de administración de la central. El servicio principal no tenía extensiones configuradas.

En la instancia temporal se registraron 2221 y 2220 por el bucle local. La llamada duró cuatro segundos desde que se contestó y ambos clientes recibieron el tono del otro. En la repetición tras reiniciar, un sentido recibió 199 de 200 paquetes y el otro 200 de 200.

Queda por comprobar el alta de extensiones en Issabel y probar dos teléfonos en una red de confianza. Mantén separadas las pruebas locales y las que dependan de una red externa.

- [Central telefónica Issabel en Rocky Linux](../issabel/README.es.md)

[Volver al módulo](../README.es.md)
