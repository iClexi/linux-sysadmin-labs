<p align="right"><a href="README.es.md">Español</a></p>

# Linux Sysadmin Labs

**Page 5 of 8** · [Contents](../../README.md) · [Next · Ansible inventory](../09-ansible-inventory/README.md)

<a id="infrastructure-as-code-and-mixed-fleets"></a>

## Provisioning and automation

### Server administration with Webmin

#### Package installation and access

##### 1. Check the kernel update

The update finishes with `Pending kernel upgrade`. Ubuntu is running `6.8.0-64-generic` and reports `6.8.0-71-generic` as the new kernel. The switch requires a reboot.

![Check the kernel update](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-kernel-update.png)

##### 2. Download the Webmin package

Run `wget https://www.webmin.com/download/deb/webmin-current.deb` from the home directory.

![Download the Webmin package](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/download-the-webmin-package.png)

##### 3. Read the saved filename

The download follows redirects and returns `200 OK`. Wget saves `webmin-current.deb.1` because the original filename already exists.

![Read the saved filename](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-saved-filename.png)

##### 4. Identify the package passed to dpkg

`sudo dpkg -i webmin-current.deb` uses the existing file. The terminal reports that Webmin `2.402` is being unpacked over the same version.

![Identify the package passed to dpkg](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/identify-the-package-passed-to-dpkg.png)

##### 5. Read the interrupted configuration error

`^C` interrupts the post-installation script. The next command, `sudo apt --fix-broken install -y`, stops because dpkg is pending. APT suggests `sudo dpkg --configure -a`. The recording moves to the browser before showing that command running.

![Read the interrupted configuration error](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-interrupted-configuration-error.png)

##### 6. Open the Webmin sign-in screen

Browse to `https://10.0.0.202:10000` on the private network. The login form identifies the target server before sign-in.

![Open the Webmin sign-in screen](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/open-the-webmin-sign-in-screen.png)

##### 7. Verify the host and version

The dashboard identifies Ubuntu Linux `24.04.3` and Webmin `2.402`. The reboot warning remains visible even though the console is accessible.

![Verify the host and version](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/verify-the-host-and-version.png)

#### Local users and home directories

##### 8. Open the local accounts module

Under **System**, open **Users and Groups**. The local users table lists each login, its user ID and its primary group.

![Open the local accounts module](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/open-the-local-accounts-module.png)

##### 9. Read the Unix account database

In a second session use `cat /etc/passwd` to compare the console account list with Webmin.

![Read the Unix account database](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-unix-account-database.png)

##### 10. Establish the starting account list

The list ends with `hola` and `holi`. Their user IDs are `1001` and `1002`.

![Establish the starting account list](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/establish-the-starting-account-list.png)

##### 11. Create the test user holo

Choose **Create a new user**, enter `holo` and leave the ID on automatic. Webmin proposes `1003` and displays `/bin/sh` as the shell.

![Create the test user holo](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/create-the-test-user-holo.png)

##### 12. Create the home directory

Under **Upon Creation**, keep home directory creation enabled and submit with **Create**.

![Create the home directory](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/create-the-home-directory.png)

##### 13. Verify the new line in passwd

The last entry now contains `holo`, UID `1003`, group ID `100`, home `/home/holo` and shell `/bin/sh`.

![Verify the new line in passwd](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/verify-the-new-line-in-passwd.png)

##### 14. Select only the test account

Back in **Local Users**, select the row for `holo`. Its group is `users`. The existing accounts remain unchecked.

![Select only the test account](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/select-only-the-test-account.png)

##### 15. Check the deletion scope

The confirmation dialog lists one selected user and `16 KiB` in its home directory. **Delete Users and Home Directories** removes both the test account and its files.

![Check the deletion scope](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-deletion-scope.png)

##### 16. Confirm that holo is gone

The account list ends at `holi` again. The entry for UID `1003` has disappeared.

![Confirm that holo is gone](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-that-holo-is-gone.png)

#### SSH services and remote access

##### 17. Find all matches for SSH

Open **Bootup and Shutdown** and search for `ssh`. One match is `rescue-ssh.target`. The service and socket have separate rows farther down.

