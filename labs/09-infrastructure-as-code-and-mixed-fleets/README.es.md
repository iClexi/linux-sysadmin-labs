[English](README.md) &nbsp; / &nbsp; **Español**

## 09 &nbsp; / &nbsp; Infraestructura como código y equipos mixtos

Compara administrar un equipo de forma interactiva con repetir un cambio en Windows y Linux. Revisa el alcance antes de escribir.

[Linux Sysadmin Labs](../../README.es.md) &nbsp; · &nbsp; [Repositorio original](https://github.com/iClexi/Laboratorio-9-Adrian-Alcantara)

Usa una máquina virtual de prueba con las herramientas de los apuntes instaladas. Ejecuta cada comprobación por separado. Ajusta los dispositivos y las rutas a tu entorno.

### 1. Servicio Webmin

Consulta primero el estado desde el servidor. Compara la interfaz de escucha con la red de administración del laboratorio.

```sh
systemctl is-active webmin
systemctl status webmin --no-pager
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-9-Adrian-Alcantara/blob/main/Practica%201%20Instalacion%20de%20Webmin)

### 2. Terraform en DigitalOcean

Usa una copia inicializada de la práctica. Compara la región, la imagen y el tamaño con la instancia prevista. La validación estática no crea una máquina.

```sh
terraform fmt -check
terraform validate
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-9-Adrian-Alcantara/blob/main/Practica%202%20Desplieque%20de%20una%20VM%20con%20terraform%20en%20digital%20Ocean)

### 3. Inventario de Ansible

Comprueba los grupos sin imprimir variables de los equipos. Separa los destinos Windows y Linux antes de elegir el módulo.

```sh
ansible --version
ansible-inventory -i inventory --graph
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-9-Adrian-Alcantara/blob/main/Practica%203%20-%20Instalaci%C3%B3n%20de%20Ansible)

### 4. Comprobaciones puntuales

Adapta los grupos al inventario de la práctica. Confirma los equipos y elige el complemento de conexión correspondiente a cada grupo.

```sh
ansible linux -i inventory --list-hosts
ansible windows -i inventory --list-hosts
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-9-Adrian-Alcantara/blob/main/Practica%204%20-%20Comandos%20Ad-Hoc)

### 5. Playbooks repetibles

Sustituye site.yml por el playbook del laboratorio. Comprueba el orden y la compatibilidad con el modo de verificación. Compara los cambios de una segunda ejecución controlada.

```sh
ansible-playbook -i inventory site.yml --syntax-check
ansible-playbook -i inventory site.yml --list-tasks
```

[Apuntes de la práctica](https://github.com/iClexi/Laboratorio-9-Adrian-Alcantara/blob/main/Practica%205%20-%20Playbooks)

### Qué registrar

Mantén fuera de Git el estado de Terraform, los planes y las credenciales. Revisa los costos antes de crear una máquina virtual en la nube.

[Plantilla del informe](../../REPORT.es.md) &nbsp; · &nbsp; [Siguiente · Issabel en Rocky Linux](../10-issabel-on-rocky-linux/README.es.md)
