# Operación y diagnóstico { #operation-troubleshooting }

Ejecute estos ejemplos desde el paquete de código fuente del 4 de diciembre
de 2026, ya extraído y configurado, con la imagen construida. Identifique el
perfil, el contenedor y los puntos de conexión en
[Requisitos y contenedores](requirements.md).

## Empezar con el mock UDP { #start-with-the-udp-mock }

Confirme `MODEXO_MODE=udp_mock` en `.env`. Los valores predeterminados son
dominio ROS 44, TCP `127.0.0.1:10011` y UDP de bucle local 23911/20211.
Use dos terminales.

**Terminal 1 — iniciar y seguir los registros**

<!-- include: mock_start -->

Use `start` cuando la extracción aún no tenga contenedor. Si ya está en
marcha, siga sus registros. Para reemplazar un contenedor detenido o aplicar
un cambio de perfil, use `recreate`, que comprueba la grabación primero.

**Terminal 2 — comprobar la disponibilidad e inspeccionar el grafo**

<!-- include: mock_status -->

`health` indica éxito cuando el servicio de biblioteca está disponible.
`status` lista el grafo e informa del estado de la pasarela en este perfil.
`shell` carga Jazzy y el overlay del espacio de trabajo. Dentro de esa
terminal, ejecute comandos de ROS de solo lectura.

<!-- include: mock_inspect -->

Con los valores predeterminados, deben aparecer Jazzy, dominio 44 y
descubrimiento en localhost. Mientras fluye la telemetría, las muestras
de adquisición y retransmisión deben indicar `source: udp_mock` y
avanzar. El simulador hace una pausa de alrededor de 1 s tras unos 15 s
y se recupera. Observe el corte y la recuperación en el registro.
El código 124 de `hz` cierra la ventana de observación. En `echo --once`
indica que no llegó un mensaje dentro de ese intervalo.

El mock solicita `ENC` y `FOR`. Permite verificar el procesamiento UDP
y el grafo ROS sin un dispositivo físico. Una muestra válida del relay
verifica el tramo de retransmisión ROS. La entrada real en Game requiere
un reproductor compatible.

## Reproducción y biblioteca { #replay-and-library }

Finalice REC si está activa y detenga el entorno desde su extracción original.

<!-- include: profile_stop -->

En `.env`, defina `MODEXO_MODE` como `replay` o `library`. Los valores
predeterminados documentados son `MODEXO_ROS_DOMAIN_ID=42` y
`MODEXO_TCP_PORT=10000`. Inicie el perfil elegido mediante los comandos
de gestión.

<!-- include: profile_restart -->

Para la reproducción, inspeccione `/eduexo_replay/telemetry` mientras
avanza. El archivo se reproduce una vez y el nodo deja de publicar al
llegar al final. Las muestras dejan de estar vigentes. La salida del
relay de Unity mantiene su nombre predeterminado.

En el perfil de biblioteca, ejecute `bash scripts/manage.sh health` y
entre con `bash scripts/manage.sh shell` para listar las sesiones.

<!-- include: library_list -->

Una respuesta correcta contiene una lista `sessions`, que puede estar
vacía, y la raíz de grabaciones en el equipo. Use identificadores de
sesiones finalizadas al revisar o exportar grabaciones. En este perfil
solo se inician el exportador y ROS-TCP. La protección del grabador no se
aplica a la parada.

## Adquisición de hardware en Idle { #hardware-idle-acquisition }

Use hardware tras superar las comprobaciones de software y confirmar el
perfil de firmware, el IPv4 del dispositivo y la parada local independiente.
Finalice REC y detenga el perfil anterior con su iniciador. Si trabaja en
otro PC, verifique que tiene la misma revisión y la imagen correspondiente.
Las imágenes o reproductores construidos requieren una transferencia
independiente con comprobación de integridad.

Use `MODEXO_MODE=hardware`, `MODEXO_ROS_DOMAIN_ID=42`,
`MODEXO_TCP_PORT=10000` y el `MODEXO_REMOTE_IP` confirmado. Seleccione
`MODEXO_WIRE_PROFILE=eduexo_json_6g_v1` con firmware compatible y evidencia
de la parada local independiente. Las dos opciones registran esos requisitos.
Un dispositivo heredado requiere el perfil `legacy` correspondiente y la
conversión verificada del encoder. Ambos perfiles de hardware solicitan
los seis grupos.

**Terminal 1 — iniciar el perfil de hardware y mantener visibles los registros**

<!-- include: hardware_start -->

Busque `Type=0 (Idle)`, `Send=63` y los seis grupos solicitados. Type 0
solicita Idle en el perfil tipado. `Send=63` describe la política de
adquisición. El registro inicial puede informar de la disponibilidad
mientras la adquisición sigue funcionando.

**Terminal 2 — comprobar la adquisición completa de forma pasiva**

<!-- include: hardware_check -->

