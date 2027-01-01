<p align="right"><a href="README.es.md">Español</a></p>

# Directory replication with rsync

> This guide uses sample names for accounts, paths and files that contained personal details. The screenshots hide those details. Keep the same spelling and case throughout the steps.

`lab01` and `lab02` stand for the two lab accounts. Use disposable folders. Preview any mirror operation with `--dry-run` and check the direction before using `--delete`.

## 1. A set of 100 files

Inside `sync_folder`, `touch file{001..100}.txt` creates 100 files with consistent three-digit names.

![A set of 100 files](images/a-set-of-100-files.png)

## 2. The rsync source and destination

In `sync.sh`, `rsync -az --delete "$SRC/" "$DEST"` mirrors the contents of the source directory to `lab02@10.0.0.201:/home/lab02/sync_folder`. Files missing from the source are also removed at the destination.

![The rsync source and destination](images/the-rsync-source-and-destination.png)

## 3. Choose an editor for the synchronization account

The first edit opens an empty crontab for the account that will run rsync. The prompt `Choose 1-4 [1]` offers `/bin/nano` as option 1. Check the account name before saving the schedule.

![Choose an editor for the synchronization account](images/choose-crontab-editor.png)

## 4. One synchronization per minute

The entry `* * * * * /home/lab01/sync.sh` schedules the script once per minute. The entry alone cannot confirm execution.

![One synchronization per minute](images/one-synchronization-per-minute.png)

## 5. Check the replica contents

On the destination, `ls` shows numbered files and a partially hidden filename. A single listing cannot establish when the file arrived or whether the cron job copied it. To check replication, save a destination listing, create a test file such as `replica-test.txt` on the source and compare the listing after the next scheduled run. Check the time against the job log.

![Check the replica contents](images/new-file-on-the-replica.png)

[Video](https://youtu.be/Kh-dhhee4X4) · [Notes and commands](commands.en.txt)

[Replication and service availability](../README.md) · [Collection](../../../README.md#file-replication-and-http-failover)
