<p align="right"><a href="README.es.md">Español</a></p>

# Provisioning a DigitalOcean VM with Terraform

> Dark bars hide account or contact details in the screenshots.

## Ubuntu packages and the HashiCorp repository

### 1. Refresh the Ubuntu package lists

Run `sudo apt-get update && sudo apt-get upgrade -y`. The output lists the Ubuntu Noble repositories and reports no pending upgrades.

![Refresh the Ubuntu package lists](images/refresh-the-ubuntu-package-lists.png)

### 2. Install the repository tools

Use `sudo apt-get install -y gnupg software-properties-common curl lsb-release` to prepare APT and identify the Ubuntu release.

![Install the repository tools](images/install-the-repository-tools.png)

### 3. Check the installed dependencies

APT reports that GnuPG, curl and the other tools are already current. It marks the requested packages as manually installed.

![Check the installed dependencies](images/check-the-installed-dependencies.png)

### 4. Add the HashiCorp signing key

Download the public signing key with `curl -fsSL` and use `gpg --dearmor` to write the APT keyring. The following repository entry references that file.

```bash
curl -fsSL https://apt.releases.hashicorp.com/gpg \
  | sudo gpg --dearmor -o /usr/share/keyrings/hashicorp-archive-keyring.gpg
```

![Add the HashiCorp signing key](images/add-the-hashicorp-signing-key.png)

### 5. Diagnose the package lookup failure

The first `sudo apt-get update && sudo apt-get install -y terraform` ends with `Unable to locate package terraform`. The keyring exists, but the HashiCorp repository has yet to be added to APT.

![Diagnose the package lookup failure](images/diagnose-the-package-lookup-failure.png)

### 6. Read the Snap confinement warning

`terraform version` initially returns `Command 'terraform' not found`. The suggested `sudo snap install terraform` stops at the classic confinement warning. The installation continues with APT.

![Read the Snap confinement warning](images/read-the-snap-confinement-warning.png)

### 7. Repeat the lookup before adding the source

A second refresh still lists only the Ubuntu sources and returns the same package error. The missing step is the source list entry.

![Repeat the lookup before adding the source](images/repeat-the-lookup-before-adding-the-source.png)

### 8. Register the signed repository

Use `signed-by` to reference the keyring, resolve the release with `lsb_release -cs` and write the source to `/etc/apt/sources.list.d/hashicorp.list`.

```bash
echo "deb [signed-by=/usr/share/keyrings/hashicorp-archive-keyring.gpg] \
https://apt.releases.hashicorp.com $(lsb_release -cs) main" \
  | sudo tee /etc/apt/sources.list.d/hashicorp.list
```

![Register the signed repository](images/register-the-signed-repository.png)

### 9. Confirm the Noble package index

The same APT command now retrieves `noble InRelease` and the `amd64` package list from `apt.releases.hashicorp.com`.

```bash
sudo apt-get update && sudo apt-get install -y terraform
```

![Confirm the Noble package index](images/confirm-the-noble-package-index.png)

### 10. Install the Terraform package

APT selects one new package, downloads `terraform` and finishes with `Setting up terraform (1.12.2-1)`.

![Install the Terraform package](images/install-the-terraform-package.png)

### 11. Verify the binary

`terraform version` prints `Terraform v1.12.2` and `linux_amd64`. This is the version used for the deployment.

![Verify the binary](images/verify-the-binary.png)

### 12. Verify the Ubuntu codename

`lsb_release -cs` prints `noble` after the message `No LSB modules are available`. The codename matches the APT entry.

![Verify the Ubuntu codename](images/verify-the-ubuntu-codename.png)

## DigitalOcean access and SSH credentials

### 13. Open the DigitalOcean API settings

Under **Applications & API**, open **Tokens**. The table shows the name, scope and usage of existing tokens.

![Open the DigitalOcean API settings](images/open-the-digitalocean-api-settings.png)

### 14. Set an expiration period

The new-token form offers a name, an expiration period and a set of permissions. The recorded window shows a 90-day lifetime.

![Set an expiration period](images/set-an-expiration-period.png)

### 15. Review the selected permissions

The video selects **Full Access**. For a new deployment, limit access to the Droplet and SSH key operations the project actually needs. Do not reuse a credential from a recording.

![Review the selected permissions](images/review-the-selected-permissions.png)

### 16. Keep the token out of source control

The terminal writes `do_token` to a local `terraform.tfvars` file. Its value is masked here. The shell is still in the home directory, which explains the later variable prompt in the project directory.

