<p align="right"><a href="README.es.md">Español</a></p>

# IP telephony with Issabel

The Issabel 5 configuration on Rocky Linux pairs SIP extensions `2221` and `2220`. SIP signaling uses UDP port `5060`. RTP carries the call audio over UDP ports `10000–20000`. The Asterisk console opens with `asterisk -rvvvvv`. The peer list is available through `sip show peers` for chan_sip or `pjsip show endpoints` for PJSIP. A call between the extensions tests routing. The echo service at `*43` checks audio in both directions.

[Configuration and commands](issabel/commands.en.txt)
