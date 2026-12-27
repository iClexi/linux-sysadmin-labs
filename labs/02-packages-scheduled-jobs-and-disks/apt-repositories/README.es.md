<p align="right"><a href="README.md">English</a></p>

# Repositorios de APT y actualización de paquetes

#### 1. El repositorio de Noble devuelve HTTP 404

`apt update` alcanza los repositorios de Ubuntu, pero el PPA de Bashtop devuelve `404 Not Found` para Noble. El fallo corresponde a una fuente concreta.

![El repositorio de Noble devuelve HTTP 404](images/noble-repository-returns-http-404.png)

#### 2. Búsqueda del paquete después de desinstalarlo

`apt-cache search bashtop` todavía muestra el paquete aunque ejecutar `bashtop` devuelve `command not found`. Que el paquete aparezca en la búsqueda no demuestra que esté instalado.

![Búsqueda del paquete después de desinstalarlo](images/package-search-after-removal.png)

#### 3. Retirada del PPA de Bashtop

Se ejecuta `add-apt-repository --remove ppa:bashtop-monitor/bashtop -y`. APT identifica la fuente de Noble y elimina la entrada correspondiente.

![Retirada del PPA de Bashtop](images/removal-of-the-bashtop-ppa.png)

#### 4. Ocho actualizaciones aplazadas por la distribución gradual

`apt list --upgradable` enumera ocho paquetes. Después, `apt upgrade` informa que se aplazaron por la distribución gradual. Es un resultado distinto del error del PPA.

![Ocho actualizaciones aplazadas por la distribución gradual](images/eight-updates-deferred-by-phasing.png)

[Video](https://youtu.be/EKsQEwFZpT0) · [Comandos](commands.es.txt)