![Keep the token out of source control](images/keep-the-token-out-of-source-control.png)

## Project directory and main.tf

### 17. Generate the SSH key pair

The recorded `ssh-keygen` command produces `id_rsa` and `id_rsa.pub` for this VM. Only the public key goes into the project. Use a unique path if a key already exists.

```bash
ssh-keygen -t rsa -b 4096 -f ~/.ssh/id_rsa -C "terraform-os3vm" -N ""
```

![Generate the SSH key pair](images/generate-the-ssh-key-pair.png)

### 18. Create a working directory for OS3vm

Check the public key with `ls -l`, create `~/terraform/os3vm` and enter it. Copy `/home/holi/.ssh/id_rsa.pub` into that directory. The final `ls` shows the public file.

```bash
ls -l /home/holi/.ssh/id_rsa.pub
mkdir -p ~/terraform/os3vm
cd ~/terraform/os3vm
cp /home/holi/.ssh/id_rsa.pub .
ls
```

![Create a working directory for OS3vm](images/create-a-working-directory-for-os3vm.png)

### 19. Open main.tf in nano

In the new directory, open `sudo nano main.tf`. All paths relative to `path.module` now refer to this project.

![Open main.tf in nano](images/open-main-tf-in-nano.png)

### 20. Declare the provider and token variable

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

![Declare the provider and token variable](images/declare-the-provider-and-token-variable.png)

### 21. Register the public key with DigitalOcean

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

![Register the public key with DigitalOcean](images/register-the-public-key-with-digitalocean.png)

### 22. Define the Droplet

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

![Define the Droplet](images/define-the-droplet.png)

### 23. Expose the assigned address as an output

Name the output `droplet_ip` and reference `digitalocean_droplet.os3vm.ipv4_address`. The SSH command later reads this output directly.

```hcl
output "droplet_ip" {
  value = digitalocean_droplet.os3vm.ipv4_address
}
```

![Expose the assigned address as an output](images/expose-the-assigned-address-as-an-output.png)

## Provider installation and execution plan

### 24. Initialize the directory

`terraform init` initializes the backend, finds the matching provider versions and starts installing `digitalocean/digitalocean v2.62.0`.

![Initialize the directory](images/initialize-the-directory.png)

### 25. Check the provider lock file

Initialization records the selected version in `.terraform.lock.hcl`. Terraform then reports that initialization succeeded.

![Check the provider lock file](images/check-the-provider-lock-file.png)

### 26. Run the plan and identify the missing input

`terraform plan` prompts for `var.do_token`. A variable file stored in the parent home directory is not automatically loaded from this working directory.

![Run the plan and identify the missing input](images/run-the-plan-and-identify-the-missing-input.png)

### 27. Read the planned Droplet attributes

The `+` marks a new resource. Terraform already knows the image, while the assigned address and other provider-generated values remain `known after apply`.

![Read the planned Droplet attributes](images/read-the-planned-droplet-attributes.png)

### 28. Check the second resource

The plan lists `OS3vm` in `nyc1` and a second resource, `digitalocean_ssh_key.ansible_controller`, for the public key.

![Check the second resource](images/check-the-second-resource.png)

### 29. Check the resource count

The plan reports `2 to add, 0 to change, 0 to destroy`. The output address has not yet been assigned.

![Check the resource count](images/check-the-resource-count.png)

## Approval, interruption and provisioning

### 30. Start an interactive apply

The first execution uses `terraform apply`. It prompts again for the variable because this is a new invocation.

![Start an interactive apply](images/start-an-interactive-apply.png)

### 31. Inspect the approval prompt

Terraform displays the plan again and asks whether to perform the actions. The prompt accepts `yes` as explicit confirmation.

![Inspect the approval prompt](images/inspect-the-approval-prompt.png)

### 32. Read the interrupted approval error

The session receives `^C` at the confirmation prompt. Terraform shuts down and reports `Error: error asking for approval: interrupted`.

![Read the interrupted approval error](images/read-the-interrupted-approval-error.png)

### 33. Identify the retry with automatic approval

The recorded retry uses `terraform apply -auto-approve`. This skips the confirmation and can create billable resources. Review the plan first.

![Identify the retry with automatic approval](images/identify-the-retry-with-automatic-approval.png)

[Open the full-size screenshot](images/identify-the-retry-with-automatic-approval.png)

### 34. Observe the key being created first

The first creation message belongs to `digitalocean_ssh_key.ansible_controller`. The Droplet definition depends on that key's fingerprint.

