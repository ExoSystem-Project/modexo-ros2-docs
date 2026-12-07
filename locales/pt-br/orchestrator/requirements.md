# Requisitos e contêineres { #requirements-containers }

Os requisitos se aplicam ao **pacote de código-fonte para Linux de 4 de
dezembro de 2026**. Os comandos e padrões são os do `compose.yaml` e do
`scripts/manage.sh` desse pacote. Outros pacotes ModExo podem usar portas e
processos diferentes.

## Host Linux { #linux-host }

| Requisito | Como verificar |
| --- | --- |
| Linux e arquitetura | A referência inicial é Ubuntu 22.04 ou 24.04 em x86-64. A imagem base tem uma variante ARM64, ainda sem resultado de aceitação para este pacote. Outras distribuições exigem verificação local. |
| Docker Engine e Compose v2 | `docker info` deve acessar o daemon. `docker compose version` deve indicar Compose v2. Ainda não foi estabelecida uma versão mínima do Docker Engine para o pacote. |
| Buildx e BuildKit | `docker buildx version` deve funcionar. O workspace é compilado durante a construção da imagem. |
| Bash, Python 3.10+, unzip e coreutils | Os scripts do host usam Bash e a biblioteca padrão do Python. O pacote usa ZIP e verificação SHA-256. |
| Usuário e armazenamento | Configure com o usuário comum. Os diretórios de dados devem pertencer ao UID/GID dele e permitir gravação, bloqueio de arquivos e renomeação atômica. Reserve espaço para camadas, cache de compilação, bags e arquivos temporários de exportação. |
| Rede para a construção | Na primeira construção, a imagem base e as dependências vêm de Docker Hub, repositórios APT do Ubuntu e do ROS, e PyPI. |

