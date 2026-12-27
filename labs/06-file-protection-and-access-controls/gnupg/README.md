<p align="right"><a href="README.es.md">Español</a></p>

# File encryption with GnuPG

#### 1. Recipient missing from the keyring

The initial `gpg -e -r michael20250845 secreto.txt` attempt ends with `No public key`. GnuPG cannot select a recipient from that identifier in the local keyring.

![Recipient missing from the keyring](images/recipient-missing-from-the-keyring.png)

#### 2. The output option in GnuPG

The terminal first rejects `pgp`. Then `gpg` rejects `-0`, the digit zero. The command that specifies an output file uses a lowercase letter o, `gpg -o secretodes.txt -d secreto.txt.gpg`.

![The output option in GnuPG](images/the-output-option-in-gnupg.png)

#### 3. The recovered test file

`ls` shows the input, its encrypted copy and `secretodes.txt`. Running `cat secretodes.txt` displays the recovered test message.

![The recovered test file](images/the-recovered-test-file.png)

[Video](https://youtu.be/L_KQGVYKEIA) · [Commands](commands.en.txt)
