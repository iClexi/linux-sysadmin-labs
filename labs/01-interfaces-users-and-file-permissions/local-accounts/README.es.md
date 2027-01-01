<p align="right"><a href="README.md">English</a></p>

# Usuarios locales y pertenencia a grupos

> Para proteger los datos personales, esta guía usa nombres de ejemplo en las cuentas, rutas y archivos afectados. Las capturas ocultan esos datos. Conserva las mayúsculas y usa el mismo nombre en cada paso.

## 1. Crear una cuenta local de prueba

Desde la consola de administración, ejecuta `adduser labadmin`. Ubuntu crea el grupo `labadmin`, asigna el UID 1001 y prepara `/home/labadmin` a partir de `/etc/skel`.

![Crear una cuenta local de prueba](images/create-a-local-test-account.png)

## 2. Completar el perfil de la cuenta

Escribe la nueva contraseña dos veces, revisa los campos opcionales del perfil y confirma con `y`. Ubuntu añade la cuenta al grupo suplementario `users`.

![Completar el perfil de la cuenta](images/complete-the-account-profile.png)

## 3. Añadir el usuario a sudo y comprobar sus grupos

Una barra invertida al final deja la consola a la espera de otra línea. Tras pulsar Ctrl+C, se completa `usermod -aG sudo labadmin`. La salida de `id labadmin` incluye `27(sudo)` junto con los grupos anteriores.

![Añadir el usuario a sudo y comprobar sus grupos](images/add-the-user-to-sudo-and-check-membership.png)

## 4. Crear un grupo y asignarlo como principal

Ejecuta `groupadd guest` y luego `adduser --ingroup guest labguest`. La cuenta recibe el UID 1002, el grupo principal `guest` y el directorio personal `/home/labguest`.

![Crear un grupo y asignarlo como principal](images/create-a-group-and-set-it-as-the-primary-group.png)

## 5. Confirmar la segunda cuenta

La segunda cuenta sigue la misma secuencia de contraseña y confirmación. Ubuntu también añade a `labguest` al grupo suplementario `users`.

![Confirmar la segunda cuenta](images/confirm-the-second-account.png)

## 6. Consultar los grupos de la cuenta invitada

`id labguest` devuelve `gid=1002(guest)` y `100(users)`. La cuenta no aparece en el grupo `sudo`.

![Consultar los grupos de la cuenta invitada](images/inspect-the-guest-account.png)

## 7. Corregir el nombre de usuario

Durante la limpieza, `deluser --remove-home labguset` falla porque el nombre está mal escrito. Al usar `deluser --remove-home labguest` se eliminan la cuenta temporal y su directorio personal.

![Corregir el nombre de usuario](images/correct-a-misspelled-username.png)

## 8. Eliminar el grupo y corregir la opción

Tras `groupdel guest`, el siguiente comando lleva `--remove-hombre`. La terminal devuelve `Unknown option` y muestra `--remove-home` entre las opciones válidas.

![Eliminar el grupo y corregir la opción](images/remove-the-group-and-correct-the-option.png)

## 9. Eliminación de la cuenta temporal

El último comando es `deluser --remove-home labadmin`. La consola confirma la eliminación de la cuenta de prueba, sus archivos y su crontab.

![Eliminación de la cuenta temporal](images/removing-the-temporary-account.png)

[Video](https://youtu.be/iDIosMptXyA) · [Comandos](commands.es.txt)

[Guía del módulo](../README.es.md) · [Colección](../../../README.es.md#interfaces-users-and-file-permissions)
