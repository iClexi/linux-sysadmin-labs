<p align="right"><a href="README.es.md">Español</a></p>

# Ansible ad hoc commands

> Dark bars hide account or contact details in the screenshots.

## Prepare the Windows test file

### 1. Open the Windows user profile

In File Explorer, open the `ansible` profile. The two folders used for this transfer are `Desktop` and `Documents`.

![Open the Windows user profile](images/open-the-windows-user-profile.png)

### 2. Check the destination before copying

The Documents folder initially contains `archivo1` and `archivo2`. Explorer hides the text file extensions.

![Check the destination before copying](images/check-the-destination-before-copying.png)

### 3. Create a text document

The Windows context menu offers a new text document under **New**. This creates the third empty test file.

![Create a text document](images/create-a-text-document.png)

### 4. Name the file archivo3

Enter `archivo3` in the rename field. The full filename used by Ansible is `archivo3.txt`.

![Name the file archivo3](images/name-the-file-archivo3.png)

### 5. Move the new file to the profile folder

Drag the third document to the `ansible` breadcrumb. The tooltip shows that Windows is moving it into the profile directory.

![Move the new file to the profile folder](images/move-the-new-file-to-the-profile-folder.png)

### 6. Find the file in the profile

`archivo3` is now a file alongside the profile subdirectories. Its size is zero bytes, which will match the module result.

![Find the file in the profile](images/find-the-file-in-the-profile.png)

### 7. Move the file to Desktop

Move the selected text file into `Desktop`. That directory will be the source on the remote Windows host.

![Move the file to Desktop](images/move-the-file-to-desktop.png)

### 8. Verify the source path

Open `Desktop`. All three files appear, including `archivo3`. This is the source the remote module must be able to read.

![Verify the source path](images/verify-the-source-path.png)

## Copy within the Windows host with win_copy

### 9. Identify the initial copy command

The first draft targets `clientwin` with `win_copy`. Both paths still refer to `archivo1.txt`, and `remote_src=yes` tells Ansible to read the source on Windows.

![Identify the initial copy command](images/identify-the-initial-copy-command.png)

### 10. Change the destination filename

The destination now ends in `Documents/archivo3.txt`. The source still points to the first file, so this is an intermediate edit.

![Change the destination filename](images/change-the-destination-filename.png)

### 11. Match both paths and run the copy

Both paths now name `archivo3.txt`. The Linux controller asks the Windows host to copy from its own desktop to its Documents folder.

```bash
ansible clientwin \
  -m win_copy \
  -a "src=C:/Users/ansible/Desktop/archivo3.txt dest=C:/Users/ansible/Documents/archivo3.txt remote_src=yes"
```

![Match both paths and run the copy](images/match-both-paths-and-run-the-copy.png)

### 12. Read the win_copy result

`clientwin` returns `CHANGED`, `changed: true` and `operation: file_copy`. The result lists both paths and a size of zero bytes.

![Read the win_copy result](images/read-the-win-copy-result.png)

### 13. Check the new copy in Documents

The destination now includes `archivo3`. Its tooltip confirms the text document type and the zero-byte size reported by Ansible.

![Check the new copy in Documents](images/check-the-new-copy-in-documents.png)

### 14. Check that the source remains

Return to `Desktop`. The original `archivo3` is still present after the copy.

![Check that the source remains](images/check-that-the-source-remains.png)

## Reboot the managed Linux host

### 15. Run reboot on client01

Target the Linux inventory host `client01`. The `reboot` module uses `--become` to request the privileges required for the restart.

```bash
ansible client01 \
  -m reboot \
  --become
```

![Run reboot on client01](images/run-reboot-on-client01.png)

### 16. Observe the console disconnect

During the restart, the DigitalOcean console displays `Console Disconnected`. The Ansible command remains in progress.

![Observe the console disconnect](images/observe-the-console-disconnect.png)

### 17. Verify the reboot result

Ansible reports `changed: true`, `elapsed: 42` and `rebooted: true`. The module finished after 42 seconds.

![Verify the reboot result](images/verify-the-reboot-result.png)

### 18. Reconnect to the Droplet

The browser displays `Connecting to droplet` as the console starts a new session.

![Reconnect to the Droplet](images/reconnect-to-the-droplet.png)

### 19. Read the connected status

The browser console changes from the connection prompt to `Connected`.

![Read the connected status](images/read-the-connected-status.png)

### 20. Check the shell after the restart

The `root@OS3vm` prompt appears again. The console is available after the managed restart.

![Check the shell after the restart](images/check-the-shell-after-the-restart.png)

[Video](https://youtu.be/0vhrG8fQkJ0) · [Commands](commands.en.txt)

[Module guide](../README.md) · [Collection](../../../README.md#infrastructure-as-code-and-mixed-fleets)
