<p align="right"><a href="README.es.md">Español</a></p>

# Bash backups and network reports

#### 1. Script permissions

The shell rejects `LS`, while `ls` works. `./back.sh` returns `Permission denied` before `chmod +x back.sh` changes the executable bit.

![Script permissions](images/script-permissions.png)

#### 2. The archive listing fails

The backup script reports a file, but `tar -tzvf bak_11-06-2025:19:09.tar.gz` fails with `Cannot connect` and status 128. The colon in the name coincides with the point where tar splits the string. This attempt does not verify the archive.

![The archive listing fails](images/the-archive-listing-fails.png)

#### 3. A network report on the desktop

The second script also starts with a permissions error. After `chmod +x ifconfig1.sh`, `./ifconfig1.sh` accepts the name `AdrianSo3` and reports a text file on the desktop.

![A network report on the desktop](images/a-network-report-on-the-desktop.png)

[Video](https://youtu.be/fGu3YiPTCR0) · [Commands](commands.en.txt)
