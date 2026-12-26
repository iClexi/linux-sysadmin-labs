const labs = [
  {
    id: "00",
    n: "COMANDOS-ESENCIALES",
    title: ["Ubuntu command reference", "Referencia de comandos de Ubuntu"],
    tags: "linux ubuntu command-line troubleshooting bash system-administration",
    case: [
      "An unfamiliar server is slow. Establish what is under pressure before restarting anything.",
      "Un servidor que no conoces responde lento. Averigua qué recurso está bajo presión antes de reiniciar nada.",
    ],
    note: [
      "A process can wait on storage while CPU usage looks low. Compare the same workload at two different times.",
      "Un proceso puede esperar al disco aunque el uso de CPU sea bajo. Compara la misma carga en dos momentos distintos.",
    ],
    tasks: [
      {
        title: ["System load", "Carga del sistema"],
        code: "uptime\nfree -h\nps -eo pid,comm,%cpu,%mem --sort=-%cpu | head",
        ex: [
          "Compare the three load averages with the CPU count from nproc. Record available memory and the busiest process.",
          "Compara los tres promedios de carga con la cantidad de CPU que indica nproc. Anota la memoria disponible y el proceso más activo.",
        ],
      },
      {
        title: ["Storage", "Almacenamiento"],
        code: "df -hT\ndf -i\nlsblk -f",
        ex: [
          "Identify both the filesystem and its free inodes. A directory full of tiny files can prevent new writes while bytes remain available.",
          "Identifica el sistema de archivos y los inodos libres. Muchos archivos pequeños pueden impedir nuevas escrituras aunque todavía queden bytes disponibles.",
        ],
      },
      {
        title: ["Connectivity", "Conectividad"],
        code: "ip -br addr\nip route\ngetent hosts localhost",
        ex: [
          "Distinguish a missing address from a missing route. Resolving localhost only checks the local name service path.",
          "Distingue una dirección ausente de una ruta ausente. Resolver localhost solo comprueba la resolución local.",
        ],
      },
      {
        title: ["Services and logs", "Servicios y registros"],
        code: "systemctl --failed\njournalctl -p err -b -n 20 --no-pager",
        ex: [
          "Pick the first error in the time window, then examine only the affected unit. Redact hostnames before sharing logs.",
          "Busca el primer error del intervalo y revisa la unidad que falló. Oculta los nombres internos antes de compartir registros.",
        ],
      },
    ],
    path: "00-ubuntu-command-reference",
  },
  {
    id: "01",
    n: "Laboratorio-1-Adrian-Alcantara",
    title: [
      "Interfaces, users and file permissions",
      "Interfaces, usuarios y permisos",
    ],
    tags: "linux ubuntu netplan permissions networking user-management",
    case: [
      "A new account can sign in but cannot read a shared file. Is the fault in the network, the account or a parent directory?",
      "Una cuenta nueva puede iniciar sesión, pero no leer un archivo compartido. ¿Falla la red, la cuenta o algún directorio superior?",
    ],
    note: [
      "A shell opened before a group change can retain the old membership. Compare a fresh login with the account database.",
      "Una sesión iniciada antes de cambiar un grupo puede conservar los permisos anteriores. Compara un inicio de sesión nuevo con la base de usuarios.",
    ],
    tasks: [
      {
        title: ["Network baseline", "Estado inicial de la red"],
        code: "ip -br link\nip -br addr\nip route show",
        ex: [
          "Identify the active adapter by name and state. Compare the assigned prefix with the subnet used by the default gateway.",
          "Localiza el adaptador activo por su nombre y estado. Compara el prefijo asignado con la subred de la puerta de enlace.",
        ],
      },
      {
        title: ["Persistent addressing", "Dirección persistente"],
        code: "netplan status --all\nip route get 192.0.2.1",
        ex: [
          "Check which interface and source address the kernel would use. In a disposable VM, compare the result before and after a reboot from its console.",
          "Revisa la interfaz y la dirección de origen que elegiría el núcleo. En una máquina de prueba, compara el resultado antes y después de reiniciar desde consola.",
        ],
      },
      {
        title: ["Local identities", "Identidades locales"],
        code: "whoami\nid\ngetent group sudo",
        ex: [
          "Compare the current user and effective groups against the expected role. Look for unnecessary membership as well as omissions.",
          "Compara el usuario y los grupos efectivos con el rol esperado. Revisa tanto los accesos innecesarios como los que faltan.",
        ],
      },
      {
        title: ["Directory traversal", "Acceso a directorios"],
        code: "namei -l /etc/hosts\nstat -c '%A %U:%G %n' /etc/hosts",
        ex: [
          "Read each directory in order. A user needs search permission on every directory in the path to reach the file.",
          "Revisa los directorios en orden. El usuario necesita permiso de búsqueda en cada directorio de la ruta para llegar al archivo.",
        ],
      },
    ],
    path: "01-interfaces-users-and-file-permissions",
  },
  {
    id: "02",
    n: "Laboratorio-2-Adrian-Alcantara",
    title: [
      "Packages, scheduled jobs and disks",
      "Paquetes, tareas programadas y discos",
    ],
    tags: "linux ubuntu cron apt storage ext4",
    case: [
      "A maintenance job works interactively but misses the mounted volume overnight. Check its program, schedule and destination independently.",
      "Una tarea manual funciona, pero de madrugada no encuentra el volumen montado. Revisa por separado el programa, el horario y el destino.",
    ],
    note: [
      "A scheduled job may write to the directory underneath a missing mount. Verify the source device before trusting a successful exit status.",
      "Una tarea puede escribir en el directorio local si falta el montaje. Verifica el dispositivo de origen antes de confiar en un código de salida correcto.",
    ],
    tasks: [
      {
        title: ["Package state", "Estado de paquetes"],
        code: "apt-cache policy cron at\ndpkg-query -W cron at",
        ex: [
          "Compare the installed and candidate versions. If at is absent, distinguish a missing package from a stopped service.",
          "Compara la versión instalada y la candidata. Si falta at, distingue entre un paquete ausente y un servicio detenido.",
        ],
      },
      {
        title: ["Cron and at", "Cron y at"],
        code: "timedatectl status\nsystemctl is-active cron\ncrontab -l\natq",
        ex: [
          "Check system time, user and absolute program paths. An empty at queue can be normal after the one-time job runs.",
          "Comprueba la hora, el usuario y las rutas absolutas. Es normal que la cola de at quede vacía al terminar una tarea puntual.",
        ],
      },
      {
        title: ["Mount verification", "Verificación de montajes"],
        code: "lsblk -o NAME,SIZE,FSTYPE,UUID,MOUNTPOINTS\nfindmnt -T /mnt\ndf -hT /mnt",
        ex: [
          "Match the UUID of a spare virtual disk to the mounted device. A result pointing at the root volume means /mnt may be just a directory.",
          "Compara el UUID de un disco virtual de prueba con el dispositivo montado. Si aparece la raíz, es posible que /mnt sea solo un directorio.",
        ],
      },
    ],
    path: "02-packages-scheduled-jobs-and-disks",
  },
  {
    id: "03",
    n: "Laboratorio-3-Adrian-Alcantara",
    title: [
      "Boot settings, shell scripts and SSH",
      "Arranque, scripts de Bash y SSH",
    ],
    tags: "linux bash ssh grub ubuntu shell-scripting",
    case: [
      "Recover access to a test VM without confusing a boot problem with a shell or SSH problem.",
      "Recupera el acceso a una máquina de prueba diferenciando el arranque, la ejecución de Bash y el servicio SSH.",
    ],
    note: [
      "Keep the VM console available. An SSH session that stayed open does not prove that a new session will succeed.",
      "Mantén disponible la consola de la máquina. Una sesión de SSH abierta no demuestra que puedas iniciar otra.",
    ],
    tasks: [
      {
        title: ["GRUB defaults", "Valores de GRUB"],
        code: "grep '^GRUB_' /etc/default/grub\ncat /proc/cmdline",
        ex: [
          "Compare the requested kernel options with the current boot. Keep a copy of the previous configuration before testing a menu change.",
          "Compara las opciones solicitadas con las del arranque actual. Conserva una copia de la configuración anterior antes de probar el menú.",
        ],
      },
      {
        title: ["Shell syntax", "Sintaxis de Bash"],
        code: "printf '%s\\\\n' 'echo \"Lab ready\"' | bash -n\necho \"$?\"",
        ex: [
          "A zero result here means Bash parsed the input. It says nothing about runtime permissions, environment variables or missing programs.",
          "Un cero indica que Bash entendió la sintaxis. Todavía quedan por comprobar los permisos, las variables de entorno y los programas necesarios.",
        ],
      },
      {
        title: ["SSH service", "Servicio SSH"],
        code: "systemctl is-active ssh\nsudo sshd -t\nss -ltn",
        ex: [
          "Check the syntax before any reload. Compare the configured listening port with the actual socket, then test a separate session from an approved client.",
          "Revisa la sintaxis antes de recargar. Compara el puerto configurado con el socket y prueba una segunda sesión desde un cliente autorizado.",
        ],
      },
    ],
    path: "03-boot-settings-shell-scripts-and-ssh",
  },
  {
    id: "04",
    n: "Laboratorio-4-Adrian-Alcantara",
    title: [
      "Web, mail and print services",
      "Servicios web, correo e impresión",
    ],
    tags: "linux ubuntu apache postfix cups system-administration",
    case: [
      "An active service can still answer the wrong website, queue a message forever or reject a print job. Check the result a client sees.",
      "Un servicio activo puede mostrar otro sitio, dejar el correo en cola o rechazar un trabajo de impresión. Comprueba el resultado que recibe el cliente.",
    ],
    note: [
      "Treat relay credentials as secrets. Keep print administration inside the lab and inspect queue metadata locally.",
      "Protege las credenciales del relay. Limita la administración de impresión al laboratorio y revisa las colas de forma local.",
    ],
    tasks: [
      {
        title: ["Apache virtual hosts", "Sitios virtuales de Apache"],
        code: "apache2ctl configtest\napache2ctl -S\ncurl -I http://127.0.0.1/",
        ex: [
          "Compare the default host with the name configured for the lab. Repeat the request with the intended Host header if the wrong site responds.",
          "Compara el sitio predeterminado con el nombre configurado. Si responde la página equivocada, repite la solicitud con el encabezado Host correspondiente.",
        ],
      },
      {
        title: ["Postfix relay", "Relay de Postfix"],
        code: "postconf -h relayhost\nsystemctl is-active postfix\npostqueue -p",
        ex: [
          "Check the chosen relay, then distinguish a queued test message from confirmed delivery. Keep recipient addresses out of screenshots.",
          "Revisa el relay elegido y distingue un mensaje en cola de una entrega confirmada. Evita mostrar destinatarios en capturas.",
        ],
      },
      {
        title: ["CUPS PDF printer", "Impresora PDF de CUPS"],
        code: "systemctl is-active cups\nlpstat -t\nlpstat -W completed -o",
        ex: [
          "Find the default printer, submit a synthetic page from the lab client and compare the job identifier with the resulting PDF.",
          "Identifica la impresora predeterminada, envía una página de prueba desde el cliente y compara el identificador del trabajo con el PDF resultante.",
        ],
      },
    ],
    path: "04-web-mail-and-print-services",
  },
  {
    id: "05",
    n: "Laboratorio-5-Adrian-Alcantara",
    title: [
      "File replication and HTTP failover",
      "Réplica de archivos y continuidad HTTP",
    ],
    tags: "linux high-availability rsync keepalived apache heartbeat",
    case: [
      "Two web nodes serve one address. Find out whether both respond with the same content and whether only one node holds the virtual address.",
      "Dos nodos web comparten una dirección. Comprueba si entregan el mismo contenido y si solo uno conserva la dirección virtual.",
    ],
    note: [
      "A virtual address can move while the content stays stale. Capture both the address owner and the page returned to the client.",
      "La dirección virtual puede cambiar de nodo sin que el contenido se actualice. Registra el propietario de la dirección y la página que recibe el cliente.",
    ],
    tasks: [
      {
        title: ["Rsync preview", "Vista previa de rsync"],
        code: "rsync -ani ./source/ ./replica/",
        ex: [
          "Use two disposable directories with a single test file. Read the proposed changes, paying attention to the trailing slash. The dry run leaves the destination untouched.",
          "Usa dos directorios de prueba y un archivo. Revisa los cambios previstos y la barra final. La simulación deja intacto el destino.",
        ],
      },
      {
        title: ["Heartbeat membership", "Miembros de Heartbeat"],
        code: "systemctl status heartbeat --no-pager\njournalctl -u heartbeat -n 12 --no-pager",
        ex: [
          "Compare the peer names on both hosts. Record any disagreement in membership before testing failover.",
          "Compara los nombres de los nodos en ambos equipos. Registra cualquier diferencia antes de probar la conmutación.",
        ],
      },
      {
        title: ["Keepalived and Apache", "Keepalived y Apache"],
        code: "systemctl is-active keepalived apache2\nip -br addr\ncurl -fsS http://127.0.0.1/ | sha256sum",
        ex: [
          "Inspect both servers. Check for one virtual address owner and compare the two static page digests after confirming successful HTTP responses.",
          "Revisa ambos servidores. Comprueba que solo uno tenga la IP virtual y compara las huellas de la página estática tras confirmar que ambas respuestas HTTP fueron correctas.",
        ],
      },
    ],
    path: "05-file-replication-and-http-failover",
  },
  {
    id: "06",
    n: "Laboratorio-6-Adrian-Alcantara",
    title: [
      "File protection and access controls",
      "Protección de archivos y controles de acceso",
    ],
    tags: "linux gnupg ufw snort pam ssh",
    case: [
      "Which control protects a file, which controls a connection and which records what happened? Verify one layer at a time.",
      "¿Qué control protege un archivo, cuál controla una conexión y cuál registra lo ocurrido? Comprueba cada capa por separado.",
    ],
    note: [
      "Keep a recovery console and test account available before changing authentication. Do not put recovery codes in the evidence folder.",
      "Ten una consola de recuperación y una cuenta de prueba antes de cambiar la autenticación. Nunca incluyas códigos de recuperación entre las evidencias.",
    ],
    tasks: [
      {
        title: ["GnuPG round trip", "Comprobación con GnuPG"],
        code: "gpg --version\ncmp original.txt restored.txt",
        ex: [
          "In the exercise, protect a synthetic text file with GnuPG and restore it using your own passphrase. Compare the two files byte for byte. A successful cmp is silent.",
          "En la práctica, protege un texto de prueba con GnuPG y recupéralo con tu propia frase de paso. Compara los archivos byte por byte. Si son idénticos, cmp no imprime nada.",
        ],
      },
      {
        title: ["Local filtering", "Filtrado local"],
        code: "sudo ufw status verbose\nsudo iptables -S\nss -ltn",
        ex: [
          "Compare allowed services with actual listeners. Account for the firewall backend before interpreting two listings as independent rulesets.",
          "Compara los servicios permitidos con los puertos en escucha. Identifica el motor del cortafuegos antes de interpretar los dos listados como reglas independientes.",
        ],
      },
      {
        title: ["Snort visibility", "Visibilidad con Snort"],
        code: "snort -V\nsystemctl status snort --no-pager",
        ex: [
          "Match the sensor version to the configuration in your lab. Use an approved sample capture and compare the event time with the sensor log.",
          "Comprueba que la versión corresponda con la configuración. Usa una captura de muestra autorizada y compara la hora del evento con el registro del sensor.",
        ],
      },
      {
        title: ["SSH and PAM", "SSH y PAM"],
        code: "sudo sshd -t\nsudo sshd -T | grep -E '^(usepam|kbdinteractiveauthentication|authenticationmethods) '",
        ex: [
          "Check the effective settings for the test user, including any Match blocks. Verify a fresh login and a rejected second factor with that account.",
          "Revisa la configuración efectiva de la cuenta de prueba, incluidos los bloques Match. Verifica un acceso nuevo y el rechazo de un segundo factor incorrecto.",
        ],
      },
    ],
    path: "06-file-protection-and-access-controls",
  },
  {
    id: "07",
    n: "Laboratorio-7-Adrian-Alcantara",
    title: [
      "NFS, Samba and directory services",
      "NFS, Samba y servicios de directorio",
    ],
    tags: "linux nfs samba active-directory windows dns",
    case: [
      "The same share works on Linux but a Windows client cannot join the domain. Start with identity and name resolution before changing file permissions.",
      "Un recurso funciona en Linux, pero el cliente Windows no entra al dominio. Revisa primero la identidad y los nombres antes de cambiar permisos.",
    ],
    note: [
      "Collect the client and server clocks. DNS and time drift can break sign-in even when a shared folder is reachable.",
      "Anota la hora del cliente y del servidor. El DNS o un desfase del reloj pueden impedir el inicio de sesión aunque la carpeta sea accesible.",
    ],
    tasks: [
      {
        title: ["NFS exports", "Recursos NFS"],
        code: "sudo exportfs -v\nfindmnt -t nfs,nfs4",
        ex: [
          "Compare the server export with the mount on the client. Use a lab file to check its numeric owner on both sides.",
          "Compara la exportación del servidor con el montaje del cliente. Comprueba el propietario numérico de un archivo de prueba en ambos equipos.",
        ],
      },
      {
        title: ["Windows file sharing", "Archivos compartidos con Windows"],
        code: "testparm -s\nsystemctl is-active smbd",
        ex: [
          "Check the share path and authorized group against the underlying directory. Verify read and write separately from a Windows test profile.",
          "Compara la ruta y el grupo del recurso con el directorio real. Verifica por separado lectura y escritura desde un perfil Windows de prueba.",
        ],
      },
      {
        title: ["Samba domain controller", "Controlador de dominio Samba"],
        code: "hostname -f\ntimedatectl status\nsudo samba-tool domain info 127.0.0.1",
        ex: [
          "Run this on the domain controller. Check that Windows uses the lab DNS server, then compare the reported domain and site with the planned join target.",
          "Ejecuta esto en el controlador. Verifica que Windows use el DNS del laboratorio y compara el dominio y el sitio detectados con los previstos.",
        ],
      },
    ],
    path: "07-nfs-samba-and-directory-services",
  },
  {
    id: "08",
    n: "Laboratorio-8-Adrian-Alcantara",
    title: [
      "Containers and persistent WordPress",
      "Contenedores y persistencia en WordPress",
    ],
    tags: "linux docker docker-compose portainer wordpress nginx",
    case: [
      "A blog survives a container restart. Will it survive recreation? Trace the web files and the database to separate persistent volumes.",
      "Un blog sobrevive al reinicio de un contenedor. ¿Sobrevivirá a su recreación? Ubica los archivos web y la base de datos en volúmenes persistentes separados.",
    ],
    note: [
      "Capture the volume names and take a backup before any recreation. Keep the management console on an isolated network.",
      "Anota los nombres de los volúmenes y crea una copia antes de recrear nada. Mantén la consola de administración en una red aislada.",
    ],
    tasks: [
      {
        title: ["Docker Engine", "Motor de Docker"],
        code: "docker version\ndocker info --format '{{.ServerVersion}}'\ndocker ps",
        ex: [
          "Distinguish a working command-line client from a reachable engine. Record the version returned by the server.",
          "Distingue un cliente de línea de comandos instalado de un motor accesible. Anota la versión devuelta por el servidor.",
        ],
      },
      {
        title: ["Portainer and Nginx", "Portainer y Nginx"],
        code: "docker ps --format 'table {{.Names}}\\t{{.Ports}}'\nsudo nginx -t",
        ex: [
          "Match the configured upstream with the port published by the container. Check that the admin endpoint is restricted to trusted clients.",
          "Compara el destino del proxy con el puerto publicado por el contenedor. Comprueba que solo los clientes autorizados alcancen la consola.",
        ],
      },
      {
        title: ["WordPress with Compose", "WordPress con Compose"],
        code: "docker compose config --services\ndocker compose ps\ndocker volume ls",
        ex: [
          "From the Compose directory, identify the app and database services. Confirm a test post and its media are still present after a controlled restart.",
          "Desde el directorio de Compose identifica la aplicación y la base de datos. Tras un reinicio controlado verifica una entrada de prueba y sus archivos.",
        ],
      },
    ],
    path: "08-containers-and-persistent-wordpress",
  },
  {
    id: "09",
    n: "Laboratorio-9-Adrian-Alcantara",
    title: [
      "Infrastructure as code and mixed fleets",
      "Infraestructura como código y equipos mixtos",
    ],
    tags: "linux ansible terraform webmin digitalocean windows devops",
    case: [
      "Compare managing one host interactively with applying a repeatable change to a Windows and Linux inventory. Preview scope before any write.",
      "Compara administrar un equipo de forma interactiva con repetir un cambio en Windows y Linux. Revisa el alcance antes de escribir.",
    ],
    note: [
      "Keep Terraform state, plans, vault credentials and inventory secrets outside Git. Review cloud costs before creating a VM.",
      "Mantén fuera de Git el estado de Terraform, los planes y las credenciales. Revisa los costos antes de crear una máquina virtual en la nube.",
    ],
    tasks: [
      {
        title: ["Webmin service", "Servicio Webmin"],
        code: "systemctl is-active webmin\nsystemctl status webmin --no-pager",
        ex: [
          "Read its status from the host first. Compare the interface binding with the management network used by the lab.",
          "Consulta primero el estado desde el servidor. Compara la interfaz de escucha con la red de administración del laboratorio.",
        ],
      },
      {
        title: ["Terraform on DigitalOcean", "Terraform en DigitalOcean"],
        code: "terraform fmt -check\nterraform validate",
        ex: [
          "Use an initialized copy of the exercise. Compare the declared region, image and size with the intended droplet. Static validation creates no VM.",
          "Usa una copia inicializada de la práctica. Compara la región, la imagen y el tamaño con la instancia prevista. La validación estática no crea una máquina.",
        ],
      },
      {
        title: ["Ansible inventory", "Inventario de Ansible"],
        code: "ansible --version\nansible-inventory -i inventory --graph",
        ex: [
          "Check group membership without printing host variables. Separate Windows and Linux targets before selecting a module.",
          "Comprueba los grupos sin imprimir variables de los equipos. Separa los destinos Windows y Linux antes de elegir el módulo.",
        ],
      },
      {
        title: ["Single checks", "Comprobaciones puntuales"],
        code: "ansible linux -i inventory --list-hosts\nansible windows -i inventory --list-hosts",
        ex: [
          "Adapt the group names to the lab inventory. Confirm the intended machines and choose the correct connection plugin for each group.",
          "Adapta los grupos al inventario de la práctica. Confirma los equipos y elige el complemento de conexión correspondiente a cada grupo.",
        ],
      },
      {
        title: ["Repeatable playbooks", "Playbooks repetibles"],
        code: "ansible-playbook -i inventory site.yml --syntax-check\nansible-playbook -i inventory site.yml --list-tasks",
        ex: [
          "Replace site.yml with the lab playbook. Review task order and module support for check mode. Compare changes on a second controlled run.",
          "Sustituye site.yml por el playbook del laboratorio. Comprueba el orden y la compatibilidad con el modo de verificación. Compara los cambios de una segunda ejecución controlada.",
        ],
      },
    ],
    path: "09-infrastructure-as-code-and-mixed-fleets",
  },
  {
    id: "10",
    n: "Laboratorio-10-Adrian-Alcantara",
    title: ["Issabel on Rocky Linux", "Issabel en Rocky Linux"],
    tags: "linux rocky-linux issabel asterisk voip sip",
    case: [
      "Both extensions ring, but one side is silent. Separate SIP registration and signaling from the RTP audio path.",
      "Ambas extensiones timbran, pero en una no se escucha nada. Separa el registro y la señalización SIP de la ruta de audio RTP.",
    ],
    note: [
      "Use two lab extensions without external dialing. Keep recordings and real phone numbers out of the report.",
      "Usa dos extensiones de laboratorio sin salida a la red telefónica. Evita grabaciones y números reales en el informe.",
    ],
    tasks: [
      {
        title: ["PBX and softphones", "Central y clientes de telefonía"],
        code: "cat /etc/os-release\nsystemctl is-active asterisk\nsudo asterisk -rx 'core show channels'",
        ex: [
          "Register two softphones on the private PBX. Call in both directions and note ringing, answer, audio on each side and clean hangup. Compare active channels during and after the call.",
          "Registra dos clientes en la central privada. Llama en ambos sentidos y anota timbrado, respuesta, audio en cada lado y cierre. Compara los canales activos durante y después de la llamada.",
        ],
      },
    ],
    path: "10-issabel-on-rocky-linux",
  },
];
