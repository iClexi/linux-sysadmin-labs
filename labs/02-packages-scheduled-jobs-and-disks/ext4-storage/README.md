<p align="right"><a href="README.es.md">Español</a></p>

# Partitioning and mounting an ext4 volume

#### 1. Partition table and ext4 filesystem

The VM reports a new 20 GiB partition. After `fdisk` writes the table, `mkfs.ext4 /dev/sdb1` creates a fresh filesystem. Formatting replaces the contents of the selected partition.

![Partition table and ext4 filesystem](images/partition-table-and-ext4-filesystem.png)

#### 2. A file written to the mounted volume

`mount /dev/sdb1 ~/DiscoAdrian` attaches the disk. After `touch AdrianAlcantara.txt`, the listing shows the new file next to `lost+found`.

![A file written to the mounted volume](images/a-file-written-to-the-mounted-volume.png)

#### 3. The correct unmount command

The history preserves a useful typo. `unmount` failed and `umount ~/DiscoAdrian` was used instead. The last two checks were `mount /dev/sdb1 /mnt` and `ls /mnt`.

![The correct unmount command](images/the-correct-unmount-command.png)

[Video](https://youtu.be/UOFuyTB9POw) · [Commands](commands.en.txt)
