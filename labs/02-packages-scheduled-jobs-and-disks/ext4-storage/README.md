<p align="right"><a href="README.es.md">Español</a></p>

# Partitioning and mounting an ext4 volume

> This guide uses sample names for accounts, paths and files that contained personal details. The screenshots hide those details. Keep the same spelling and case throughout the steps.

[Back to module 02](../README.md) · [Lab notes](../notes/overview.en.md)

## Create an empty virtual disk

### 1. Identify the system disk

I used a powered-off VirtualBox VM. The Ubuntu system disk occupied SATA port 0 and had a capacity of 25 GB. Leave it untouched and use a separate, empty disk for this exercise.

![Identify the system disk](images/identify-the-system-disk.png)

### 2. Open the VM settings

Open **Settings** for the VM and select **Storage** in the left column. This VM uses the expert view.

![Open the VM settings](images/open-the-vm-settings.png)

### 3. Find the storage controllers

The IDE controller holds the optical image. The existing Ubuntu VDI is on SATA.

![Find the storage controllers](images/find-the-storage-controllers.png)

### 4. Choose Hard Disk

I selected SATA and opened the attachment menu. Choose **Hard Disk** to reach the disk selector.

![Choose Hard Disk](images/choose-hard-disk.png)

### 5. Start the disk wizard

In the Hard Disk Selector use Create to make a new image. Add would register an existing one.

![Start the disk wizard](images/start-the-disk-wizard.png)

### 6. Inspect the proposed file and size

The wizard initially suggests 25 GB. Open the folder picker to name the new disk separately.

![Inspect the proposed file and size](images/inspect-the-proposed-file-and-size.png)

### 7. Name the new VDI

I saved the new file as `DATA LAB 2.vdi`. Its name distinguishes it from the system image and the older `DATA.vdi` visible in the selector.

![Name the new VDI](images/name-the-new-vdi.png)

### 8. Set a 20 GB virtual capacity

Choose VDI and leave Pre-allocate Full Size unchecked. Finish creates a dynamically allocated image.

![Set a 20 GB virtual capacity](images/set-a-20-gb-virtual-capacity.png)

### 9. Verify the new medium

Under Not Attached, the new entry shows a 20 GB virtual size and just 2 MB of space used on the host.

![Verify the new medium](images/verify-the-new-medium.png)

## Attach the VDI to the right controller

### 10. Check whether the disk is attached

Back in Storage only the Ubuntu image appears under SATA. Creating a VDI alone has not connected it to the VM.

![Check whether the disk is attached](images/check-whether-the-disk-is-attached.png)

### 11. Notice the first attachment under IDE

My first attachment put `DATA LAB 2.vdi` under IDE, above the optical image. The system disk was still on SATA. I corrected the attachment before booting.

![Notice the first attachment under IDE](images/notice-the-first-attachment-under-ide.png)

### 12. Confirm the selected device

The attributes show IDE Primary Device 0 and a 20 GB VDI. Check these details before detaching anything.

![Confirm the selected device](images/confirm-the-selected-device.png)

### 13. Detach the new image

I used **Remove Attachment** on the 20 GB VDI. This disconnected it from IDE and left the image available for reuse.

![Detach the new image](images/detach-the-new-image.png)

### 14. Add a disk under SATA

Select SATA first, then choose Hard Disk from its attachment menu.

![Add a disk under SATA](images/add-a-disk-under-sata.png)

### 15. Select the intended image

Two images had the same 20 GB capacity. I selected `DATA LAB 2.vdi` by name, then clicked **Choose**.

![Select the intended image](images/select-the-intended-image.png)

### 16. Save the two-disk layout

Both VDIs now appear under SATA. Confirm with OK to apply the change.

![Save the two-disk layout](images/save-the-two-disk-layout.png)

### 17. Verify both port assignments

The summary now shows Ubuntu on SATA port 0 and the new 20 GB disk on SATA port 1. The optical drive remains on IDE.

![Verify both port assignments](images/verify-both-port-assignments.png)

## Identify the new device in Ubuntu

### 18. Boot the machine

Start the VM after verifying the disk order. VirtualBox begins loading the existing system.

![Boot the machine](images/boot-the-machine.png)

### 19. Sign in to Ubuntu Server

I signed in to the existing installation. The console identified Ubuntu 24.04.2 LTS and kernel `6.8.0-60-generic`.

![Sign in to Ubuntu Server](images/sign-in-to-ubuntu-server.png)

### 20. Open the administrator shell

I switched to `root`. In this shell `~` expands to `/root`, so `~/DiscoLab` will be under the administrator’s home directory.

```bash
sudo su
```

![Open the administrator shell](images/open-the-administrator-shell.png)

### 21. Compare sda and sdb

The 25G `sda` disk contains `/boot` and the volume mounted at `/`. The new 20G `sdb` has no partitions listed. **Check the device, size and mount points on your own VM before writing.** Device names can change.

```bash
lsblk
```

![Compare sda and sdb](images/compare-sda-and-sdb.png)

### 22. Open the empty disk in fdisk

I opened the whole test disk, `/dev/sdb`. The initial message says that changes remain in memory until I write the partition table.

```bash
fdisk /dev/sdb
```

![Open the empty disk in fdisk](images/open-the-empty-disk-in-fdisk.png)

