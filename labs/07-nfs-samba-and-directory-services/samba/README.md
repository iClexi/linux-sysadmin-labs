<p align="right"><a href="README.es.md">Español</a></p>

# Samba file server for Windows clients

> This guide uses sample names for accounts, paths and files that contained personal details. The screenshots hide those details. Keep the same spelling and case throughout the steps.

I checked the `OS3` share. `lab01` replaces the local account. The notes also give an example using a different share name.

## 1. Enable the Samba services at boot

Run `sudo systemctl enable smbd nmbd`. The two messages show systemd synchronizing the startup settings for each service. Check access from Windows after configuring the share.

![Enable the Samba services at boot](images/enable-samba-services.png)

## 2. Access rules for OS3

The `[OS3]` share maps to `/srv/samba/OS3`. The configuration limits access to `@sambashare`, permits writes and disallows guest access.

![Access rules for OS3](images/access-rules-for-os3.png)

## 3. Windows network error

Windows reports that it cannot reach `\\10.0.0.200\OS3`. The dialog identifies the failed path without isolating the cause.

![Windows network error](images/windows-network-error.png)

## 4. The shared folder in File Explorer

File Explorer later opens the share at `10.0.0.200` and lists the test documents, including `sample81.txt` through `sample87.txt`.

![The shared folder in File Explorer](images/the-shared-folder-in-file-explorer.png)

## 5. Services advertised by Samba

On Ubuntu, `smbclient -L localhost -U lab01` lists `OS3` as a disk share alongside `print$` and `IPC$`.

![Services advertised by Samba](images/services-advertised-by-samba.png)

[Video](https://youtu.be/TQyzKhZ2USY) · [Notes and commands](commands.en.txt)

[File sharing and directory services](../README.md) · [Collection](../../../README.md#nfs-samba-and-directory-services)
