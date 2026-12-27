<p align="right"><a href="README.es.md">Español</a></p>

# APT repositories and package upgrades

#### 1. Noble repository returns HTTP 404

`apt update` reaches the Ubuntu mirrors, but the Bashtop PPA returns `404 Not Found` for Noble. The failure is tied to one source.

![Noble repository returns HTTP 404](images/noble-repository-returns-http-404.png)

#### 2. Package search after removal

`apt-cache search bashtop` still lists the package even though invoking `bashtop` now gives `command not found`. A search result is not proof of installation.

![Package search after removal](images/package-search-after-removal.png)

#### 3. Removal of the Bashtop PPA

The recording shows `add-apt-repository --remove ppa:bashtop-monitor/bashtop -y`. APT identifies the Noble source and removes its entry.

![Removal of the Bashtop PPA](images/removal-of-the-bashtop-ppa.png)

#### 4. Eight updates deferred by phasing

`apt list --upgradable` lists eight packages. `apt upgrade` then says they were deferred due to phasing. This is a separate result from the PPA error.

![Eight updates deferred by phasing](images/eight-updates-deferred-by-phasing.png)

[Video](https://youtu.be/EKsQEwFZpT0) · [Commands](commands.en.txt)
