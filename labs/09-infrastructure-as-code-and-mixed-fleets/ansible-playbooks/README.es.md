<p align="right"><a href="README.md">English</a></p>

# Playbooks de Ansible para Windows y Linux

> Las franjas oscuras ocultan datos de cuenta o de contacto en las capturas.

## Preparación de los dos playbooks

### 1. Abrir el primer playbook de Windows

En el nodo de control, abre `install_notepadadd.yml` con Nano. La terminación `add` explica el error que aparece más adelante.

```bash
sudo nano install_notepadadd.yml
```

![Abrir el primer playbook de Windows](images/open-the-first-windows-playbook.png)

### 2. Seleccionar el grupo de Windows y el paquete

La primera versión usa el grupo `win`, omite la recopilación de datos y solicita `notepadplusplus`. También especifica `become_method: runas`. Más adelante cambian el módulo y la elevación de privilegios.

![Seleccionar el grupo de Windows y el paquete](images/choose-the-windows-group-and-package.png)

### 3. Confirmar el nombre del archivo de Windows

Pulsa Ctrl+O y revisa el nombre antes de pulsar Enter. Nano guarda `install_notepadadd.yml` en el directorio actual.

![Confirmar el nombre del archivo de Windows](images/confirm-the-windows-filename.png)

### 4. Abrir el playbook de Linux

Crea en la misma terminal un segundo archivo para instalar NGINX.

```bash
sudo nano install_nginx.yml
```

![Abrir el playbook de Linux](images/open-the-linux-playbook.png)

### 5. Actualizar APT en los equipos Linux

Selecciona `hosts: linux` y habilita `become` para todo el play. La primera tarea actualiza el índice de paquetes con `ansible.builtin.apt`.

![Actualizar APT en los equipos Linux](images/refresh-apt-on-the-linux-hosts.png)

### 6. Solicitar el paquete nginx

En la siguiente tarea de APT, indica `name: nginx` y `state: present`. Ansible comprueba si el paquete ya está instalado.

![Solicitar el paquete nginx](images/request-the-nginx-package.png)

### 7. Iniciar NGINX y habilitarlo al arrancar

La tarea del servicio usa `state: started` para la sesión actual y `enabled: yes` para los siguientes arranques.

![Iniciar NGINX y habilitarlo al arrancar](images/start-nginx-and-enable-it-at-boot.png)

### 8. Comprobar que se guardó el archivo

Nano confirma la escritura con `Wrote 19 lines`. Sal del editor con Ctrl+X.

![Comprobar que se guardó el archivo](images/check-the-write-confirmation.png)

## Corrección del nombre y del directorio de trabajo

### 9. Identificar por qué falta el playbook

La primera ejecución busca `install_notepadpp.yml`. El archivo guardado termina en `add.yml` y Ansible responde `could not be found`.

```bash
ansible-playbook install_notepadpp.yml
```

![Identificar por qué falta el playbook](images/diagnose-the-missing-playbook.png)

### 10. Comprobar la ruta de los playbooks

Al intentar entrar en `~/playbooks` aparece `No such file or directory`. La terminal sigue en el directorio personal.

![Comprobar la ruta de los playbooks](images/check-the-playbooks-path.png)

### 11. Crear el directorio y entrar en él

Crea la carpeta con `mkdir -p` y entra en ella. El indicador cambia a `~/playbooks`.

```bash
mkdir -p ~/playbooks
cd ~/playbooks
```

![Crear el directorio y entrar en él](images/create-and-enter-the-directory.png)

### 12. Interpretar los dos errores de copia

Los dos intentos con `cp` usan como origen el directorio personal completo. La barra final sigue apuntando a la carpeta. El origen que se necesita es un archivo YAML.

![Interpretar los dos errores de copia](images/read-the-two-copy-errors.png)

### 13. Corregir el editor y la extensión

La terminal rechaza `nanop`. El siguiente intento usa `nano`, pero el nombre todavía termina en `.ym`. En el paso siguiente se usa la extensión completa `.yml`.

![Corregir el editor y la extensión](images/correct-the-editor-and-extension.png)

### 14. Escribir el archivo de Windows en la carpeta correcta

El comando `cat > install_notepadpp.yml << 'EOF'` escribe el playbook en la carpeta actual. Cierra la entrada con `EOF` en una línea independiente.

![Escribir el archivo de Windows en la carpeta correcta](images/write-the-windows-file-in-place.png)

### 15. Guardar las tres tareas de NGINX

Guarda `install_nginx.yml` en el mismo directorio. Respeta la sangría bajo `tasks` para separar la actualización de APT, la instalación y el arranque del servicio.

```yaml
---
- name: Instalar y arrancar NGINX en la máquina Linux (client01)
  hosts: linux
  become: yes
  tasks:
    - name: Actualizar la caché de APT
      ansible.builtin.apt:
        update_cache: yes

    - name: Instalar el paquete NGINX
      ansible.builtin.apt:
        name: nginx
        state: present

    - name: Asegurar que el servicio NGINX esté iniciado y habilitado
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: yes
```

![Guardar las tres tareas de NGINX](images/write-the-three-nginx-tasks.png)

## Diagnóstico del error de módulo

### 16. Localizar el módulo que Ansible no encuentra

Ansible ya encuentra el archivo. Se detiene al analizar la tarea de Windows porque no logra resolver `ansible.windows.win_chocolatey`. El mensaje señala la línea 6.

![Localizar el módulo que Ansible no encuentra](images/locate-the-unresolved-module.png)

### 17. Listar los dos archivos