![Observe the key being created first](images/observe-the-key-being-created-first.png)

### 35. Verify that both resources completed

The SSH key completes first. After three progress messages, the Droplet finishes in 34 seconds. The final count is `2 added, 0 changed, 0 destroyed`.

![Verify that both resources completed](images/verify-that-both-resources-completed.png)

## Two Droplets with the same name

### 36. Read the provisioned machine size

The DigitalOcean project shows two Droplets. The expanded row for `OS3vm` shows Ubuntu 22.04 LTS, one vCPU, 1 GB of memory and a 25 GB disk.

![Read the provisioned machine size](images/read-the-provisioned-machine-size.png)

### 37. Distinguish the two OS3vm entries

Both rows have the display name `OS3vm`. Compare the resource ID and assigned address before acting on a machine with a duplicate name.

![Distinguish the two OS3vm entries](images/distinguish-the-two-os3vm-entries.png)

### 38. Inspect the selected Droplet's removal screen

The recording opens **Destroy** in the DigitalOcean control panel. This is a manual action outside Terraform and can leave the saved state out of sync.

![Inspect the selected Droplet's removal screen](images/inspect-the-selected-droplet-s-removal-screen.png)

### 39. Review the irreversible action shown in the recording

The confirmation displays `OS3vm` and warns that all Droplet data will be lost. A matching name alone cannot distinguish the two instances.

![Review the irreversible action shown in the recording](images/review-the-irreversible-action-shown-in-the-recording.png)

### 40. Count the remaining instances

After the manual action, the project lists one Droplet named `OS3vm`. The following connection test checks the machine reachable through Terraform's output.

![Count the remaining instances](images/count-the-remaining-instances.png)

## Web console and SSH access

### 41. Locate Access on the Droplet

The Droplet page opens on **Graphs**. Select **Access** to reach the browser console options.

![Locate Access on the Droplet](images/locate-access-on-the-droplet.png)

### 42. Identify the console launch control

The **Droplet Console** panel identifies `root` as the login and provides **Launch Droplet Console**. This is the panel used for the browser session.

![Identify the console launch control](images/identify-the-console-launch-control.png)

### 43. Wait for the browser console

The browser displays `Waiting for console` while establishing the session. The shell becomes available later in the recording.

![Wait for the browser console](images/wait-for-the-browser-console.png)

### 44. Read the Terraform output

Terraform assigns the address to `droplet_ip`. The address is masked here because the value belongs to the original allocation.

![Read the Terraform output](images/read-the-terraform-output.png)

### 45. Connect using the output value

The shell runs `ssh root@$(terraform output -raw droplet_ip)`. The remote banner identifies Ubuntu `22.04.4 LTS`.

![Connect using the output value](images/connect-using-the-output-value.png)

### 46. Read the first host confirmation

The SSH client prompts for the new host. After confirmation it records the ED25519 host key. For a new server, verify the fingerprint independently before accepting it.

![Read the first host confirmation](images/read-the-first-host-confirmation.png)

### 47. Confirm the remote prompt in the web console

The browser console now displays `root@OS3vm`. It identifies the same hostname as the SSH session.

![Confirm the remote prompt in the web console](images/confirm-the-remote-prompt-in-the-web-console.png)

### 48. Return to the Terraform directory

After `logout`, the local shell returns to `~/terraform/os3vm`. Closing SSH leaves the remote machine running.

![Return to the Terraform directory](images/return-to-the-terraform-directory.png)

## File checks on the remote server

### 49. Interrupt cat when no file is supplied

In the next remote session, `cat` waits for standard input. `Ctrl+C` returns control to the shell.

![Interrupt cat when no file is supplied](images/interrupt-cat-when-no-file-is-supplied.png)

### 50. List the remote files

`ls` lists `jj` and `snap`. The file check takes place on `OS3vm`.

![List the remote files](images/list-the-remote-files.png)

### 51. Inspect the test file with nano

The editor opens `jj`. The asterisk in nano marks an unsaved edit to the file.

![Inspect the test file with nano](images/inspect-the-test-file-with-nano.png)

### 52. Return to the remote shell

The history shows `sudo nano jj` followed by the `root@OS3vm` prompt. The recording does not show a final Terraform destroy operation.

![Return to the remote shell](images/return-to-the-remote-shell.png)

[Video](https://youtu.be/xD0Umh3cSxg) · [Alternative setup with the Terraform 1.9.8 ZIP](commands.en.txt)

[Module guide](../README.md) · [Collection](../../../README.md#infrastructure-as-code-and-mixed-fleets)
