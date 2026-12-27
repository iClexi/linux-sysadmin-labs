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

### Ubuntu packages and the HashiCorp repository

#### 1. Refresh the Ubuntu package lists

Run `sudo apt-get update && sudo apt-get upgrade -y`. The output lists the Ubuntu Noble repositories and reports no pending upgrades.

![Refresh the Ubuntu package lists](terraform/images/refresh-the-ubuntu-package-lists.png)

#### 2. Install the repository tools

Use `sudo apt-get install -y gnupg software-properties-common curl lsb-release` to prepare APT and identify the Ubuntu release.

![Install the repository tools](terraform/images/install-the-repository-tools.png)

#### 3. Check the installed dependencies

APT reports that GnuPG, curl and the other tools are already current. It marks the requested packages as manually installed.

![Check the installed dependencies](terraform/images/check-the-installed-dependencies.png)

#### 4. Add the HashiCorp signing key

Download the public signing key with `curl -fsSL` and use `gpg --dearmor` to write the APT keyring. The following repository entry references that file.

```bash
curl -fsSL https://apt.releases.hashicorp.com/gpg \
  | sudo gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg
```

![Add the HashiCorp signing key](terraform/images/add-the-hashicorp-signing-key.png)

#### 5. Diagnose the package lookup failure

The first `sudo apt-get update && sudo apt-get install -y terraform` ends with `Unable to locate package terraform`. The keyring exists, but the HashiCorp repository has yet to be added to APT.

![Diagnose the package lookup failure](terraform/images/diagnose-the-package-lookup-failure.png)

#### 6. Read the Snap confinement warning

`terraform version` initially returns `Command 'terraform' not found`. The suggested `sudo snap install terraform` stops at the classic confinement warning. The installation continues with APT.

![Read the Snap confinement warning](terraform/images/read-the-snap-confinement-warning.png)

#### 7. Repeat the lookup before adding the source

A second refresh still lists only the Ubuntu sources and returns the same package error. The missing step is the source list entry.

![Repeat the lookup before adding the source](terraform/images/repeat-the-lookup-before-adding-the-source.png)

#### 8. Register the signed repository

Use `signed-by` to reference the keyring, resolve the release with `lsb_release -cs` and write the source to `/etc/apt/sources.list.d/hashicorp.list`.

```bash
echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] \
https://apt.releases.hashicorp.com $(lsb_release -cs) main" \
  | sudo tee /etc/apt/sources.list.d/hashicorp.list
```

![Register the signed repository](terraform/images/register-the-signed-repository.png)

#### 9. Confirm the Noble package index

The same APT command now retrieves `noble InRelease` and the `amd64` package list from `apt.releases.hashicorp.com`.

```bash
sudo apt-get update && sudo apt-get install -y terraform
```

![Confirm the Noble package index](terraform/images/confirm-the-noble-package-index.png)

#### 10. Install the Terraform package

APT selects one new package, downloads `terraform` and finishes with `Setting up terraform (1.12.2-1)`.

![Install the Terraform package](terraform/images/install-the-terraform-package.png)

#### 11. Verify the binary

`terraform version` prints `Terraform v1.12.2` and `linux_amd64`. This is the version used for the deployment.

![Verify the binary](terraform/images/verify-the-binary.png)

#### 12. Verify the Ubuntu codename

`lsb_release -cs` prints `noble` after the message `No LSB modules are available`. The codename matches the APT entry.

![Verify the Ubuntu codename](terraform/images/verify-the-ubuntu-codename.png)

### DigitalOcean access and SSH credentials

#### 13. Open the DigitalOcean API settings

Under **Applications & API**, open **Tokens**. The table shows the name, scope and usage of existing tokens.

![Open the DigitalOcean API settings](terraform/images/open-the-digitalocean-api-settings.png)

#### 14. Set an expiration period

The new-token form offers a name, an expiration period and a set of permissions. The recorded window shows a 90-day lifetime.

![Set an expiration period](terraform/images/set-an-expiration-period.png)

#### 15. Review the selected permissions

The video selects **Full Access**. For a new deployment, limit access to the Droplet and SSH key operations the project actually needs. Do not reuse a credential from a recording.