![Find all matches for SSH](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/find-all-matches-for-ssh.png)

##### 18. Identify the OpenSSH units

`ssh.service` runs the server. `ssh.socket` can start the service on demand. An independent console is important when changing the only remote access path.

![Identify the OpenSSH units](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/identify-the-openssh-units.png)

##### 19. Stop the selected units

The **Stop** action operates on every checked row. This test temporarily affects new SSH connections to the VM.

![Stop the selected units](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/stop-the-selected-units.png)

##### 20. Read the socket activation warning

The log includes `rescue-ssh.target`, `ssh.service` and `ssh.socket`. The warning says the socket is still active when the service stops. The final line then reports the socket stop.

![Read the socket activation warning](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-socket-activation-warning.png)

##### 21. Try a new session from Windows

In PowerShell, `ssh holi@10.0.0.202` returns to the local prompt without opening a remote shell. There is no error message in this attempt.

![Try a new session from Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/try-a-new-session-from-windows.png)

##### 22. Start the services again

The Webmin results list shows the target, service and socket starting again. Each action ends in `done`.

![Start the services again](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/start-the-services-again.png)

##### 23. Distinguish a rejected login from a stopped service

The new connection reaches the password prompt. After `Permission denied, please try again`, the next attempt displays the Ubuntu welcome message. That response confirms access has returned.

![Distinguish a rejected login from a stopped service](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/distinguish-a-rejected-login-from-a-stopped-service.png)

#### Static network configuration

##### 24. Inspect the boot-time interface

Open **Network Interfaces** and select **Activated at Boot**. The configured row for `enp0s3` shows `10.0.0.202` with mask `255.255.255.0`.

![Inspect the boot-time interface](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/inspect-the-boot-time-interface.png)

##### 25. Check the static IPv4 settings

Open the Ethernet entry and check **Static configuration**. The original address ends in `.202`, with an automatic broadcast of `10.0.0.255`.

![Check the static IPv4 settings](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-static-ipv4-settings.png)

##### 26. Change the last octet

Replace `10.0.0.202` with `10.0.0.201` on the same subnet. The netmask remains `255.255.255.0`.

![Change the last octet](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/change-the-last-octet.png)

##### 27. Verify access on the second address

The recording checks `ssh holi@10.0.0.201` before returning to the save controls. The Ubuntu banner confirms that address answers at this point.

![Verify access on the second address](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/verify-access-on-the-second-address.png)

##### 28. Review save and apply options

Webmin offers **Save** and **Save and Apply**. Applying network changes can interrupt the current browser session.

![Review save and apply options](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-save-and-apply-options.png)

##### 29. Check the address stored for startup

The startup table now lists `10.0.0.201` for `enp0s3`. This table describes boot settings. The active interface can be checked separately under **Active Now**.

![Check the address stored for startup](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-address-stored-for-startup.png)

##### 30. Locate the network apply action

On the network configuration page, **Apply Configuration** reloads the interface and routing settings. The page warns that an incorrect change can disconnect Webmin.

![Locate the network apply action](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/locate-the-network-apply-action.png)

#### Removing and reinstalling Bashtop

##### 31. Find bashtop in Software Packages

Search for `bashtop` on the **Installed packages** tab. This search checks the local package database.

![Find bashtop in Software Packages](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/find-bashtop-in-software-packages.png)

##### 32. Read the installed package details

The open Webmin session shows version `0.9.25-1` and an **Uninstall** button. The terminal session is checked separately next.

![Read the installed package details](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-installed-package-details.png)

##### 33. Review the bashtop removal dialog

The demonstration removes `bashtop` before reinstalling it. The confirmation lists up to 24 files. The purge and unused-dependency options remain set to **No**.

![Review the bashtop removal dialog](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-the-bashtop-removal-dialog.png)

##### 34. Confirm the missing command in the shell

Running `bashtop` here returns `Command 'bashtop' not found`. The shell suggests Snap or APT. The recorded installation uses APT through Webmin.

![Confirm the missing command in the shell](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-the-missing-command-in-the-shell.png)

