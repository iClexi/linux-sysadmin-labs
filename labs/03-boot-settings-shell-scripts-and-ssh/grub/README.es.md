<p align="right"><a href="README.md">English</a></p>

# Menú de arranque y tiempo de espera de GRUB

#### 1. Configuración inicial de arranque

El archivo inicial `/etc/default/grub` muestra `GRUB_DEFAULT=0`, `GRUB_TIMEOUT_STYLE=hidden` y `GRUB_TIMEOUT=0`.

![Configuración inicial de arranque](images/initial-boot-settings.png)

#### 2. Detección del kernel y aviso de os-prober

`update-grub` encuentra el kernel y el initrd. Avisa que `os-prober` no buscará otros sistemas operativos. La generación de la configuración llega a `done`.

![Detección del kernel y aviso de os-prober](images/kernel-detection-and-the-os-prober-warning.png)

#### 3. Espera de veinte segundos

El archivo muestra ahora un tiempo de espera de 20 segundos. El tiempo y la visibilidad del menú son campos distintos.

![Espera de veinte segundos](images/a-twenty-second-timeout.png)

#### 4. Menú tras el reinicio

El menú de GRUB en el siguiente arranque permite comparar la entrada normal del kernel con la de recuperación.

![Menú tras el reinicio](images/boot-menu-after-restart.png)

[Video](https://youtu.be/GGjDnubMXc8) · [Comandos](commands.es.txt)