![Review the selected permissions](terraform/images/review-the-selected-permissions.png)

#### 16. Keep the token out of source control

The terminal writes `do_token` to a local `terraform.tfvars` file. Its value is masked here. The shell is still in the home directory, which explains the later variable prompt in the project directory.

![Keep the token out of source control](terraform/images/keep-the-token-out-of-source-control.png)

### Project directory and main.tf

#### 17. Generate the SSH key pair

The recorded `ssh-keygen` command produces `id_rsa` and `id_rsa.pub` for this VM. Only the public key goes into the project. Use a unique path if a key already exists.

```bash
ssh-keygen -t rsa -b 4096 -f ~/.ssh/id_rsa -C "terraform-os3vm" -N ""
```

![Generate the SSH key pair](terraform/images/generate-the-ssh-key-pair.png)

#### 18. Create a working directory for OS3vm

Check the public key with `ls -l`, create `~/terraform/os3vm` and enter it. Copy `/home/holi/.ssh/id_rsa.pub` into that directory. The final `ls` shows the public file.

```bash
ls -l /home/holi/.ssh/id_rsa.pub
mkdir -p ~/terraform/os3vm
cd ~/terraform/os3vm
cp /home/holi/.ssh/id_rsa.pub .
ls
```

![Create a working directory for OS3vm](terraform/images/create-a-working-directory-for-os3vm.png)

#### 19. Open main.tf in nano

In the new directory, open `sudo nano main.tf`. All paths relative to `path.module` now refer to this project.

![Open main.tf in nano](terraform/images/open-main-tf-in-nano.png)

#### 20. Declare the provider and token variable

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

![Declare the provider and token variable](terraform/images/declare-the-provider-and-token-variable.png)

#### 21. Register the public key with DigitalOcean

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

![Register the public key with DigitalOcean](terraform/images/register-the-public-key-with-digitalocean.png)

#### 22. Define the Droplet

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

![Define the Droplet](terraform/images/define-the-droplet.png)

#### 23. Expose the assigned address as an output

Name the output `droplet_ip` and reference `digitalocean_droplet.os3vm.ipv4_address`. The SSH command later reads this output directly.

```hcl
output "droplet_ip" {
  value = digitalocean_droplet.os3vm.ipv4_address
}
```

![Expose the assigned address as an output](terraform/images/expose-the-assigned-address-as-an-output.png)

### Provider installation and execution plan

#### 24. Initialize the directory

`terraform init` initializes the backend, finds the matching provider versions and starts installing `digitalocean/digitalocean v2.62.0`.

![Initialize the directory](terraform/images/initialize-the-directory.png)

#### 25. Check the provider lock file

Initialization records the selected version in `.terraform.lock.hcl`. Terraform then reports that initialization succeeded.

![Check the provider lock file](terraform/images/check-the-provider-lock-file.png)

#### 26. Run the plan and identify the missing input

`terraform plan` prompts for `var.do_token`. A variable file stored in the parent home directory is not automatically loaded from this working directory.

![Run the plan and identify the missing input](terraform/images/run-the-plan-and-identify-the-missing-input.png)

#### 27. Read the planned Droplet attributes

The `+` marks a new resource. Terraform already knows the image, while the assigned address and other provider-generated values remain `known after apply`.

![Read the planned Droplet attributes](terraform/images/read-the-planned-droplet-attributes.png)

#### 28. Check the second resource

The plan lists `OS3vm` in `nyc1` and a second resource, `digitalocean_ssh_key.ansible_controller`, for the public key.

![Check the second resource](terraform/images/check-the-second-resource.png)

#### 29. Check the resource count

The plan reports `2 to add, 0 to change, 0 to destroy`. The output address has not yet been assigned.

![Check the resource count](terraform/images/check-the-resource-count.png)

### Approval, interruption and provisioning

#### 30. Start an interactive apply

The first execution uses `terraform apply`. It prompts again for the variable because this is a new invocation.

![Start an interactive apply](terraform/images/start-an-interactive-apply.png)

#### 31. Inspect the approval prompt

