# Componentes { #components }

El entorno de ejecución inicia los componentes del espacio de trabajo en
procesos separados. ROS 2 los conecta mediante tópicos para flujos de datos
y **servicios** para solicitudes con respuesta. Un **archivo de lanzamiento**
inicia los nodos y suministra su configuración. La
[referencia de ROS](ros_reference.md) incluye nombres, tipos y perfiles.

## Adquisición y observación { #acquisition-and-observation }

| Componente | Entradas y salidas | Si faltan datos |
| --- | --- | --- |
| `hardware_bridge` | Gestiona el socket UDP, filtra el dispositivo configurado, interpreta los paquetes y verifica el reloj de origen y el orden. Publica `ExoTelemetry`, lecturas disponibles de `JointState` e `Imu` y el estado de diagnóstico. Con hardware tipado, también realiza la comprobación final de órdenes. | Las muestras malformadas, obsoletas o de origen incorrecto no aportan observaciones recientes. Siguen visibles los grupos solicitados, los recibidos y los valores disponibles. |
| `telemetry_monitor` | Se inicia con la adquisición o la reproducción e informa de la vigencia, la frecuencia, el origen, el orden y la disponibilidad. | Los diagnósticos indican si el sistema espera datos o si estos han caducado o son inválidos. |
| `state_orchestrator` | Se suscribe a la adquisición y a los diagnósticos. Publica `/eduexo/system_state` a 10 Hz nominales con el origen, la sesión y la conectividad. | El resumen pasivo aplica un límite de vigencia de 0,5 s. Su modo solicitado corresponde a la referencia Idle del observador. Para ver el control tipado, consulte la vista de control y el estado de transmisión. |
| `unity_bridge` | Retransmite telemetría válida a `/eduexo/unity/telemetry` con entrega fiable y profundidad 1. El punto de conexión ROS-TCP la suministra a Game. | Descarta las muestras antiguas o inválidas y espera una válida. El cliente puede detectar la falta de datos recientes mediante un tiempo de espera. |
| Simulador UDP y `testdata_replay` | El mock simula el dispositivo UDP. La reproducción lee los datos incluidos y publica muestras directamente en ROS. | El mock introduce una interrupción programada seguida de recuperación. La reproducción deja de publicar al alcanzar el final del archivo. |

## Rutas de clientes y control { #client-and-control-paths }

```mermaid
flowchart TB
    DASH["Backend del Dashboard"]
    GAME["Game"]
    BRIDGE["Puente de hardware · verificación final"]
    EXO["EduExo · controlador embebido"]
    ROS["Tópicos y servicios ROS"]
    HTTPS["Pasarela HTTPS · identidad emparejada"]
    WS["rosbridge · telemetría"]
    TCP["Punto de conexión ROS-TCP"]
    POLICY["Control normalizado"]
    EXO -->|"Telemetría UDP"| BRIDGE
    BRIDGE --> ROS
    ROS --> WS --> DASH
    ROS <--> TCP <--> GAME
    DASH -->|"Solicitud autorizada"| HTTPS --> POLICY
    ROS -->|"Observaciones y contexto"| POLICY
    POLICY -->|"Intención ROS de corta duración"| BRIDGE
    BRIDGE -->|"Solicitud UDP validada"| EXO
```

- **Retransmisión y punto de conexión TCP de Game** — Game recibe las
  muestras de sensores retransmitidas y aporta las observaciones, muestras y
  eventos permitidos. Su enlace TCP es independiente de la adquisición UDP.
- **rosbridge** — sirve un WebSocket de bucle local en los perfiles de hardware
  y mock. El adaptador de telemetría de Dashboard utiliza esa ruta para las
  suscripciones. La compatibilidad del cliente depende del transporte y
  del origen configurados.
- **Pasarela del operador** — usa HTTPS con TLS mutuo y autenticación por
  certificado en ambos extremos. Las solicitudes requieren el rol
  `dashboard-operator`. El emparejamiento, la autorización temporal vigente
  y el contexto de control válido son requisitos separados. Los perfiles
  mock y heredado carecen de control físico tipado de Gain.
