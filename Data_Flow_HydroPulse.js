flowchart TD
A[External Weather APIs Open-Meteo, Meteostat] -->|fetching rainfall data| C[hydropulse-ingestor *Java service* - *map inbound data*]
B[External River APIs IMGW] -->|fetching river levels data| C
C -->|Kafka topic: hydropulse.rain| D[hydropulse-forecast - rain *Python ML - data transformation - feature engineering - rainfall forecast*]
C -->|Kafka topic: hydropulse.river_level| E[hydropulse-forecast - river level *Python ML - data transformation - feature engineering - river level forecast*]
D -->|Kafka topic: hydropulse.rain_predictions| F[hydropulse-api *Java service - REST API / Alerts*]
E -->|Kafka topic: hydropulse.river_predictions| F
F --> G[Users / UI - *dashboard / alert system*]