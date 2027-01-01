<p align="right"><a href="README.md">English</a></p>

# Creación de una VM en DigitalOcean con Terraform

> Las franjas oscuras ocultan datos de cuenta o de contacto en las capturas.

## Paquetes de Ubuntu y repositorio de HashiCorp

### 1. Actualizar los paquetes de Ubuntu

Ejecuta `sudo apt-get update && sudo apt-get upgrade -y`. La salida enumera los repositorios de Ubuntu Noble e indica que no quedan actualizaciones pendientes.

![Actualizar los paquetes de Ubuntu](images/refresh-the-ubuntu-package-lists.png)

### 2. Instalar las herramientas para el repositorio

Usa `sudo apt-get install -y gnupg software-properties-common curl lsb-release` para preparar APT e identificar la versión de Ubuntu.

![Instalar las herramientas para el repositorio](images/install-the-repository-tools.png)

### 3. Verificar las dependencias instaladas

APT informa que GnuPG, curl y las demás herramientas ya están actualizadas. Marca los paquetes solicitados como instalados manualmente.

![Verificar las dependencias instaladas](images/check-the-installed-dependencies.png)

### 4. Añadir la clave de firma de HashiCorp

Descarga la clave pública de firma con `curl -fsSL` y usa `gpg --dearmor` para crear el llavero de APT. La entrada del repositorio hará referencia a ese archivo.

```bash
curl -fsSL https://apt.releases.hashicorp.com/gpg \
  | sudo gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg
```

![Añadir la clave de firma de HashiCorp](images/add-the-hashicorp-signing-key.png)

### 5. Diagnosticar el fallo de búsqueda del paquete

El primer `sudo apt-get update && sudo apt-get install -y terraform` termina con `Unable to locate package terraform`. Ya existe el llavero, pero todavía falta añadir el repositorio de HashiCorp a APT.

![Diagnosticar el fallo de búsqueda del paquete](images/diagnose-the-package-lookup-failure.png)

### 6. Leer el aviso de confinamiento de Snap

`terraform version` devuelve inicialmente `Command 'terraform' not found`. La sugerencia `sudo snap install terraform` se detiene ante el aviso de confinamiento clásico. La instalación continúa por APT.

![Leer el aviso de confinamiento de Snap](images/read-the-snap-confinement-warning.png)

### 7. Repetir la búsqueda antes de añadir el origen

Una segunda actualización solo enumera los orígenes de Ubuntu y devuelve el mismo error. El paso que falta es registrar el origen de paquetes.

![Repetir la búsqueda antes de añadir el origen](images/repeat-the-lookup-before-adding-the-source.png)

### 8. Registrar el repositorio firmado

Usa `signed-by` para indicar el llavero, resuelve la versión con `lsb_release -cs` y escribe el origen en `/etc/apt/sources.list.d/hashicorp.list`.

```bash
echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] \
https://apt.releases.hashicorp.com $(lsb_release -cs) main" \
  | sudo tee /etc/apt/sources.list.d/hashicorp.list
```

![Registrar el repositorio firmado](images/register-the-signed-repository.png)

### 9. Confirmar el índice de paquetes de Noble

El mismo comando de APT ya obtiene `noble InRelease` y la lista de paquetes `amd64` desde `apt.releases.hashicorp.com`.

```bash
sudo apt-get update && sudo apt-get install -y terraform
```

![Confirmar el índice de paquetes de Noble](images/confirm-the-noble-package-index.png)

### 10. Instalar el paquete de Terraform

APT selecciona un paquete nuevo, descarga `terraform` y termina con `Setting up terraform (1.12.2-1)`.

![Instalar el paquete de Terraform](images/install-the-terraform-package.png)

### 11. Verificar el ejecutable

`terraform version` muestra `Terraform v1.12.2` y `linux_amd64`. Esta es la versión utilizada para el despliegue.

![Verificar el ejecutable](images/verify-the-binary.png)

### 12. Verificar el nombre de la versión de Ubuntu

`lsb_release -cs` muestra `noble` después del mensaje `No LSB modules are available`. El nombre coincide con la entrada de APT.

![Verificar el nombre de la versión de Ubuntu](images/verify-the-ubuntu-codename.png)

## Acceso a DigitalOcean y credenciales SSH

### 13. Abrir la configuración de la API de DigitalOcean

