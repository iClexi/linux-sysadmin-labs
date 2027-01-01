<p align="right"><a href="README.es.md">Español</a></p>

# Linux Sysadmin Labs

**Page 6 of 8** · [Contents](../../README.md) · [Next · Commands and playbooks](../09-ansible-automation/README.md)

## Provisioning and automation

### Ansible control node and inventory

#### Controller packages and Python

##### 1. Refresh the controller packages

In the Ubuntu controller session, refresh the package index. The terminal lists the Noble repositories and their update channels.

```bash
sudo apt update && sudo apt upgrade -y
```

![Refresh the controller packages](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/refresh-the-controller-packages.png)

##### 2. Read the phased upgrade result

Seven packages are upgradable. APT defers them because of phased rollout. It then checks Ansible and pip.

![Read the phased upgrade result](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-phased-upgrade-result.png)

##### 3. Check the Ansible package and dependencies

The Ubuntu package `ansible` is already current. APT lists nine packages to install, including `python3-pip` and its dependencies.

```bash
sudo apt install -y ansible python3-pip
```

![Check the Ansible package and dependencies](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-ansible-package-and-dependencies.png)

##### 4. Confirm pip setup

The package log shows `Setting up python3-pip`. The kernel check also reports that the running kernel is up to date.

![Confirm pip setup](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-pip-setup.png)

##### 5. Recognize the managed Python error

The recorded `pip3` attempt to install `pywinrm` stops with `externally-managed-environment`. The system Python belongs to Ubuntu’s package manager.

![Recognize the managed Python error](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-managed-python-error.png)

##### 6. Read the virtual environment alternative

The message describes a separate Python environment for packages outside the distribution. Here Ubuntu already provides a WinRM package.

![Read the virtual environment alternative](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-virtual-environment-alternative.png)

##### 7. Use the Ubuntu WinRM package

APT confirms that `python3-winrm` version `0.4.3-2` is installed and marks it as manually installed.

```bash
sudo apt install -y python3-winrm
```

![Use the Ubuntu WinRM package](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/use-the-ubuntu-winrm-package.png)

##### 8. Interpret the missing version attribute

The import succeeds. Reading `winrm.__version__` raises `AttributeError` because this module does not expose that attribute. The package version appears in the preceding APT output.

```bash
python3 -c "import winrm; print(winrm.__version__)"
```

![Interpret the missing version attribute](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/interpret-the-missing-version-attribute.png)

#### SSH identity and Ansible version

##### 9. Identify the existing key path

The SSH key tool targets `~/.ssh/id_rsa`. The next prompt matters because this controller already has a key at that path.

![Identify the existing key path](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-existing-key-path.png)

##### 10. Keep the original SSH key

When asked `Overwrite (y/n)?`, the answer is `n`. The existing identity remains in place.

![Keep the original SSH key](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/keep-the-original-ssh-key.png)

##### 11. Check the Ansible runtime

The CLI reports `ansible [core 2.16.3]` with Python 3.12.3. The Ubuntu package version and the core runtime version identify different components.

```bash
ansible --version
```

![Check the Ansible runtime](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-ansible-runtime.png)

##### 12. Recognize the clear typo

The shell cannot find `cleazr` and suggests `clear`. Correct the spelling to clear the terminal.

![Recognize the clear typo](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-clear-typo.png)

#### SSH login and Ubuntu upgrades

##### 13. Diagnose an empty SSH hostname

There is a space after `root@`. SSH treats the first argument as an empty hostname and fails before authentication. Keep the username and address together as `user@host`.

![Diagnose an empty SSH hostname](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/diagnose-an-empty-ssh-hostname.png)

##### 14. Retry the local controller login

The PowerShell session targets `holi@10.0.0.201`. SSH returns `Permission denied, please try again` and prompts again for credentials.

```powershell
ssh holi@10.0.0.201
```

![Retry the local controller login](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/retry-the-local-controller-login.png)

##### 15. Verify the address after login

After authentication, the Ubuntu banner identifies the interface `enp0s3` and the local IPv4 address `10.0.0.201`.

