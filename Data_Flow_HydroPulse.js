flowchart TD
    A[External Weather APIs<br>(Open-Meteo, Meteostat)] -->|fetching rainfall data| C[hydropulse-ingestor<br>(Java service)<br>- map inbound data]
    B[External River APIs<br>(IMGW)] -->|fetching river levels data| C
    C -->|Kafka topic: hydropulse.rain| D[hydropulse-forecast<br>(Python ML)<br>- data transformation <br>- feature engineering<br>- rainfall forecast]
    C -->|Kafka topic: hydropulse.river_level| E[hydropulse-forecast<br>(Python ML)<br>- data transformation<br>- feature engineering<br>- rain level forecast]
    D -->|Kafka topic: hydropulse.rain_predictions| F[hydropulse-api<br>(Java service)<br>- REST API / Alerts]
    E -->|Kafka topic: hydropulse.river_predictions| F
    F --> G[Users / UI<br>- dashboard / alert system]