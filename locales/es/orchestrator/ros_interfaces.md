# Catálogo de mensajes y servicios { #message-service-catalog }

El paquete de interfaces genera tipos ROS a partir de las definiciones
del espacio de trabajo. Los mensajes llevan campos en los tópicos. En un
servicio, `---` separa la solicitud y la respuesta. Aquí se enumeran los
campos y constantes declarados. En la terminal del paquete, consulte la
definición instalada y sus comentarios con
`ros2 interface show eduexo_interfaces/msg/ExoTelemetry` o
`ros2 interface show eduexo_interfaces/srv/StartRecording`. Para los
extremos, consulte el [grafo ROS](ros_reference.md).

En `ExoTelemetry`, la marca y la secuencia del equipo son distintas del
tiempo activo del dispositivo. El array heredado `available` sigue el
orden SHFE, EFE, REFSHFE, REFEFE, TORQUE, EMG1, EMG2, U, TAU, MODE, TIME.
`false` marca un valor no disponible. El encoder y la fuerza sin procesar,
el actuador y la IMU tienen sus propios indicadores. Cero puede ser un valor
válido. `efe_rad` es el ángulo convertido a radianes independientemente
de la unidad de entrada.

Las constantes semánticas de `SystemState` y `device_control_mode`, que
comunica el firmware, pertenecen a dominios diferentes. El informe del
dispositivo indica el estado del protocolo. El movimiento físico requiere
comprobación independiente.

## Mensajes { #messages }

### `CommandReceipt`

Acuse heredado del puente con identificador de orden y motivo de aceptación. La ejecución física se mide aparte.

<!-- include: commandreceipt -->

### `ControlCommand`

Orden heredada de corta duración para un origen y una sesión concretos.

<!-- include: controlcommand -->

### `ControlReference`

Referencia de control heredado con identidad del solicitante, ángulo y plazo de vigencia.

<!-- include: controlreference -->

### `ExoCalibration`

Contexto de calibración compartido con revisión y límites de referencia en radianes.

<!-- include: exocalibration -->

### `ExoDeviceState`

Destino efectivo, sesión de adquisición, estado de transición y disponibilidad del grabador.

<!-- include: exodevicestate -->

### `ExoTelemetry`

Adquisición tipada con identidad de recepción, tiempo activo del dispositivo si existe, radianes, valores sin procesar e indicadores de disponibilidad.

<!-- include: exotelemetry -->

### `GameEvent`

Evento discreto de Game con identidad de ejecución y metadatos opcionales.

<!-- include: gameevent -->

### `GameSample`

Observación periódica de Game con identidad de ejecución, secuencia, tiempo de juego y contexto EXO opcional.

<!-- include: gamesample -->

### `JsonTransmissionStatus`

Fase de transmisión, carga útil, generación de control bloqueada y observaciones de aceptación o RTT.

<!-- include: jsontransmissionstatus -->

### `ModeControlState`

Estado, referencia y motivo de transición del controlador de modos heredado.

<!-- include: modecontrolstate -->

### `NormalizedControlIntent`

Intención normalizada con caducidad, autorización, origen y sesión, calibración, referencia y Gain.

<!-- include: normalizedcontrolintent -->

### `RecordingStatus`

Estado del escritor con identidad del grabador y sesión, secuencia y estado del almacenamiento.

<!-- include: recordingstatus -->

### `SystemState`

Observación pasiva de conectividad, sesión y modo solicitado o informado.

<!-- include: systemstate -->

## Servicios { #services }

### `ExportRecording`

Solicita exportación CSV o TXT de una sesión cerrada y devuelve la ruta relativa.

<!-- include: exportrecording -->

### `ManageExoCalibration`

Solicita una operación acotada de metadatos de calibración y devuelve el estado o la respuesta.

<!-- include: manageexocalibration -->

### `RecordingCommand`

Envía una operación nombrada de metadatos o grabación con carga JSON. Las operaciones admitidas dependen del proveedor.

<!-- include: recordingcommand -->

### `RequestMode`

Solicita un modo en el experimento heredado. La respuesta indica aceptación por el servicio.

<!-- include: requestmode -->

### `SelectExoDevice`

Selecciona un IPv4 confirmado con el origen y la sesión actuales y la revisión esperada.

<!-- include: selectexodevice -->

### `StartRecording`

Solicita una grabación con grupos y configuración seleccionados. El estado reciente confirma el inicio del escritor.

<!-- include: startrecording -->

### `StopRecording`

Solicita la finalización de una sesión de grabación concreta.

<!-- include: stoprecording -->
