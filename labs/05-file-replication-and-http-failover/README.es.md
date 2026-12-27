[English](README.md) &nbsp; / &nbsp; **Español**

## 05 &nbsp; / &nbsp; Réplica de archivos y continuidad HTTP

Dos nodos web comparten una dirección. Comprueba si entregan el mismo contenido y si solo uno conserva la dirección virtual.

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Resumen de la práctica](notes/overview.es.md)

Los apuntes conservan la secuencia original de la práctica. Las comprobaciones adicionales de esta guía están separadas del video. Sustituye los marcadores de credenciales por valores propios en una máquina de prueba.

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Vista previa de rsync

Usa dos directorios de prueba y un archivo. Revisa los cambios previstos y la barra final. La simulación deja intacto el destino.

```sh
rsync -ani ./source/ ./replica/
```

[Video 5.1](https://youtu.be/Kh-dhhee4X4) · [English notes](notes/05-01.en.txt) · [Apuntes en español](notes/05-01.es.txt)

### 2. Miembros de Heartbeat

Compara los nombres de los nodos en ambos equipos. Registra cualquier diferencia antes de probar la conmutación.

```sh
systemctl status heartbeat --no-pager
journalctl -u heartbeat -n 12 --no-pager
```

[Video 5.2](https://youtu.be/NeWZ7Mn8Fic) · [English notes](notes/05-02.en.txt) · [Apuntes en español](notes/05-02.es.txt)

### 3. Keepalived y Apache

Revisa ambos servidores. Comprueba que solo uno tenga la IP virtual y compara las huellas de la página estática tras confirmar que ambas respuestas HTTP fueron correctas.

```sh
systemctl is-active keepalived apache2
ip -br addr
curl -fsS http://127.0.0.1/ | sha256sum
```

[Video 5.3](https://youtu.be/yE9frwjjyFg) · [English notes](notes/05-03.en.txt) · [Apuntes en español](notes/05-03.es.txt)

### Qué registrar

La dirección virtual puede cambiar de nodo sin que el contenido se actualice. Registra el propietario de la dirección y la página que recibe el cliente.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · Protección de archivos y controles de acceso](../06-file-protection-and-access-controls/README.es.md)
