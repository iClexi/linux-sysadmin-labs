<p align="right"><a href="README.es.md">Español</a></p>

# Linux Sysadmin Labs

**Page 7 of 8** · [Contents](../../README.md) · [Next · Issabel](../10-issabel/README.md)

## Provisioning and automation

### Ansible ad hoc commands

#### Prepare the Windows test file

##### 1. Open the Windows user profile

In File Explorer, open the `ansible` profile. The two folders used for this transfer are `Desktop` and `Documents`.

![Open the Windows user profile](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/open-the-windows-user-profile.png)

##### 2. Check the destination before copying

The Documents folder initially contains `archivo1` and `archivo2`. Explorer hides the text file extensions.

![Check the destination before copying](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/check-the-destination-before-copying.png)

##### 3. Create a text document

The Windows context menu offers a new text document under **New**. This creates the third empty test file.

![Create a text document](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/create-a-text-document.png)

##### 4. Name the file archivo3

Enter `archivo3` in the rename field. The full filename used by Ansible is `archivo3.txt`.

![Name the file archivo3](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/name-the-file-archivo3.png)

##### 5. Move the new file to the profile folder

Drag the third document to the `ansible` breadcrumb. The tooltip shows that Windows is moving it into the profile directory.

![Move the new file to the profile folder](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/move-the-new-file-to-the-profile-folder.png)

##### 6. Find the file in the profile

`archivo3` is now a file alongside the profile subdirectories. Its size is zero bytes, which will match the module result.

![Find the file in the profile](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/find-the-file-in-the-profile.png)

##### 7. Move the file to Desktop

Move the selected text file into `Desktop`. That directory will be the source on the remote Windows host.

![Move the file to Desktop](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/move-the-file-to-desktop.png)

##### 8. Verify the source path

Open `Desktop`. All three files appear, including `archivo3`. This is the source the remote module must be able to read.

![Verify the source path](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/verify-the-source-path.png)

#### Copy within the Windows host with win_copy

##### 9. Identify the initial copy command

The first draft targets `clientwin` with `win_copy`. Both paths still refer to `archivo1.txt`, and `remote_src=yes` tells Ansible to read the source on Windows.

![Identify the initial copy command](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/identify-the-initial-copy-command.png)

##### 10. Change the destination filename

The destination now ends in `Documents/archivo3.txt`. The source still points to the first file, so this is an intermediate edit.

![Change the destination filename](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/change-the-destination-filename.png)

##### 11. Match both paths and run the copy

Both paths now name `archivo3.txt`. The Linux controller asks the Windows host to copy from its own desktop to its Documents folder.

```bash
ansible clientwin \
  -m win_copy \
  -a "src=C:/Users/ansible/Desktop/archivo3.txt dest=C:/Users/ansible/Documents/archivo3.txt remote_src=yes"
```

![Match both paths and run the copy](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/match-both-paths-and-run-the-copy.png)

##### 12. Read the win_copy result

`clientwin` returns `CHANGED`, `changed: true` and `operation: file_copy`. The result lists both paths and a size of zero bytes.

![Read the win_copy result](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/read-the-win-copy-result.png)

##### 13. Check the new copy in Documents

The destination now includes `archivo3`. Its tooltip confirms the text document type and the zero-byte size reported by Ansible.

![Check the new copy in Documents](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/check-the-new-copy-in-documents.png)

##### 14. Check that the source remains

Return to `Desktop`. The original `archivo3` is still present after the copy.

![Check that the source remains](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/check-that-the-source-remains.png)

#### Reboot the managed Linux host

##### 15. Run reboot on client01

Target the Linux inventory host `client01`. The `reboot` module uses `--become` to request the privileges required for the restart.

```bash
ansible client01 \
  -m reboot \
  --become
```

![Run reboot on client01](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/run-reboot-on-client01.png)

##### 16. Observe the console disconnect

During the restart, the DigitalOcean console displays `Console Disconnected`. The Ansible command remains in progress.

![Observe the console disconnect](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/observe-the-console-disconnect.png)

##### 17. Verify the reboot result

Ansible reports `changed: true`, `elapsed: 42` and `rebooted: true`. The module finished after 42 seconds.

![Verify the reboot result](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/verify-the-reboot-result.png)

##### 18. Reconnect to the Droplet

The browser displays `Connecting to droplet` as the console starts a new session.

![Reconnect to the Droplet](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/reconnect-to-the-droplet.png)

