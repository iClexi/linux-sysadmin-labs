<p align="right"><a href="README.es.md">Español</a></p>

# Package management, scheduling and storage

## APT repositories and package upgrades

#### 1. Noble repository returns HTTP 404

`apt update` reaches the Ubuntu mirrors, but the Bashtop PPA returns `404 Not Found` for Noble. The failure is tied to one source.

![Noble repository returns HTTP 404](apt-repositories/images/noble-repository-returns-http-404.png)

#### 2. Package search after removal

`apt-cache search bashtop` still lists the package even though invoking `bashtop` now gives `command not found`. A search result is not proof of installation.

![Package search after removal](apt-repositories/images/package-search-after-removal.png)

#### 3. Removal of the Bashtop PPA

The recording shows `add-apt-repository --remove ppa:bashtop-monitor/bashtop -y`. APT identifies the Noble source and removes its entry.

![Removal of the Bashtop PPA](apt-repositories/images/removal-of-the-bashtop-ppa.png)

#### 4. Eight updates deferred by phasing

`apt list --upgradable` lists eight packages. `apt upgrade` then says they were deferred due to phasing. This is a separate result from the PPA error.

![Eight updates deferred by phasing](apt-repositories/images/eight-updates-deferred-by-phasing.png)

[Video](https://youtu.be/EKsQEwFZpT0) · [Commands](apt-repositories/commands.en.txt)

## Scheduled jobs with cron and at

#### 1. Daily maintenance at 23:00

The crontab entry `0 23 * * * apt update && apt upgrade -y` schedules the update for 23:00 every day. The second command depends on the first succeeding.

![Daily maintenance at 23:00](cron-and-at/images/daily-maintenance-at-23-00.png)

#### 2. Crontab saved and at installed

The terminal confirms that the new crontab was installed. `apt install at -y` reports that the latest available version of `at` was already present.

![Crontab saved and at installed](cron-and-at/images/crontab-saved-and-at-installed.png)

#### 3. One-time job and execution time

`at now + 1 minute` accepts job 3 and warns that it will use `/bin/sh`. The recording then compares `date` with the scheduled time and runs `ls /tmp`. The cleanup in this VM removes temporary files. Do not replay it on a shared machine.

![One-time job and execution time](cron-and-at/images/one-time-job-and-execution-time.png)

[Video](https://youtu.be/sO5N1mu0BIA) · [Commands](cron-and-at/commands.en.txt)

## Partitioning and mounting an ext4 volume

#### 1. Partition table and ext4 filesystem

The VM reports a new 20 GiB partition. After `fdisk` writes the table, `mkfs.ext4 /dev/sdb1` creates a fresh filesystem. Formatting replaces the contents of the selected partition.

![Partition table and ext4 filesystem](ext4-storage/images/partition-table-and-ext4-filesystem.png)

#### 2. A file written to the mounted volume

`mount /dev/sdb1 ~/DiscoAdrian` attaches the disk. After `touch AdrianAlcantara.txt`, the listing shows the new file next to `lost+found`.

![A file written to the mounted volume](ext4-storage/images/a-file-written-to-the-mounted-volume.png)

#### 3. The correct unmount command

The history preserves a useful typo. `unmount` failed and `umount ~/DiscoAdrian` was used instead. The last two checks were `mount /dev/sdb1 /mnt` and `ls /mnt`.

![The correct unmount command](ext4-storage/images/the-correct-unmount-command.png)

[Video](https://youtu.be/UOFuyTB9POw) · [Commands](ext4-storage/commands.en.txt)
