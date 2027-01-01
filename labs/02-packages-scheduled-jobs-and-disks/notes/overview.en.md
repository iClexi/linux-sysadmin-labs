<p align="right"><a href="overview.es.md">Español</a></p>

# Package management, scheduling and storage

> This guide uses sample names for accounts, paths and files that contained personal details. The screenshots hide those details. Keep the same spelling and case throughout the steps.

[Back to module 02](../README.md)

## [APT repositories and package upgrades](../apt-repositories/README.md)

The Ubuntu mirrors responded while the Bashtop PPA returned `404 Not Found` for `noble Release`. Purging the package left the repository configured. Ubuntu supplied the reinstall from `noble/universe`. I cancelled the next purge with `n` and then confirmed it with `-y`. Removing the PPA cleared the 404. APT still deferred eight upgrades due to phasing.

[Commands](../apt-repositories/commands.en.txt)

## [Scheduled jobs with cron and at](../cron-and-at/README.md)

The root crontab scheduled package maintenance daily at 23:00 and a reboot on Sunday at 03:00. The recording confirms the save and ends before either job runs. For the one-time test, `at` accepted job 3 for 21:51:00. At 21:51:15 the clock was past the target time. The next `ls /tmp` showed none of the earlier visible entries. This is indirect evidence of the cleanup. For a repeatable check use the date example in the guide. Never repeat the deletion on a shared system.

[Commands](../cron-and-at/commands.en.txt)

## [Partitioning and mounting an ext4 volume](../ext4-storage/README.md)

I moved the empty 20 GB VDI from IDE to SATA port 1. The 25 GB system disk stayed on port 0. I checked `lsblk` before using `fdisk /dev/sdb`. The premature `w` repeated the last-sector question. Enter accepted the default and `w` at the command prompt wrote the table. I formatted only `/dev/sdb1`. After correcting `unmount` to `umount`, I mounted the same partition at `/mnt`. Both `volume-test.txt` and `lost+found` were visible again.

[Commands](../ext4-storage/commands.en.txt)

### Additional checks from the notes

The recording does not show `fdisk -l`, `blkid /dev/sdb1`, `df -h ~/DiscoLab`, `df -h /mnt` or `cat /mnt/volume-test.txt`. Use each `df` check only while the partition is mounted at that path. The file created with `touch` can be empty.