Terraform displays the plan again and asks whether to perform the actions. The prompt accepts `yes` as explicit confirmation.

![Inspect the approval prompt](terraform/images/inspect-the-approval-prompt.png)

#### 32. Read the interrupted approval error

The session receives `^C` at the confirmation prompt. Terraform shuts down and reports `Error: error asking for approval: interrupted`.

![Read the interrupted approval error](terraform/images/read-the-interrupted-approval-error.png)

#### 33. Identify the retry with automatic approval

The recorded retry uses `terraform apply -auto-approve`. This skips the confirmation and can create billable resources. Review the plan first.

![Identify the retry with automatic approval](terraform/images/identify-the-retry-with-automatic-approval.png)

#### 34. Observe the key being created first

The first creation message belongs to `digitalocean_ssh_key.ansible_controller`. The Droplet definition depends on that key's fingerprint.

![Observe the key being created first](terraform/images/observe-the-key-being-created-first.png)

#### 35. Verify that both resources completed

The SSH key completes first. After three progress messages, the Droplet finishes in 34 seconds. The final count is `2 added, 0 changed, 0 destroyed`.

![Verify that both resources completed](terraform/images/verify-that-both-resources-completed.png)

### Two Droplets with the same name

#### 36. Read the provisioned machine size

The DigitalOcean project shows two Droplets. The expanded row for `OS3vm` shows Ubuntu 22.04 LTS, one vCPU, 1 GB of memory and a 25 GB disk.

![Read the provisioned machine size](terraform/images/read-the-provisioned-machine-size.png)

#### 37. Distinguish the two OS3vm entries

Both rows have the display name `OS3vm`. Compare the resource ID and assigned address before acting on a machine with a duplicate name.

![Distinguish the two OS3vm entries](terraform/images/distinguish-the-two-os3vm-entries.png)

#### 38. Inspect the selected Droplet's removal screen

The recording opens **Destroy** in the DigitalOcean control panel. This is a manual action outside Terraform and can leave the saved state out of sync.

