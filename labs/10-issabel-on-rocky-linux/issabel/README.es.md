<p align="right"><a href="README.md">English</a></p>

# Central telefónica Issabel en Rocky Linux

La configuración de Issabel 5 en Rocky Linux conecta las extensiones SIP `2221` y `2220`. La señalización SIP usa el puerto UDP `5060`. El audio viaja por RTP en los puertos UDP `10000–20000`. La consola de Asterisk se abre con `asterisk -rvvvvv`. Los registros se consultan con `sip show peers` en chan_sip o `pjsip show endpoints` en PJSIP. Una llamada entre las extensiones prueba el enrutamiento. El servicio de eco `*43` permite comprobar el audio en ambos sentidos.

[Configuración y comandos](commands.es.txt)