![Verify the address after login](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-address-after-login.png)

##### 16. Open the remote Ubuntu session

The corrected SSH destination is a single argument. The remote banner reports Ubuntu 22.04.5 LTS and kernel `5.15.0-113-generic`.

```bash
ssh root@<SERVER_IP>
```

![Open the remote Ubuntu session](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/open-the-remote-ubuntu-session.png)

##### 17. Follow package unpacking

On the remote machine the upgrade is already unpacking packages. The progress line distinguishes this from the controller’s deferred upgrades.

![Follow package unpacking](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/follow-package-unpacking.png)

##### 18. Identify the new kernel packages

The package manager unpacks headers and modules for `5.15.0-151`. The version currently running changes only after booting that kernel.

![Identify the new kernel packages](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-new-kernel-packages.png)

##### 19. Read the dpkg directory warning

`dpkg` cannot delete a nonempty service override directory. Package processing continues with the following entries.

![Read the dpkg directory warning](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-dpkg-directory-warning.png)

#### OpenSSH configuration and kernel update

##### 20. Review the local sshd configuration

OpenSSH detects local changes to `/etc/ssh/sshd_config`. Initially, the dialog highlights the option to keep the installed file.

![Review the local sshd configuration](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-the-local-sshd-configuration.png)

##### 21. Locate the comparison options

Use the arrow keys to review the comparison choices. Before replacing remote SSH settings, check any local rules needed to reconnect and keep the current session open.

![Locate the comparison options](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-comparison-options.png)

##### 22. Identify the selected OpenSSH version

The selection returns to the package maintainer’s version. The package log below confirms what happened to the file.

![Identify the selected OpenSSH version](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-selected-openssh-version.png)

##### 23. Separate the EFI warning from the SSH change

GRUB warns that EFI variables cannot be set. The installer finishes and OpenSSH reports replacing `sshd_config`. Check console access before a remote reboot when a bootloader warning appears.

![Separate the EFI warning from the SSH change](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/separate-the-efi-warning-from-the-ssh-change.png)

##### 24. Confirm the managed Linux user

The account entry for `ansible` shows UID and GID 1000, home directory `/home/ansible` and shell `/bin/bash`.

![Confirm the managed Linux user](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-managed-linux-user.png)

##### 25. Check the kernel links

During setup the installer updates the `vmlinuz` and `initrd.img` links to version `5.15.0-151-generic`.

![Check the kernel links](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-kernel-links.png)

##### 26. Read the GRUB detection results

GRUB detects both Linux images. The `os-prober` warning concerns discovery of other bootable systems. Generation completes with `done`.

![Read the GRUB detection results](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-grub-detection-results.png)

##### 27. Check the restart summary

The update lists service restarts and returns control to the `root@OS3vm` prompt.

![Check the restart summary](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-restart-summary.png)

#### Public key login for the managed account

##### 28. Recognize prose pasted into PowerShell

PowerShell interprets the first word of a note as a command. `CommandNotFoundException` points to `Crea`. Only the command lines belong in the shell.

![Recognize prose pasted into PowerShell](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-prose-pasted-into-powershell.png)

##### 29. Select the public key for the Linux client

From the controller, `ssh-copy-id` targets the `ansible` account. The source path ends in `.pub`. Keep the private key on the controller.

```bash
ssh-copy-id -i ~/.ssh/id_rsa.pub ansible@<LINUX_CLIENT_IP>
```

![Select the public key for the Linux client](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/select-the-public-key-for-the-linux-client.png)

##### 30. Read the duplicate key warning

The remote account already contains this public key. `ssh-copy-id` skips it and returns to the prompt without adding another copy.

![Read the duplicate key warning](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-duplicate-key-warning.png)

##### 31. Identify the firewall change

The VM console reports that UFW stopped and was disabled at startup. This broad change affects every service. For a permanent setup, restrict SSH to the controller and keep firewall filtering active.

![Identify the firewall change](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-firewall-change.png)

##### 32. Check SSH public key authentication

The verbose session reports `Authenticated` using `publickey` on port 22. This verifies the key already present on the server.