##### 19. Read the connected status

The browser console changes from the connection prompt to `Connected`.

![Read the connected status](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/read-the-connected-status.png)

##### 20. Check the shell after the restart

The `root@OS3vm` prompt appears again. The console is available after the managed restart.

![Check the shell after the restart](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/images/check-the-shell-after-the-restart.png)

[Video](https://youtu.be/0vhrG8fQkJ0) · [Commands](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-ad-hoc/commands.en.txt)

### Ansible playbooks for Windows and Linux

#### Draft the Windows and Linux plays

##### 1. Open the first Windows playbook

On the control node, open `install_notepadadd.yml` in Nano. The ending `add` matters when the file is run later.

```bash
sudo nano install_notepadadd.yml
```

![Open the first Windows playbook](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/open-the-first-windows-playbook.png)

##### 2. Choose the Windows group and package

The first draft targets `win`, skips fact gathering and requests `notepadplusplus`. It also sets `become_method: runas`. The module name and privilege settings will change.

![Choose the Windows group and package](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/choose-the-windows-group-and-package.png)

##### 3. Confirm the Windows filename

Press Ctrl+O and review the name before pressing Enter. Nano is saving `install_notepadadd.yml` in the current directory.

![Confirm the Windows filename](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/confirm-the-windows-filename.png)

##### 4. Open the Linux playbook

Create a second file in the same shell for the NGINX installation.

```bash
sudo nano install_nginx.yml
```

![Open the Linux playbook](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/open-the-linux-playbook.png)

##### 5. Refresh APT on the Linux hosts

Select `hosts: linux` and enable `become` for the play. Its first task updates the package index with `ansible.builtin.apt`.

![Refresh APT on the Linux hosts](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/refresh-apt-on-the-linux-hosts.png)

##### 6. Request the nginx package

In the next APT task, set `name: nginx` and `state: present`. Ansible checks whether the package is already installed.

![Request the nginx package](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/request-the-nginx-package.png)

##### 7. Start NGINX and enable it at boot

The service task uses `state: started` for the current session and `enabled: yes` for future boots.

![Start NGINX and enable it at boot](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/start-nginx-and-enable-it-at-boot.png)

##### 8. Check the write confirmation

Nano reports `Wrote 19 lines`. Exit the editor with Ctrl+X.

![Check the write confirmation](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/check-the-write-confirmation.png)

#### Fix the filename and working directory

##### 9. Diagnose the missing playbook

The first run asks for `install_notepadpp.yml`. The editor saved a different filename ending in `add.yml`, so Ansible reports `could not be found`.

```bash
ansible-playbook install_notepadpp.yml
```

![Diagnose the missing playbook](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/diagnose-the-missing-playbook.png)

##### 10. Check the playbooks path

The attempt to enter `~/playbooks` returns `No such file or directory`. The working directory is still the home folder.

![Check the playbooks path](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/check-the-playbooks-path.png)

##### 11. Create and enter the directory

Use `mkdir -p` and change directories. The prompt switches to `~/playbooks`.

```bash
mkdir -p ~/playbooks
cd ~/playbooks
```

![Create and enter the directory](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/create-and-enter-the-directory.png)

##### 12. Read the two copy errors

Both `cp` attempts name the home directory itself as the source. Adding a trailing slash still selects a directory. The required source is one YAML file.

![Read the two copy errors](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/read-the-two-copy-errors.png)

##### 13. Correct the editor and extension

The shell rejects `nanop`. The next edit uses `nano` but still ends in `.ym`. Use the full `.yml` suffix in the following step.

![Correct the editor and extension](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/correct-the-editor-and-extension.png)

##### 14. Write the Windows file in place

The command `cat > install_notepadpp.yml << 'EOF'` writes the playbook in the current folder. Finish the input with `EOF` on its own line.

![Write the Windows file in place](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/write-the-windows-file-in-place.png)

##### 15. Write the three NGINX tasks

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

![Write the three NGINX tasks](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/write-the-three-nginx-tasks.png)

#### Trace the failed module lookup

##### 16. Locate the unresolved module

The filename now resolves. Ansible stops while parsing the Windows task because it cannot resolve `ansible.windows.win_chocolatey`. The message points to line 6.

![Locate the unresolved module](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/locate-the-unresolved-module.png)

##### 17. List both files

Run `ls`. Both `install_nginx.yml` and `install_notepadpp.yml` are in `~/playbooks`.

![List both files](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/list-both-files.png)

##### 18. Inspect the saved task

Use `cat` to check the exact module name and the two privilege settings before retrying Windows.

```bash
cat install_notepadpp.yml
```

![Inspect the saved task](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/inspect-the-saved-task.png)

#### Install NGINX on client01

##### 19. Run the Linux playbook

Start the independent NGINX play. The first task gathers host information from `client01`.

```bash
ansible-playbook install_nginx.yml
```

![Run the Linux playbook](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/run-the-linux-playbook.png)

##### 20. Verify the managed host responded

`ok: [client01]` confirms fact gathering completed. Ansible can now refresh APT on that host.

![Verify the managed host responded](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/verify-the-managed-host-responded.png)

##### 21. Follow the APT change

The cache update returns `changed`. The next task starts the NGINX installation.

![Follow the APT change](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/follow-the-apt-change.png)

##### 22. Check installation and service state

The package task changes the host. The following service task reports `ok` because the requested state already holds.

![Check installation and service state](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/check-installation-and-service-state.png)

##### 23. Read the Linux recap

The recap for `client01` shows `ok=4`, `changed=2`, `unreachable=0` and `failed=0`.

![Read the Linux recap](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/read-the-linux-recap.png)

##### 24. Verify NGINX on the target

On the Linux client, check the unit directly. The service is enabled and `active (running)`. The process list shows a master and a worker.

```bash
sudo systemctl status nginx
```

![Verify NGINX on the target](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/verify-nginx-on-the-target.png)

#### Resolve the Windows installation errors

##### 25. Separate nano from the filename

The shell treats `nanoinstall_notepadpp.yml` as one command. Insert the missing space to open the file.

```bash
sudo nano install_notepadpp.yml
```

![Separate nano from the filename](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/separate-nano-from-the-filename.png)

##### 26. Switch to the short module name

The edited file declares `collections` and calls `win_chocolatey` by its short name. This worked with the collections installed on this controller. The current fully qualified name is `chocolatey.chocolatey.win_chocolatey`.

![Switch to the short module name](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/switch-to-the-short-module-name.png)

##### 27. Identify the privilege error

Ansible reaches `clientwin` and reports a missing setting for the `become` plugin. The recap shows `failed=1` and `unreachable=0`.

![Identify the privilege error](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/identify-the-privilege-error.png)

##### 28. Locate the runas options

In Nano, find `become: yes` and `become_method: runas` under the Windows task. This configuration asks for a separate Windows execution context.

![Locate the runas options](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/locate-the-runas-options.png)

##### 29. Use the current Windows session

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

![Use the current Windows session](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/use-the-current-windows-session.png)

##### 30. Save the corrected playbook

Check that Nano still shows `install_notepadpp.yml` and confirm the write.

![Save the corrected playbook](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/save-the-corrected-playbook.png)

#### Verify the Windows deployment

##### 31. Run the corrected Windows play

Run the same command again. The task now reaches the package installation on `clientwin`.

```bash
ansible-playbook install_notepadpp.yml
```

![Run the corrected Windows play](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/run-the-corrected-windows-play.png)

##### 32. Interpret the Chocolatey warning

The warning says that Chocolatey was missing and was installed during the task. The next line reports `changed: [clientwin]`.

![Interpret the Chocolatey warning](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/interpret-the-chocolatey-warning.png)

##### 33. Confirm Windows completed the play

The Windows recap shows one successful change, no unreachable hosts and no failures.

![Confirm Windows completed the play](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/confirm-windows-completed-the-play.png)

##### 34. Find Notepad++ in Windows Search

Type the first letters in Windows Search. Select the Notepad++ application and use **Open**.

![Find Notepad++ in Windows Search](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/find-notepad-in-windows-search.png)

##### 35. Open Notepad++ on Windows

On the Windows VM, open Notepad++. The title bar, editor toolbar and blank `new 1` tab confirm that the application launches.

![Open Notepad++ on Windows](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/images/open-notepad-on-windows.png)

[Video](https://youtu.be/0zCXljvg0AY) · [Commands](../../labs/09-infrastructure-as-code-and-mixed-fleets/ansible-playbooks/commands.en.txt)

[Module guide](../../labs/09-infrastructure-as-code-and-mixed-fleets/README.md)

---

[Previous · Ansible inventory](../09-ansible-inventory/README.md) · [Contents](../../README.md) · [Next · Issabel](../10-issabel/README.md)