En **Applications & API**, abre **Tokens**. La tabla muestra el nombre, el alcance y el uso de los tokens existentes.

![Abrir la configuración de la API de DigitalOcean](images/open-the-digitalocean-api-settings.png)

### 14. Definir una fecha de caducidad

El formulario de creación permite asignar nombre, caducidad y permisos. En la grabación se ve una duración de 90 días.

![Definir una fecha de caducidad](images/set-an-expiration-period.png)

### 15. Revisar los permisos elegidos

El video selecciona **Full Access**. Para un despliegue nuevo, limita los permisos a las operaciones necesarias sobre Droplets y claves SSH. No reutilices una credencial que aparezca en una grabación.

![Revisar los permisos elegidos](images/review-the-selected-permissions.png)

### 16. Mantener el token fuera del repositorio

La terminal escribe `do_token` en un archivo local `terraform.tfvars`. El valor se ha ocultado. La consola aún está en el directorio personal, lo que explica que Terraform pida la variable al ejecutarse después desde el proyecto.

![Mantener el token fuera del repositorio](images/keep-the-token-out-of-source-control.png)

## Directorio del proyecto y main.tf

### 17. Generar el par de claves SSH

El comando `ssh-keygen` de la grabación genera `id_rsa` e `id_rsa.pub` para esta máquina. Solo la clave pública se incorpora al proyecto. Si ya existe una clave, usa otra ruta.

```bash
ssh-keygen -t rsa -b 4096 -f ~/.ssh/id_rsa -C "terraform-os3vm" -N ""
```

![Generar el par de claves SSH](images/generate-the-ssh-key-pair.png)

### 18. Crear el directorio de trabajo de OS3vm

Comprueba la clave pública con `ls -l`, crea `~/terraform/os3vm` y entra en él. Copia `/home/holi/.ssh/id_rsa.pub` a ese directorio. El `ls` final muestra el archivo público.

```bash
ls -l /home/holi/.ssh/id_rsa.pub
mkdir -p ~/terraform/os3vm
cd ~/terraform/os3vm
cp /home/holi/.ssh/id_rsa.pub .
ls
```

![Crear el directorio de trabajo de OS3vm](images/create-a-working-directory-for-os3vm.png)

### 19. Abrir main.tf en nano

En el nuevo directorio, ejecuta `sudo nano main.tf`. Las rutas relativas a `path.module` apuntan a este proyecto.

![Abrir main.tf en nano](images/open-main-tf-in-nano.png)

### 20. Declarar el proveedor y la variable del token

La configuración selecciona `digitalocean/digitalocean` con la restricción de versión `~> 2.0`. Una variable independiente, `do_token`, proporciona la credencial de la API.

```hcl
terraform {
  required_providers {
    digitalocean = {
      source  = "digitalocean/digitalocean"
      version = "~> 2.0"
    }
  }
}

variable "do_token" {}
```

![Declarar el proveedor y la variable del token](images/declare-the-provider-and-token-variable.png)

### 21. Registrar la clave pública en DigitalOcean

El proveedor lee `var.do_token`. El recurso `ansible_controller` carga `id_rsa.pub` desde el directorio del módulo y lo registra con el nombre `ansible-controller`.

```hcl
provider "digitalocean" {
  token = var.do_token
}

resource "digitalocean_ssh_key" "ansible_controller" {
  name       = "ansible-controller"
  public_key = file("${path.module}/id_rsa.pub")
}
```

![Registrar la clave pública en DigitalOcean](images/register-the-public-key-with-digitalocean.png)

### 22. Definir el Droplet

El recurso `os3vm` usa Ubuntu 22.04 x64, la región `nyc1` y el tamaño `s-1vcpu-1gb`. La lista de claves SSH referencia la huella del recurso anterior.

```hcl
resource "digitalocean_droplet" "os3vm" {
  image    = "ubuntu-22-04-x64"
  name     = "OS3vm"
  region   = "nyc1"
  size     = "s-1vcpu-1gb"
  ssh_keys = [digitalocean_ssh_key.ansible_controller.fingerprint]
}
```

![Definir el Droplet](images/define-the-droplet.png)

### 23. Definir la dirección asignada como salida

Nombra la salida `droplet_ip` y referencia `digitalocean_droplet.os3vm.ipv4_address`. Más adelante el comando SSH lee directamente esa salida.