##### 35. Choose the APT package source

Open **Install a new package**, select **Package from APT**, enter `bashtop` and choose **Install**.

![Choose the APT package source](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/choose-the-apt-package-source.png)

##### 36. Confirm the package list

Webmin prepares the list and asks for confirmation before installing the package and any required dependencies. Continue with **Install Now**.

![Confirm the package list](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-the-package-list.png)

##### 37. Watch Webmin invoke APT

The progress log displays `apt-get -y install bashtop`. The first visible configuration line is `Setting up webmin (2.402)`.

![Watch Webmin invoke APT](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/watch-webmin-invoke-apt.png)

##### 38. Review the installation plan

APT lists one new package, `bashtop`. It reports no removals and `255 kB` of additional disk use.

![Review the installation plan](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-the-installation-plan.png)

##### 39. Read the live monitor

The terminal now displays Bashtop. The monitor separates memory, swap, disks, network activity and running processes.

![Read the live monitor](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/read-the-live-monitor.png)

##### 40. Verify the package setup and service notice

The log shows the unpacking and setup of `bashtop`. The deferred restart notice refers to `webmin.service`.

![Verify the package setup and service notice](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/verify-the-package-setup-and-service-notice.png)

##### 41. Confirm successful installation

Webmin reports one successfully installed package and refreshes the list of available packages.

![Confirm successful installation](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-successful-installation.png)

#### System status and filesystems

##### 42. Confirm the host address after reconnecting

The system information now lists `10.0.0.201`. It also reports six packages with available updates.

![Confirm the host address after reconnecting](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-the-host-address-after-reconnecting.png)

##### 43. Compare the Webmin dashboard in dark mode

The dark dashboard retains the same host information and shows CPU, memory and storage consumption alongside the pending reboot alert.

![Compare the Webmin dashboard in dark mode](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/compare-the-webmin-dashboard-in-dark-mode.png)

##### 44. Locate the administration tools

Expand **Tools** to find **File Manager**, **Terminal** and **Upload and Download**.

![Locate the administration tools](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/locate-the-administration-tools.png)

##### 45. Review mounted filesystems

The mount list distinguishes the root filesystem, temporary filesystems and virtual memory. Check the mount point and filesystem type together.

![Review mounted filesystems](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-mounted-filesystems.png)

##### 46. Open the filesystem root

In **File Manager**, start at `/` and open `home`. The directory tree on the left tracks the current location.

![Open the filesystem root](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/open-the-filesystem-root.png)

#### Editing a file in nano and Webmin

##### 47. Create a file from the terminal

Run `pwd` to confirm `/home/holi` and open a test file with `sudo nano adsa`.

![Create a file from the terminal](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/create-a-file-from-the-terminal.png)

##### 48. Write the first line in nano

The first line appears in the editor. The filename appears in the top bar.

![Write the first line in nano](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/write-the-first-line-in-nano.png)

##### 49. Confirm the write

Nano displays `Wrote 1 line`. Refresh the directory in Webmin to see the file.

![Confirm the write](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/confirm-the-write.png)

##### 50. Select the file in the home directory

In `/home/holi`, select `adsa`. Both `webmin-current.deb` and the later `webmin-current.deb.1` are visible in the same directory.

![Select the file in the home directory](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/select-the-file-in-the-home-directory.png)

##### 51. Edit the file in Webmin

Open `adsa` in the built-in text editor and add a line. The tab shows the directory in which it will be saved.

![Edit the file in Webmin](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/edit-the-file-in-webmin.png)

##### 52. Save and close the editor

The editor warns about unsaved changes. Select **Save and close** before reading the same file in a terminal.

![Save and close the editor](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/save-and-close-the-editor.png)

##### 53. Compare with GNU nano

GNU nano opens `adsa` and shows the same line entered in Webmin. This checks the saved content from a second interface.

![Compare with GNU nano](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/compare-with-gnu-nano.png)

##### 54. Delete only the temporary file

The confirmation is for `adsa` in `/home/holi`. **Permanently delete** removes that test file from the server.

![Delete only the temporary file](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/delete-only-the-temporary-file.png)

