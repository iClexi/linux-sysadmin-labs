<p align="right"><a href="README.es.md">Español</a></p>

# Directory replication with rsync

#### 1. A set of 100 files

Inside `sync_folder`, `touch file{001..100}.txt` creates 100 files with consistent three-digit names.

![A set of 100 files](images/a-set-of-100-files.png)

#### 2. The rsync source and destination

In `sync.sh`, `rsync -az --delete "$SRC/" "$DEST"` mirrors the contents of the source directory to `holi@10.0.0.201:/home/holi/sync_folder`. Files missing from the source are also removed at the destination.

![The rsync source and destination](images/the-rsync-source-and-destination.png)

#### 3. One synchronization per minute

The entry `* * * * * /home/michael20250845/sync.sh` runs the script every minute.

![One synchronization per minute](images/one-synchronization-per-minute.png)

#### 4. New file on the replica

A second `ls` on the destination shows `adrianmambru.txt` alongside the numbered files. The file had just been created on the source server.

![New file on the replica](images/new-file-on-the-replica.png)

[Video](https://youtu.be/Kh-dhhee4X4) · [Commands](commands.en.txt)
