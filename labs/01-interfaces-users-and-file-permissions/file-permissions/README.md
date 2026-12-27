<p align="right"><a href="README.es.md">Español</a></p>

# File permissions and home directories

#### 1. Owner and group permission bits

The session changes `~/materia/estudiante.txt` first with `chmod 700` and then with `chmod 070`. The first mode grants all permissions to the owner, the second to the group.

![Owner and group permission bits](images/owner-and-group-permission-bits.png)

#### 2. A missing tilde in the copy destination

Copying to `/materia2/` returns `Not a directory`. The repeat uses `cp ~/materia/estudiante.txt ~/materia2/`. The leading tilde changes the destination.

![A missing tilde in the copy destination](images/a-missing-tilde-in-the-copy-destination.png)

#### 3. The resolved home directory

`ls -ld ~materia2` fails. With the slash restored, `ls -ld ~/materia2` resolves to `/root/materia2`. The final listing verifies the directory itself, not its contents.

![The resolved home directory](images/the-resolved-home-directory.png)

[Video](https://youtu.be/j5EJpazgL2g) · [Commands](commands.en.txt)