##### 55. Reopen the same path in the shell

Repeat `sudo nano adsa` in the same working directory after deleting the file.

![Reopen the same path in the shell](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/reopen-the-same-path-in-the-shell.png)

##### 56. Recognize a new buffer

Later, nano opens the same name with the status `New File`. An empty editor buffer is different from the saved line shown in the previous check.

![Recognize a new buffer](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/recognize-a-new-buffer.png)

##### 57. Check the directory again

The refreshed file listing no longer includes `adsa`. The two Webmin packages are still present.

![Check the directory again](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/check-the-directory-again.png)

#### Running processes and available updates

##### 58. Inspect process memory

In **Running Processes**, select **Memory**. The table identifies the process, owner, memory use and command.

![Inspect process memory](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/inspect-process-memory.png)

##### 59. Switch to CPU consumption

Select **CPU** to compare busy processes using the same process IDs and owners. The percentages reflect this sample of the server.

![Switch to CPU consumption](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/switch-to-cpu-consumption.png)

##### 60. Review the available updates

The package update screen shows six selected entries, including `python3-apt` and `snapd`. **Update Selected Packages** opens the version comparison.

![Review the available updates](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/review-the-available-updates.png)

##### 61. Compare current and proposed versions

The final screen lists each current and proposed version and offers **Install Now**. The video ends on this confirmation screen, before the result of the upgrade.

![Compare current and proposed versions](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/images/compare-current-and-proposed-versions.png)