Ejecuta `ls`. En `~/playbooks` aparecen `install_nginx.yml` e `install_notepadpp.yml`.

![Listar los dos archivos](images/list-both-files.png)

### 18. Revisar la tarea guardada

Usa `cat` para revisar el nombre exacto del módulo y las dos opciones de elevación antes de volver a probar Windows.

```bash
cat install_notepadpp.yml
```

![Revisar la tarea guardada](images/inspect-the-saved-task.png)

## Instalación de NGINX en client01

### 19. Ejecutar el playbook de Linux

Ejecuta por separado el playbook de NGINX. La primera tarea recopila datos de `client01`.

```bash
ansible-playbook install_nginx.yml
```

![Ejecutar el playbook de Linux](images/run-the-linux-playbook.png)

### 20. Verificar la respuesta del equipo administrado

`ok: [client01]` confirma que terminó la recopilación de datos. Ansible ya puede actualizar APT en ese equipo.

![Verificar la respuesta del equipo administrado](images/verify-the-managed-host-responded.png)

### 21. Seguir el cambio de APT

La actualización de la caché devuelve `changed`. A continuación comienza la instalación de NGINX.

![Seguir el cambio de APT](images/follow-the-apt-change.png)

### 22. Comprobar la instalación y el servicio

La instalación del paquete modifica el equipo. La tarea del servicio responde `ok` porque ya se cumple el estado solicitado.

![Comprobar la instalación y el servicio](images/check-installation-and-service-state.png)

### 23. Interpretar el resumen de Linux

El resumen de `client01` muestra `ok=4`, `changed=2`, `unreachable=0` y `failed=0`.

![Interpretar el resumen de Linux](images/read-the-linux-recap.png)

### 24. Verificar NGINX en el destino

En el cliente Linux, consulta la unidad directamente. El servicio está habilitado y figura como `active (running)`. Se ven el proceso principal y el proceso de trabajo.

```bash
sudo systemctl status nginx
```

![Verificar NGINX en el destino](images/verify-nginx-on-the-target.png)

## Corrección de los errores de instalación en Windows

### 25. Separar nano del nombre del archivo

La terminal interpreta `nanoinstall_notepadpp.yml` como un solo comando. Inserta el espacio que falta para abrir el archivo.

```bash
sudo nano install_notepadpp.yml
```

![Separar nano del nombre del archivo](images/separate-nano-from-the-filename.png)

### 26. Usar el nombre corto del módulo

El archivo editado declara `collections` y llama a `win_chocolatey` por su nombre corto. Funcionó con las colecciones instaladas en este controlador. El nombre completo actual es `chocolatey.chocolatey.win_chocolatey`.

![Usar el nombre corto del módulo](images/switch-to-the-short-module-name.png)

### 27. Identificar el error de elevación

Ansible llega a `clientwin` e indica que falta un ajuste del complemento `become`. El resumen muestra `failed=1` y `unreachable=0`.

![Identificar el error de elevación](images/identify-the-privilege-error.png)

### 28. Localizar las opciones de runas

En Nano, ubica `become: yes` y `become_method: runas` debajo de la tarea de Windows. Estas opciones solicitan otro contexto de ejecución en Windows.

![Localizar las opciones de runas](images/locate-the-runas-options.png)

### 29. Usar la sesión actual de Windows

Retira esas dos líneas de la tarea de Windows. En esta demostración la cuenta de conexión ya tiene permiso para instalar el paquete.

```yaml
---
- name: Instalar Notepad++ en la máquina Windows (clientwin)
  hosts: win
  gather_facts: no
  collections:
    - ansible.windows

  tasks:
    - name: Instalar Notepad++ vía Chocolatey
      win_chocolatey:
        name: notepadplusplus
        state: present
```

![Usar la sesión actual de Windows](images/use-the-current-windows-session.png)

### 30. Guardar el playbook corregido

Comprueba que Nano todavía muestra `install_notepadpp.yml` y confirma la escritura.

![Guardar el playbook corregido](images/save-the-corrected-playbook.png)

## Verificación del despliegue en Windows

### 31. Ejecutar el play de Windows corregido

Ejecuta de nuevo el mismo comando. La tarea llega a la instalación del paquete en `clientwin`.

```bash
ansible-playbook install_notepadpp.yml
```

![Ejecutar el play de Windows corregido](images/run-the-corrected-windows-play.png)

### 32. Interpretar la advertencia de Chocolatey

La advertencia indica que faltaba Chocolatey y que se instaló durante la tarea. La línea siguiente indica `changed: [clientwin]`.

![Interpretar la advertencia de Chocolatey](images/interpret-the-chocolatey-warning.png)

### 33. Confirmar que Windows terminó el play

El resumen de Windows muestra un cambio aplicado, ningún equipo inaccesible y ningún fallo.

![Confirmar que Windows terminó el play](images/confirm-windows-completed-the-play.png)

### 34. Buscar Notepad++ en Windows

Escribe las primeras letras en el buscador de Windows. Selecciona la aplicación Notepad++ y pulsa **Abrir**.

![Buscar Notepad++ en Windows](images/find-notepad-in-windows-search.png)

### 35. Abrir Notepad++ en Windows

Abre Notepad++ en la máquina virtual de Windows. La barra de título, las herramientas del editor y la pestaña vacía `new 1` confirman que la aplicación abre.

![Abrir Notepad++ en Windows](images/open-notepad-on-windows.png)

[Video](https://youtu.be/0zCXljvg0AY) · [Comandos](commands.es.txt)

[Guía del módulo](../README.es.md) · [Colección](../../../README.es.md#infrastructure-as-code-and-mixed-fleets)
