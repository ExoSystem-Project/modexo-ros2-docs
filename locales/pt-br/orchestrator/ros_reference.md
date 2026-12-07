# Grafo ROS 2 e pacotes { #ros-2-graph-packages }

Este é o grafo Jazzy para a revisão de código documentada. Nos nomes com
`<ns>`, use `eduexo` para hardware, `eduexo_mock` para o mock UDP do pacote
e `eduexo_replay` para replay. Os demais caminhos são absolutos, salvo onde
o launch aceita substituição explícita.

Um **pacote** é uma unidade de compilação e distribuição. Um **nó**
participa do grafo ROS. Um **tópico** transporta mensagens. Um **serviço**
recebe uma solicitação e devolve uma resposta. A **Qualidade de Serviço
(QoS)** define como os endpoints entregam e retêm mensagens. As políticas
do publicador e do assinante precisam ser compatíveis.

## Pacotes e nós do workspace { #workspace-packages-and-nodes }

| Pacote | Versão do código | Nós, executáveis ou responsabilidade |
| --- | --- | --- |
| `eduexo_bringup` | `0.1.0` | Arquivos de launch e YAML que selecionam e configuram o grafo. |
| `eduexo_hardware_bridge` | `0.1.0` | `hardware_bridge`, processo `udp_mock` e executável de bancada separado `isolated_motor_bridge`. |
| `eduexo_interfaces` | `0.1.0` | Gera 13 tipos de mensagens e sete tipos de serviços. |
| `eduexo_monitoring` | `0.1.0` | `telemetry_monitor` para aquisição/replay e `fake_monitor` para JointState sintético. |
| `eduexo_orchestrator` | `0.1.0` | `state_orchestrator`, `session_recorder`, `session_exporter`, `dashboard_gateway`, o legado `mode_orchestrator` e `runtime_supervisor` simulado. Inclui administração, entrada de rede e ferramentas offline. |
| `eduexo_sim` | `0.1.0` | `testdata_replay`, `fake_exo_state_publisher`, `semantic_state_scenario` e suporte à simulação. |
| `eduexo_unity_bridge` | `0.1.0` | `unity_bridge`, relay de telemetria confiável. |
| `ros_tcp_endpoint` | `0.7.0` | Executável de terceiros `default_server_endpoint`, cujo nó principal é `UnityEndpoint`. Cria endpoints ROS para um Game conectado. |

`session_observation` usa `/eduexo` no observador, no gravador e no
exportador mesmo com entrada de mock ou replay. O início de hardware também
executa uma verificação passiva breve. Monitor e ponte usam o namespace de
aquisição. O rosbridge é uma dependência Jazzy iniciada apenas em hardware e
mock.

## Tópicos { #topics }

Os tipos personalizados abaixo pertencem a `eduexo_interfaces/msg`.
Os tipos padrão aparecem com o nome completo. **Dados de sensores** usa
KEEP_LAST com profundidade 5, BEST_EFFORT e VOLATILE. Quando apenas a
profundidade aparece, o publicador usa KEEP_LAST confiável e volátil,
salvo indicação. As profundidades dos assinantes são informadas quando
relevantes. **TRANSIENT_LOCAL** pode entregar o último valor retido a
um assinante compatível que entra depois.
[Políticas de QoS do ROS 2](https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html)

### Aquisição e estado { #acquisition-and-state }