![Check SSH public key authentication](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-ssh-public-key-authentication.png)

##### 33. Verify the remote account prompt

The remote prompt now reads `ansible@OS3vm`. The surrounding debug messages belong to the SSH client.

![Verify the remote account prompt](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-remote-account-prompt.png)

##### 34. Review the session close

When the session exits, the SSH client prints its final channel messages and returns control to the local terminal.

![Review the session close](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-the-session-close.png)

##### 35. Identify the host placeholder

A pasted example still contains `<IP_CLIENT_LINUX>`. Replace the bracketed text with the actual inventory address before connecting.

![Identify the host placeholder](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-host-placeholder.png)

##### 36. Connect as the automation account

The next connection uses `ssh ansible@…` directly. The remote machine accepts the existing key.

```bash
ssh ansible@<LINUX_CLIENT_IP>
```

![Connect as the automation account](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/connect-as-the-automation-account.png)

##### 37. Confirm the Ubuntu greeting

The remote Ubuntu welcome message confirms that SSH opens a new session after the configuration change.

![Confirm the Ubuntu greeting](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-ubuntu-greeting.png)

#### Locate Windows features

##### 38. Find Windows Settings search

On the Windows VM, open Settings and locate the search field above the categories.

![Find Windows Settings search](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/find-windows-settings-search.png)

##### 39. Search for the app settings

Enter the beginning of the local name for Applications. The next screen shows where the category appears in the list.

![Search for the app settings](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/search-for-the-app-settings.png)

##### 40. Select Apps

Choose the category that includes installed apps, default apps and optional features.

![Select Apps](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/select-apps.png)

##### 41. Identify the default apps page

Windows opens the default app settings. Select **Apps & features** in the left pane to reach the installed software list.

![Identify the default apps page](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-default-apps-page.png)

##### 42. Locate optional features

On this Windows build, **Optional features** appears above the filter for installed apps. The banner also identifies settings managed by the organization.

![Locate optional features](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-optional-features.png)

##### 43. Follow the Control Panel link

Scroll to related settings and open **Programs and Features**.

![Follow the Control Panel link](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/follow-the-control-panel-link.png)

##### 44. Review installed desktop software

Control Panel lists installed programs. Windows capabilities such as OpenSSH also have a separate status query in PowerShell.

![Review installed desktop software](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-installed-desktop-software.png)

##### 45. Check the OpenSSH search result

The installed-apps filter returns no match for `openss`. Check the Windows capabilities directly before deciding which component is missing.

![Check the OpenSSH search result](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-openssh-search-result.png)

#### Administrative shell and keyboard settings

##### 46. Open the Windows administrative menu

Use Win+X to find **Windows PowerShell (Admin)**.

![Open the Windows administrative menu](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/open-the-windows-administrative-menu.png)

##### 47. Confirm the elevated shell

The title bar identifies the administrator session. PowerShell opens under `C:\Windows\system32`.

![Confirm the elevated shell](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-elevated-shell.png)

##### 48. Locate the keyboard options

Windows Search shows the on-screen keyboard and links to language and keyboard settings.

![Locate the keyboard options](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-keyboard-options.png)

##### 49. Open the language selector

In Language settings, choose the option to add a language. Windows opens a searchable list.

![Open the language selector](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/open-the-language-selector.png)

##### 50. Select English (United States)

Choose the US English entry and continue to its optional components.

![Select English (United States)](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/select-english-united-states.png)

##### 51. Review language features

The language pack is checked. The option to make it the Windows display language is left unchecked.

![Review language features](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-language-features.png)

##### 52. Confirm the preferred languages

Both Spanish and US English appear in the preferred languages list. Return to the administrative terminal.

![Confirm the preferred languages](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-preferred-languages.png)

#### Diagnose the missing sshd service

##### 53. Compare OpenSSH client and server state

The query returns `Installed` for the client and `NotPresent` for the server. The client makes outbound SSH connections. The server accepts incoming ones.

```powershell
Get-WindowsCapability -Online | Where-Object Name -Like 'OpenSSH*'
```

