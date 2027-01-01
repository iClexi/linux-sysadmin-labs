<p align="right"><a href="README.md">English</a></p>

# Comandos ad hoc de Ansible

> Las franjas oscuras ocultan datos de cuenta o de contacto en las capturas.

## Preparación del archivo de prueba en Windows

### 1. Abrir el perfil de Windows

En el Explorador de archivos, abre el perfil `ansible`. Las dos carpetas que intervienen en esta copia son `Desktop` y `Documents`.

![Abrir el perfil de Windows](images/open-the-windows-user-profile.png)

### 2. Comprobar el destino antes de copiar

Al principio, Documentos contiene `archivo1` y `archivo2`. El Explorador oculta las extensiones de los archivos de texto.

![Comprobar el destino antes de copiar](images/check-the-destination-before-copying.png)

### 3. Crear un documento de texto

En el menú contextual de Windows, selecciona **Nuevo** y **Documento de texto**. Así se crea el tercer archivo vacío de prueba.

![Crear un documento de texto](images/create-a-text-document.png)

### 4. Nombrar el archivo archivo3

Escribe `archivo3` en el campo de nombre. El nombre completo utilizado por Ansible es `archivo3.txt`.

![Nombrar el archivo archivo3](images/name-the-file-archivo3.png)

### 5. Mover el archivo nuevo a la carpeta del perfil

Arrastra el tercer documento hasta `ansible` en la barra de ruta. El indicador de Windows confirma que se moverá al directorio del perfil.

![Mover el archivo nuevo a la carpeta del perfil](images/move-the-new-file-to-the-profile-folder.png)

### 6. Localizar el archivo en el perfil

`archivo3` aparece junto a los subdirectorios del perfil. Su tamaño es cero bytes, igual que en la salida posterior del módulo.

![Localizar el archivo en el perfil](images/find-the-file-in-the-profile.png)

### 7. Mover el archivo a Desktop

Mueve el archivo seleccionado a `Desktop`. Este directorio será el origen en el equipo Windows remoto.

![Mover el archivo a Desktop](images/move-the-file-to-desktop.png)

### 8. Verificar la ruta de origen

Abre `Desktop`. Aparecen los tres archivos, incluido `archivo3`. Este es el origen que el módulo remoto debe poder leer.

![Verificar la ruta de origen](images/verify-the-source-path.png)

## Copia dentro de Windows con win_copy

### 9. Identificar el comando inicial de copia

El borrador usa `win_copy` sobre `clientwin`. Las dos rutas todavía apuntan a `archivo1.txt` y `remote_src=yes` le indica a Ansible que lea el origen en Windows.

![Identificar el comando inicial de copia](images/identify-the-initial-copy-command.png)

### 10. Cambiar el nombre de destino

El destino ya termina en `Documents/archivo3.txt`. El origen todavía apunta al primer archivo. La edición continúa antes de ejecutar el comando.

![Cambiar el nombre de destino](images/change-the-destination-filename.png)

### 11. Ajustar ambas rutas y ejecutar la copia

Ambas rutas ya indican `archivo3.txt`. El controlador Linux solicita al equipo Windows que copie el archivo de su propio escritorio a Documentos.

```bash
ansible clientwin \
  -m win_copy \
  -a "src=C:/Users/ansible/Desktop/archivo3.txt dest=C:/Users/ansible/Documents/archivo3.txt remote_src=yes"
```

![Ajustar ambas rutas y ejecutar la copia](images/match-both-paths-and-run-the-copy.png)

### 12. Interpretar el resultado de win_copy

`clientwin` devuelve `CHANGED`, `changed: true` y `operation: file_copy`. La salida muestra las dos rutas y un tamaño de cero bytes.

![Interpretar el resultado de win_copy](images/read-the-win-copy-result.png)

### 13. Comprobar la copia en Documentos

El destino ahora contiene `archivo3`. La información emergente confirma que es un documento de texto y que ocupa cero bytes, como indicó Ansible.

![Comprobar la copia en Documentos](images/check-the-new-copy-in-documents.png)

### 14. Comprobar que se conserva el original

Vuelve a `Desktop`. El archivo original `archivo3` sigue presente después de la copia.

![Comprobar que se conserva el original](images/check-that-the-source-remains.png)

## Reinicio del equipo Linux administrado

### 15. Ejecutar reboot sobre client01

Selecciona el equipo Linux `client01` del inventario. El módulo `reboot` usa `--become` para solicitar los privilegios necesarios para el reinicio.

```bash
ansible client01 \
  -m reboot \
  --become
```

![Ejecutar reboot sobre client01](images/run-reboot-on-client01.png)

### 16. Observar la desconexión de la consola

Durante el reinicio, la consola de DigitalOcean indica `Console Disconnected`. El comando de Ansible sigue en curso.

![Observar la desconexión de la consola](images/observe-the-console-disconnect.png)

### 17. Verificar el resultado del reinicio

Ansible informa `changed: true`, `elapsed: 42` y `rebooted: true`. El módulo completó la operación en 42 segundos.

![Verificar el resultado del reinicio](images/verify-the-reboot-result.png)

### 18. Volver a conectar con el Droplet

El navegador indica `Connecting to droplet` mientras la consola inicia otra sesión.

![Volver a conectar con el Droplet](images/reconnect-to-the-droplet.png)

### 19. Comprobar el estado conectado

El aviso de conexión de la consola web cambia a `Connected`.

![Comprobar el estado conectado](images/read-the-connected-status.png)

### 20. Comprobar la consola tras el reinicio

Vuelve a aparecer el indicador `root@OS3vm`. La consola está disponible tras el reinicio administrado.

![Comprobar la consola tras el reinicio](images/check-the-shell-after-the-restart.png)

[Video](https://youtu.be/0vhrG8fQkJ0) · [Comandos](commands.es.txt)

[Guía del módulo](../README.es.md) · [Colección](../../../README.es.md#infrastructure-as-code-and-mixed-fleets)
