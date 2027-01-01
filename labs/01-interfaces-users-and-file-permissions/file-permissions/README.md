<p align="right"><a href="README.es.md">Español</a></p>

# File permissions and home directories

> Dark bars hide account or contact details in the screenshots.

## 1. Create the directory and open the file

Run `mkdir ~/materia` and open `vi ~/materia/estudiante.txt`. The shell is running as root, so `~` resolves to `/root` in this session.

![Create the directory and open the file](images/create-the-directory-and-open-the-file.png)

## 2. Enter insert mode in vi

Press `i` to edit the file. The lower left corner shows `-- INSERT --`.

![Enter insert mode in vi](images/enter-insert-mode-in-vi.png)

## 3. Save the text and set owner permissions

The editor reports two lines and 24 bytes written. The first permission change is `chmod 700 ~/materia/estudiante.txt`. The owner gets read, write and execute permissions.

![Save the text and set owner permissions](images/save-the-text-and-set-owner-permissions.png)

## 4. Compare the group permissions

`chmod 070 ~/materia/estudiante.txt` moves the three permissions to the group bits. The first and last digits are zero. Then `mkdir ~/materia2` prepares the copy destination.

![Compare the group permissions](images/compare-the-group-permissions.png)

## 5. A missing tilde in the copy destination

Copying to `/materia2/` returns `Not a directory`. The repeat uses `cp ~/materia/estudiante.txt ~/materia2/`. The leading tilde changes the destination.

![A missing tilde in the copy destination](images/a-missing-tilde-in-the-copy-destination.png)

## 6. Review cleanup and the first lookup

The recording removes the original test directory. The command `ls -ls ~materia2` fails with `No such file or directory` because the path is missing its slash.

![Review cleanup and the first lookup](images/review-cleanup-and-the-first-lookup.png)

## 7. The resolved home directory

`ls -ld ~materia2` fails. With the slash restored, `ls -ld ~/materia2` resolves to `/root/materia2`. The final listing verifies the directory itself, not its contents.

![The resolved home directory](images/the-resolved-home-directory.png)

[Video](https://youtu.be/j5EJpazgL2g) · [Commands](commands.en.txt)

[Module guide](../README.md) · [Collection](../../../README.md#interfaces-users-and-file-permissions)
