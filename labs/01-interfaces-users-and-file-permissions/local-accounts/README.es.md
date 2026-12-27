<p align="right"><a href="README.md">English</a></p>

# Usuarios locales y pertenencia a grupos

#### 1. Dos cuentas con grupos distintos

Tras cancelar un comando incompleto, `usermod -aG sudo michael` e `id michael` muestran la nueva pertenencia al grupo. Siguen `groupadd guest` y `adduser --ingroup guest adrian`.

![Dos cuentas con grupos distintos](images/two-accounts-with-different-groups.png)

#### 2. Nombre mal escrito y opción no válida

`id adrian` muestra `guest` como grupo principal. En el primer intento de limpieza se escribe `adrina`. Al corregir el nombre, se elimina la cuenta. Después, `--remove-hombre` produce `Unknown option`.

![Nombre mal escrito y opción no válida](images/a-transposed-username-and-an-invalid-option.png)

#### 3. Eliminación de la cuenta temporal

El último comando es `deluser --remove-home michael`. La consola confirma la eliminación de la cuenta de prueba, sus archivos y su crontab.

![Eliminación de la cuenta temporal](images/removing-the-temporary-account.png)

[Video](https://youtu.be/iDIosMptXyA) · [Comandos](commands.es.txt)
