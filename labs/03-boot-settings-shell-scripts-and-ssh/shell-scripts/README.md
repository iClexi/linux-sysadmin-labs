<p align="right"><a href="README.es.md">Español</a></p>

# Bash backups and network reports

> This guide uses sample names for accounts, paths and files that contained personal details. The screenshots hide those details. Keep the same spelling and case throughout the steps.

The report and the archive are separate outputs. A later directory listing only checks the report.

## 1. Script permissions

The shell rejects `LS`, while `ls` works. `./back.sh` returns `Permission denied` before `chmod +x back.sh` changes the executable bit.

![Script permissions](images/script-permissions.png)

## 2. The archive listing fails

The script reports that it created the archive. When I run `tar -tzvf bak_11-06-2025:19:09.tar.gz`, `tar` tries to connect to `bak_11-06-2025` and reports `Cannot connect`. The split occurs at the colon in the filename. The line `tar: Child returned status 128` refers to the child process. Listing failed and the contents still need verification.

![The archive listing fails](images/the-archive-listing-fails.png)

## 3. A network report on the desktop

The second script also starts with a permissions error. After `chmod +x ifconfig1.sh`, `./ifconfig1.sh` accepts the name `reportSo3` and reports a text file on the desktop.

![A network report on the desktop](images/a-network-report-on-the-desktop.png)

## 4. Find the report in the destination folder

In `~/Desktop`, run `ls`. The listing includes `reportSo3.txt`, the name chosen when the script ran. This checks that the file exists. Open it separately to check the contents.

![Find the report in the destination folder](images/list-the-saved-report.png)

[Video](https://youtu.be/fGu3YiPTCR0) · [Notes and commands](commands.en.txt)

[Boot configuration, Bash and SSH](../README.md) · [Collection](../../../README.md#boot-settings-shell-scripts-and-ssh)