ROS 2, compilador e dependências Python de execução ficam no contêiner.
O Orchestrator funciona sem interface gráfica. Não há medições de requisitos
mínimos de CPU, RAM e disco para esta versão.
[Instalação do Docker Engine](https://docs.docker.com/engine/install/)

## Atributos do contêiner { #container-attributes }

| Atributo | Configuração do pacote |
| --- | --- |
| Projeto Compose e serviço | `modexo_orchestrator_handover` / `orchestrator` |
| Imagem base | `docker.io/library/ros:jazzy-ros-base-noble` |
| Digest do índice OCI | `sha256:c7f97b40c5f31c00622bad14535a1fda6cc4d650f3c4c1b21e898cb68e68f75c` |
| Distribuição e plataforma | ROS 2 Jazzy no Ubuntu 24.04 Noble. O índice contém `linux/amd64` e `linux/arm64/v8`. A arquitetura do host determina a variante. |
| Imagem da aplicação | Tag local `modexo-orchestrator:handover-<revision>-<manifest>` com identificadores de 12 caracteres. A inicialização usa `pull_policy: never`. Os rótulos da imagem guardam o SHA completo da revisão e o SHA-256 do manifesto. |
| Compilação e overlay | `colcon build --merge-install`, com alvos de teste desativados na construção da aplicação. No início, carrega `/opt/ros/jazzy/setup.bash` e `/opt/eduexo_ws/install/setup.bash` pré-compilado. |
| Ponto de entrada e usuário | `/opt/handover/scripts/container_entrypoint.sh` seleciona o perfil e passa a execução a `runtime_session.sh`. A imagem roda com o UID/GID configurado do host. |
| Rede | `network_mode: host`, sem mapeamento de portas no Compose. `ROS_AUTOMATIC_DISCOVERY_RANGE=LOCALHOST`. O pacote não define um perfil RMW próprio nem configuração de segurança DDS. |
| Ciclo de vida | `init: true`, sinal `SIGINT`, tolerância de 30 s e `restart: "no"`. O script de gerenciamento verifica a REC antes de parar ou substituir um contêiner de aquisição. |
| Healthcheck | Verifica se `/eduexo/recording/library` está acessível. Intervalo de 15 s, timeout de 10 s, período inicial de 30 s e quatro tentativas. Para verificar os sensores, use a [aquisição completa](operation.md#hardware-idle-acquisition). |

### Dependências da imagem { #image-dependencies }

- **Compilação e ferramentas** — `build-essential`, `cmake`, `python3-colcon-common-extensions`,
  `python3-pytest`, `python3-venv`, `openssl` e `ca-certificates`.
- **Launch e tipos ROS** — `ros-jazzy-launch-ros`, `ros-jazzy-rosidl-default-generators`,
  `ros-jazzy-rosidl-default-runtime`, `ros-jazzy-diagnostic-msgs` e `ros-jazzy-sensor-msgs`.
- **Gravação e WebSocket** — `ros-jazzy-rosbag2`, `ros-jazzy-rosbag2-py`,
  `ros-jazzy-rosbag2-storage-sqlite3` e `ros-jazzy-rosbridge-server`.
- **Ambiente auxiliar Python 3.12** — `zeroconf==0.154.0`, `ifaddr==0.2.0`,
  `tornado==6.5.10` e `websocket-client==1.9.2`. O último é usado em testes
  isolados de transporte. O ambiente tem acesso aos pacotes ROS em Python.

O índice da base e as versões das dependências Python diretas são fixos.
Versões APT e dependências Python transitivas são resolvidas na construção.
Depois dela, execute `bash scripts/manage.sh versions` para registrar o ID
da imagem, a arquitetura, as ferramentas Docker e os pacotes instalados.

## Perfis de execução { #runtime-profiles }

| Perfil | Aquisição e namespace | Domínio ROS | ROS-TCP em loopback |
| --- | --- | --- | --- |
| `udp_mock` | Simulador UDP local, `/eduexo_mock`. Solicita encoder e força com `Send=3`. | 44 | `127.0.0.1:10011` |
| `replay` | Reprodução do `TestData.txt` incluído a 1× até o fim do arquivo, `/eduexo_replay`. | 42 | `127.0.0.1:10000` |
| `hardware` | Dispositivo configurado, `/eduexo`. Inicia em Idle e solicita os seis grupos conforme `full-acquisition-v1`. | 42 | `127.0.0.1:10000` |
| `library` | Exportador, biblioteca de gravações e ROS-TCP. Nesse perfil, a aquisição e o gravador em tempo real ficam inativos. | 42 | `127.0.0.1:10000` |

Esses são os padrões escritos por `configure.py`. Ao mudar o perfil em
um `.env` existente, revise domínio e porta TCP. Alguns tópicos e serviços
têm nomes absolutos compartilhados entre perfis. Use também o domínio
para isolar sessões simultâneas.

| Transporte | Endereço ou porta | Perfis |
| --- | --- | --- |
| UDP do EXO | Host recebe na UDP `2020`. Dispositivo recebe na UDP `2390` no IPv4 configurado. | Hardware |
| UDP do mock | Em loopback. Host recebe na `20211`, fixture na `23911`. | Mock UDP |
| ROS-TCP | Em loopback, na porta da tabela de perfis. | Todos |
| WebSocket do rosbridge | `ws://127.0.0.1:9091` por padrão. | Hardware e mock UDP |
| HTTPS do operador | `https://127.0.0.1:9444` por padrão. Aceita um endereço LAN explícito do host. | Hardware e mock UDP, com funções que dependem do perfil |
| Descoberta ROS | Localhost, no domínio ROS escolhido. | Todos |

## Configuração e dados persistentes { #configuration-and-persistent-data }

O script lê o `.env` do pacote extraído e limpa as variáveis `MODEXO_*`
herdadas no próprio processo. O Compose passa os valores ao contêiner.
Argumentos de launch e YAML configuram os parâmetros de cada nó. Use
`bash scripts/manage.sh config` para conferir a configuração resolvida.

| Configuração do host | Finalidade |
| --- | --- |
| `MODEXO_MODE`, `MODEXO_ROS_DOMAIN_ID`, `MODEXO_TCP_PORT` | Perfil, descoberta ROS e conexão do cliente. |
| `MODEXO_MOCK_REMOTE_PORT`, `MODEXO_MOCK_LOCAL_PORT` | Portas de recepção do simulador e do host. |
| `MODEXO_REMOTE_IP`, `MODEXO_WIRE_PROFILE` | Dispositivo físico e protocolo, `legacy` ou `eduexo_json_6g_v1`. |
| `MODEXO_FIRMWARE_COMPATIBLE`, `MODEXO_LOCAL_STOP_VERIFIED` | Pré-requisitos do hardware tipado. Ambos começam como `false`. |
| `MODEXO_GATEWAY_ADDRESS`, `MODEXO_GATEWAY_PORT`, `MODEXO_ROSBRIDGE_PORT` | Endereço e porta do gateway e porta loopback do rosbridge. |
| `MODEXO_IMAGE`, `MODEXO_SOURCE_REVISION`, `MODEXO_PACKAGE_SHA256`, `MODEXO_PLATFORM` | Identidade da imagem, proveniência do código e pacote, e arquitetura de destino. |
| `MODEXO_DATA_ROOT`, `MODEXO_UID`, `MODEXO_GID` | Diretório privado no host e propriedade de usuário e grupo. |

O diretório padrão é `~/.local/share/modexo/orchestrator_handover_20261204`.
Os diretórios de origem precisam existir para o Compose fazer os bind mounts.

| Subdiretório de `MODEXO_DATA_ROOT` | Destino no contêiner | Conteúdo |
| --- | --- | --- |
| `identity` | `/config/network` | Identidade local e registros de confiança de clientes pareados. |
| `control` | `/control-config` | Limites de referência, catálogo de dispositivos e histórico da sequência de comandos tipados. |
| `recordings` | `/recordings` | Bags, manifestos, biblioteca e exportações. |

Os três diretórios persistem após a substituição do contêiner. Preserve-os
em atualizações e finalize a REC antes de copiar ou fazer backup da sessão
atual. Prefira diretórios separados para testes isolados. Trate chaves,
configuração de dispositivos e capturas reais como dados privados.