## Partition the 20 GiB disk

### 23. Inspect the proposed disk label

This disk has no recognizable partition table. Here fdisk prepares a DOS partition table using MBR.

![Inspect the proposed disk label](images/inspect-the-proposed-disk-label.png)

### 24. Request a new partition

Enter `n` at the command prompt. The partition type menu offers primary and extended partitions.

![Request a new partition](images/request-a-new-partition.png)

### 25. Choose a primary partition

Enter `p` and accept partition number 1 with Enter. The new device will be `/dev/sdb1`.

![Choose a primary partition](images/choose-a-primary-partition.png)

### 26. Accept the first sector

Press Enter to use the default starting sector, 2048.

![Accept the first sector](images/accept-the-first-sector.png)

### 27. Correct the last-sector entry

I entered `w` at `Last sector` too early. The same question appeared again. I pressed Enter to accept the default last sector, `41943039`, leaving the write command for the main prompt.

![Correct the last-sector entry](images/correct-the-last-sector-entry.png)

### 28. Check the partition size

The new Linux partition spans 20 GiB. Verify this before committing the table.

![Check the partition size](images/check-the-partition-size.png)

### 29. Write the table

After checking the disk and size, I entered `w` at `Command (m for help)`. The response was `The partition table has been altered.`

![Write the table](images/write-the-table.png)

### 30. Wait for the kernel to reread the table

The terminal reports the table reread and disk synchronization before returning control.

![Wait for the kernel to reread the table](images/wait-for-the-kernel-to-reread-the-table.png)

## Create the ext4 filesystem

### 31. Format the new partition

**Formatting destroys existing data on the selected partition.** I formatted the new partition `/dev/sdb1` on the empty test disk. Check the final `1` before proceeding. The output includes the filesystem UUID.

```bash
mkfs.ext4 /dev/sdb1
```

![Format the new partition](images/partition-table-and-ext4-filesystem.png)

### 32. Locate backup superblocks

The formatter lists the blocks that hold backup copies of the ext4 superblock.

![Locate backup superblocks](images/locate-backup-superblocks.png)

### 33. Confirm that formatting completed

The group tables, inode tables, journal and filesystem metadata must finish writing. Each line here ends in `done`.

![Confirm that formatting completed](images/confirm-that-formatting-completed.png)

## Mount the partition and write a file

### 34. Create the mount point

Create `DiscoLab` under root's home directory. Use the same capitalization in each command.

```bash
mkdir ~/DiscoLab
```

![Create the mount point](images/create-the-mount-point.png)

### 35. Attach the filesystem

Specify the partition first and the existing directory second.

```bash
mount /dev/sdb1 ~/DiscoLab
```

![Attach the filesystem](images/attach-the-filesystem.png)

### 36. Enter the mounted directory

Change into the directory before creating the test file.

```bash
cd ~/DiscoLab
```

![Enter the mounted directory](images/enter-the-mounted-directory.png)

### 37. Create an empty test file

The prompt now shows `~/DiscoLab`. Create `volume-test.txt` there.

```bash
touch volume-test.txt
```

![Create an empty test file](images/a-file-written-to-the-mounted-volume.png)

### 38. Identify the file beside lost+found

The listing showed `volume-test.txt` and `lost+found`, the recovery directory created by ext4. I used those two names for the later comparison.

```bash
ls
```

![Identify the file beside lost+found](images/identify-the-file-beside-lost-found.png)

## Move the mount point and check persistence

### 39. Leave the mounted directory

After repeating `cd ~/DiscoLab`, I ran `cd ~` to leave the volume. This keeps the current directory of the shell from blocking the unmount.

```bash
cd ~/DiscoLab
cd ~
```

![Leave the mounted directory](images/leave-the-mounted-directory.png)

### 40. Find the typo in unmount

I tried `unmount ~/DiscoLab`. Ubuntu returned `Command 'unmount' not found` and suggested `umount`.

![Find the typo in unmount](images/find-the-typo-in-unmount.png)

### 41. Unmount with the corrected spelling

I used `umount` without the first `n`. The command returned to the shell without reporting an error.

```bash
umount ~/DiscoLab
```

![Unmount with the corrected spelling](images/the-correct-unmount-command.png)

### 42. Mount the partition at a second path

I mounted the same `/dev/sdb1` partition at `/mnt` without formatting again. Check that `/mnt` is free before using it.

```bash
mount /dev/sdb1 /mnt
```

![Mount the partition at a second path](images/mount-the-partition-at-a-second-path.png)

### 43. Verify the file after remounting

The listing at `/mnt` showed `volume-test.txt` and `lost+found` again. The test file survived the change of mount point. I checked its presence by name.

```bash
ls /mnt
```

![Verify the file after remounting](images/verify-the-file-after-remounting.png)

### 44. Review the recorded command order

The history shows the failed `unmount` and the corrected `umount`. Both mount commands target `/dev/sdb1`. The preceding `ls /mnt` output confirms the result.

```bash
history
```

![Review the recorded command order](images/review-the-recorded-command-order.png)

[Video](https://youtu.be/UOFuyTB9POw) · [Commands](commands.en.txt) · [Module 02](../README.md)

[APT repositories and package upgrades](../apt-repositories/README.md) · [Scheduled jobs with cron and at](../cron-and-at/README.md)
