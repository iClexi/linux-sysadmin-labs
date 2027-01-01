<p align="right"><a href="README.es.md">Español</a></p>

# File sharing and directory services

> This guide uses sample names for accounts, paths and files that contained personal details. The screenshots hide those details. Keep the same spelling and case throughout the steps.

## NFS file sharing between Linux systems

The video uses home directories. `lab01` and `lab02` replace the server and client account names. The alternative example in the notes uses `/srv/nfs/OS3`. Keep the same export path throughout each test.

### 1. Brace expansion for test filenames

Escaping the braces treats `sample{1..100}.txt` as one literal filename. After `No such file or directory`, `touch sample{1..100}.txt` expands the range into 100 names.

![Brace expansion for test filenames](nfs/images/brace-expansion-for-test-filenames.png)

### 2. NFS export restricted to one client

The server exports `/home/lab01/OS3` to client `10.0.0.201` with `rw,sync,no_subtree_check`.

![NFS export restricted to one client](nfs/images/nfs-export-restricted-to-one-client.png)

### 3. Apply the NFS export with the correct command

`sudo exports -a` returns `command not found`. The file is named `exports`, but the command is `sudo exportfs -a`. After `sudo systemctl restart nfs-kernel-server`, `sudo systemctl status nfs-kernel-server` shows `active (exited)` with `status=0/SUCCESS`. Verify the mount from the client next.

![Apply the NFS export with the correct command](nfs/images/correct-exportfs.png)

### 4. Mounting the share

The client mounts the export with `sudo mount 10.0.0.200:/home/lab01/OS3 /home/lab02/mnt/OS3`.

![Mounting the share](nfs/images/mounting-the-share.png)

### 5. Persistent mount entry

The entry in `/etc/fstab` uses the same remote directory and mount point with filesystem type `nfs`.

![Persistent mount entry](nfs/images/persistent-mount-entry.png)

### 6. Ownership on the client

The client lists the numbered files. The displayed owner and group are `nobody` and `nogroup`, a detail that matters when comparing identities across hosts.

![Ownership on the client](nfs/images/ownership-on-the-client.png)

[Video](https://youtu.be/EsyWZVW4ZCY) · [Notes and commands](nfs/commands.en.txt) · [Topic guide](nfs/README.md)

## Samba file server for Windows clients

I checked the `OS3` share. `lab01` replaces the local account. The notes also give an example using a different share name.

### 1. Enable the Samba services at boot

Run `sudo systemctl enable smbd nmbd`. The two messages show systemd synchronizing the startup settings for each service. Check access from Windows after configuring the share.

![Enable the Samba services at boot](samba/images/enable-samba-services.png)

### 2. Access rules for OS3

The `[OS3]` share maps to `/srv/samba/OS3`. The configuration limits access to `@sambashare`, permits writes and disallows guest access.

![Access rules for OS3](samba/images/access-rules-for-os3.png)

### 3. Windows network error

Windows reports that it cannot reach `\\10.0.0.200\OS3`. The dialog identifies the failed path without isolating the cause.

![Windows network error](samba/images/windows-network-error.png)

### 4. The shared folder in File Explorer

File Explorer later opens the share at `10.0.0.200` and lists the test documents, including `sample81.txt` through `sample87.txt`.

![The shared folder in File Explorer](samba/images/the-shared-folder-in-file-explorer.png)

### 5. Services advertised by Samba

On Ubuntu, `smbclient -L localhost -U lab01` lists `OS3` as a disk share alongside `print$` and `IPC$`.

![Services advertised by Samba](samba/images/services-advertised-by-samba.png)

[Video](https://youtu.be/TQyzKhZ2USY) · [Notes and commands](samba/commands.en.txt) · [Topic guide](samba/README.md)

## A Samba domain controller for Windows

### 1. Enable the domain controller service

On the dedicated domain controller, run `sudo systemctl unmask samba-ad-dc`, then `sudo systemctl enable --now samba-ad-dc`. The output shows the startup configuration. The following checks identify the provisioned domain and the server role.

![Enable the domain controller service](domain-controller/images/enable-samba-ad-dc.png)

### 2. Domain identity

Samba reports the server role as `active directory domain controller`, hostname `dc`, NetBIOS domain `SO3` and DNS domain `so3.inet`.

![Domain identity](domain-controller/images/domain-identity.png)

### 3. Samba configuration check

`testparm` loads `/etc/samba/smb.conf` successfully and returns `ROLE_ACTIVE_DIRECTORY_DC`. The same output flags legacy cryptography in the compatibility settings.

![Samba configuration check](domain-controller/images/samba-configuration-check.png)

### 4. Account selection in Windows

The Windows domain setup dialog shows the account field and the local account type selection.

![Account selection in Windows](domain-controller/images/account-selection-in-windows.png)

### 5. Domain session after restart

After restart, `whoami` returns a name prefixed with `so3\`. The prefix identifies the domain of the Windows session.

![Domain session after restart](domain-controller/images/domain-session-after-restart.png)

[Video](https://youtu.be/YQltBDej7a0) · [Notes and commands](domain-controller/commands.en.txt) · [Topic guide](domain-controller/README.md)

[Lab notes](notes/overview.en.md) · [Collection](../../README.md#nfs-samba-and-directory-services)
