# Parámetros y archivos de lanzamiento { #parameters-launch-files }

Un **parámetro** ROS configura un nodo. Un **argumento de lanzamiento**
configura el archivo de lanzamiento, que puede utilizarlo para ajustar uno
o más parámetros. Los valores de esta página proceden del código fuente.
Los valores explícitos del [perfil y Compose](requirements.md#configuration-and-persistent-data)
prevalecen cuando el iniciador los suministra.

En `manage.sh shell`, consulte los valores con `ros2 param list <node>` y
`ros2 param get <node> <parameter>`. `ros2 launch eduexo_bringup <launch-file> --show-args`
muestra los argumentos admitidos. La mayoría de parámetros configuran
recursos al arrancar. `use_sim_time` es un parámetro estándar de ROS, fijado
en `false` cuando corresponde. `NaN` indica un límite heredado sin definir.
El control JSON tipado tiene un temporizador propio de 20 ms.

## Parámetros del nodo { #node-parameters }

### `hardware_bridge`

Configura el destino y la dirección de enlace UDP, las tasas de adquisición y las unidades. Las últimas filas corresponden al modo heredado.

| Parámetro | Valor declarado |
| --- | --- |
<!-- include: hardware_bridge -->

### `isolated_motor_bridge`

Hereda los parámetros del puente y añade dos indicadores del diagnóstico aislado.

| Parámetro | Valor declarado |
| --- | --- |
<!-- include: isolated_motor_bridge -->

### `fake_monitor`

Observa el flujo articular sintético de la demostración independiente.

| Parámetro | Valor declarado |
| --- | --- |
<!-- include: fake_monitor -->

### `telemetry_monitor`

Observa la adquisición tipada o la reproducción. Cada perfil puede ajustar el origen esperado.

| Parámetro | Valor declarado |
| --- | --- |
<!-- include: telemetry_monitor -->

### `mode_orchestrator`

Configura origen, límites y tiempos del controlador heredado experimental.

| Parámetro | Valor declarado |
| --- | --- |
<!-- include: mode_orchestrator -->

### `session_exporter`

Lee sesiones del origen seleccionado. Si se proporciona, incluye la ruta del equipo en los metadatos.

| Parámetro | Valor declarado |
| --- | --- |
<!-- include: session_exporter -->

### `session_recorder`

Define espacio de nombres, origen, destino, tamaño de cola e intervalo de división.

| Parámetro | Valor declarado |
| --- | --- |
<!-- include: session_recorder -->

### `state_orchestrator`

Selecciona el origen para el resumen pasivo y ajusta la frecuencia inicial y el timeout.

| Parámetro | Valor declarado |
| --- | --- |
<!-- include: state_orchestrator -->

### `fake_exo_state_publisher`

Genera una onda sinusoidal para la demostración separada de JointState.

| Parámetro | Valor declarado |
| --- | --- |
<!-- include: fake_exo_state_publisher -->

### `semantic_state_scenario`

Publica estados simulados en un tópico aislado.

| Parámetro | Valor declarado |
| --- | --- |
<!-- include: semantic_state_scenario -->

### `testdata_replay`

Programa la reproducción del archivo y configura sondeo, diagnósticos y salida compatible.

| Parámetro | Valor declarado |
| --- | --- |
<!-- include: testdata_replay -->

### `unity_bridge`

Selecciona tópicos de entrada y salida, origen y frecuencia de retransmisión fiable.

| Parámetro | Valor declarado |
| --- | --- |
<!-- include: unity_bridge -->

### `server`

Valores del servidor TCP de terceros. El paquete configura bucle local y puerto del perfil.

| Parámetro | Valor declarado |
| --- | --- |
<!-- include: server -->

## Argumentos de lanzamiento { #launch-arguments }

Las tablas muestran los valores predeterminados antes de los ajustes del paquete. `REQUIRED` indica que debe proporcionarse un valor.

### `hardware_telemetry.launch.py`

Puente y monitor. Aplica YAML de hardware antes de los valores explícitos. El hardware tipado usa grados como entrada.

| Argumento | Valor del lanzamiento |
| --- | --- |
<!-- include: hardware_telemetry_launch -->

### `json_control_mock.launch.py`

Experimento JSON de bucle local con coordinador opcional. Protocolos `json_v1` y `eduexo_json_6g_v1`.

| Argumento | Valor del lanzamiento |
| --- | --- |
<!-- include: json_control_mock_launch -->

### `json_control_test.launch.py`

Mock JSON con retransmisión Unity y conexión TCP. Comparte las opciones de protocolo del mock.

| Argumento | Valor del lanzamiento |
| --- | --- |
<!-- include: json_control_test_launch -->

### `mode_bench.launch.py`

Mock heredado separado con bucle local fijo y límites de prueba.

Este archivo no declara argumentos.

### `record_telemetry.launch.py`

Grabación independiente con la CLI de rosbag2 en el espacio de nombres elegido.

| Argumento | Valor del lanzamiento |
| --- | --- |
<!-- include: record_telemetry_launch -->

### `recording_library.launch.py`

Exportador y punto TCP de bucle local sin adquisición.

| Argumento | Valor del lanzamiento |
| --- | --- |
<!-- include: recording_library_launch -->

### `session_observation.launch.py`

Observador pasivo, grabador bajo demanda y exportador.

| Argumento | Valor del lanzamiento |
| --- | --- |
<!-- include: session_observation_launch -->

### `synthetic_demo.launch.py`

Publicador JointState sintético y monitor.

| Argumento | Valor del lanzamiento |
| --- | --- |
<!-- include: synthetic_demo_launch -->

### `telemetry_monitor.launch.py`

Monitor pasivo de telemetría. Orígenes `replay`, `hardware` y `udp_mock`.

| Argumento | Valor del lanzamiento |
| --- | --- |
<!-- include: telemetry_monitor_launch -->

### `testdata_replay.launch.py`

Reproducción de archivo y monitor de telemetría. Requiere la ruta del archivo.

| Argumento | Valor del lanzamiento |
| --- | --- |
<!-- include: testdata_replay_launch -->

### `udp_mock.launch.py`

Simulador UDP local, puente y monitor. El paquete usa sus propios puertos UDP predeterminados.

| Argumento | Valor del lanzamiento |
| --- | --- |
<!-- include: udp_mock_launch -->

### `unity_debug.launch.py`

Retransmisión de telemetría válida y punto de conexión TCP.

| Argumento | Valor del lanzamiento |
| --- | --- |
<!-- include: unity_debug_launch -->

### `endpoint.py`

Punto de conexión TCP genérico de terceros con `ROS_IP=0.0.0.0` y `ROS_TCP_PORT=10000`. El paquete usa sus propios lanzamientos en bucle local.

Este archivo no declara argumentos.

## Dependencias declaradas { #declared-package-dependencies }

Las declaraciones proceden de los manifiestos de la revisión fijada. `manage.sh versions` muestra el inventario APT real de la imagen.

| Paquete | Tipo de compilación | Dependencias |
| --- | --- | --- |
<!-- include: package_dependencies -->