![Compare OpenSSH client and server state](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-openssh-client-and-server-state.png)

##### 54. Request the server capability

The installation command returns `Online: True` and `RestartNeeded: False`. A separate service check follows.

```powershell
Add-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0
```

![Request the server capability](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/request-the-server-capability.png)

##### 55. Check whether sshd exists

`Get-Service` cannot find a service named `sshd`. The preceding installation response did not establish that the service was available.

```powershell
Get-Service sshd
```

![Check whether sshd exists](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-whether-sshd-exists.png)

##### 56. Read the failed sshd startup

The start request fails with `NoServiceFoundForGivenName`. There is no registered service by that name at this point.

```powershell
Start-Service sshd
```

![Read the failed sshd startup](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-failed-sshd-startup.png)

##### 57. Compare both service names

Trying `ssh` and then `sshd` again produces the same error. The executable for outgoing SSH and the server service have different roles.

![Compare both service names](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-both-service-names.png)

##### 58. Look for the service installation script

The PowerShell search looks under System32 for a file called `install-sshd.ps1`.

```powershell
Get-ChildItem -Path 'C:\Windows\System32' -Filter install-sshd.ps1 -Recurse
```

![Look for the service installation script](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/look-for-the-service-installation-script.png)

##### 59. Identify the access denied path

The recursive search encounters the protected `LogFiles\WMI\RtBackup` directory. Access denied applies to that folder, so the search is incomplete.

![Identify the access denied path](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-access-denied-path.png)

#### Historical OpenSSH installer shown in the recording

##### 60. Recognize the historical setup wizard

