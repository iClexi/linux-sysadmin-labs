<p align="right"><a href="README.es.md">Español</a></p>

# Ansible playbooks for Windows and Linux

> Dark bars hide account or contact details in the screenshots.

## Draft the Windows and Linux plays

### 1. Open the first Windows playbook

On the control node, open `install_notepadadd.yml` in Nano. The ending `add` matters when the file is run later.

```bash
sudo nano install_notepadadd.yml
```

![Open the first Windows playbook](images/open-the-first-windows-playbook.png)

### 2. Choose the Windows group and package

The first draft targets `win`, skips fact gathering and requests `notepadplusplus`. It also sets `become_method: runas`. The module name and privilege settings will change.

![Choose the Windows group and package](images/choose-the-windows-group-and-package.png)

### 3. Confirm the Windows filename

Press Ctrl+O and review the name before pressing Enter. Nano is saving `install_notepadadd.yml` in the current directory.

![Confirm the Windows filename](images/confirm-the-windows-filename.png)

### 4. Open the Linux playbook

Create a second file in the same shell for the NGINX installation.

```bash
sudo nano install_nginx.yml
```

![Open the Linux playbook](images/open-the-linux-playbook.png)

### 5. Refresh APT on the Linux hosts

Select `hosts: linux` and enable `become` for the play. Its first task updates the package index with `ansible.builtin.apt`.

![Refresh APT on the Linux hosts](images/refresh-apt-on-the-linux-hosts.png)

### 6. Request the nginx package

In the next APT task, set `name: nginx` and `state: present`. Ansible checks whether the package is already installed.

![Request the nginx package](images/request-the-nginx-package.png)

### 7. Start NGINX and enable it at boot

The service task uses `state: started` for the current session and `enabled: yes` for future boots.

![Start NGINX and enable it at boot](images/start-nginx-and-enable-it-at-boot.png)

### 8. Check the write confirmation

Nano reports `Wrote 19 lines`. Exit the editor with Ctrl+X.

![Check the write confirmation](images/check-the-write-confirmation.png)

## Fix the filename and working directory

### 9. Diagnose the missing playbook

The first run asks for `install_notepadpp.yml`. The editor saved a different filename ending in `add.yml`, so Ansible reports `could not be found`.

```bash
ansible-playbook install_notepadpp.yml
```

![Diagnose the missing playbook](images/diagnose-the-missing-playbook.png)

### 10. Check the playbooks path

The attempt to enter `~/playbooks` returns `No such file or directory`. The working directory is still the home folder.

![Check the playbooks path](images/check-the-playbooks-path.png)

### 11. Create and enter the directory

Use `mkdir -p` and change directories. The prompt switches to `~/playbooks`.

```bash
mkdir -p ~/playbooks
cd ~/playbooks
```

![Create and enter the directory](images/create-and-enter-the-directory.png)

### 12. Read the two copy errors

Both `cp` attempts name the home directory itself as the source. Adding a trailing slash still selects a directory. The required source is one YAML file.

![Read the two copy errors](images/read-the-two-copy-errors.png)

### 13. Correct the editor and extension

The shell rejects `nanop`. The next edit uses `nano` but still ends in `.ym`. Use the full `.yml` suffix in the following step.

![Correct the editor and extension](images/correct-the-editor-and-extension.png)

### 14. Write the Windows file in place

The command `cat > install_notepadpp.yml << 'EOF'` writes the playbook in the current folder. Finish the input with `EOF` on its own line.

![Write the Windows file in place](images/write-the-windows-file-in-place.png)

### 15. Write the three NGINX tasks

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

![Write the three NGINX tasks](images/write-the-three-nginx-tasks.png)

## Trace the failed module lookup

### 16. Locate the unresolved module

The filename now resolves. Ansible stops while parsing the Windows task because it cannot resolve `ansible.windows.win_chocolatey`. The message points to line 6.

![Locate the unresolved module](images/locate-the-unresolved-module.png)

### 17. List both files

Run `ls`. Both `install_nginx.yml` and `install_notepadpp.yml` are in `~/playbooks`.

![List both files](images/list-both-files.png)