| Tópico | Tipo | Publicador → assinantes principais | Perfil e QoS |
| --- | --- | --- | --- |
| `/<ns>/telemetry` | `ExoTelemetry` | Ponte ou replay → monitor, observador, gravador, relay e gateway configurado. | Hardware, mock, replay. QoS de sensores. |
| `/<ns>/joint_states` | `sensor_msgs/msg/JointState` | Ponte ou replay → gravador. Fixture sintética → monitor sintético. | Aquisição, replay e demo sintético separado. QoS de sensores. |
| `/<ns>/imu` | `sensor_msgs/msg/Imu` | Ponte ou replay → gravador e verificador de hardware quando aplicável. Exige valores IMU completos e válidos. | Aquisição/replay. QoS de sensores. |
| `/<ns>/legacy_json` | `std_msgs/msg/String` | Ponte ou replay → compatibilidade ou gravação via CLI. | Aquisição/replay. QoS de sensores. Limite de 30 Hz por padrão. |
| `/<ns>/diagnostics` | `diagnostic_msgs/msg/DiagnosticArray` | Ponte/replay e monitor → observador, gravador e verificador de hardware. | Publicação confiável, profundidade 10. Gravador assina com 100. |
| `/eduexo/unity/telemetry` | `ExoTelemetry` | Relay Unity → clientes ROS-TCP e verificação passiva. | Hardware, mock, replay. Confiável, profundidade 1. |
| `/eduexo/system_state` | `SystemState` | Observador → clientes e gravador. | Hardware, mock, replay. Confiável, profundidade 10. Gravador usa 100. |
| `/eduexo/device/state` | `ExoDeviceState` | Ponte → coordenador normalizado quando habilitado. | Ponte de hardware e mock. Confiável, TRANSIENT_LOCAL, profundidade 1. |

### Controle e contexto do Game { #control-and-game-context }

| Tópico | Tipo | Publicador → assinantes principais | Perfil e QoS |
| --- | --- | --- | --- |
| `/eduexo/control/normalized_intent` | `NormalizedControlIntent` | Coordenador → ponte final. | Controle tipado. BEST_EFFORT, profundidade 1. |
| `/eduexo/control/json_tx` | `JsonTransmissionStatus` | Ponte → coordenador e verificadores. | Ponte JSON. Confiável, profundidade 1. |
| `/eduexo/control/view` | `std_msgs/msg/String` | Coordenador → visão de controle do cliente. | Controle tipado. Confiável, profundidade 1, JSON `schemaVersion=1`. |
| `/eduexo/calibration/state` | `ExoCalibration` | Coordenador → ponte e Game compatível. | Controle tipado. Confiável, TRANSIENT_LOCAL, profundidade 1. |
| `/eduexo/game/sample` | `GameSample` | Game via ROS-TCP → gravador. | Observação com Game conectado. Gravador usa profundidade 100. |
| `/eduexo/game/events` | `GameEvent` | Game via ROS-TCP → gravador. | Observação com Game conectado. Gravador usa profundidade 100. |
| `/eduexo/game/scene` | `std_msgs/msg/String` | JSON da cena do Game → gravador. | Contexto opcional. Gravador usa profundidade 100. |
| `/eduexo/game/dashboard_state` | `std_msgs/msg/String` | JSON operacional do Game → coordenador ou gateway não normalizado. | Game e gateway compatíveis. Assinante do gateway usa profundidade 10. |
| `/eduexo/control/reference` | `ControlReference` | Fonte da referência legada → orquestrador de modos. | Experimento legado. Assinante usa profundidade 1. |
| `/eduexo/control/command` | `ControlCommand` | Orquestrador de modos legado → ponte. | Experimento legado. Profundidade 1. |
| `/eduexo/control/receipt` | `CommandReceipt` | Ponte → orquestrador de modos legado. | Experimento legado. Profundidade 10. |
| `/eduexo/control/state` | `ModeControlState` | Orquestrador de modos → clientes experimentais. | Experimento legado. Profundidade 10. |

### Gravação e fixtures { #recording-and-fixtures }

| Tópico | Tipo | Publicador → assinantes principais | Perfil e QoS |
| --- | --- | --- | --- |
| `/eduexo/recording/heartbeat` | `std_msgs/msg/String` | Aplicativo responsável ou gateway → gravador. | Com gravador de observação ativo. Assinante usa profundidade 10. |
| `/eduexo/recording/status` | `RecordingStatus` | Gravador → clientes, ponte, verificação passiva e o próprio gravador. | Hardware, mock, replay. Publicador usa 10, assinante do gravador usa 100. |
| `/eduexo/recording/metrics` | `std_msgs/msg/String` | Gravador → gateway. | Saída do gravador. Confiável, profundidade 10. |
| `/eduexo/recording/markers` | `std_msgs/msg/String` | Gravador → seu fluxo de armazenamento. | Saída do gravador. Confiável, profundidade 100. |
| `/eduexo_test/system_state` | `SystemState` | Fixture semântica → assinantes de teste. | Fixture separada. Confiável, profundidade 10. |
| `/eduexo/bench/probe_result` | `std_msgs/msg/String` | Diagnóstico de motor isolado → assinantes de bancada. | Bancada separada. Confiável, TRANSIENT_LOCAL, profundidade 10. |

