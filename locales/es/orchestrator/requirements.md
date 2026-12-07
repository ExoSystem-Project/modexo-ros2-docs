# Requisitos y contenedores { #requirements-containers }

Los requisitos corresponden al **paquete de código fuente para Linux del
4 de diciembre de 2026**. Los comandos y valores se refieren a su
`compose.yaml` independiente y a `scripts/manage.sh`. Otros paquetes ModExo
pueden utilizar distintos puertos y procesos.

## Equipo Linux { #linux-host }

| Requisito | Qué comprobar |
| --- | --- |
| Linux y arquitectura | La referencia inicial es Ubuntu 22.04 o 24.04 en x86-64. La imagen base ofrece ARM64, para el que aún no hay pruebas de aceptación de este paquete. Otras distribuciones requieren verificación local. |
| Docker Engine y Compose v2 | `docker info` debe conectar con el daemon. `docker compose version` debe indicar Compose v2. No se ha establecido una versión mínima de Docker Engine para este paquete. |
| Buildx y BuildKit | `docker buildx version` debe funcionar. El espacio de trabajo se compila al construir la imagen. |
| Bash, Python 3.10+, unzip y coreutils | Los scripts del equipo usan Bash y la biblioteca estándar de Python. El paquete utiliza ZIP y comprobación SHA-256. |
| Usuario y almacenamiento | Configure el paquete con el usuario normal. Los directorios deben pertenecer a su UID/GID y permitir escritura, bloqueo de archivos y cambio atómico de nombre. Reserve espacio para capas, caché de compilación, bags y archivos temporales de exportación. |
| Red para la construcción | La primera construcción descarga la base y resuelve paquetes desde Docker Hub, los repositorios APT de Ubuntu y ROS, y PyPI. |