[Video](https://youtu.be/iwKF5mHQSPQ) · [Commands](../../labs/09-infrastructure-as-code-and-mixed-fleets/webmin/commands.en.txt)

### Provisioning a DigitalOcean VM with Terraform

#### Ubuntu packages and the HashiCorp repository

##### 1. Refresh the Ubuntu package lists

Run `sudo apt-get update && sudo apt-get upgrade -y`. The output lists the Ubuntu Noble repositories and reports no pending upgrades.

![Refresh the Ubuntu package lists](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/refresh-the-ubuntu-package-lists.png)

##### 2. Install the repository tools

Use `sudo apt-get install -y gnupg software-properties-common curl lsb-release` to prepare APT and identify the Ubuntu release.

![Install the repository tools](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/install-the-repository-tools.png)

##### 3. Check the installed dependencies

APT reports that GnuPG, curl and the other tools are already current. It marks the requested packages as manually installed.

![Check the installed dependencies](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/check-the-installed-dependencies.png)

##### 4. Add the HashiCorp signing key

Download the public signing key with `curl -fsSL` and use `gpg --dearmor` to write the APT keyring. The following repository entry references that file.

```bash
curl -fsSL https://apt.releases.hashicorp.com/gpg \
  | sudo gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg
```

![Add the HashiCorp signing key](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/add-the-hashicorp-signing-key.png)

##### 5. Diagnose the package lookup failure

The first `sudo apt-get update && sudo apt-get install -y terraform` ends with `Unable to locate package terraform`. The keyring exists, but the HashiCorp repository has yet to be added to APT.

![Diagnose the package lookup failure](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/diagnose-the-package-lookup-failure.png)

##### 6. Read the Snap confinement warning

`terraform version` initially returns `Command 'terraform' not found`. The suggested `sudo snap install terraform` stops at the classic confinement warning. The installation continues with APT.

![Read the Snap confinement warning](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-snap-confinement-warning.png)

##### 7. Repeat the lookup before adding the source

A second refresh still lists only the Ubuntu sources and returns the same package error. The missing step is the source list entry.

![Repeat the lookup before adding the source](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/repeat-the-lookup-before-adding-the-source.png)

##### 8. Register the signed repository

Use `signed-by` to reference the keyring, resolve the release with `lsb_release -cs` and write the source to `/etc/apt/sources.list.d/hashicorp.list`.

```bash
echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] \
https://apt.releases.hashicorp.com $(lsb_release -cs) main" \
  | sudo tee /etc/apt/sources.list.d/hashicorp.list
```

![Register the signed repository](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/register-the-signed-repository.png)

##### 9. Confirm the Noble package index

The same APT command now retrieves `noble InRelease` and the `amd64` package list from `apt.releases.hashicorp.com`.

```bash
sudo apt-get update && sudo apt-get install -y terraform
```

![Confirm the Noble package index](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/confirm-the-noble-package-index.png)

##### 10. Install the Terraform package

APT selects one new package, downloads `terraform` and finishes with `Setting up terraform (1.12.2-1)`.

![Install the Terraform package](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/install-the-terraform-package.png)

##### 11. Verify the binary

`terraform version` prints `Terraform v1.12.2` and `linux_amd64`. This is the version used for the deployment.

![Verify the binary](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/verify-the-binary.png)

##### 12. Verify the Ubuntu codename

`lsb_release -cs` prints `noble` after the message `No LSB modules are available`. The codename matches the APT entry.

![Verify the Ubuntu codename](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/verify-the-ubuntu-codename.png)

#### DigitalOcean access and SSH credentials

##### 13. Open the DigitalOcean API settings

Under **Applications & API**, open **Tokens**. The table shows the name, scope and usage of existing tokens.

![Open the DigitalOcean API settings](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/open-the-digitalocean-api-settings.png)

##### 14. Set an expiration period

The new-token form offers a name, an expiration period and a set of permissions. The recorded window shows a 90-day lifetime.

![Set an expiration period](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/set-an-expiration-period.png)

##### 15. Review the selected permissions

The video selects **Full Access**. For a new deployment, limit access to the Droplet and SSH key operations the project actually needs. Do not reuse a credential from a recording.

![Review the selected permissions](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/review-the-selected-permissions.png)

##### 16. Keep the token out of source control

The terminal writes `do_token` to a local `terraform.tfvars` file. Its value is masked here. The shell is still in the home directory, which explains the later variable prompt in the project directory.

![Keep the token out of source control](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/keep-the-token-out-of-source-control.png)

#### Project directory and main.tf

##### 17. Generate the SSH key pair

The recorded `ssh-keygen` command produces `id_rsa` and `id_rsa.pub` for this VM. Only the public key goes into the project. Use a unique path if a key already exists.

```bash
ssh-keygen -t rsa -b 4096 -f ~/.ssh/id_rsa -C "terraform-os3vm" -N ""
```

![Generate the SSH key pair](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/generate-the-ssh-key-pair.png)

##### 18. Create a working directory for OS3vm

Check the public key with `ls -l`, create `~/terraform/os3vm` and enter it. Copy `/home/holi/.ssh/id_rsa.pub` into that directory. The final `ls` shows the public file.

```bash
ls -l /home/holi/.ssh/id_rsa.pub
mkdir -p ~/terraform/os3vm
cd ~/terraform/os3vm
cp /home/holi/.ssh/id_rsa.pub .
ls
```

![Create a working directory for OS3vm](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/create-a-working-directory-for-os3vm.png)

##### 19. Open main.tf in nano

In the new directory, open `sudo nano main.tf`. All paths relative to `path.module` now refer to this project.

![Open main.tf in nano](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/open-main-tf-in-nano.png)

##### 20. Declare the provider and token variable

The configuration selects `digitalocean/digitalocean` with version constraint `~> 2.0`. A separate `do_token` variable supplies the API credential.

```hcl
terraform {
  required_providers {
    digitalocean = {
      source  = "digitalocean/digitalocean"
      version = "~> 2.0"
    }
  }
}

variable "do_token" {}
```

![Declare the provider and token variable](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/declare-the-provider-and-token-variable.png)

##### 21. Register the public key with DigitalOcean

The provider reads `var.do_token`. The `ansible_controller` resource loads `id_rsa.pub` from the module directory and registers it under the name `ansible-controller`.

```hcl
provider "digitalocean" {
  token = var.do_token
}

resource "digitalocean_ssh_key" "ansible_controller" {
  name       = "ansible-controller"
  public_key = file("${path.module}/id_rsa.pub")
}
```

![Register the public key with DigitalOcean](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/register-the-public-key-with-digitalocean.png)

##### 22. Define the Droplet

The resource `os3vm` uses Ubuntu 22.04 x64, region `nyc1` and size `s-1vcpu-1gb`. Its SSH key list references the fingerprint of the resource above.

```hcl
resource "digitalocean_droplet" "os3vm" {
  image    = "ubuntu-22-04-x64"
  name     = "OS3vm"
  region   = "nyc1"
  size     = "s-1vcpu-1gb"
  ssh_keys = [digitalocean_ssh_key.ansible_controller.fingerprint]
}
```

![Define the Droplet](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/define-the-droplet.png)

##### 23. Expose the assigned address as an output

Name the output `droplet_ip` and reference `digitalocean_droplet.os3vm.ipv4_address`. The SSH command later reads this output directly.

```hcl
output "droplet_ip" {
  value = digitalocean_droplet.os3vm.ipv4_address
}
```

![Expose the assigned address as an output](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/expose-the-assigned-address-as-an-output.png)

#### Provider installation and execution plan

##### 24. Initialize the directory

`terraform init` initializes the backend, finds the matching provider versions and starts installing `digitalocean/digitalocean v2.62.0`.

![Initialize the directory](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/initialize-the-directory.png)

##### 25. Check the provider lock file

Initialization records the selected version in `.terraform.lock.hcl`. Terraform then reports that initialization succeeded.

![Check the provider lock file](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/check-the-provider-lock-file.png)

##### 26. Run the plan and identify the missing input

`terraform plan` prompts for `var.do_token`. A variable file stored in the parent home directory is not automatically loaded from this working directory.

![Run the plan and identify the missing input](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/run-the-plan-and-identify-the-missing-input.png)

##### 27. Read the planned Droplet attributes

The `+` marks a new resource. Terraform already knows the image, while the assigned address and other provider-generated values remain `known after apply`.

![Read the planned Droplet attributes](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-planned-droplet-attributes.png)

##### 28. Check the second resource

The plan lists `OS3vm` in `nyc1` and a second resource, `digitalocean_ssh_key.ansible_controller`, for the public key.

![Check the second resource](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/check-the-second-resource.png)

##### 29. Check the resource count

The plan reports `2 to add, 0 to change, 0 to destroy`. The output address has not yet been assigned.

![Check the resource count](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/check-the-resource-count.png)

#### Approval, interruption and provisioning

##### 30. Start an interactive apply

The first execution uses `terraform apply`. It prompts again for the variable because this is a new invocation.

![Start an interactive apply](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/start-an-interactive-apply.png)

##### 31. Inspect the approval prompt

Terraform displays the plan again and asks whether to perform the actions. The prompt accepts `yes` as explicit confirmation.

![Inspect the approval prompt](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/inspect-the-approval-prompt.png)

##### 32. Read the interrupted approval error

The session receives `^C` at the confirmation prompt. Terraform shuts down and reports `Error: error asking for approval: interrupted`.

![Read the interrupted approval error](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-interrupted-approval-error.png)

##### 33. Identify the retry with automatic approval

The recorded retry uses `terraform apply -auto-approve`. This skips the confirmation and can create billable resources. Review the plan first.

![Identify the retry with automatic approval](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/identify-the-retry-with-automatic-approval.png)

[Open the full-size screenshot](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/identify-the-retry-with-automatic-approval.png)

##### 34. Observe the key being created first

The first creation message belongs to `digitalocean_ssh_key.ansible_controller`. The Droplet definition depends on that key's fingerprint.

![Observe the key being created first](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/observe-the-key-being-created-first.png)

##### 35. Verify that both resources completed

The SSH key completes first. After three progress messages, the Droplet finishes in 34 seconds. The final count is `2 added, 0 changed, 0 destroyed`.

![Verify that both resources completed](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/verify-that-both-resources-completed.png)

#### Two Droplets with the same name

##### 36. Read the provisioned machine size

The DigitalOcean project shows two Droplets. The expanded row for `OS3vm` shows Ubuntu 22.04 LTS, one vCPU, 1 GB of memory and a 25 GB disk.

![Read the provisioned machine size](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-provisioned-machine-size.png)

##### 37. Distinguish the two OS3vm entries

Both rows have the display name `OS3vm`. Compare the resource ID and assigned address before acting on a machine with a duplicate name.

![Distinguish the two OS3vm entries](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/distinguish-the-two-os3vm-entries.png)

##### 38. Inspect the selected Droplet's removal screen

The recording opens **Destroy** in the DigitalOcean control panel. This is a manual action outside Terraform and can leave the saved state out of sync.

![Inspect the selected Droplet's removal screen](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/inspect-the-selected-droplet-s-removal-screen.png)

##### 39. Review the irreversible action shown in the recording

The confirmation displays `OS3vm` and warns that all Droplet data will be lost. A matching name alone cannot distinguish the two instances.

![Review the irreversible action shown in the recording](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/review-the-irreversible-action-shown-in-the-recording.png)

##### 40. Count the remaining instances

After the manual action, the project lists one Droplet named `OS3vm`. The following connection test checks the machine reachable through Terraform's output.

![Count the remaining instances](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/count-the-remaining-instances.png)

#### Web console and SSH access

##### 41. Locate Access on the Droplet

The Droplet page opens on **Graphs**. Select **Access** to reach the browser console options.

![Locate Access on the Droplet](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/locate-access-on-the-droplet.png)

##### 42. Identify the console launch control

The **Droplet Console** panel identifies `root` as the login and provides **Launch Droplet Console**. This is the panel used for the browser session.

![Identify the console launch control](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/identify-the-console-launch-control.png)

##### 43. Wait for the browser console

The browser displays `Waiting for console` while establishing the session. The shell becomes available later in the recording.

![Wait for the browser console](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/wait-for-the-browser-console.png)

##### 44. Read the Terraform output

Terraform assigns the address to `droplet_ip`. The address is masked here because the value belongs to the original allocation.

![Read the Terraform output](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-terraform-output.png)

##### 45. Connect using the output value

The shell runs `ssh root@$(terraform output -raw droplet_ip)`. The remote banner identifies Ubuntu `22.04.4 LTS`.

![Connect using the output value](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/connect-using-the-output-value.png)

##### 46. Read the first host confirmation

The SSH client prompts for the new host. After confirmation it records the ED25519 host key. For a new server, verify the fingerprint independently before accepting it.

![Read the first host confirmation](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/read-the-first-host-confirmation.png)

##### 47. Confirm the remote prompt in the web console

The browser console now displays `root@OS3vm`. It identifies the same hostname as the SSH session.

![Confirm the remote prompt in the web console](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/confirm-the-remote-prompt-in-the-web-console.png)

##### 48. Return to the Terraform directory

After `logout`, the local shell returns to `~/terraform/os3vm`. Closing SSH leaves the remote machine running.

![Return to the Terraform directory](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/return-to-the-terraform-directory.png)

#### File checks on the remote server

##### 49. Interrupt cat when no file is supplied

In the next remote session, `cat` waits for standard input. `Ctrl+C` returns control to the shell.

![Interrupt cat when no file is supplied](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/interrupt-cat-when-no-file-is-supplied.png)

##### 50. List the remote files

`ls` lists `jj` and `snap`. The file check takes place on `OS3vm`.

![List the remote files](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/list-the-remote-files.png)

##### 51. Inspect the test file with nano

The editor opens `jj`. The asterisk in nano marks an unsaved edit to the file.

![Inspect the test file with nano](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/inspect-the-test-file-with-nano.png)

##### 52. Return to the remote shell

The history shows `sudo nano jj` followed by the `root@OS3vm` prompt. The recording does not show a final Terraform destroy operation.

![Return to the remote shell](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/images/return-to-the-remote-shell.png)

[Video](https://youtu.be/xD0Umh3cSxg) · [Alternative setup with the Terraform 1.9.8 ZIP](../../labs/09-infrastructure-as-code-and-mixed-fleets/terraform/commands.en.txt)

---

[Previous · Services and containers](../03-services-and-containers/README.md) · [Contents](../../README.md) · [Next · Ansible inventory](../09-ansible-inventory/README.md)