```hcl
output "droplet_ip" {
  value = digitalocean_droplet.os3vm.ipv4_address
}
```

![Definir la dirección asignada como salida](images/expose-the-assigned-address-as-an-output.png)

## Instalación del proveedor y plan de ejecución

### 24. Inicializar el directorio

`terraform init` inicializa el backend, busca versiones compatibles del proveedor e inicia la instalación de `digitalocean/digitalocean v2.62.0`.

![Inicializar el directorio](images/initialize-the-directory.png)

### 25. Verificar el archivo de bloqueo del proveedor

La inicialización registra la versión elegida en `.terraform.lock.hcl`. A continuación, Terraform confirma que el proceso terminó correctamente.

![Verificar el archivo de bloqueo del proveedor](images/check-the-provider-lock-file.png)

### 26. Generar el plan e identificar el dato pendiente

`terraform plan` pide `var.do_token`. Terraform no carga automáticamente un archivo de variables guardado en el directorio personal cuando se ejecuta desde esta carpeta.

![Generar el plan e identificar el dato pendiente](images/run-the-plan-and-identify-the-missing-input.png)

### 27. Revisar los atributos previstos del Droplet

El símbolo `+` identifica un recurso nuevo. Terraform ya conoce la imagen, pero la dirección asignada y otros datos aparecen como `known after apply`.

![Revisar los atributos previstos del Droplet](images/read-the-planned-droplet-attributes.png)

### 28. Comprobar el segundo recurso

El plan enumera `OS3vm` en `nyc1` y un segundo recurso, `digitalocean_ssh_key.ansible_controller`, para la clave pública.

![Comprobar el segundo recurso](images/check-the-second-resource.png)

### 29. Verificar el recuento de recursos

El plan indica `2 to add, 0 to change, 0 to destroy`. La dirección de salida aún está pendiente.

![Verificar el recuento de recursos](images/check-the-resource-count.png)

## Aprobación, interrupción y creación de recursos

### 30. Iniciar la aplicación interactiva

La primera ejecución usa `terraform apply`. Vuelve a pedir la variable porque se trata de una invocación nueva.

![Iniciar la aplicación interactiva](images/start-an-interactive-apply.png)

### 31. Revisar la solicitud de aprobación

Terraform vuelve a presentar el plan y solicita autorización para ejecutar los cambios. El indicador acepta `yes` como confirmación explícita.

![Revisar la solicitud de aprobación](images/inspect-the-approval-prompt.png)

### 32. Interpretar la aprobación interrumpida

La sesión recibe `^C` en la confirmación. Terraform detiene el proceso y muestra `Error: error asking for approval: interrupted`.

![Interpretar la aprobación interrumpida](images/read-the-interrupted-approval-error.png)

### 33. Identificar el reintento con aprobación automática

El reintento grabado usa `terraform apply -auto-approve`. Omite la confirmación y puede crear recursos con coste. Revisa primero el plan.

![Identificar el reintento con aprobación automática](images/identify-the-retry-with-automatic-approval.png)

[Abrir la captura a tamaño completo](images/identify-the-retry-with-automatic-approval.png)

### 34. Observar la creación de la clave antes de la VM

El primer mensaje de creación corresponde a `digitalocean_ssh_key.ansible_controller`. La definición del Droplet depende de la huella de esa clave.

![Observar la creación de la clave antes de la VM](images/observe-the-key-being-created-first.png)

### 35. Confirmar que se crearon ambos recursos

La clave SSH se crea primero. Tras tres avisos de progreso, el Droplet termina en 34 segundos. El recuento final es `2 added, 0 changed, 0 destroyed`.

![Confirmar que se crearon ambos recursos](images/verify-that-both-resources-completed.png)

## Dos Droplets con el mismo nombre

### 36. Consultar el tamaño de la máquina creada

El proyecto de DigitalOcean muestra dos Droplets. La fila desplegada de `OS3vm` indica Ubuntu 22.04 LTS, una vCPU, 1 GB de memoria y 25 GB de disco.

![Consultar el tamaño de la máquina creada](images/read-the-provisioned-machine-size.png)

### 37. Distinguir las dos entradas de OS3vm

Las dos filas comparten el nombre `OS3vm`. Compara el identificador y la dirección asignada antes de actuar sobre máquinas con el mismo nombre.

![Distinguir las dos entradas de OS3vm](images/distinguish-the-two-os3vm-entries.png)

