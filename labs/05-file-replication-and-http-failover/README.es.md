[English](README.md) &nbsp; / &nbsp; **Español**

## 05 &nbsp; / &nbsp; Réplica de archivos y continuidad HTTP

Dos nodos web comparten una dirección. Comprueba si entregan el mismo contenido y si solo uno conserva la dirección virtual.

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Repositorio original](https://github.com/iClexi/Laboratorio-5-Adrian-Alcantara)

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Vista previa de rsync

Usa dos directorios de prueba y un archivo. Revisa los cambios previstos y la barra final. La simulación deja intacto el destino.

```sh
rsync -ani ./source/ ./replica/
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-5-Adrian-Alcantara/blob/main/Practica%201%20-%20Syncronizacion%20de%20carpetas%20con%20Rsync.txt)

### 2. Miembros de Heartbeat

Compara los nombres de los nodos en ambos equipos. Registra cualquier diferencia antes de probar la conmutación.

```sh
systemctl status heartbeat --no-pager
journalctl -u heartbeat -n 12 --no-pager
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-5-Adrian-Alcantara/blob/main/Practica%202%20-%20Instalacion%20y%20configuracion%20del%20Cluster.txt)

### 3. Keepalived y Apache

Revisa ambos servidores. Comprueba que solo uno tenga la IP virtual y compara las huellas de la página estática tras confirmar que ambas respuestas HTTP fueron correctas.

```sh
systemctl is-active keepalived apache2
ip -br addr
curl -fsS http://127.0.0.1/ | sha256sum
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-5-Adrian-Alcantara/blob/main/Practica%203%20-%20Cluster%20de%20Alta%20Disponibilidad%20HTTP.txt)

### Qué registrar

La dirección virtual puede cambiar de nodo sin que el contenido se actualice. Registra el propietario de la dirección y la página que recibe el cliente.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · Protección de archivos y controles de acceso](../06-file-protection-and-access-controls/README.es.md)
