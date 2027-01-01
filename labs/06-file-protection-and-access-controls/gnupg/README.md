<p align="right"><a href="README.es.md">Español</a></p>

# File encryption with GnuPG

I used a test file. `lab01` replaces the local recipient identifier in the command below.

## 1. Install the GnuPG tools

Run `sudo apt install gnupg2 -y`. APT selects the package and reaches `Setting up gnupg2`. The next check concerns the recipient key in the current account's keyring.

![Install the GnuPG tools](images/install-gnupg-tools.png)

## 2. Recipient missing from the keyring

The initial `gpg -e -r lab01 secreto.txt` attempt ends with `No public key`. GnuPG cannot select a recipient from that identifier in the local keyring.

![Recipient missing from the keyring](images/recipient-missing-from-the-keyring.png)

## 3. The output option in GnuPG

The terminal first rejects `pgp`. Then `gpg` rejects `-0`, the digit zero. The command that specifies an output file uses a lowercase letter o, `gpg -o secretodes.txt -d secreto.txt.gpg`.

![The output option in GnuPG](images/the-output-option-in-gnupg.png)

## 4. The recovered test file

`ls` shows the input, its encrypted copy and `secretodes.txt`. Running `cat secretodes.txt` displays the recovered test message.

![The recovered test file](images/the-recovered-test-file.png)

[Video](https://youtu.be/L_KQGVYKEIA) · [Notes and commands](commands.en.txt)

[File protection and access controls](../README.md) · [Collection](../../../README.md#file-protection-and-access-controls)