O assinante ROS-TCP usa, por padrão, QoS confiável de profundidade 10.
O relay explícito da Unity adapta o fluxo de aquisição best effort.
Filas dos clientes são independentes do QoS DDS. Em execução,
`ros2 topic info <topic> --verbose` mostra endpoints e QoS configurado.

## Serviços { #services }

Os tipos pertencem a `eduexo_interfaces/srv` e usam o QoS padrão de
serviços ROS. Confirme provedor e escopo antes de enviar uma solicitação.

| Serviço | Tipo | Provedor e finalidade |
| --- | --- | --- |
| `/eduexo/calibration/manage` | `ManageExoCalibration` | Coordenador normalizado. Metadados de limites compartilhados. |
| `/eduexo/device/select` | `SelectExoDevice` | Ponte. Seleção de IP com intertravamento e verificação de revisão. |
| `/eduexo/game/dashboard_command` | `RecordingCommand` | Game compatível via ROS-TCP. Operações limitadas ao Game. |
| `/eduexo/recording/start` | `StartRecording` | Gravador. Solicita nova sessão com seleção explícita de armazenamento. |
| `/eduexo/recording/stop` | `StopRecording` | Gravador. Finaliza a sessão correspondente. |
| `/eduexo/recording/control` | `RecordingCommand` | Gravador. Pausa, retoma, inspeciona ou insere marcador. |
| `/eduexo/recording/export` | `ExportRecording` | Exportador. Exporta um bag concluído para CSV ou TXT. |
| `/eduexo/recording/library` | `RecordingCommand` | Exportador. Lista sessões, mostra detalhes e executa operações de biblioteca ou exportação. |
| `/eduexo/control/request_mode` | `RequestMode` | Orquestrador de modos legado no experimento separado. |
| `/eduexo/bench/probe_mode` | `RequestMode` | Diagnóstico de bancada com motor isolado. |

## Tempos e unidades { #timing-and-units }

| Configuração | Significado |
| --- | --- |
| Poll de recepção da ponte | 100 Hz e até 32 pacotes por ciclo por padrão. A publicação varia com os pacotes aceitos. |
| Monitor e observador | Diagnósticos com período nominal de 1 s. Watchdog do monitor a 50 ms. Estado passivo a 10 Hz. |
| Relay | Até 50 Hz por padrão e limite de atualidade de 0,5 s. |
| Controle tipado | Intenção/transmissão nominais de 50 Hz. Intenção válida por 100 ms. Calibração e visão de controle a 10 Hz, estado do dispositivo a 5 Hz. Autorização temporária de 2 s. |
| Gravação | Estado a 10 Hz. Heartbeat do responsável a 2 Hz nominais, com timeout de 2 s. |
| Relógios | Timestamp ROS registra observação no host. Uptime do dispositivo, milissegundos UTC dos comandos tipados e timers monotônicos internos têm funções distintas. `tau_ms` em hardware é o intervalo entre recepções válidas. A latência de ida e volta (RTT) usa `LastID` correspondente. |
| Ângulos | Ângulo e referência do cotovelo em radianos no ROS. O protocolo tipado usa graus para encoder e referência. O legado converte contagens configuradas para graus e, depois, para radianos. |
| Força e IMU | `raw_force` preserva a leitura em contagens. As constantes legadas são configurações. A IMU no ROS usa m/s² e rad/s. |

A frequência do timer é uma configuração. Pontualidade dos callbacks,
entrega e confirmações do dispositivo são observações distintas.
Use o [guia de operação](operation.md) para medir frequência e atualidade.

[Parâmetros e launch](ros_configuration.md) · [Mensagens e serviços](ros_interfaces.md)
