<p align="right"><a href="README.es.md">Español</a></p>

# NFS file sharing between Linux systems

#### 1. Brace expansion for test filenames

Escaping the braces treats `Adrian{1..100}.txt` as one literal filename. After `No such file or directory`, `touch Adrian{1..100}.txt` expands the range into 100 names.

![Brace expansion for test filenames](images/brace-expansion-for-test-filenames.png)

#### 2. NFS export restricted to one client

The server exports `/home/michael20250845/OS3` to client `10.0.0.201` with `rw,sync,no_subtree_check`.

![NFS export restricted to one client](images/nfs-export-restricted-to-one-client.png)

#### 3. Mounting the share

The client mounts the export with `sudo mount 10.0.0.200:/home/michael20250845/OS3 /home/holi/mnt/OS3`.

![Mounting the share](images/mounting-the-share.png)

#### 4. Persistent mount entry

The entry in `/etc/fstab` uses the same remote directory and mount point with filesystem type `nfs`.

![Persistent mount entry](images/persistent-mount-entry.png)

#### 5. Ownership on the client

The client lists the numbered files. The displayed owner and group are `nobody` and `nogroup`, a detail that matters when comparing identities across hosts.

![Ownership on the client](images/ownership-on-the-client.png)

[Video](https://youtu.be/EsyWZVW4ZCY) · [Commands](commands.en.txt)
