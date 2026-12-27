<p align="right"><a href="README.es.md">Español</a></p>

# Provisioning and automation

## Server administration with Webmin

### Package installation and access

#### 1. Check the kernel update

The update finishes with `Pending kernel upgrade`. Ubuntu is running `6.8.0-64-generic` and reports `6.8.0-71-generic` as the new kernel. The switch requires a reboot.

![Check the kernel update](webmin/images/check-the-kernel-update.png)

#### 2. Download the Webmin package

Run `wget https://www.webmin.com/download/deb/webmin-current.deb` from the home directory.

![Download the Webmin package](webmin/images/download-the-webmin-package.png)

#### 3. Read the saved filename

The download follows redirects and returns `200 OK`. Wget saves `webmin-current.deb.1` because the original filename already exists.

![Read the saved filename](webmin/images/read-the-saved-filename.png)

#### 4. Identify the package passed to dpkg

`sudo dpkg -i webmin-current.deb` uses the existing file. The terminal reports that Webmin `2.402` is being unpacked over the same version.

![Identify the package passed to dpkg](webmin/images/identify-the-package-passed-to-dpkg.png)

#### 5. Read the interrupted configuration error

`^C` interrupts the post-installation script. The next command, `sudo apt --fix-broken install -y`, stops because dpkg is pending. APT suggests `sudo dpkg --configure -a`. The recording moves to the browser before showing that command running.

![Read the interrupted configuration error](webmin/images/read-the-interrupted-configuration-error.png)

#### 6. Open the Webmin sign-in screen

Browse to `https://10.0.0.202:10000` on the private network. The login form identifies the target server before sign-in.

![Open the Webmin sign-in screen](webmin/images/open-the-webmin-sign-in-screen.png)

#### 7. Verify the host and version

The dashboard identifies Ubuntu Linux `24.04.3` and Webmin `2.402`. The reboot warning remains visible even though the console is accessible.

![Verify the host and version](webmin/images/verify-the-host-and-version.png)

### Local users and home directories

#### 8. Open the local accounts module

Under **System**, open **Users and Groups**. The local users table lists each login, its user ID and its primary group.

![Open the local accounts module](webmin/images/open-the-local-accounts-module.png)

#### 9. Read the Unix account database

In a second session use `cat /etc/passwd` to compare the console account list with Webmin.

![Read the Unix account database](webmin/images/read-the-unix-account-database.png)

#### 10. Establish the starting account list

The list ends with `hola` and `holi`. Their user IDs are `1001` and `1002`.

![Establish the starting account list](webmin/images/establish-the-starting-account-list.png)

#### 11. Create the test user holo

Choose **Create a new user**, enter `holo` and leave the ID on automatic. Webmin proposes `1003` and displays `/bin/sh` as the shell.

![Create the test user holo](webmin/images/create-the-test-user-holo.png)

#### 12. Create the home directory

Under **Upon Creation**, keep home directory creation enabled and submit with **Create**.

![Create the home directory](webmin/images/create-the-home-directory.png)

#### 13. Verify the new line in passwd

The last entry now contains `holo`, UID `1003`, group ID `100`, home `/home/holo` and shell `/bin/sh`.

![Verify the new line in passwd](webmin/images/verify-the-new-line-in-passwd.png)

#### 14. Select only the test account

Back in **Local Users**, select the row for `holo`. Its group is `users`. The existing accounts remain unchecked.

![Select only the test account](webmin/images/select-only-the-test-account.png)

#### 15. Check the deletion scope

The confirmation dialog lists one selected user and `16 KiB` in its home directory. **Delete Users and Home Directories** removes both the test account and its files.

![Check the deletion scope](webmin/images/check-the-deletion-scope.png)

#### 16. Confirm that holo is gone

The account list ends at `holi` again. The entry for UID `1003` has disappeared.

![Confirm that holo is gone](webmin/images/confirm-that-holo-is-gone.png)

### SSH services and remote access

#### 17. Find all matches for SSH

Open **Bootup and Shutdown** and search for `ssh`. One match is `rescue-ssh.target`. The service and socket have separate rows farther down.

![Find all matches for SSH](webmin/images/find-all-matches-for-ssh.png)

#### 18. Identify the OpenSSH units

`ssh.service` runs the server. `ssh.socket` can start the service on demand. An independent console is important when changing the only remote access path.

![Identify the OpenSSH units](webmin/images/identify-the-openssh-units.png)

#### 19. Stop the selected units

The **Stop** action operates on every checked row. This test temporarily affects new SSH connections to the VM.

![Stop the selected units](webmin/images/stop-the-selected-units.png)

#### 20. Read the socket activation warning

The log includes `rescue-ssh.target`, `ssh.service` and `ssh.socket`. The warning says the socket is still active when the service stops. The final line then reports the socket stop.

![Read the socket activation warning](webmin/images/read-the-socket-activation-warning.png)

#### 21. Try a new session from Windows

In PowerShell, `ssh holi@10.0.0.202` returns to the local prompt without opening a remote shell. There is no error message in this attempt.

![Try a new session from Windows](webmin/images/try-a-new-session-from-windows.png)