- **Coordinador normalizado** — en hardware tipado combina la presencia
  autorizada, la calibración y la adquisición vigente con la referencia
  manual o la observación de Game. Una aplicación válida genera una
  intención de corta duración. La ausencia del operador, los datos
  obligatorios obsoletos o un cambio de contexto exigen una aplicación nueva.
- **Comprobación final de órdenes** — el puente verifica la vigencia de la
  intención, el origen y la sesión, los valores de encoder y fuerza, los
  límites, los identificadores persistentes y el avance de las confirmaciones.
  En el perfil tipado, Type 0 solicita Idle. El firmware debe confirmar la
  activación antes de enviar el Gain solicitado. La respuesta del firmware
  o un `LastID` coincidente es evidencia del protocolo. El movimiento y el
  tiempo de parada requieren verificación independiente.

El controlador tipado tiene un periodo nominal de 20 ms. La intención
periódica de ROS tiene una vigencia de 100 ms. El controlador embebido y la
parada local independiente siguen a cargo de la seguridad local.
`Send=63` identifica la política de adquisición, que el JSON tipado aplica
sin un campo adicional. Type 5 con Gain cero y Type 0 para Idle tienen
significados distintos en el dispositivo.

El `mode_orchestrator` anterior coordina un experimento heredado opcional
con modos, solicitudes ROS y referencias con vencimiento. Los experimentos de
espera simulada y acceso de red M3/WSS tienen lanzamientos propios. Se
enumeran en la referencia de código y quedan fuera de los cuatro perfiles
del paquete documentado.

## Grabación y exportación { #recording-and-export }

`session_recorder` se inicia con la observación y abre un bag al recibir una
solicitud REC explícita. Se suscribe a la adquisición, al estado y al
contexto opcional de Game, y escribe en rosbag2/SQLite mediante una cola
limitada. La selección determina las copias guardadas. Si necesita IMU y
paquetes sin procesar, revise su selección. La solicitud de REC, el estado
`RECORDING` confirmado, la pausa, la finalización y la conclusión son estados
distintos.

La cola admite hasta 1.024 mensajes y la grabación se divide cada 60 s.
El cliente responsable envía una señal de presencia a 2 Hz nominales.
Tras 2 s sin esa señal, la sesión se finaliza como incompleta. Los errores
de almacenamiento y el desbordamiento de la cola aparecen en el estado.
`COMPLETED` indica que el escritor se ha cerrado y los metadatos finales se
han guardado.

`session_exporter` sirve la biblioteca en un proceso separado. Lista las
sesiones cerradas y ejecuta exportaciones con datos temporales, preservando
el bag original. El perfil de biblioteca usa esta ruta sin EXO conectado.
El bag de esta versión conserva solo parte de la evidencia necesaria para
reconstruir las intenciones normalizadas y sus confirmaciones.

## Estados que se comprueban durante la operación { #state-to-check-during-operation }

| Pregunta | Evidencia |
| --- | --- |
| ¿Está disponible el servicio? | Estado del contenedor y disponibilidad de `/eduexo/recording/library`. |
| ¿Está vigente la telemetría del EXO? | Antigüedad de las muestras de adquisición y retransmisión, origen y sesión, grupos, diagnósticos y flujo dedicado de IMU. |
| ¿El dispositivo informa de Idle? | Modo vigente comunicado por el dispositivo y, en hardware tipado, la fase de transmisión correspondiente. |
| ¿Hay autorización de control válida? | Autorización temporal de la pasarela, contexto, intención y estado del puente. |
| ¿REC está activa o finalizada? | Mensaje reciente de `/eduexo/recording/status` del entorno responsable. |

La [guía de operación](operation.md) explica las comprobaciones de lectura y
qué evidencias reunir antes de cambiar de perfil.