### 38. Revisar la pantalla de eliminación del Droplet seleccionado

En la grabación se abre **Destroy** desde el panel de DigitalOcean. Esta acción manual se realiza fuera de Terraform y puede desincronizar el estado guardado.

![Revisar la pantalla de eliminación del Droplet seleccionado](images/inspect-the-selected-droplet-s-removal-screen.png)

### 39. Revisar la acción irreversible de la grabación

La confirmación muestra `OS3vm` y advierte de la pérdida de los datos del Droplet. El nombre por sí solo no permite distinguir las dos instancias.

![Revisar la acción irreversible de la grabación](images/review-the-irreversible-action-shown-in-the-recording.png)

### 40. Contar las instancias restantes

Tras la acción manual, el proyecto muestra un único Droplet llamado `OS3vm`. La siguiente prueba comprueba qué máquina responde a través de la salida de Terraform.

![Contar las instancias restantes](images/count-the-remaining-instances.png)

## Consola web y acceso SSH

### 41. Localizar el acceso del Droplet

La página del Droplet se abre en **Graphs**. Selecciona **Access** para consultar las opciones de consola web.

![Localizar el acceso del Droplet](images/locate-access-on-the-droplet.png)

### 42. Identificar el control de la consola web

El panel **Droplet Console** indica `root` como usuario y ofrece **Launch Droplet Console**. Este es el panel utilizado para la sesión del navegador.

![Identificar el control de la consola web](images/identify-the-console-launch-control.png)

### 43. Esperar a la consola web

El navegador muestra `Waiting for console` mientras establece la sesión. La consola queda disponible más adelante en la grabación.

![Esperar a la consola web](images/wait-for-the-browser-console.png)

### 44. Consultar la salida de Terraform

Terraform asigna la dirección a `droplet_ip`. La dirección se oculta porque corresponde a la asignación original.

![Consultar la salida de Terraform](images/read-the-terraform-output.png)

### 45. Conectarse mediante el valor de salida

La consola ejecuta `ssh root@$(terraform output -raw droplet_ip)`. La bienvenida remota identifica Ubuntu `22.04.4 LTS`.

![Conectarse mediante el valor de salida](images/connect-using-the-output-value.png)

### 46. Leer la primera confirmación del servidor

El cliente SSH solicita confirmar el servidor nuevo. Tras la confirmación registra la clave de host ED25519. En un servidor nuevo, verifica la huella por un canal independiente antes de aceptarla.

![Leer la primera confirmación del servidor](images/read-the-first-host-confirmation.png)

### 47. Confirmar el indicador remoto de la consola web

La consola web ya muestra `root@OS3vm`. El nombre de equipo coincide con el de la sesión SSH.

![Confirmar el indicador remoto de la consola web](images/confirm-the-remote-prompt-in-the-web-console.png)

### 48. Volver al directorio de Terraform

Tras `logout`, la consola local vuelve a `~/terraform/os3vm`. Cerrar SSH deja la máquina remota en ejecución.

![Volver al directorio de Terraform](images/return-to-the-terraform-directory.png)

## Comprobaciones de archivos en el servidor remoto

### 49. Interrumpir cat cuando no se indica archivo

En la siguiente sesión remota, `cat` espera datos por la entrada estándar. `Ctrl+C` devuelve el control a la consola.

![Interrumpir cat cuando no se indica archivo](images/interrupt-cat-when-no-file-is-supplied.png)

### 50. Enumerar los archivos remotos

`ls` muestra `jj` y `snap`. Esta comprobación se realiza en `OS3vm`.

![Enumerar los archivos remotos](images/list-the-remote-files.png)

### 51. Consultar el archivo de prueba en nano

El editor abre `jj`. El asterisco en nano indica una modificación aún sin guardar.

![Consultar el archivo de prueba en nano](images/inspect-the-test-file-with-nano.png)

### 52. Volver a la consola remota

El historial muestra `sudo nano jj` seguido del indicador `root@OS3vm`. La grabación no muestra una operación final de eliminación con Terraform.

![Volver a la consola remota](images/return-to-the-remote-shell.png)

[Video](https://youtu.be/xD0Umh3cSxg) · [Variante con el ZIP de Terraform 1.9.8](commands.es.txt)

[Guía del módulo](../README.es.md) · [Colección](../../../README.es.md#infrastructure-as-code-and-mixed-fleets)
