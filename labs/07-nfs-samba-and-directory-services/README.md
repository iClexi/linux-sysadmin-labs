<p align="right"><a href="README.es.md">Español</a></p>

# File sharing and directory services

## NFS file sharing between Linux systems

#### 1. Brace expansion for test filenames

Escaping the braces treats `Adrian{1..100}.txt` as one literal filename. After `No such file or directory`, `touch Adrian{1..100}.txt` expands the range into 100 names.

![Brace expansion for test filenames](nfs/images/brace-expansion-for-test-filenames.png)

#### 2. NFS export restricted to one client

The server exports `/home/michael20250845/OS3` to client `10.0.0.201` with `rw,sync,no_subtree_check`.

![NFS export restricted to one client](nfs/images/nfs-export-restricted-to-one-client.png)

#### 3. Mounting the share

The client mounts the export with `sudo mount 10.0.0.200:/home/michael20250845/OS3 /home/holi/mnt/OS3`.

![Mounting the share](nfs/images/mounting-the-share.png)

#### 4. Persistent mount entry

The entry in `/etc/fstab` uses the same remote directory and mount point with filesystem type `nfs`.

![Persistent mount entry](nfs/images/persistent-mount-entry.png)

#### 5. Ownership on the client

The client lists the numbered files. The displayed owner and group are `nobody` and `nogroup`, a detail that matters when comparing identities across hosts.

![Ownership on the client](nfs/images/ownership-on-the-client.png)

[Video](https://youtu.be/EsyWZVW4ZCY) · [Commands](nfs/commands.en.txt)

## Samba file server for Windows clients

#### 1. Access rules for OS3

The `[OS3]` share maps to `/srv/samba/OS3`. The configuration limits access to `@sambashare`, permits writes and disallows guest access.

![Access rules for OS3](samba/images/access-rules-for-os3.png)

#### 2. Windows network error

Windows reports that it cannot reach `\\10.0.0.200\OS3`. The dialog identifies the failed path without isolating the cause.

![Windows network error](samba/images/windows-network-error.png)

#### 3. The shared folder in File Explorer

File Explorer later opens the share at `10.0.0.200` and lists the test documents, including `adrian81.txt` through `adrian87.txt`.

![The shared folder in File Explorer](samba/images/the-shared-folder-in-file-explorer.png)

#### 4. Services advertised by Samba

On Ubuntu, `smbclient -L localhost -U michael20250845` lists `OS3` as a disk share alongside `print$` and `IPC$`.

![Services advertised by Samba](samba/images/services-advertised-by-samba.png)

[Video](https://youtu.be/TQyzKhZ2USY) · [Commands](samba/commands.en.txt)

## A Samba domain controller for Windows

#### 1. Domain identity

Samba reports the server role as `active directory domain controller`, hostname `dc`, NetBIOS domain `SO3` and DNS domain `so3.inet`.

![Domain identity](domain-controller/images/domain-identity.png)

#### 2. Samba configuration check

`testparm` loads `/etc/samba/smb.conf` successfully and returns `ROLE_ACTIVE_DIRECTORY_DC`. The same output flags legacy cryptography in the compatibility settings.

![Samba configuration check](domain-controller/images/samba-configuration-check.png)

#### 3. Account selection in Windows

The Windows domain setup dialog shows the account field and the local account type selection.

![Account selection in Windows](domain-controller/images/account-selection-in-windows.png)

#### 4. Domain session after restart

After restart, `whoami` returns a name prefixed with `so3\`. The prefix identifies the domain of the Windows session.

![Domain session after restart](domain-controller/images/domain-session-after-restart.png)

[Video](https://youtu.be/YQltBDej7a0) · [Commands](domain-controller/commands.en.txt)