![Inspect the selected Droplet's removal screen](terraform/images/inspect-the-selected-droplet-s-removal-screen.png)

#### 39. Review the irreversible action shown in the recording

The confirmation displays `OS3vm` and warns that all Droplet data will be lost. A matching name alone cannot distinguish the two instances.

![Review the irreversible action shown in the recording](terraform/images/review-the-irreversible-action-shown-in-the-recording.png)

#### 40. Count the remaining instances

After the manual action, the project lists one Droplet named `OS3vm`. The following connection test checks the machine reachable through Terraform's output.

![Count the remaining instances](terraform/images/count-the-remaining-instances.png)

### Web console and SSH access

#### 41. Locate Access on the Droplet

The Droplet page opens on **Graphs**. Select **Access** to reach the browser console options.

![Locate Access on the Droplet](terraform/images/locate-access-on-the-droplet.png)

#### 42. Identify the console launch control

The **Droplet Console** panel identifies `root` as the login and provides **Launch Droplet Console**. This is the panel used for the browser session.

![Identify the console launch control](terraform/images/identify-the-console-launch-control.png)

#### 43. Wait for the browser console

The browser displays `Waiting for console` while establishing the session. The shell becomes available later in the recording.

![Wait for the browser console](terraform/images/wait-for-the-browser-console.png)

#### 44. Read the Terraform output

Terraform assigns the address to `droplet_ip`. The address is masked here because the value belongs to the original allocation.

![Read the Terraform output](terraform/images/read-the-terraform-output.png)

#### 45. Connect using the output value

The shell runs `ssh root@$(terraform output -raw droplet_ip)`. The remote banner identifies Ubuntu `22.04.4 LTS`.

![Connect using the output value](terraform/images/connect-using-the-output-value.png)

#### 46. Read the first host confirmation

The SSH client prompts for the new host. After confirmation it records the ED25519 host key. For a new server, verify the fingerprint independently before accepting it.

![Read the first host confirmation](terraform/images/read-the-first-host-confirmation.png)

#### 47. Confirm the remote prompt in the web console

The browser console now displays `root@OS3vm`. It identifies the same hostname as the SSH session.

![Confirm the remote prompt in the web console](terraform/images/confirm-the-remote-prompt-in-the-web-console.png)

#### 48. Return to the Terraform directory

After `logout`, the local shell returns to `~/terraform/os3vm`. Closing SSH leaves the remote machine running.

![Return to the Terraform directory](terraform/images/return-to-the-terraform-directory.png)

### File checks on the remote server

#### 49. Interrupt cat when no file is supplied

In the next remote session, `cat` waits for standard input. `Ctrl+C` returns control to the shell.

![Interrupt cat when no file is supplied](terraform/images/interrupt-cat-when-no-file-is-supplied.png)

#### 50. List the remote files

`ls` lists `jj` and `snap`. The file check takes place on `OS3vm`.

![List the remote files](terraform/images/list-the-remote-files.png)

#### 51. Inspect the test file with nano

The editor opens `jj`. The asterisk in nano marks an unsaved edit to the file.

![Inspect the test file with nano](terraform/images/inspect-the-test-file-with-nano.png)

#### 52. Return to the remote shell

The history shows `sudo nano jj` followed by the `root@OS3vm` prompt. The recording does not show a final Terraform destroy operation.

![Return to the remote shell](terraform/images/return-to-the-remote-shell.png)

[Video](https://youtu.be/xD0Umh3cSxg) · [Alternative setup with the Terraform 1.9.8 ZIP](terraform/commands.en.txt)

## Ansible control node and inventory

Ansible uses an inventory to group the managed hosts. Linux and Windows use different connection settings.

[Video](https://youtu.be/V73lVDKVRG8) · [Commands](ansible/commands.en.txt)

## Ansible ad hoc commands

### Prepare the Windows test file

#### 1. Open the Windows user profile

In File Explorer, open the `ansible` profile. The two folders used for this transfer are `Desktop` and `Documents`.

![Open the Windows user profile](ansible-ad-hoc/images/open-the-windows-user-profile.png)

#### 2. Check the destination before copying

The Documents folder initially contains `archivo1` and `archivo2`. Explorer hides the text file extensions.

![Check the destination before copying](ansible-ad-hoc/images/check-the-destination-before-copying.png)

#### 3. Create a text document

The Windows context menu offers a new text document under **New**. This creates the third empty test file.

![Create a text document](ansible-ad-hoc/images/create-a-text-document.png)

#### 4. Name the file archivo3

Enter `archivo3` in the rename field. The full filename used by Ansible is `archivo3.txt`.

![Name the file archivo3](ansible-ad-hoc/images/name-the-file-archivo3.png)

#### 5. Move the new file to the profile folder

Drag the third document to the `ansible` breadcrumb. The tooltip shows that Windows is moving it into the profile directory.

![Move the new file to the profile folder](ansible-ad-hoc/images/move-the-new-file-to-the-profile-folder.png)

#### 6. Find the file in the profile

`archivo3` is now a file alongside the profile subdirectories. Its size is zero bytes, which will match the module result.

![Find the file in the profile](ansible-ad-hoc/images/find-the-file-in-the-profile.png)

#### 7. Move the file to Desktop

Move the selected text file into `Desktop`. That directory will be the source on the remote Windows host.

![Move the file to Desktop](ansible-ad-hoc/images/move-the-file-to-desktop.png)

#### 8. Verify the source path

Open `Desktop`. All three files appear, including `archivo3`. This is the source the remote module must be able to read.

![Verify the source path](ansible-ad-hoc/images/verify-the-source-path.png)

### Copy within the Windows host with win_copy

#### 9. Identify the initial copy command

The first draft targets `clientwin` with `win_copy`. Both paths still refer to `archivo1.txt`, and `remote_src=yes` tells Ansible to read the source on Windows.

![Identify the initial copy command](ansible-ad-hoc/images/identify-the-initial-copy-command.png)

#### 10. Change the destination filename

The destination now ends in `Documents/archivo3.txt`. The source still points to the first file, so this is an intermediate edit.

![Change the destination filename](ansible-ad-hoc/images/change-the-destination-filename.png)

#### 11. Match both paths and run the copy

Both paths now name `archivo3.txt`. The Linux controller asks the Windows host to copy from its own desktop to its Documents folder.

```bash
ansible clientwin \
  -m win_copy \
  -a "src=C:/Users/ansible/Desktop/archivo3.txt dest=C:/Users/ansible/Documents/archivo3.txt remote_src=yes"
```

![Match both paths and run the copy](ansible-ad-hoc/images/match-both-paths-and-run-the-copy.png)

#### 12. Read the win_copy result

`clientwin` returns `CHANGED`, `changed: true` and `operation: file_copy`. The result lists both paths and a size of zero bytes.

![Read the win_copy result](ansible-ad-hoc/images/read-the-win-copy-result.png)

#### 13. Check the new copy in Documents

The destination now includes `archivo3`. Its tooltip confirms the text document type and the zero-byte size reported by Ansible.

![Check the new copy in Documents](ansible-ad-hoc/images/check-the-new-copy-in-documents.png)

#### 14. Check that the source remains

Return to `Desktop`. The original `archivo3` is still present after the copy.

![Check that the source remains](ansible-ad-hoc/images/check-that-the-source-remains.png)

### Reboot the managed Linux host

#### 15. Run reboot on client01

Target the Linux inventory host `client01`. The `reboot` module uses `--become` to request the privileges required for the restart.

```bash
ansible client01 \
  -m reboot \
  --become
```

![Run reboot on client01](ansible-ad-hoc/images/run-reboot-on-client01.png)

#### 16. Observe the console disconnect

During the restart, the DigitalOcean console displays `Console Disconnected`. The Ansible command remains in progress.

![Observe the console disconnect](ansible-ad-hoc/images/observe-the-console-disconnect.png)

#### 17. Verify the reboot result

Ansible reports `changed: true`, `elapsed: 42` and `rebooted: true`. The module finished after 42 seconds.

![Verify the reboot result](ansible-ad-hoc/images/verify-the-reboot-result.png)

#### 18. Reconnect to the Droplet

The browser displays `Connecting to droplet` as the console starts a new session.

![Reconnect to the Droplet](ansible-ad-hoc/images/reconnect-to-the-droplet.png)

#### 19. Read the connected status

The browser console changes from the connection prompt to `Connected`.

![Read the connected status](ansible-ad-hoc/images/read-the-connected-status.png)

#### 20. Check the shell after the restart

The `root@OS3vm` prompt appears again. The console is available after the managed restart.

![Check the shell after the restart](ansible-ad-hoc/images/check-the-shell-after-the-restart.png)

[Video](https://youtu.be/0vhrG8fQkJ0) · [Commands](ansible-ad-hoc/commands.en.txt)

## Ansible playbooks for Windows and Linux

### Draft the Windows and Linux plays

#### 1. Open the first Windows playbook

On the control node, open `install_notepadadd.yml` in Nano. The ending `add` matters when the file is run later.

```bash
sudo nano install_notepadadd.yml
```

![Open the first Windows playbook](ansible-playbooks/images/open-the-first-windows-playbook.png)

#### 2. Choose the Windows group and package

The first draft targets `win`, skips fact gathering and requests `notepadplusplus`. It also sets `become_method: runas`. The module name and privilege settings will change.

![Choose the Windows group and package](ansible-playbooks/images/choose-the-windows-group-and-package.png)

#### 3. Confirm the Windows filename

Press Ctrl+O and review the name before pressing Enter. Nano is saving `install_notepadadd.yml` in the current directory.

![Confirm the Windows filename](ansible-playbooks/images/confirm-the-windows-filename.png)

#### 4. Open the Linux playbook

Create a second file in the same shell for the NGINX installation.

```bash
sudo nano install_nginx.yml
```

![Open the Linux playbook](ansible-playbooks/images/open-the-linux-playbook.png)

#### 5. Refresh APT on the Linux hosts

Select `hosts: linux` and enable `become` for the play. Its first task updates the package index with `ansible.builtin.apt`.

![Refresh APT on the Linux hosts](ansible-playbooks/images/refresh-apt-on-the-linux-hosts.png)

#### 6. Request the nginx package

In the next APT task, set `name: nginx` and `state: present`. Ansible checks whether the package is already installed.

![Request the nginx package](ansible-playbooks/images/request-the-nginx-package.png)

#### 7. Start NGINX and enable it at boot

The service task uses `state: started` for the current session and `enabled: yes` for future boots.

![Start NGINX and enable it at boot](ansible-playbooks/images/start-nginx-and-enable-it-at-boot.png)

#### 8. Check the write confirmation

Nano reports `Wrote 19 lines`. Exit the editor with Ctrl+X.

![Check the write confirmation](ansible-playbooks/images/check-the-write-confirmation.png)

### Fix the filename and working directory

#### 9. Diagnose the missing playbook

The first run asks for `install_notepadpp.yml`. The editor saved a different filename ending in `add.yml`, so Ansible reports `could not be found`.

```bash
ansible-playbook install_notepadpp.yml
```

![Diagnose the missing playbook](ansible-playbooks/images/diagnose-the-missing-playbook.png)

#### 10. Check the playbooks path

The attempt to enter `~/playbooks` returns `No such file or directory`. The working directory is still the home folder.

![Check the playbooks path](ansible-playbooks/images/check-the-playbooks-path.png)

#### 11. Create and enter the directory

Use `mkdir -p` and change directories. The prompt switches to `~/playbooks`.

```bash
mkdir -p ~/playbooks
cd ~/playbooks
```

![Create and enter the directory](ansible-playbooks/images/create-and-enter-the-directory.png)

#### 12. Read the two copy errors

Both `cp` attempts name the home directory itself as the source. Adding a trailing slash still selects a directory. The required source is one YAML file.

![Read the two copy errors](ansible-playbooks/images/read-the-two-copy-errors.png)

#### 13. Correct the editor and extension

The shell rejects `nanop`. The next edit uses `nano` but still ends in `.ym`. Use the full `.yml` suffix in the following step.

![Correct the editor and extension](ansible-playbooks/images/correct-the-editor-and-extension.png)

#### 14. Write the Windows file in place

The command `cat > install_notepadpp.yml << 'EOF'` writes the playbook in the current folder. Finish the input with `EOF` on its own line.

![Write the Windows file in place](ansible-playbooks/images/write-the-windows-file-in-place.png)

#### 15. Write the three NGINX tasks

Write `install_nginx.yml` in the same directory. Keep the indentation under `tasks` so that APT updates, package installation and service startup are separate tasks.

```yaml
---
- name: Install and start NGINX on Linux (client01)
  hosts: linux
  become: yes
  tasks:
    - name: Update the APT cache
      ansible.builtin.apt:
        update_cache: yes

    - name: Install the NGINX package
      ansible.builtin.apt:
        name: nginx
        state: present

    - name: Start NGINX and enable it at boot
      ansible.builtin.service:
        name: nginx
        state: started
        enabled: yes
```

![Write the three NGINX tasks](ansible-playbooks/images/write-the-three-nginx-tasks.png)

### Trace the failed module lookup

#### 16. Locate the unresolved module

The filename now resolves. Ansible stops while parsing the Windows task because it cannot resolve `ansible.windows.win_chocolatey`. The message points to line 6.

![Locate the unresolved module](ansible-playbooks/images/locate-the-unresolved-module.png)

#### 17. List both files

Run `ls`. Both `install_nginx.yml` and `install_notepadpp.yml` are in `~/playbooks`.

![List both files](ansible-playbooks/images/list-both-files.png)

#### 18. Inspect the saved task

Use `cat` to check the exact module name and the two privilege settings before retrying Windows.

```bash
cat install_notepadpp.yml
```

![Inspect the saved task](ansible-playbooks/images/inspect-the-saved-task.png)

### Install NGINX on client01

#### 19. Run the Linux playbook

Start the independent NGINX play. The first task gathers host information from `client01`.

```bash
ansible-playbook install_nginx.yml
```

![Run the Linux playbook](ansible-playbooks/images/run-the-linux-playbook.png)

#### 20. Verify the managed host responded

`ok: [client01]` confirms fact gathering completed. Ansible can now refresh APT on that host.

![Verify the managed host responded](ansible-playbooks/images/verify-the-managed-host-responded.png)

#### 21. Follow the APT change

The cache update returns `changed`. The next task starts the NGINX installation.

![Follow the APT change](ansible-playbooks/images/follow-the-apt-change.png)

#### 22. Check installation and service state

The package task changes the host. The following service task reports `ok` because the requested state already holds.

![Check installation and service state](ansible-playbooks/images/check-installation-and-service-state.png)

#### 23. Read the Linux recap

The recap for `client01` shows `ok=4`, `changed=2`, `unreachable=0` and `failed=0`.

![Read the Linux recap](ansible-playbooks/images/read-the-linux-recap.png)

#### 24. Verify NGINX on the target

On the Linux client, check the unit directly. The service is enabled and `active (running)`. The process list shows a master and a worker.

```bash
sudo systemctl status nginx
```

![Verify NGINX on the target](ansible-playbooks/images/verify-nginx-on-the-target.png)

### Resolve the Windows installation errors

#### 25. Separate nano from the filename

The shell treats `nanoinstall_notepadpp.yml` as one command. Insert the missing space to open the file.

```bash
sudo nano install_notepadpp.yml
```

![Separate nano from the filename](ansible-playbooks/images/separate-nano-from-the-filename.png)

#### 26. Switch to the short module name

The edited file declares `collections` and calls `win_chocolatey` by its short name. This worked with the collections installed on this controller. The current fully qualified name is `chocolatey.chocolatey.win_chocolatey`.

![Switch to the short module name](ansible-playbooks/images/switch-to-the-short-module-name.png)

#### 27. Identify the privilege error

Ansible reaches `clientwin` and reports a missing setting for the `become` plugin. The recap shows `failed=1` and `unreachable=0`.

![Identify the privilege error](ansible-playbooks/images/identify-the-privilege-error.png)

#### 28. Locate the runas options

In Nano, find `become: yes` and `become_method: runas` under the Windows task. This configuration asks for a separate Windows execution context.

![Locate the runas options](ansible-playbooks/images/locate-the-runas-options.png)

#### 29. Use the current Windows session

Remove those two lines from the Windows task. The connection account in this demonstration already has permission to install the package.

```yaml
---
- name: Install Notepad++ on Windows (clientwin)
  hosts: win
  gather_facts: no
  collections:
    - ansible.windows

  tasks:
    - name: Install Notepad++ with Chocolatey
      win_chocolatey:
        name: notepadplusplus
        state: present
```

![Use the current Windows session](ansible-playbooks/images/use-the-current-windows-session.png)

#### 30. Save the corrected playbook

Check that Nano still shows `install_notepadpp.yml` and confirm the write.

![Save the corrected playbook](ansible-playbooks/images/save-the-corrected-playbook.png)

### Verify the Windows deployment

#### 31. Run the corrected Windows play

Run the same command again. The task now reaches the package installation on `clientwin`.

```bash
ansible-playbook install_notepadpp.yml
```

![Run the corrected Windows play](ansible-playbooks/images/run-the-corrected-windows-play.png)

#### 32. Interpret the Chocolatey warning

The warning says that Chocolatey was missing and was installed during the task. The next line reports `changed: [clientwin]`.

![Interpret the Chocolatey warning](ansible-playbooks/images/interpret-the-chocolatey-warning.png)

#### 33. Confirm Windows completed the play

The Windows recap shows one successful change, no unreachable hosts and no failures.

![Confirm Windows completed the play](ansible-playbooks/images/confirm-windows-completed-the-play.png)

#### 34. Find Notepad++ in Windows Search

Type the first letters in Windows Search. Select the Notepad++ application and use **Open**.

![Find Notepad++ in Windows Search](ansible-playbooks/images/find-notepad-in-windows-search.png)

#### 35. Open Notepad++ on Windows

On the Windows VM, open Notepad++. The title bar, editor toolbar and blank `new 1` tab confirm that the application launches.

![Open Notepad++ on Windows](ansible-playbooks/images/open-notepad-on-windows.png)

[Video](https://youtu.be/0zCXljvg0AY) · [Commands](ansible-playbooks/commands.en.txt)