The recording switches to a separate OpenSSH for Windows 3.8.1p1-1 installer. This obsolete build is shown for context. For a current system, use [Microsoft’s supported OpenSSH installation](https://learn.microsoft.com/en-us/windows-server/administration/openssh/openssh_install_firstuse).

![Recognize the historical setup wizard](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-historical-setup-wizard.png)

##### 61. Identify the legacy license page

The license page belongs to the separate installer. Windows optional features use a different setup flow.

![Identify the legacy license page](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-legacy-license-page.png)

##### 62. Check which installer components are selected

The wizard lists shared tools, client, server and Start menu shortcuts.

![Check which installer components are selected](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-which-installer-components-are-selected.png)

##### 63. Identify the legacy destination

The destination is under `Program Files (x86)`, which explains the path shown later in File Explorer.

![Identify the legacy destination](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-legacy-destination.png)

##### 64. Check the shortcut folder

The next screen names the Start menu folder for OpenSSH for Windows.

![Check the shortcut folder](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-shortcut-folder.png)

##### 65. Follow the installer progress

The progress dialog shows host key generation. The view contains only the operation and destination filename.

![Follow the installer progress](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/follow-the-installer-progress.png)

##### 66. Read the legacy account warning

The installer warns that its own account file needs configuration. This warning belongs to the historical package.

![Read the legacy account warning](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-legacy-account-warning.png)

##### 67. Distinguish setup completion from a service test

The wizard reaches **Finish**. An incoming SSH connection would still be needed to verify this server independently.

![Distinguish setup completion from a service test](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/distinguish-setup-completion-from-a-service-test.png)

##### 68. Open the Windows system drive

From **This PC**, locate the system volume `C:`.

![Open the Windows system drive](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/open-the-windows-system-drive.png)

##### 69. Locate the OpenSSH configuration directory

In the legacy OpenSSH installation, select `etc` alongside `bin` and `docs`.

![Locate the OpenSSH configuration directory](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-openssh-configuration-directory.png)

##### 70. Compare ssh_config and sshd_config

The directory lists `ssh_config` for client settings and `sshd_config` for server settings. No host key contents are needed.

![Compare ssh_config and sshd_config](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-ssh-config-and-sshd-config.png)

#### Outbound SSH from Windows to Ubuntu

##### 71. Review the Linux host identity

From Windows, SSH connects outward to `10.0.0.201`. Verify the host fingerprint through a trusted channel before accepting it. The prompt then requests authentication.

![Review the Linux host identity](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-the-linux-host-identity.png)

##### 72. Identify the interrupted login

The first login attempt returns to the PowerShell prompt. The `^C` entries show interruptions before the next connection.

![Identify the interrupted login](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-interrupted-login.png)

##### 73. Retry SSH from PowerShell

Run the client again with the controller account `holi` and the private address.

```powershell
ssh holi@10.0.0.201
```

![Retry SSH from PowerShell](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/retry-ssh-from-powershell.png)

##### 74. Verify the controller release

The remote welcome banner reports Ubuntu 24.04.3 LTS. This successful session tests the Windows SSH client and the Linux SSH server.

![Verify the controller release](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-controller-release.png)

##### 75. Locate the controller public key

The Linux shell reads the file with the `.pub` extension. The screenshot ends at the command to keep key material out of the guide.

```bash
cat ~/.ssh/id_rsa.pub
```

![Locate the controller public key](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-controller-public-key.png)

#### Local Windows account and SSH directory

##### 76. Create the Windows automation account

Back in PowerShell, Windows confirms creation of the local `ansible` account. Use an interactive password prompt to avoid placing a credential on the command line.

```powershell
net user ansible * /add
```

![Create the Windows automation account](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/create-the-windows-automation-account.png)

##### 77. Check the local group change

The lab adds the account to the local Administrators group and Windows reports success. For a permanent environment, grant only the permissions required by its tasks.

```powershell
net localgroup Administradores ansible /add
```

![Check the local group change](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-local-group-change.png)

##### 78. Spot the relative path in PowerShell

The command starts with `C\Users` and omits the colon after `C`. PowerShell creates `.ssh` under `C:\Windows\system32\C\Users\ansible`. Check the printed parent directory.

![Spot the relative path in PowerShell](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/spot-the-relative-path-in-powershell.png)

##### 79. Compare the absolute path in Notepad

The Notepad command uses `C:\Users\ansible\.ssh\authorized_keys`. This is a different path from the folder just created.

```powershell
notepad C:\Users\ansible\.ssh\authorized_keys
```

![Compare the absolute path in Notepad](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-the-absolute-path-in-notepad.png)

##### 80. Read the path error

Windows cannot find the specified path. Check the parent folder before creating an authorized keys file.

![Read the path error](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-path-error.png)

##### 81. Locate the unexpected C directory

The Save As dialog is in `System32`. The list contains a folder named `C`, consistent with the earlier relative path.

![Locate the unexpected C directory](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/locate-the-unexpected-c-directory.png)

##### 82. Inspect the program folder

The OpenSSH installation is under Program Files. Per-user key files belong to a separate location determined by the account and server configuration.

![Inspect the program folder](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/inspect-the-program-folder.png)

##### 83. Catch the repeated directory typo

The next command still omits the drive colon. For an absolute Windows path, the drive prefix must be `C:\`.

![Catch the repeated directory typo](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/catch-the-repeated-directory-typo.png)

##### 84. Check the actual Windows profiles

The Users directory shows only the public and existing desktop profiles. The recording then switches to WinRM for Windows management.

![Check the actual Windows profiles](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-actual-windows-profiles.png)

#### WinRM, firewall state and local checks

##### 85. Prepare the WinRM configuration

The controller holds the commands in `cdf.txt`. They target the Windows terminal. The recording uses an isolated lab with HTTP. Use a protected transport such as HTTPS with certificate validation for a production environment.

![Prepare the WinRM configuration](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/prepare-the-winrm-configuration.png)

##### 86. Start WinRM configuration in Windows

After leaving SSH, return to the elevated PowerShell window and initialize the WinRM service.

```powershell
winrm quickconfig -q
```

![Start WinRM configuration in Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/start-winrm-configuration-in-windows.png)

##### 87. Check service startup

The output reports a delayed automatic startup type and confirms the WinRM service has started.

![Check service startup](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-service-startup.png)

##### 88. Separate the firewall result from command errors

The firewall exception is enabled. Two subsequent operations report `Invalid use of command line`. A successful service start does not verify those settings.

![Separate the firewall result from command errors](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/separate-the-firewall-result-from-command-errors.png)

##### 89. Check the inbound rule

The rule is named `WinRM HTTP`, enabled and set to allow inbound traffic. Its profile is `Any`. Restrict access to authorized controllers on a managed network.

![Check the inbound rule](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-inbound-rule.png)

##### 90. Identify the existing account and membership

Windows reports that the account already exists. System error 1378 separately confirms it is already a member of the selected group.

![Identify the existing account and membership](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-the-existing-account-and-membership.png)

##### 91. Follow the WinRM restart

Repeated warnings show PowerShell waiting for the Windows Remote Management service to stop. Wait for the command to finish before checking service status.

![Follow the WinRM restart](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/follow-the-winrm-restart.png)

##### 92. Read the duplicate firewall rule error

The second attempt to create the rule returns Windows error 183. The earlier output already showed the rule in the policy store.

![Read the duplicate firewall rule error](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-duplicate-firewall-rule-error.png)

##### 93. Verify that WinRM is running

`Get-Service WinRM` now returns `Running`. This check concerns the local Windows service.

```powershell
Get-Service WinRM
```

![Verify that WinRM is running](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-that-winrm-is-running.png)

##### 94. Query the local WS-Management endpoint

`Test-WSMan localhost` returns the Microsoft vendor information and stack version 3.0. A separate Ansible test is needed from Ubuntu.

```powershell
Test-WSMan localhost
```

![Query the local WS-Management endpoint](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/query-the-local-ws-management-endpoint.png)

#### Create the inventory in the correct directory

##### 95. Recheck the controller dependencies

Back on Linux, APT reports that both `ansible` and `python3-winrm` are already installed.

```bash
sudo apt install -y ansible python3-winrm
```

![Recheck the controller dependencies](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recheck-the-controller-dependencies.png)

##### 96. Read the missing directory message in Nano

Opening `/etc/ansible/hosts` fails because the parent directory `/etc/ansible` does not exist yet.

![Read the missing directory message in Nano](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-missing-directory-message-in-nano.png)

##### 97. Recognize the directory permission error

Creating a directory under `/etc` without administrative privileges fails with `Permission denied`. The next attempt uses `sudo` but includes the filename in the directory path.

![Recognize the directory permission error](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-directory-permission-error.png)

##### 98. Distinguish the inventory file from a directory

The response `Is a directory` exposes the second mistake. Only `/etc/ansible` should be a directory. The last component, `hosts`, must be a file.

![Distinguish the inventory file from a directory](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/distinguish-the-inventory-file-from-a-directory.png)

##### 99. Correct the empty folder and reopen the file

The first `rmdir` has a typo. The next lacks permission. The final elevated command removes the empty directory created by mistake. For a fresh setup, create the parent only.

```bash
sudo mkdir -p /etc/ansible
```

![Correct the empty folder and reopen the file](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/correct-the-empty-folder-and-reopen-the-file.png)

##### 100. Check the inventory filename in Nano

Nano now opens `/etc/ansible/hosts` as a new file. Verify the full path in the title bar.

```bash
sudo nano /etc/ansible/hosts
```

![Check the inventory filename in Nano](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-inventory-filename-in-nano.png)

##### 101. Confirm the new file state

The status line reads `New File`. The new inventory can now be entered at the correct path.

![Confirm the new file state](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-new-file-state.png)

#### Diagnose the first inventory parse error

##### 102. Spot the trailing continuation character

The first `[win]` entry uses a backslash at the end of its host line. That shell-style continuation will prevent the INI parser from reading this inventory.

![Spot the trailing continuation character](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/spot-the-trailing-continuation-character.png)

##### 103. Run the first Windows ping

The controller runs the Windows module. Parsing fails before any connection to WinRM. The warning points to the second line of the inventory.

```bash
ansible win -m ansible.windows.win_ping
```

![Run the first Windows ping](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/run-the-first-windows-ping.png)

##### 104. Read the INI parser error

`No escaped character` identifies the trailing backslash. Ansible falls back to implicit localhost and has no hosts matching `win`.

![Read the INI parser error](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-ini-parser-error.png)

#### Connection refusals on 5986, 5985 and 22

##### 105. Distinguish parsing from a refused connection

After the inventory edit, Ansible finds `clientwin`. Its first HTTPS attempt targets `10.0.0.201:5986` and returns `Connection refused`. The earlier login screen showed that address belongs to Ubuntu.

![Distinguish parsing from a refused connection](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/distinguish-parsing-from-a-refused-connection.png)

##### 106. Check the selected WinRM port

The inventory is edited for HTTP on port 5985 to match the lab’s Windows listener. HTTP with Basic authentication can expose credentials. Use a protected connection outside an isolated lab.

![Check the selected WinRM port](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-selected-winrm-port.png)

##### 107. Compare the second port failure

The error now names port 5985. The destination remains `10.0.0.201` and still refuses the connection.

![Compare the second port failure](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-the-second-port-failure.png)

##### 108. Identify a switch to SSH on port 22

The next error names the Windows address `10.0.0.124`, but the transport has fallen back to SSH on port 22. The chosen Ansible module alone does not select WinRM.

![Identify a switch to SSH on port 22](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/identify-a-switch-to-ssh-on-port-22.png)

##### 109. Review the domain firewall change

The Windows console records a change to the entire domain firewall profile. This affects more than WinRM. Keep filtering active and scope the management rule to the controller on permanent systems.

![Review the domain firewall change](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/review-the-domain-firewall-change.png)

##### 110. Confirm the refused SSH connection separately

A direct SSH attempt from PowerShell also receives `Connection refused` on port 22 of `10.0.0.124`.

![Confirm the refused SSH connection separately](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-refused-ssh-connection-separately.png)

##### 111. Check the transport used on retry

The retry still reports SSH. The next check goes back to the WinRM listener in the Windows VM.

![Check the transport used on retry](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-transport-used-on-retry.png)

#### WinRM listener and inventory repair

##### 112. Verify that Windows created the listener

The Windows response contains `ResourceCreated`. The selector identifies the HTTP transport for the new listener.

![Verify that Windows created the listener](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-that-windows-created-the-listener.png)

##### 113. Inspect the Windows listener

The listener query shows `Transport = HTTP`, `Port = 5985` and `Enabled = true`. These values identify the endpoint used by this VM.

```powershell
winrm enumerate winrm/config/listener
```

![Inspect the Windows listener](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/inspect-the-windows-listener.png)

##### 114. Recognize the repeated rule conflict

The attempted firewall rule creation returns `ResourceExists` again. Inspect the existing rule before making further changes.

![Recognize the repeated rule conflict](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-repeated-rule-conflict.png)

##### 115. Recognize the inventory regression

A later edit brings back the parse warning. Verify that each host occupies one INI line or place common settings in a group variables section.

![Recognize the inventory regression](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-inventory-regression.png)

##### 116. Check the effect of an empty host list

Ansible reports that the inventory could not be parsed. Until this is corrected there is no Windows target for the module.

![Check the effect of an empty host list](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-effect-of-an-empty-host-list.png)

#### Separate Linux and Windows tests

##### 117. Separate the Linux inventory group

Define the Linux alias `client01` with SSH user `ansible` and the controller’s identity file. The Windows host belongs in its own group.

![Separate the Linux inventory group](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/separate-the-linux-inventory-group.png)

##### 118. Verify the Linux Python interpreter

`client01` returns `SUCCESS`, `/usr/bin/python3`, `changed: false` and `pong`. The Ansible ping module runs on the managed machine.

```bash
ansible linux -m ping
```

![Verify the Linux Python interpreter](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-linux-python-interpreter.png)

##### 119. Compare the Windows group result

The Windows test still targets the controller’s address on port 5985. Its refusal is independent of the Linux success.

![Compare the Windows group result](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-the-windows-group-result.png)

##### 120. Check WinRM after its restart

After `Restart-Service WinRM`, the service status returns to `Running`. Recheck the listener address before retrying Ansible.

```powershell
Restart-Service WinRM
Get-Service WinRM
```

![Check WinRM after its restart](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-winrm-after-its-restart.png)

##### 121. Verify the WS-Management URL prefix

The listener remains enabled on port 5985. Its `URLPrefix` value is `wsman`, which matches the path in the Ansible connection errors.

![Verify the WS-Management URL prefix](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-the-ws-management-url-prefix.png)

##### 122. Read the listener address

The listener includes `10.0.0.124`. Compare this value with the `.201` address in the earlier failed requests.

![Read the listener address](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/read-the-listener-address.png)

#### Fix the host address and check authentication

##### 123. Recognize the new authentication failure

The server responds with `The specified credentials were rejected by the server`. The connection now reaches authentication.

![Recognize the new authentication failure](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/recognize-the-new-authentication-failure.png)

##### 124. Verify TCP connectivity to Windows

Netcat reports `succeeded` on `10.0.0.124:5985`. This proves the port accepts a connection independently of the account used by Ansible.

```bash
nc -vz 10.0.0.124 5985
```

![Verify TCP connectivity to Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-tcp-connectivity-to-windows.png)

##### 125. Compare both inventory groups together

From the same controller, `client01` answers `pong` and `clientwin` rejects the credentials. The Linux connection is still working.

![Compare both inventory groups together](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/compare-both-inventory-groups-together.png)

##### 126. Verify IPv4 directly on Windows

The Ethernet adapter reports `10.0.0.124` with subnet mask `255.255.255.0`. This confirms the address used for the successful TCP test.

```powershell
ipconfig
```

![Verify IPv4 directly on Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/verify-ipv4-directly-on-windows.png)

##### 127. Confirm the corrected Windows destination

In Nano, the `[win]` group now maps `clientwin` to `10.0.0.124`. The remaining account settings are kept private.

```ini
[win]
clientwin ansible_host=10.0.0.124 ansible_user=ansible ansible_connection=winrm ansible_winrm_transport=basic ansible_winrm_scheme=http ansible_port=5985
```

![Confirm the corrected Windows destination](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-corrected-windows-destination.png)

##### 128. Save and retry the Windows module

After the inventory edit, run `ansible.windows.win_ping` again. It uses the host and transport configured for `win`.

```bash
ansible win -m ansible.windows.win_ping
```

![Save and retry the Windows module](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/save-and-retry-the-windows-module.png)

##### 129. Confirm the first Windows pong

`clientwin` now returns `SUCCESS`, `changed: false` and `ping: pong`. This verifies that the module can run through the configured Windows connection.

![Confirm the first Windows pong](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-the-first-windows-pong.png)

#### Retest both systems

##### 130. Check the absolute Linux key path

The final Linux host entry shows `/home/holi/.ssh/id_rsa` as the key path on the controller. Only the path is needed in the inventory.

```ini
[linux]
client01 ansible_host=<LINUX_CLIENT_IP> ansible_user=ansible ansible_ssh_private_key_file=/home/holi/.ssh/id_rsa
```

![Check the absolute Linux key path](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/check-the-absolute-linux-key-path.png)

##### 131. Confirm that Nano read the inventory

The editor reports `Read 5 lines` for the compact two-group inventory.

![Confirm that Nano read the inventory](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-that-nano-read-the-inventory.png)

##### 132. Repeat the Windows check

The final Windows run again returns `pong` with no changes. This verifies the connection after the last inventory edit.

![Repeat the Windows check](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/repeat-the-windows-check.png)

##### 133. Confirm Linux still responds

Finish by testing `linux` again. The same controller can now execute modules on both systems.

```bash
ansible linux -m ping
```

![Confirm Linux still responds](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/images/confirm-linux-still-responds.png)

[Video](https://youtu.be/V73lVDKVRG8) · [Commands](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible/commands.en.txt)

---

[Previous · Webmin and Terraform](../09-webmin-terraform/README.md) · [Contents](../../README.md) · [Next · Commands and playbooks](../09-ansible-automation/README.md)
