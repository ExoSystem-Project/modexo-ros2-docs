# Grafo ROS 2 y paquetes { #ros-2-graph-packages }

Este es el grafo Jazzy para la revisión documentada. En los nombres con
`<ns>`, use `eduexo` para hardware, `eduexo_mock` para el mock UDP del
paquete y `eduexo_replay` para la reproducción. Las demás rutas son
absolutas salvo cuando el lanzamiento admite un valor diferente.

Un **paquete** es una unidad de compilación y distribución. Un **nodo**
participa en el grafo ROS. Un **tópico** transporta mensajes, mientras
que un **servicio** recibe una solicitud y devuelve una respuesta. La
**calidad de servicio (QoS)** configura la entrega y retención de
mensajes. Las políticas del publicador y del suscriptor deben ser
compatibles.

## Paquetes y nodos del espacio de trabajo { #workspace-packages-and-nodes }

| Paquete | Versión del código | Nodos, ejecutables o función |
| --- | --- | --- |
| `eduexo_bringup` | `0.1.0` | Archivos de lanzamiento y YAML que seleccionan y configuran el grafo. |
| `eduexo_hardware_bridge` | `0.1.0` | `hardware_bridge`, proceso `udp_mock` y ejecutable separado de banco `isolated_motor_bridge`. |
| `eduexo_interfaces` | `0.1.0` | Genera 13 tipos de mensajes y siete tipos de servicios. |
| `eduexo_monitoring` | `0.1.0` | `telemetry_monitor` para adquisición o reproducción y `fake_monitor` para JointState sintético. |
| `eduexo_orchestrator` | `0.1.0` | `state_orchestrator`, `session_recorder`, `session_exporter`, `dashboard_gateway`, `mode_orchestrator` heredado y `runtime_supervisor` simulado. Incluye administración, acceso de red y herramientas sin conexión. |
| `eduexo_sim` | `0.1.0` | `testdata_replay`, `fake_exo_state_publisher`, `semantic_state_scenario` y soporte de simulación. |
| `eduexo_unity_bridge` | `0.1.0` | `unity_bridge`, retransmisión fiable de telemetría. |
| `ros_tcp_endpoint` | `0.7.0` | Ejecutable de terceros `default_server_endpoint`, con nodo principal `UnityEndpoint`. Crea extremos ROS para un Game conectado. |

`session_observation` usa `/eduexo` para observador, grabador y exportador
aunque la entrada sea mock o reproducción. El arranque de hardware
ejecuta brevemente una comprobación pasiva. Monitor y puente utilizan
el espacio de nombres de adquisición. rosbridge es una dependencia de
Jazzy que se inicia solo en hardware y mock.

## Tópicos { #topics }

