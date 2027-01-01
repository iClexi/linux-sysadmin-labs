<p align="right"><a href="README.es.md">Español</a></p>

# A Samba domain controller for Windows

## 1. Enable the domain controller service

On the dedicated domain controller, run `sudo systemctl unmask samba-ad-dc`, then `sudo systemctl enable --now samba-ad-dc`. The output shows the startup configuration. The following checks identify the provisioned domain and the server role.

![Enable the domain controller service](images/enable-samba-ad-dc.png)

## 2. Domain identity

Samba reports the server role as `active directory domain controller`, hostname `dc`, NetBIOS domain `SO3` and DNS domain `so3.inet`.

![Domain identity](images/domain-identity.png)

## 3. Samba configuration check

`testparm` loads `/etc/samba/smb.conf` successfully and returns `ROLE_ACTIVE_DIRECTORY_DC`. The same output flags legacy cryptography in the compatibility settings.

![Samba configuration check](images/samba-configuration-check.png)

## 4. Account selection in Windows

The Windows domain setup dialog shows the account field and the local account type selection.

![Account selection in Windows](images/account-selection-in-windows.png)

## 5. Domain session after restart

After restart, `whoami` returns a name prefixed with `so3\`. The prefix identifies the domain of the Windows session.

![Domain session after restart](images/domain-session-after-restart.png)

[Video](https://youtu.be/YQltBDej7a0) · [Notes and commands](commands.en.txt)

[File sharing and directory services](../README.md) · [Collection](../../../README.md#nfs-samba-and-directory-services)
