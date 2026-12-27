[English](README.md) &nbsp; / &nbsp; **Español**

## 09 &nbsp; / &nbsp; Infraestructura como código y equipos mixtos

Compara administrar un equipo de forma interactiva con repetir un cambio en Windows y Linux. Revisa el alcance antes de escribir.

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Resumen de la práctica](notes/overview.es.md)

Los apuntes conservan la secuencia original de la práctica. Las comprobaciones adicionales de esta guía están separadas del video. Sustituye los marcadores de credenciales por valores propios en una máquina de prueba.

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

El despliegue de Terraform puede generar cargos. Revisa el plan antes de aplicar cambios. Los apuntes de Windows muestran cómo estaba configurado el laboratorio, incluido un instalador por red. Revisa la procedencia de cualquier instalador antes de ejecutarlo.

### 1. Servicio Webmin

Consulta primero el estado desde el servidor. Compara la interfaz de escucha con la red de administración del laboratorio.

```sh
systemctl is-active webmin
systemctl status webmin --no-pager
```

[Video 9.1](https://youtu.be/iwKF5mHQSPQ) · [English notes](notes/09-01.en.txt) · [Apuntes en español](notes/09-01.es.txt)

### 2. Terraform en DigitalOcean

Usa una copia inicializada de la práctica. Compara la región, la imagen y el tamaño con la instancia prevista. La validación estática no crea una máquina.

```sh
terraform fmt -check
terraform validate
```

[Video 9.2](https://youtu.be/xD0Umh3cSxg) · [English notes](notes/09-02.en.txt) · [Apuntes en español](notes/09-02.es.txt)

### 3. Inventario de Ansible

Comprueba los grupos sin imprimir variables de los equipos. Separa los destinos Windows y Linux antes de elegir el módulo.

```sh
ansible --version
ansible-inventory -i inventory --graph
```

[Video 9.3](https://youtu.be/V73lVDKVRG8) · [English notes](notes/09-03.en.txt) · [Apuntes en español](notes/09-03.es.txt)

### 4. Comprobaciones puntuales

Adapta los grupos al inventario de la práctica. Confirma los equipos y elige el complemento de conexión correspondiente a cada grupo.

```sh
ansible linux -i inventory --list-hosts
ansible windows -i inventory --list-hosts
```

[Video 9.4](https://youtu.be/0vhrG8fQkJ0) · [English notes](notes/09-04.en.txt) · [Apuntes en español](notes/09-04.es.txt)

### 5. Playbooks repetibles

Sustituye site.yml por el playbook del laboratorio. Comprueba el orden y la compatibilidad con el modo de verificación. Compara los cambios de una segunda ejecución controlada.

```sh
ansible-playbook -i inventory site.yml --syntax-check
ansible-playbook -i inventory site.yml --list-tasks
```

[Video 9.5](https://youtu.be/0zCXljvg0AY) · [English notes](notes/09-05.en.txt) · [Apuntes en español](notes/09-05.es.txt)

### Qué registrar

Mantén fuera de Git el estado de Terraform, los planes y las credenciales. Revisa los costos antes de crear una máquina virtual en la nube.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · Issabel en Rocky Linux](../10-issabel-on-rocky-linux/README.es.md)