Los tipos personalizados corresponden a `eduexo_interfaces/msg`.
Los tipos estándar aparecen con nombre completo. Para QoS, **datos de
sensores** significa KEEP_LAST con profundidad 5, BEST_EFFORT y VOLATILE.
Cuando se indica solo la profundidad, el publicador usa KEEP_LAST fiable
y volátil, salvo indicación. Se distinguen las colas de los suscriptores.
**TRANSIENT_LOCAL** permite entregar el último valor retenido a un
suscriptor compatible que se conecte después.
[Políticas de QoS de ROS 2](https://docs.ros.org/en/jazzy/Concepts/Intermediate/About-Quality-of-Service-Settings.html)

### Adquisición y estado { #acquisition-and-state }

| Tópico | Tipo | Publicador → suscriptores principales | Perfil y QoS |
| --- | --- | --- | --- |
| `/<ns>/telemetry` | `ExoTelemetry` | Puente o replay → monitor, observador, grabador, retransmisión y pasarela configurada. | Hardware, mock, replay. Datos de sensores. |
| `/<ns>/joint_states` | `sensor_msgs/msg/JointState` | Puente o replay → grabador. Simulación sintética → monitor sintético. | Adquisición, reproducción y demo sintética separada. Datos de sensores. |
| `/<ns>/imu` | `sensor_msgs/msg/Imu` | Puente o replay → grabador y verificador de hardware cuando corresponda. IMU completa y válida. | Adquisición/reproducción. Datos de sensores. |
| `/<ns>/legacy_json` | `std_msgs/msg/String` | Puente o replay → clientes de compatibilidad o grabación por CLI. | Adquisición/reproducción. Datos de sensores, límite predeterminado de 30 Hz. |
| `/<ns>/diagnostics` | `diagnostic_msgs/msg/DiagnosticArray` | Puente/replay y monitor → observador, grabador y verificador de hardware. | Publicación fiable, profundidad 10. El grabador solicita 100. |
| `/eduexo/unity/telemetry` | `ExoTelemetry` | Retransmisión Unity → clientes ROS-TCP y comprobación pasiva. | Hardware, mock, replay. Fiable, profundidad 1. |
| `/eduexo/system_state` | `SystemState` | Observador → clientes y grabador. | Hardware, mock, replay. Fiable, profundidad 10. El grabador usa 100. |
| `/eduexo/device/state` | `ExoDeviceState` | Puente → coordinador normalizado cuando está habilitado. | Puente de hardware y mock. Fiable, TRANSIENT_LOCAL, profundidad 1. |

### Control y contexto de Game { #control-and-game-context }

| Tópico | Tipo | Publicador → suscriptores principales | Perfil y QoS |
| --- | --- | --- | --- |
| `/eduexo/control/normalized_intent` | `NormalizedControlIntent` | Coordinador → puente final. | Control tipado. BEST_EFFORT, profundidad 1. |
| `/eduexo/control/json_tx` | `JsonTransmissionStatus` | Puente → coordinador y verificadores. | Puente JSON. Fiable, profundidad 1. |
| `/eduexo/control/view` | `std_msgs/msg/String` | Coordinador → vista de control del cliente. | Control tipado. Fiable, profundidad 1, JSON `schemaVersion=1`. |
| `/eduexo/calibration/state` | `ExoCalibration` | Coordinador → puente y Game compatible. | Control tipado. Fiable, TRANSIENT_LOCAL, profundidad 1. |
| `/eduexo/game/sample` | `GameSample` | Game por ROS-TCP → grabador. | Observación con Game. Grabador, profundidad 100. |
| `/eduexo/game/events` | `GameEvent` | Game por ROS-TCP → grabador. | Observación con Game. Grabador, profundidad 100. |
| `/eduexo/game/scene` | `std_msgs/msg/String` | JSON de escena de Game → grabador. | Contexto opcional. Grabador, profundidad 100. |
| `/eduexo/game/dashboard_state` | `std_msgs/msg/String` | JSON operativo de Game → coordinador o pasarela no normalizada. | Game y pasarela compatibles. Pasarela, profundidad 10. |
| `/eduexo/control/reference` | `ControlReference` | Fuente de referencia heredada → orquestador de modos. | Experimento heredado. Suscriptor, profundidad 1. |
| `/eduexo/control/command` | `ControlCommand` | Orquestador de modos heredado → puente. | Experimento heredado. Profundidad 1. |
| `/eduexo/control/receipt` | `CommandReceipt` | Puente → orquestador de modos heredado. | Experimento heredado. Profundidad 10. |
| `/eduexo/control/state` | `ModeControlState` | Orquestador de modos → clientes de prueba. | Experimento heredado. Profundidad 10. |

### Grabación y simulaciones { #recording-and-fixtures }

| Tópico | Tipo | Publicador → suscriptores principales | Perfil y QoS |
| --- | --- | --- | --- |
| `/eduexo/recording/heartbeat` | `std_msgs/msg/String` | Aplicación propietaria o pasarela → grabador. | Con grabador de observación activo. Suscriptor, profundidad 10. |
| `/eduexo/recording/status` | `RecordingStatus` | Grabador → clientes, puente, comprobaciones pasivas y el propio grabador. | Hardware, mock, replay. Publicador, profundidad 10; suscriptor del grabador, 100. |
| `/eduexo/recording/metrics` | `std_msgs/msg/String` | Grabador → pasarela. | Salida del grabador. Fiable, profundidad 10. |
| `/eduexo/recording/markers` | `std_msgs/msg/String` | Grabador → su ruta de almacenamiento. | Salida del grabador. Fiable, profundidad 100. |
| `/eduexo_test/system_state` | `SystemState` | Simulación semántica → suscriptores de prueba. | Prueba separada. Fiable, profundidad 10. |
| `/eduexo/bench/probe_result` | `std_msgs/msg/String` | Diagnóstico con motor aislado → suscriptores de banco. | Prueba de banco separada. Fiable, TRANSIENT_LOCAL, profundidad 10. |

El suscriptor ROS-TCP usa por defecto una suscripción fiable de profundidad
10. El relay explícito de Unity adapta el flujo de adquisición best effort.
Las colas del cliente son independientes del QoS de DDS. En una sesión,
`ros2 topic info <topic> --verbose` muestra los extremos y el QoS aplicado.

## Servicios { #services }

Los tipos corresponden a `eduexo_interfaces/srv` y usan el QoS
predeterminado de los servicios ROS. Verifique proveedor y alcance antes
de enviar una solicitud.

| Servicio | Tipo | Proveedor y finalidad |
| --- | --- | --- |
| `/eduexo/calibration/manage` | `ManageExoCalibration` | Coordinador normalizado. Metadatos de límites de referencia compartidos. |
| `/eduexo/device/select` | `SelectExoDevice` | Puente. Selección de dirección con bloqueo y revisión comprobada. |
| `/eduexo/game/dashboard_command` | `RecordingCommand` | Game compatible vía ROS-TCP. Operaciones limitadas a Game. |
| `/eduexo/recording/start` | `StartRecording` | Grabador. Pide una nueva sesión con selección explícita de almacenamiento. |
| `/eduexo/recording/stop` | `StopRecording` | Grabador. Finaliza la sesión correspondiente. |
| `/eduexo/recording/control` | `RecordingCommand` | Grabador. Pausa, reanudación, inspección y marcadores. |
| `/eduexo/recording/export` | `ExportRecording` | Exportador. Exporta un bag finalizado a CSV o TXT. |
| `/eduexo/recording/library` | `RecordingCommand` | Exportador. Lista sesiones, muestra detalles y gestiona operaciones de exportación o biblioteca. |
| `/eduexo/control/request_mode` | `RequestMode` | Orquestador de modos heredado en un experimento separado. |
| `/eduexo/bench/probe_mode` | `RequestMode` | Prueba de banco con motor aislado. |

## Tiempos y unidades { #timing-and-units }

| Ajuste | Significado |
| --- | --- |
| Sondeo de recepción del puente | 100 Hz con hasta 32 paquetes por ciclo de forma predeterminada. Se publica según los paquetes aceptados. |
| Monitor y observador | Diagnósticos con periodo nominal de 1 s. Watchdog de monitor a 50 ms. Estado pasivo a 10 Hz. |
| Retransmisión | Hasta 50 Hz de forma predeterminada, con vigencia de 0,5 s. |
| Control tipado | Intención/transmisión a 50 Hz nominales, intención válida durante 100 ms. Calibración y vista a 10 Hz, estado del dispositivo a 5 Hz. La autorización temporal dura 2 s. |
| Grabación | Estado a 10 Hz. Señal de presencia nominal a 2 Hz, caducidad a 2 s. |
| Relojes | La marca ROS registra la observación en el equipo. El tiempo activo del dispositivo, UTC en milisegundos de órdenes tipadas y temporizadores monótonos tienen funciones distintas. `tau_ms` en hardware es el intervalo entre recepciones válidas. El RTT de aceptación usa un `LastID` coincidente. |
| Ángulos | Ángulos y referencias del codo en radianes en ROS. El protocolo tipado usa grados para encoder y referencia. El heredado convierte las cuentas configuradas a grados y luego a radianes. |
| Fuerza e IMU | `raw_force` conserva las cuentas del dispositivo. Las constantes heredadas son de configuración. ROS expresa aceleración de IMU en m/s² y velocidad angular en rad/s. |

La frecuencia del temporizador es un ajuste. La ejecución puntual, la
entrega y las confirmaciones del dispositivo son observaciones separadas.
Use la [guía de operación](operation.md) para medir tasas y vigencia.

[Parámetros y lanzamientos](ros_configuration.md) · [Mensajes y servicios](ros_interfaces.md)