ROS 2, el compilador y las dependencias de Python se encuentran dentro del
contenedor. El servicio funciona sin interfaz gráfica. Para esta versión no
hay mediciones de CPU, RAM y espacio mínimos.
[Instalación de Docker Engine](https://docs.docker.com/engine/install/)

## Atributos del contenedor { #container-attributes }

| Atributo | Configuración del paquete |
| --- | --- |
| Proyecto Compose y servicio | `modexo_orchestrator_handover` / `orchestrator` |
| Imagen base | `docker.io/library/ros:jazzy-ros-base-noble` |
| Digest del índice OCI | `sha256:c7f97b40c5f31c00622bad14535a1fda6cc4d650f3c4c1b21e898cb68e68f75c` |
| Distribución y plataforma | ROS 2 Jazzy en Ubuntu 24.04 Noble. El índice contiene `linux/amd64` y `linux/arm64/v8`. La arquitectura del equipo determina la variante. |
| Imagen de la aplicación | Etiqueta local `modexo-orchestrator:handover-<revision>-<manifest>` con identificadores de 12 caracteres. El arranque usa `pull_policy: never`. Las etiquetas guardan el SHA completo de la revisión y el SHA-256 del manifiesto. |
| Compilación y overlay | `colcon build --merge-install`, con objetivos de prueba desactivados para la compilación de la aplicación. Durante el arranque se cargan `/opt/ros/jazzy/setup.bash` y `/opt/eduexo_ws/install/setup.bash` precompilado. |
| Punto de entrada y usuario | `/opt/handover/scripts/container_entrypoint.sh` selecciona el perfil y ejecuta `runtime_session.sh`. La imagen usa el UID/GID configurado del equipo. |
| Red | `network_mode: host` sin asignaciones de puertos en Compose. `ROS_AUTOMATIC_DISCOVERY_RANGE=LOCALHOST`. El paquete carece de perfil RMW personalizado y de configuración de seguridad DDS. |
| Ciclo de vida | `init: true`, señal de parada `SIGINT`, margen de 30 s y `restart: "no"`. El script comprueba la grabación antes de detener o sustituir un contenedor de adquisición. |
| Comprobación de salud | Consulta la disponibilidad de `/eduexo/recording/library`. Intervalo 15 s, timeout 10 s, periodo inicial 30 s y cuatro intentos. Para los sensores, use la [verificación de adquisición completa](operation.md#hardware-idle-acquisition). |

### Dependencias de la imagen { #image-dependencies }

- **Compilación y herramientas** — `build-essential`, `cmake`, `python3-colcon-common-extensions`,
  `python3-pytest`, `python3-venv`, `openssl` y `ca-certificates`.
- **Lanzamiento y tipos ROS** — `ros-jazzy-launch-ros`, `ros-jazzy-rosidl-default-generators`,
  `ros-jazzy-rosidl-default-runtime`, `ros-jazzy-diagnostic-msgs` y `ros-jazzy-sensor-msgs`.
- **Grabación y WebSocket** — `ros-jazzy-rosbag2`, `ros-jazzy-rosbag2-py`,
  `ros-jazzy-rosbag2-storage-sqlite3` y `ros-jazzy-rosbridge-server`.
- **Entorno auxiliar Python 3.12** — `zeroconf==0.154.0`, `ifaddr==0.2.0`,
  `tornado==6.5.10` y `websocket-client==1.9.2`. El último se usa en pruebas
  de transporte aisladas. El entorno puede acceder a los paquetes ROS en Python.

El índice base y las versiones de dependencias directas de Python son fijos.
Las versiones APT y las dependencias transitivas de Python se resuelven al
construir. Ejecute `bash scripts/manage.sh versions` tras la compilación para
registrar la imagen, la arquitectura, las herramientas Docker y los paquetes
APT, Python y ROS instalados.

## Perfiles de ejecución { #runtime-profiles }

| Perfil | Adquisición y espacio de nombres | Dominio ROS | ROS-TCP en bucle local |
| --- | --- | --- | --- |
| `udp_mock` | Simulador UDP local, `/eduexo_mock`. Solicita encoder y fuerza con `Send=3`. | 44 | `127.0.0.1:10011` |
| `replay` | Reproduce `TestData.txt` a 1× hasta el final del archivo, `/eduexo_replay`. | 42 | `127.0.0.1:10000` |
| `hardware` | Dispositivo configurado, `/eduexo`. Empieza en Idle y solicita los seis grupos según `full-acquisition-v1`. | 42 | `127.0.0.1:10000` |
| `library` | Exportador, biblioteca de grabaciones y ROS-TCP. La adquisición y el grabador en directo quedan inactivos. | 42 | `127.0.0.1:10000` |

Valores predeterminados escritos por `configure.py`. Al cambiar de perfil en un
`.env` existente, revise también el dominio y el puerto TCP. Algunos tópicos
y servicios tienen nombres absolutos compartidos. Use el dominio junto con
el espacio de nombres para aislar sesiones simultáneas.

| Transporte | Dirección o puerto | Perfiles |
| --- | --- | --- |
| UDP del EXO | El equipo recibe en UDP `2020`. El dispositivo recibe en UDP `2390` en el IPv4 configurado. | Hardware |
| UDP del mock | Bucle local. Equipo `20211`, simulador `23911`. | Mock UDP |
| ROS-TCP | Bucle local, en el puerto de la tabla de perfiles. | Los cuatro |
| WebSocket de rosbridge | `ws://127.0.0.1:9091` de forma predeterminada. | Hardware y mock UDP |
| HTTPS del operador | `https://127.0.0.1:9444` de forma predeterminada. Se puede fijar una dirección LAN explícita. | Hardware y mock UDP, con funciones según perfil |
| Descubrimiento ROS | Localhost en el dominio ROS elegido. | Los cuatro |

## Configuración y datos persistentes { #configuration-and-persistent-data }

El script de gestión lee el `.env` de la extracción y elimina las variables
`MODEXO_*` heredadas de su proceso. Compose pasa los valores al contenedor.
Los argumentos de lanzamiento y YAML configuran los parámetros de los nodos.
Compruebe el resultado con `bash scripts/manage.sh config`.

| Ajuste del equipo | Finalidad |
| --- | --- |
| `MODEXO_MODE`, `MODEXO_ROS_DOMAIN_ID`, `MODEXO_TCP_PORT` | Perfil, descubrimiento ROS y conexión del cliente. |
| `MODEXO_MOCK_REMOTE_PORT`, `MODEXO_MOCK_LOCAL_PORT` | Puertos del simulador UDP y de recepción del equipo. |
| `MODEXO_REMOTE_IP`, `MODEXO_WIRE_PROFILE` | Dispositivo físico y protocolo `legacy` o `eduexo_json_6g_v1`. |
| `MODEXO_FIRMWARE_COMPATIBLE`, `MODEXO_LOCAL_STOP_VERIFIED` | Requisitos del hardware tipado. Ambos empiezan como `false`. |
| `MODEXO_GATEWAY_ADDRESS`, `MODEXO_GATEWAY_PORT`, `MODEXO_ROSBRIDGE_PORT` | Dirección y puerto de la pasarela y puerto de bucle local de rosbridge. |
| `MODEXO_IMAGE`, `MODEXO_SOURCE_REVISION`, `MODEXO_PACKAGE_SHA256`, `MODEXO_PLATFORM` | Identidad de la imagen, procedencia del código y del paquete y arquitectura de destino. |
| `MODEXO_DATA_ROOT`, `MODEXO_UID`, `MODEXO_GID` | Directorio privado del equipo, usuario y grupo. |

El directorio predeterminado es `~/.local/share/modexo/orchestrator_handover_20261204`.
Los directorios de origen de los bind mounts deben existir antes de arrancar.

| Subdirectorio de `MODEXO_DATA_ROOT` | Destino en el contenedor | Contenido |
| --- | --- | --- |
| `identity` | `/config/network` | Identidad local de la pasarela y registros de confianza de clientes emparejados. |
| `control` | `/control-config` | Límites de referencia, catálogo de dispositivos e historial de secuencias de órdenes tipadas. |
| `recordings` | `/recordings` | Bags de sesiones, manifiestos, biblioteca y exportaciones. |

Los tres directorios se conservan al reemplazar el contenedor. Presérvelos
al actualizar y finalice REC antes de copiar o respaldar la sesión actual.
Use raíces de datos separadas para pruebas aisladas. Las claves, la
configuración de dispositivos y las capturas reales son datos privados.