### 18. Inspect the saved task

Use `cat` to check the exact module name and the two privilege settings before retrying Windows.

```bash
cat install_notepadpp.yml
```

![Inspect the saved task](images/inspect-the-saved-task.png)

## Install NGINX on client01

### 19. Run the Linux playbook

Start the independent NGINX play. The first task gathers host information from `client01`.

```bash
ansible-playbook install_nginx.yml
```

![Run the Linux playbook](images/run-the-linux-playbook.png)

### 20. Verify the managed host responded

`ok: [client01]` confirms fact gathering completed. Ansible can now refresh APT on that host.

![Verify the managed host responded](images/verify-the-managed-host-responded.png)

### 21. Follow the APT change

The cache update returns `changed`. The next task starts the NGINX installation.

![Follow the APT change](images/follow-the-apt-change.png)

### 22. Check installation and service state

The package task changes the host. The following service task reports `ok` because the requested state already holds.

![Check installation and service state](images/check-installation-and-service-state.png)

### 23. Read the Linux recap

The recap for `client01` shows `ok=4`, `changed=2`, `unreachable=0` and `failed=0`.

![Read the Linux recap](images/read-the-linux-recap.png)

### 24. Verify NGINX on the target

On the Linux client, check the unit directly. The service is enabled and `active (running)`. The process list shows a master and a worker.

```bash
sudo systemctl status nginx
```

![Verify NGINX on the target](images/verify-nginx-on-the-target.png)

## Resolve the Windows installation errors

### 25. Separate nano from the filename

The shell treats `nanoinstall_notepadpp.yml` as one command. Insert the missing space to open the file.

```bash
sudo nano install_notepadpp.yml
```

![Separate nano from the filename](images/separate-nano-from-the-filename.png)

### 26. Switch to the short module name

The edited file declares `collections` and calls `win_chocolatey` by its short name. This worked with the collections installed on this controller. The current fully qualified name is `chocolatey.chocolatey.win_chocolatey`.

![Switch to the short module name](images/switch-to-the-short-module-name.png)

### 27. Identify the privilege error

Ansible reaches `clientwin` and reports a missing setting for the `become` plugin. The recap shows `failed=1` and `unreachable=0`.

![Identify the privilege error](images/identify-the-privilege-error.png)

### 28. Locate the runas options

In Nano, find `become: yes` and `become_method: runas` under the Windows task. This configuration asks for a separate Windows execution context.

![Locate the runas options](images/locate-the-runas-options.png)

### 29. Use the current Windows session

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

![Use the current Windows session](images/use-the-current-windows-session.png)

### 30. Save the corrected playbook

Check that Nano still shows `install_notepadpp.yml` and confirm the write.

![Save the corrected playbook](images/save-the-corrected-playbook.png)

## Verify the Windows deployment

### 31. Run the corrected Windows play

Run the same command again. The task now reaches the package installation on `clientwin`.

```bash
ansible-playbook install_notepadpp.yml
```

![Run the corrected Windows play](images/run-the-corrected-windows-play.png)

### 32. Interpret the Chocolatey warning

The warning says that Chocolatey was missing and was installed during the task. The next line reports `changed: [clientwin]`.

![Interpret the Chocolatey warning](images/interpret-the-chocolatey-warning.png)

### 33. Confirm Windows completed the play

The Windows recap shows one successful change, no unreachable hosts and no failures.

![Confirm Windows completed the play](images/confirm-windows-completed-the-play.png)

### 34. Find Notepad++ in Windows Search

Type the first letters in Windows Search. Select the Notepad++ application and use **Open**.

![Find Notepad++ in Windows Search](images/find-notepad-in-windows-search.png)

### 35. Open Notepad++ on Windows

On the Windows VM, open Notepad++. The title bar, editor toolbar and blank `new 1` tab confirm that the application launches.

![Open Notepad++ on Windows](images/open-notepad-on-windows.png)

[Video](https://youtu.be/0zCXljvg0AY) · [Commands](commands.en.txt)

[Module guide](../README.md) · [Collection](../../../README.md#infrastructure-as-code-and-mixed-fleets)
