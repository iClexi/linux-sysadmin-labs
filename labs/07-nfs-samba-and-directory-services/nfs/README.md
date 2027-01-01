<p align="right"><a href="README.es.md">Español</a></p>

# NFS file sharing between Linux systems

> This guide uses sample names for accounts, paths and files that contained personal details. The screenshots hide those details. Keep the same spelling and case throughout the steps.

The video uses home directories. `lab01` and `lab02` replace the server and client account names. The alternative example in the notes uses `/srv/nfs/OS3`. Keep the same export path throughout each test.

## 1. Brace expansion for test filenames

Escaping the braces treats `sample{1..100}.txt` as one literal filename. After `No such file or directory`, `touch sample{1..100}.txt` expands the range into 100 names.

![Brace expansion for test filenames](images/brace-expansion-for-test-filenames.png)

## 2. NFS export restricted to one client

The server exports `/home/lab01/OS3` to client `10.0.0.201` with `rw,sync,no_subtree_check`.

![NFS export restricted to one client](images/nfs-export-restricted-to-one-client.png)

## 3. Apply the NFS export with the correct command

`sudo exports -a` returns `command not found`. The file is named `exports`, but the command is `sudo exportfs -a`. After `sudo systemctl restart nfs-kernel-server`, `sudo systemctl status nfs-kernel-server` shows `active (exited)` with `status=0/SUCCESS`. Verify the mount from the client next.

![Apply the NFS export with the correct command](images/correct-exportfs.png)

## 4. Mounting the share

The client mounts the export with `sudo mount 10.0.0.200:/home/lab01/OS3 /home/lab02/mnt/OS3`.

![Mounting the share](images/mounting-the-share.png)

## 5. Persistent mount entry

The entry in `/etc/fstab` uses the same remote directory and mount point with filesystem type `nfs`.

![Persistent mount entry](images/persistent-mount-entry.png)

## 6. Ownership on the client

The client lists the numbered files. The displayed owner and group are `nobody` and `nogroup`, a detail that matters when comparing identities across hosts.

![Ownership on the client](images/ownership-on-the-client.png)

[Video](https://youtu.be/EsyWZVW4ZCY) · [Notes and commands](commands.en.txt)

[File sharing and directory services](../README.md) · [Collection](../../../README.md#nfs-samba-and-directory-services)