Durante seis segundos, la comprobación se suscribe a la telemetría ROS sin
procesar, al relay de Unity, a la IMU dedicada, a los diagnósticos del puente
y a `SystemState`. En hardware tipado también comprueba el estado de
transmisión. El procedimiento emplea únicamente suscripciones ROS.

Compare las secciones **ROS** y **UNITY**. UNITY se refiere a la
retransmisión ROS para Game. Para cada grupo, registre si se recibió,
si hay un valor disponible, el número de muestras y la tasa observada.
Incluya antigüedad, origen y sesión.

| Grupo solicitado por `Send=63` | Bit de máscara | Qué comprobar |
| --- | ---: | --- |
| `ENC` | 1 | Muestra válida del encoder del codo, recibida. |
| `FOR` | 2 | Muestra válida del canal de fuerza, recibida. |
| `EMG1` | 4 | Grupo recibido y valor disponible en el canal 1. |
| `EMG2` | 8 | Grupo recibido y valor disponible en el canal 2. |
| `IMU` | 16 | Grupo y valores disponibles, más una muestra reciente de `/eduexo/imu`. |
| `ACT` | 32 | Grupo recibido. El valor puede no estar disponible en Idle. |

Espere **6/6 grupos**, `missing=none`, telemetría y relay válidos y
recientes, `SystemState` vigente con `OK` e Idle solicitado, y `PASS`
al final. El límite de antigüedad de las muestras principales es de
0,5 s. El hardware tipado requiere además que el dispositivo informe
recientemente del modo 0 y que haya una transmisión Type 0 coincidente.
Valores EMG o IMU nulos o ausentes impiden la aprobación estricta.
Mantenga la máscara y localice la etapa donde se produce el fallo.

La adquisición se inicia con REC inactiva. Antes de grabar, revise
los campos de almacenamiento, incluidas IMU y la selección de paquetes
sin procesar. Conserve la selección personalizada explícita. Tras grabar,
espere a la finalización y detenga con `bash scripts/manage.sh stop`.
Ctrl+C al seguir registros cierra la vista. El contenedor sigue en marcha.

## Diagnóstico { #troubleshooting }

| Observación | Siguiente comprobación |
| --- | --- |
| Docker no está disponible o se deniega el acceso | Compruebe `docker info`, Compose v2 y Buildx. Guarde el error y la versión del equipo. |
| Puerto ocupado o proyecto controlado por otra extracción | Identifique al responsable, finalice REC y detenga con el iniciador correspondiente. El contenedor usa los puertos del equipo. |
| Faltan nodos o tópicos | En `manage.sh shell`, compruebe `ROS_DISTRO`, `ROS_DOMAIN_ID`, descubrimiento, espacio de nombres y overlay. Compare con la [tabla de perfiles](requirements.md#runtime-profiles). |
| El tópico existe pero `echo` no recibe | Inspeccione los extremos y QoS con `ros2 topic info <topic> --verbose`. Use best effort en el tópico de adquisición y verifique antigüedad, validez y origen. |
| Telemetría vigente con retransmisión ausente | Revise `unity_bridge`, espacio de nombres de entrada, origen esperado y vigencia. Inspeccione el tópico de retransmisión antes que el cliente. |
| La comprobación de salud pasa, la adquisición falla | Lea los diagnósticos y grupos de los dos terminales. Compruebe perfil, firmware, unidades, IPv4 y disponibilidad reciente en ambos flujos. |
| Parada o recreación bloqueada | Identifique el grabador responsable y espere `IDLE` o `COMPLETED` reciente. La ausencia o caducidad del estado bloquea la transición. |

## Registro de verificación { #verification-record }

Registre fecha, operador, equipo y arquitectura, versiones de Docker y
Compose, ID de imagen, revisión, perfil, frecuencias y salida. Documente
por separado pruebas básicas, mock ROS, reproducción, hardware y clientes.
Mantenga fuera de los resultados públicos direcciones reales, credenciales
y grabaciones.

| Etapa | Evidencia para esta edición |
| --- | --- |
| Código y paquete | El registro del 4 de diciembre recoge comprobaciones del archivo, manifiesto y Compose. Las revisiones de código usaron pruebas sin conexión. Son resultados históricos. |
| Jazzy nativo, mock y reproducción | No se ha recibido una nueva ejecución de este paquete para la edición. El operador puede ejecutar `bash scripts/manage.sh test` en el contenedor aislado y adjuntar la salida y observaciones de mock y reproducción. |
| Adquisición física | Pendiente de verificación en esta edición. El operador realiza y registra la prueba Idle de dos terminales en la instalación correspondiente. |
| Game o Dashboard remoto | Pendiente de verificación en esta edición. Relay y servicios cubren el lado del Orchestrator. La aceptación del cliente requiere una prueba con la aplicación compatible. |

En esta revisión, la solicitud Idle del observador pasivo y la vista de
control tipado representan estados separados. Algunas observaciones de la
pasarela tienen comprobaciones incompletas de procedencia y vigencia.
Use evidencia en directo de la etapa que esté evaluando.