#### 22. Start the services again

The Webmin results list shows the target, service and socket starting again. Each action ends in `done`.

![Start the services again](webmin/images/start-the-services-again.png)

#### 23. Distinguish a rejected login from a stopped service

The new connection reaches the password prompt. After `Permission denied, please try again`, the next attempt displays the Ubuntu welcome message. That response confirms access has returned.

![Distinguish a rejected login from a stopped service](webmin/images/distinguish-a-rejected-login-from-a-stopped-service.png)

### Static network configuration

#### 24. Inspect the boot-time interface

Open **Network Interfaces** and select **Activated at Boot**. The configured row for `enp0s3` shows `10.0.0.202` with mask `255.255.255.0`.

![Inspect the boot-time interface](webmin/images/inspect-the-boot-time-interface.png)

#### 25. Check the static IPv4 settings

Open the Ethernet entry and check **Static configuration**. The original address ends in `.202`, with an automatic broadcast of `10.0.0.255`.

![Check the static IPv4 settings](webmin/images/check-the-static-ipv4-settings.png)

#### 26. Change the last octet

Replace `10.0.0.202` with `10.0.0.201` on the same subnet. The netmask remains `255.255.255.0`.

![Change the last octet](webmin/images/change-the-last-octet.png)

#### 27. Verify access on the second address

The recording checks `ssh holi@10.0.0.201` before returning to the save controls. The Ubuntu banner confirms that address answers at this point.

![Verify access on the second address](webmin/images/verify-access-on-the-second-address.png)

#### 28. Review save and apply options

Webmin offers **Save** and **Save and Apply**. Applying network changes can interrupt the current browser session.

![Review save and apply options](webmin/images/review-save-and-apply-options.png)

#### 29. Check the address stored for startup

The startup table now lists `10.0.0.201` for `enp0s3`. This table describes boot settings. The active interface can be checked separately under **Active Now**.

![Check the address stored for startup](webmin/images/check-the-address-stored-for-startup.png)

#### 30. Locate the network apply action

On the network configuration page, **Apply Configuration** reloads the interface and routing settings. The page warns that an incorrect change can disconnect Webmin.

![Locate the network apply action](webmin/images/locate-the-network-apply-action.png)

### Removing and reinstalling Bashtop

#### 31. Find bashtop in Software Packages

Search for `bashtop` on the **Installed packages** tab. This search checks the local package database.

![Find bashtop in Software Packages](webmin/images/find-bashtop-in-software-packages.png)

#### 32. Read the installed package details

The open Webmin session shows version `0.9.25-1` and an **Uninstall** button. The terminal session is checked separately next.

![Read the installed package details](webmin/images/read-the-installed-package-details.png)

#### 33. Review the bashtop removal dialog

The demonstration removes `bashtop` before reinstalling it. The confirmation lists up to 24 files. The purge and unused-dependency options remain set to **No**.

![Review the bashtop removal dialog](webmin/images/review-the-bashtop-removal-dialog.png)

#### 34. Confirm the missing command in the shell

Running `bashtop` here returns `Command 'bashtop' not found`. The shell suggests Snap or APT. The recorded installation uses APT through Webmin.

![Confirm the missing command in the shell](webmin/images/confirm-the-missing-command-in-the-shell.png)

#### 35. Choose the APT package source

Open **Install a new package**, select **Package from APT**, enter `bashtop` and choose **Install**.

![Choose the APT package source](webmin/images/choose-the-apt-package-source.png)

#### 36. Confirm the package list

Webmin prepares the list and asks for confirmation before installing the package and any required dependencies. Continue with **Install Now**.

![Confirm the package list](webmin/images/confirm-the-package-list.png)

#### 37. Watch Webmin invoke APT

The progress log displays `apt-get -y install bashtop`. The first visible configuration line is `Setting up webmin (2.402)`.

![Watch Webmin invoke APT](webmin/images/watch-webmin-invoke-apt.png)

#### 38. Review the installation plan

APT lists one new package, `bashtop`. It reports no removals and `255 kB` of additional disk use.

![Review the installation plan](webmin/images/review-the-installation-plan.png)

#### 39. Read the live monitor

The terminal now displays Bashtop. The monitor separates memory, swap, disks, network activity and running processes.

![Read the live monitor](webmin/images/read-the-live-monitor.png)

#### 40. Verify the package setup and service notice

The log shows the unpacking and setup of `bashtop`. The deferred restart notice refers to `webmin.service`.

![Verify the package setup and service notice](webmin/images/verify-the-package-setup-and-service-notice.png)

#### 41. Confirm successful installation

Webmin reports one successfully installed package and refreshes the list of available packages.

![Confirm successful installation](webmin/images/confirm-successful-installation.png)

### System status and filesystems

#### 42. Confirm the host address after reconnecting

The system information now lists `10.0.0.201`. It also reports six packages with available updates.

![Confirm the host address after reconnecting](webmin/images/confirm-the-host-address-after-reconnecting.png)

#### 43. Compare the Webmin dashboard in dark mode

