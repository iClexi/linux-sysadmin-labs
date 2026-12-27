<p align="right"><a href="README.es.md">Español</a></p>

# Samba file server for Windows clients

#### 1. Access rules for OS3

The `[OS3]` share maps to `/srv/samba/OS3`. The configuration limits access to `@sambashare`, permits writes and disallows guest access.

![Access rules for OS3](images/access-rules-for-os3.png)

#### 2. Windows network error

Windows reports that it cannot reach `\\10.0.0.200\OS3`. The dialog identifies the failed path without isolating the cause.

![Windows network error](images/windows-network-error.png)

#### 3. The shared folder in File Explorer

File Explorer later opens the share at `10.0.0.200` and lists the test documents, including `adrian81.txt` through `adrian87.txt`.

![The shared folder in File Explorer](images/the-shared-folder-in-file-explorer.png)

#### 4. Services advertised by Samba

On Ubuntu, `smbclient -L localhost -U michael20250845` lists `OS3` as a disk share alongside `print$` and `IPC$`.

![Services advertised by Samba](images/services-advertised-by-samba.png)

[Video](https://youtu.be/TQyzKhZ2USY) · [Commands](commands.en.txt)
