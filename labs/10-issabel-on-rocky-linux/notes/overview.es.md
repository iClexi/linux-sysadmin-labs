<p align="right"><a href="overview.en.md">English</a></p>

# Telefonía IP con Issabel

Prueba en QEMU con Rocky Linux 8.10, Issabel 5 y Asterisk 20.12.0. El parámetro `noapic` permitió superar el error de temporizador en este entorno. El sistema arrancó desde el disco con SELinux en modo `Enforcing`.

En el segundo ensayo, HTTPS pasó de 500 a 200 y apareció el formulario de acceso. El servicio principal seguía sin archivos de gestión ni extensiones.

En la instancia temporal se registraron 2221 y 2220 por el bucle local. La llamada duró cuatro segundos desde que se contestó y ambos clientes recibieron el tono del otro. En la repetición tras reiniciar, un sentido recibió 199 de 200 paquetes y el otro 200 de 200.

En la tercera VM usé el panel de Issabel para dar de alta 2220 y 2221. Asterisk arrancó con los siete módulos ODBC tras corregir las etiquetas de los destinos de configuración. Ajusté la lectura de la carpeta compartida con el panel y confirmé el acceso web. Con la lista original de módulos reinicié el servicio y repetí la llamada. Cada cliente recibió 200 de 200 paquetes RTP. El CSV local confirmó cuatro segundos desde la respuesta.

El último reinicio fue del servicio Asterisk. No repetí un arranque completo de la máquina después del ajuste final. `issabel-firstboot` había terminado con `HUP` y `fixfonts.service` seguía fallando por la ausencia de `hyla.conf`. Quedan por comprobar dos teléfonos en equipos separados. No se probaron troncales, fax ni llamadas externas.

- [Central telefónica Issabel en Rocky Linux](../issabel/README.es.md)

[Volver al módulo](../README.es.md)
