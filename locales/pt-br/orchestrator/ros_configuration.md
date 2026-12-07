# Parâmetros e arquivos de launch { #parameters-launch-files }

Um **parâmetro** ROS configura um nó. Um **argumento de launch** configura
o arquivo de launch, que pode usá-lo para definir parâmetros de nós. Os
padrões abaixo vêm das declarações do código. As configurações do
[perfil e do Compose](requirements.md#configuration-and-persistent-data)
têm precedência quando o launcher fornece valores explícitos.

Dentro de `manage.sh shell`, consulte os valores efetivos com
`ros2 param list <node>` e `ros2 param get <node> <parameter>`. Use
`ros2 launch eduexo_bringup <launch-file> --show-args` para listar os argumentos.
A maioria dos parâmetros configura os recursos na inicialização.
`use_sim_time` é um parâmetro ROS padrão, definido como `false` quando
necessário. `NaN` indica um limite legado ainda indefinido. O controle JSON
tipado tem um timer próprio de 20 ms.

## Parâmetros dos nós { #node-parameters }

### `hardware_bridge`

Configura destino e endereço de bind UDP, taxas de aquisição e unidades. As últimas linhas configuram o caminho legado de modos.

| Parâmetro | Padrão declarado |
| --- | --- |
<!-- include: hardware_bridge -->

### `isolated_motor_bridge`

Herda os parâmetros da ponte e acrescenta dois identificadores do diagnóstico isolado.

| Parâmetro | Padrão declarado |
| --- | --- |
<!-- include: isolated_motor_bridge -->

### `fake_monitor`

Observa o fluxo sintético de dados da junta no demo isolado.

| Parâmetro | Padrão declarado |
| --- | --- |
<!-- include: fake_monitor -->

### `telemetry_monitor`

Observa a aquisição tipada ou o replay. Cada perfil pode definir a origem esperada.

| Parâmetro | Padrão declarado |
| --- | --- |
<!-- include: telemetry_monitor -->

### `mode_orchestrator`

Configura a origem, os limites e a temporização do controle legado experimental.

| Parâmetro | Padrão declarado |
| --- | --- |
<!-- include: mode_orchestrator -->

### `session_exporter`

Lê sessões da origem escolhida. Quando informado, o caminho no host é incluído nos metadados.

| Parâmetro | Padrão declarado |
| --- | --- |
<!-- include: session_exporter -->

### `session_recorder`

Define namespace, origem, local de gravação, capacidade da fila e intervalo de divisão.

| Parâmetro | Padrão declarado |
| --- | --- |
<!-- include: session_recorder -->

### `state_orchestrator`

Seleciona a origem do resumo passivo e define a taxa e o timeout iniciais.

| Parâmetro | Padrão declarado |
| --- | --- |
<!-- include: state_orchestrator -->

### `fake_exo_state_publisher`

Gera uma senoide para a demonstração separada de JointState.

| Parâmetro | Padrão declarado |
| --- | --- |
<!-- include: fake_exo_state_publisher -->

### `semantic_state_scenario`

Publica estados simulados em tópico isolado.

| Parâmetro | Padrão declarado |
| --- | --- |
<!-- include: semantic_state_scenario -->

### `testdata_replay`

Agenda a reprodução do arquivo com períodos de polling, diagnóstico e saída de compatibilidade.

| Parâmetro | Padrão declarado |
| --- | --- |
<!-- include: testdata_replay -->

### `unity_bridge`

Seleciona tópicos de entrada e saída, origem e frequência do relay confiável.

| Parâmetro | Padrão declarado |
| --- | --- |
<!-- include: unity_bridge -->

### `server`

Padrões do servidor TCP de terceiros. O launch do pacote fornece loopback e porta do perfil.

| Parâmetro | Padrão declarado |
| --- | --- |
<!-- include: server -->

## Argumentos de launch { #launch-arguments }

As tabelas mostram os padrões antes dos overrides do pacote. `REQUIRED` indica que o chamador precisa informar um valor.

### `hardware_telemetry.launch.py`

Ponte e monitor. Aplica o YAML de hardware antes das substituições explícitas. O hardware tipado usa graus na entrada.

| Argumento | Padrão do launch |
| --- | --- |
<!-- include: hardware_telemetry_launch -->

### `json_control_mock.launch.py`

Experimento JSON em loopback com coordenador opcional. Protocolos `json_v1` e `eduexo_json_6g_v1`.

| Argumento | Padrão do launch |
| --- | --- |
<!-- include: json_control_mock_launch -->

### `json_control_test.launch.py`

Mock JSON com relay Unity e conexão TCP. Usa as mesmas opções de protocolo do mock JSON.

| Argumento | Padrão do launch |
| --- | --- |
<!-- include: json_control_test_launch -->

### `mode_bench.launch.py`

Mock separado para modos legados, com loopback fixo e limites de teste.

Este launch não declara argumentos.

### `record_telemetry.launch.py`

Gravação separada via CLI do rosbag2 no namespace de sensores selecionado.

| Argumento | Padrão do launch |
| --- | --- |
<!-- include: record_telemetry_launch -->

### `recording_library.launch.py`

Exportador e endpoint TCP em loopback, sem aquisição.

| Argumento | Padrão do launch |
| --- | --- |
<!-- include: recording_library_launch -->

### `session_observation.launch.py`

Observador passivo de estado, gravador sob demanda e exportador.

| Argumento | Padrão do launch |
| --- | --- |
<!-- include: session_observation_launch -->

### `synthetic_demo.launch.py`

Publicador de JointState sintético e monitor.

| Argumento | Padrão do launch |
| --- | --- |
<!-- include: synthetic_demo_launch -->

### `telemetry_monitor.launch.py`

Monitor passivo de telemetria. Origens `replay`, `hardware` e `udp_mock`.

| Argumento | Padrão do launch |
| --- | --- |
<!-- include: telemetry_monitor_launch -->

### `testdata_replay.launch.py`

Reprodução de arquivo e monitor de telemetria. Exige o caminho do arquivo.

| Argumento | Padrão do launch |
| --- | --- |
<!-- include: testdata_replay_launch -->

### `udp_mock.launch.py`

Fixture UDP local, ponte e monitor. O pacote define seus próprios padrões de porta UDP.

| Argumento | Padrão do launch |
| --- | --- |
<!-- include: udp_mock_launch -->

### `unity_debug.launch.py`

Relay de telemetria validada e endpoint TCP.

| Argumento | Padrão do launch |
| --- | --- |
<!-- include: unity_debug_launch -->

### `endpoint.py`

Endpoint TCP genérico de terceiros com `ROS_IP=0.0.0.0` e `ROS_TCP_PORT=10000`. O pacote usa seus próprios launches em loopback.

Este launch não declara argumentos.

## Dependências declaradas dos pacotes { #declared-package-dependencies }

As declarações vêm dos manifestos da revisão fixada. Consulte o inventário APT real da imagem com `manage.sh versions`.

| Pacote | Tipo de compilação | Dependências |
| --- | --- | --- |
<!-- include: package_dependencies -->