The dark dashboard retains the same host information and shows CPU, memory and storage consumption alongside the pending reboot alert.

![Compare the Webmin dashboard in dark mode](webmin/images/compare-the-webmin-dashboard-in-dark-mode.png)

#### 44. Locate the administration tools

Expand **Tools** to find **File Manager**, **Terminal** and **Upload and Download**.

![Locate the administration tools](webmin/images/locate-the-administration-tools.png)

#### 45. Review mounted filesystems

The mount list distinguishes the root filesystem, temporary filesystems and virtual memory. Check the mount point and filesystem type together.

![Review mounted filesystems](webmin/images/review-mounted-filesystems.png)

#### 46. Open the filesystem root

In **File Manager**, start at `/` and open `home`. The directory tree on the left tracks the current location.

![Open the filesystem root](webmin/images/open-the-filesystem-root.png)

### Editing a file in nano and Webmin

#### 47. Create a file from the terminal

Run `pwd` to confirm `/home/holi` and open a test file with `sudo nano adsa`.

![Create a file from the terminal](webmin/images/create-a-file-from-the-terminal.png)

#### 48. Write the first line in nano

The first line appears in the editor. The filename appears in the top bar.

![Write the first line in nano](webmin/images/write-the-first-line-in-nano.png)

#### 49. Confirm the write

Nano displays `Wrote 1 line`. Refresh the directory in Webmin to see the file.

![Confirm the write](webmin/images/confirm-the-write.png)

#### 50. Select the file in the home directory

In `/home/holi`, select `adsa`. Both `webmin-current.deb` and the later `webmin-current.deb.1` are visible in the same directory.

![Select the file in the home directory](webmin/images/select-the-file-in-the-home-directory.png)

#### 51. Edit the file in Webmin

Open `adsa` in the built-in text editor and add a line. The tab shows the directory in which it will be saved.

![Edit the file in Webmin](webmin/images/edit-the-file-in-webmin.png)

#### 52. Save and close the editor

The editor warns about unsaved changes. Select **Save and close** before reading the same file in a terminal.

![Save and close the editor](webmin/images/save-and-close-the-editor.png)

#### 53. Compare with GNU nano

GNU nano opens `adsa` and shows the same line entered in Webmin. This checks the saved content from a second interface.

![Compare with GNU nano](webmin/images/compare-with-gnu-nano.png)

#### 54. Delete only the temporary file

The confirmation is for `adsa` in `/home/holi`. **Permanently delete** removes that test file from the server.

![Delete only the temporary file](webmin/images/delete-only-the-temporary-file.png)

#### 55. Reopen the same path in the shell

Repeat `sudo nano adsa` in the same working directory after deleting the file.

![Reopen the same path in the shell](webmin/images/reopen-the-same-path-in-the-shell.png)

#### 56. Recognize a new buffer

Later, nano opens the same name with the status `New File`. An empty editor buffer is different from the saved line shown in the previous check.

![Recognize a new buffer](webmin/images/recognize-a-new-buffer.png)

#### 57. Check the directory again

The refreshed file listing no longer includes `adsa`. The two Webmin packages are still present.

![Check the directory again](webmin/images/check-the-directory-again.png)

### Running processes and available updates

#### 58. Inspect process memory

In **Running Processes**, select **Memory**. The table identifies the process, owner, memory use and command.

![Inspect process memory](webmin/images/inspect-process-memory.png)

#### 59. Switch to CPU consumption

Select **CPU** to compare busy processes using the same process IDs and owners. The percentages reflect this sample of the server.

![Switch to CPU consumption](webmin/images/switch-to-cpu-consumption.png)

#### 60. Review the available updates

The package update screen shows six selected entries, including `python3-apt` and `snapd`. **Update Selected Packages** opens the version comparison.

![Review the available updates](webmin/images/review-the-available-updates.png)

#### 61. Compare current and proposed versions

The final screen lists each current and proposed version and offers **Install Now**. The video ends on this confirmation screen, before the result of the upgrade.

![Compare current and proposed versions](webmin/images/compare-current-and-proposed-versions.png)

[Video](https://youtu.be/iwKF5mHQSPQ) · [Commands](webmin/commands.en.txt)

## Provisioning a DigitalOcean VM with Terraform

The Terraform configuration describes a DigitalOcean Droplet. The provider reads the credentials separately from the resource definition.

[Video](https://youtu.be/xD0Umh3cSxg) · [Commands](terraform/commands.en.txt)

## Ansible control node and inventory

Ansible uses an inventory to group the managed hosts. Linux and Windows use different connection settings.

[Video](https://youtu.be/V73lVDKVRG8) · [Commands](ansible/commands.en.txt)

## Ansible ad hoc commands

An ad hoc command copies a file between directories on the Windows host. Another command sends a restart request to the Linux client.

[Video](https://youtu.be/0vhrG8fQkJ0) · [Commands](ansible-ad-hoc/commands.en.txt)

## Ansible playbooks for Windows and Linux

The playbooks group software installation and configuration steps by target operating system.

[Video](https://youtu.be/0zCXljvg0AY) · [Commands](ansible-playbooks/commands.en.txt)
