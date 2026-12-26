[English](README.md) &nbsp; / &nbsp; **Español**

## 10 &nbsp; / &nbsp; Issabel en Rocky Linux

Ambas extensiones timbran, pero en una no se escucha nada. Separa el registro y la señalización SIP de la ruta de audio RTP.

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Repositorio original](https://github.com/iClexi/Laboratorio-10-Adrian-Alcantara)

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Central y clientes de telefonía

Registra dos clientes en la central privada. Llama en ambos sentidos y anota timbrado, respuesta, audio en cada lado y cierre. Compara los canales activos durante y después de la llamada.

```sh
cat /etc/os-release
systemctl is-active asterisk
sudo asterisk -rx 'core show channels'
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-10-Adrian-Alcantara/blob/main/Practica%201%20-%20Instalacion%20y%20Configuracion%20de%20Issabel.md)

### Qué registrar

Usa dos extensiones de laboratorio sin salida a la red telefónica. Evita grabaciones y números reales en el informe.

[Plantilla del informe](../../REPORT.es.md)
