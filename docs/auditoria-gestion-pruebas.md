# Auditoría lote 3: gestión de las actividades de prueba

## Referencias

- Programa de estudio CTFL v4.0 ES V01.01 (21-04-2023), objetivos de aprendizaje p. 59 y apartados 5.1–5.5, pp. 60–72.
- Modelo D Answers v1.4, preguntas 30–36, pp. 28–31: estima esfuerzo, priorización adicional, cuadrantes, nivel de riesgo y clasificación de riesgos. No se reproducen las preguntas oficiales.

## Resultados

Se revisan los 80 registros etiquetados cap5, todas las opciones y explicaciones; se registra LO y K en cada uno. Las otras preguntas que puedan corresponder al capítulo por su contenido pero estén etiquetadas en otro capítulo quedan pendientes de la auditoría general (#3/#4).

- Se confirma que los cálculos originales de tres puntos examinados son aritméticamente correctos, no se califican como erróneos por repetir la técnica. Se diversifican por proporción, extrapolación, estimación ponderada, desviación y esfuerzo acumulado. El póker de planificación con mayoría explícita era resoluble bajo su regla, pero no representaba el consenso de Delphi de banda ancha del syllabus.
- Se incorporan 10 ejercicios de priorización (FL-5.1.5) y 7 de riesgo cuantitativo (FL-5.2.1, K1), antes ausentes en este conjunto. Se corrige el recuento por categorías, no se fuerza el blueprint.
- e03-q37: la clave anterior era incorrecta; el autor y su rol figuran en §5.5, p.72; la línea exacta de código no figura como campo típico. Se sustituye por completar el informe a partir de una anomalía. e10-q30: cobertura de rama es métrica de cobertura en el catálogo, no de avance. Se corrigen niveles K de pirámide, métricas, informes y preparación de informes de defecto. Se añaden cuadrantes y planificación de la entrega/iteración.
- 55 preguntas con ajustes de enunciado/opciones/explicaciones; las restantes conservan contenido y reciben trazabilidad y, cuando procede, K corregido. No todas las revisadas tenían errores de respuesta.
- 27 claves verificadas mediante modelos de cálculo; tres pruebas de oráculo, 80 comprobaciones de trazabilidad y una de inventario. Las comprobaciones de trazabilidad no prueban la verdad de explicaciones conceptuales.
- IDs y capítulos se preservan; las estadísticas históricas de revisiones semánticas requieren #5. No se fusiona ni altera el motor. PR apilada sobre #10; validar primero las PR previas.

## Cobertura por objetivo en estos 80 registros

| LO | K | Preguntas |
|---|---|---:|
| FL-5.1.1 | K2 | 3 |
| FL-5.1.2 | K1 | 2 |
| FL-5.1.3 | K2 | 3 |
| FL-5.1.4 | K3 | 10 |
| FL-5.1.5 | K3 | 10 |
| FL-5.1.6 | K1 | 5 |
| FL-5.1.7 | K2 | 3 |
| FL-5.2.1 | K1 | 7 |
| FL-5.2.2 | K2 | 8 |
| FL-5.2.3 | K2 | 1 |
| FL-5.2.4 | K2 | 2 |
| FL-5.3.1 | K1 | 8 |
| FL-5.3.2 | K2 | 7 |
| FL-5.3.3 | K2 | 1 |
| FL-5.4.1 | K2 | 4 |
| FL-5.5.1 | K3 | 6 |

## Registro por ID

| ID | LO | K anterior → nuevo | Clave anterior | Clave revisada | Motivo |
|---|---|---|---|---|---|
| ctfl-e01-q29 | FL-5.2.2 | K2 → K2 | El sistema tarda en responder más de lo pactado con el usuario | El sistema tarda en responder más de lo pactado con el usuario | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e01-q30 | FL-5.2.1 | K2 → K1 | Los implicados tienen expectativas imprecisas | 2000 | Introduce cálculo cuantitativo de riesgo según FL-5.2.1 (K1). |
| ctfl-e01-q31 | FL-5.1.4 | K3 → K3 | 10 horas | 2 | Diversifica técnicas de estimación y explicita unidades, método y redondeo. |
| ctfl-e01-q32 | FL-5.1.5 | K3 → K3 | 2 | A | Sustituye estimaciones repetidas por aplicación de priorización; diferencia cobertura total/adicional y dependencias. |
| ctfl-e01-q33 | FL-5.1.6 | K2 → K1 | Pruebas de componente (unitarias) | Pruebas de componente (unitarias) | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. Explicita variante del modelo, evita ubicación rígida de niveles. |
| ctfl-e01-q34 | FL-5.3.1 | K2 → K1 | Tiempo medio entre fallos (MTBF) | Tiempo medio entre fallos (MTBF) | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. Diferencia categorías de métricas sin negar su utilidad. |
| ctfl-e01-q35 | FL-5.3.2 | K1 → K2 | Informe de compleción de la prueba | Informe de compleción de la prueba | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. No presenta la planificación como exclusivamente inicial. |
| ctfl-e01-q36 | FL-5.4.1 | K2 → K2 | Controlar las versiones de los productos de prueba y asegurar que todos trabajan con la versión correcta | Controlar las versiones de los productos de prueba y asegurar que todos trabajan con la versión correcta | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e01-q37 | FL-5.5.1 | K2 → K3 | Pasos para reproducir el defecto y resultado esperado vs real | Versión 2.4, Chrome; introducir correo válido y pulsar Registrar; esperado: cuenta creada; real: error 500; adjuntar registro de red | Ejercicio original de preparación de informe, no simple recuerdo. |
| ctfl-e02-q28 | FL-5.2.4 | K2 → K2 | Implementar acciones para reducir la probabilidad o el impacto del riesgo | Implementar acciones para reducir la probabilidad o el impacto del riesgo | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e02-q29 | FL-5.2.1 | K2 → K1 | El presupuesto de prueba es insuficiente | 3000 | Introduce cálculo cuantitativo de riesgo según FL-5.2.1 (K1). |
| ctfl-e02-q30 | FL-5.1.4 | K3 → K3 | 11 | 60 | Diversifica técnicas de estimación y explicita unidades, método y redondeo. |
| ctfl-e02-q31 | FL-5.1.5 | K3 → K3 | 2,67 | C | Sustituye estimaciones repetidas por aplicación de priorización; diferencia cobertura total/adicional y dependencias. |
| ctfl-e02-q32 | FL-5.1.6 | K2 → K1 | Muchas pruebas unitarias, algunas de integración, pocas E2E | Muchas pruebas unitarias, algunas de integración, pocas E2E | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. Explicita modelo de tres capas. |
| ctfl-e02-q33 | FL-5.3.1 | K2 → K1 | Porcentaje de casos de prueba ejecutados | Porcentaje de casos de prueba ejecutados | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. Separa avance y cobertura. |
| ctfl-e02-q34 | FL-5.3.2 | K2 → K2 | Resumen de pruebas realizadas, métricas, defectos no resueltos y riesgos no mitigados | Resumen de pruebas realizadas, métricas, defectos no resueltos y riesgos no mitigados | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. Evita descartar información presupuestaria pertinente. |
| ctfl-e02-q35 | FL-5.1.3 | K2 → K2 | El entorno de prueba está listo y disponible | El entorno de prueba está listo y disponible | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. Matiza criterios dependientes del nivel. |
| ctfl-e02-q36 | FL-5.4.1 | K2 → K2 | Gestión de la configuración | Gestión de la configuración | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e02-q37 | FL-5.5.1 | K2 → K3 | Prioridad es urgencia de corrección; severidad es impacto en el sistema | Severidad baja por su impacto funcional y prioridad alta por la urgencia de la demostración | Aplicación de severidad y prioridad al informe. |
| ctfl-e03-q28 | FL-5.2.2 | K2 → K2 | El sistema no cumple los requisitos de accesibilidad | El sistema no cumple los requisitos de accesibilidad | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e03-q29 | FL-5.2.1 | K2 → K1 | El riesgo que queda después de aplicar las medidas de mitigación | 1000 | Introduce cálculo cuantitativo de riesgo según FL-5.2.1 (K1). |
| ctfl-e03-q30 | FL-5.1.4 | K3 → K3 | 8 | 12 | Diversifica técnicas de estimación y explicita unidades, método y redondeo. |
| ctfl-e03-q31 | FL-5.1.5 | K3 → K3 | 8 | D | Sustituye estimaciones repetidas por aplicación de priorización; diferencia cobertura total/adicional y dependencias. |
| ctfl-e03-q32 | FL-5.1.7 | K2 → K2 | Herramientas basadas en GUI (Interfaz Gráfica de Usuario) | Q3: negocio, critica al producto | Introduce cuadrantes, evita equiparar toda E2E a GUI. |
| ctfl-e03-q33 | FL-5.3.1 | K2 → K1 | Densidad de defectos (defectos/tamaño del producto) | Densidad de defectos (defectos/tamaño del producto) | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e03-q34 | FL-5.3.2 | K2 → K2 | Los implicados del proyecto (gestores, desarrolladores, negocio) | Los implicados del proyecto (gestores, desarrolladores, negocio) | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. Evita excluir un departamento categóricamente. |
| ctfl-e03-q35 | FL-5.1.1 | K1 → K2 | Plan de prueba | Plan de prueba | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e03-q36 | FL-5.4.1 | K2 → K2 | Crear una nueva versión del script en el repositorio de pruebas | Crear una nueva versión del script en el repositorio de pruebas | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e03-q37 | FL-5.5.1 | K2 → K3 | Nombre del usuario que reportó | Resultado esperado: el pedido válido debe confirmarse | Corrige clave falsa sobre autor y distractor de línea de código ambiguo. |
| ctfl-e04-q35 | FL-5.2.2 | K2 → K2 | El sistema no cumple los requisitos de rendimiento | El sistema no cumple los requisitos de rendimiento | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e04-q36 | FL-5.1.4 | K3 → K3 | 10 | 10 | Diversifica técnicas de estimación y explicita unidades, método y redondeo. |
| ctfl-e04-q37 | FL-5.1.5 | K3 → K3 | 2,67 | C | Sustituye estimaciones repetidas por aplicación de priorización; diferencia cobertura total/adicional y dependencias. |
| ctfl-e04-q38 | FL-5.1.7 | K2 → K2 | En cantidad mínima, en la cúspide | Q1 | Introduce cuadrantes y aplicación de sus dos ejes. |
| ctfl-e04-q39 | FL-5.3.2 | K2 → K2 | Resumen de las pruebas realizadas y de los defectos no resueltos | Resumen de las pruebas realizadas y de los defectos no resueltos | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e05-q35 | FL-5.2.2 | K2 → K2 | Falta de personal cualificado para las pruebas | Falta de personal cualificado para las pruebas | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e05-q36 | FL-5.1.4 | K3 → K3 | 7 | 28 | Diversifica técnicas de estimación y explicita unidades, método y redondeo. |
| ctfl-e05-q37 | FL-5.1.5 | K3 → K3 | 2 | B | Sustituye estimaciones repetidas por aplicación de priorización; diferencia cobertura total/adicional y dependencias. |
| ctfl-e05-q38 | FL-5.1.6 | K2 → K1 | Las pruebas de componente/unitarias, numerosas y rápidas | Las pruebas de componente/unitarias, numerosas y rápidas | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e05-q39 | FL-5.3.2 | K2 → K2 | Monitorización de la prueba | Desviación, obstáculos, métricas, riesgos nuevos y pruebas previstas para el siguiente periodo | Vincula la monitorización con el contenido del informe y LO explícito. |
| ctfl-e06-q35 | FL-5.2.2 | K2 → K2 | La aplicación no tolera los picos de carga previstos | La aplicación no tolera los picos de carga previstos | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e06-q36 | FL-5.1.4 | K3 → K3 | 6 | 180 | Diversifica técnicas de estimación y explicita unidades, método y redondeo. |
| ctfl-e06-q37 | FL-5.1.5 | K3 → K3 | 2 | C | Sustituye estimaciones repetidas por aplicación de priorización; diferencia cobertura total/adicional y dependencias. |
| ctfl-e06-q38 | FL-5.1.7 | K2 → K2 | Son mucho más numerosas y rápidas de ejecutar | Q4: tecnología, critica al producto | Introduce cuadrantes, distingue rendimiento de usabilidad. |
| ctfl-e06-q39 | FL-5.3.2 | K2 → K2 | El informe de progreso de la prueba | El informe de progreso de la prueba | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e07-q29 | FL-5.2.2 | K2 → K2 | El sistema no cumple los requisitos de accesibilidad | El sistema no cumple los requisitos de accesibilidad | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e07-q30 | FL-5.3.1 | K2 → K1 | Porcentaje de casos de prueba ejecutados respecto al total planificado | Porcentaje de casos de prueba ejecutados respecto al total planificado | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. Separa categorías de métricas. |
| ctfl-e07-q31 | FL-5.1.4 | K3 → K3 | 8,33 | 10 | Diversifica técnicas de estimación y explicita unidades, método y redondeo. |
| ctfl-e07-q32 | FL-5.1.5 | K3 → K3 | 2,67 | A | Sustituye estimaciones repetidas por aplicación de priorización; diferencia cobertura total/adicional y dependencias. |
| ctfl-e07-q33 | FL-5.1.1 | K2 → K2 | Plan de prueba | Plan de prueba | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e07-q34 | FL-5.5.1 | K2 → K3 | Pasos para reproducir, resultado esperado vs real, evidencias y severidad | Datos de 201 filas, pasos de exportación, resultado esperado (archivo generado), resultado real (error) y log | Preparación de informe a partir de un fallo reproducible. |
| ctfl-e07-q35 | FL-5.2.3 | K2 → K2 | Identificar, analizar, priorizar y gestionar los riesgos del producto y del proyecto | Dedicar mayor esfuerzo y cobertura a los cálculos, y priorizar los casos que ejercitan ese riesgo | Añade LO sobre influencia del análisis de riesgo. |
| ctfl-e07-q36 | FL-5.2.1 | K2 → K1 | El riesgo que queda después de aplicar todas las acciones de mitigación previstas | 1800 | Introduce cálculo cuantitativo de riesgo según FL-5.2.1 (K1). |
| ctfl-e07-q37 | FL-5.4.1 | K2 → K2 | Gestión de la configuración | Gestión de la configuración | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e08-q29 | FL-5.2.4 | K2 → K2 | Mitigar el riesgo | Mitigar el riesgo | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. Evita interpretar transferencia como eliminación de responsabilidad. |
| ctfl-e08-q30 | FL-5.3.1 | K2 → K1 | Tiempo medio entre fallos (MTBF) | Tiempo medio entre fallos (MTBF) | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e08-q31 | FL-5.1.4 | K3 → K3 | 12 | 12 | Diversifica técnicas de estimación y explicita unidades, método y redondeo. |
| ctfl-e08-q32 | FL-5.1.5 | K3 → K3 | 2 | B | Sustituye estimaciones repetidas por aplicación de priorización; diferencia cobertura total/adicional y dependencias. |
| ctfl-e08-q33 | FL-5.3.2 | K2 → K2 | Informe de avance de la prueba | Informe de avance de la prueba | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e08-q34 | FL-5.5.1 | K2 → K3 | El esquema de la base de datos del sistema | El resultado real observado («operación fallida») y la evidencia pertinente | Sustituye pregunta de campo esencial por preparación contextual. |
| ctfl-e08-q35 | FL-5.2.1 | K2 → K1 | Falta de presupuesto para las herramientas de prueba | 3000 | Introduce cálculo cuantitativo de riesgo según FL-5.2.1 (K1). |
| ctfl-e08-q36 | FL-5.3.1 | K2 → K1 | Densidad de defectos (defectos por unidad de tamaño del producto) | Densidad de defectos (defectos por unidad de tamaño del producto) | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e08-q37 | FL-5.1.2 | K1 → K1 | Informe de compleción de la prueba | Planificación de la iteración | Añade contribución del probador a planificación de iteración (K1). |
| ctfl-e09-q29 | FL-5.2.2 | K2 → K2 | El sistema no es lo bastante seguro | El sistema no es lo bastante seguro | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e09-q30 | FL-5.3.1 | K2 → K1 | Número total de defectos abiertos en el proyecto | Número total de defectos abiertos en el proyecto | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e09-q31 | FL-5.1.4 | K3 → K3 | 11 | 3,67 | Diversifica técnicas de estimación y explicita unidades, método y redondeo. |
| ctfl-e09-q32 | FL-5.1.5 | K3 → K3 | 3,67 | B | Sustituye estimaciones repetidas por aplicación de priorización; diferencia cobertura total/adicional y dependencias. |
| ctfl-e09-q33 | FL-5.1.6 | K2 → K1 | Son numerosas, rápidas y baratas | Son numerosas, rápidas y baratas | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e09-q34 | FL-5.1.3 | K2 → K2 | Que la base de prueba esté disponible y el entorno esté listo | Que la base de prueba esté disponible y el entorno esté listo | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. Aclara criterios dependientes del nivel. |
| ctfl-e09-q35 | FL-5.5.1 | K2 → K3 | La severidad mide el impacto; la prioridad mide la urgencia de corrección | Severidad alta por impacto y prioridad alta por bloqueo de la entrega | Aplica atributos del informe en un contexto concreto. |
| ctfl-e09-q36 | FL-5.2.1 | K2 → K1 | Mitigar | 300 | Introduce cálculo cuantitativo de riesgo según FL-5.2.1 (K1). |
| ctfl-e09-q37 | FL-5.3.3 | K2 → K2 | El progreso real versus el plan, con métricas e impedimentos | Un cuadro de mando en línea con métricas y contexto, complementado con informes según las necesidades de los implicados | Añade LO de comunicación del estado. |
| ctfl-e10-q29 | FL-5.2.2 | K2 → K2 | El cronograma del proyecto se retrasa por falta de recursos | El cronograma del proyecto se retrasa por falta de recursos | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e10-q30 | FL-5.3.1 | K2 → K1 | Cobertura de rama alcanzada | Cobertura de rama alcanzada | Corrige confusión entre métricas de avance y de cobertura. |
| ctfl-e10-q31 | FL-5.1.4 | K3 → K3 | 7 | 42 | Diversifica técnicas de estimación y explicita unidades, método y redondeo. |
| ctfl-e10-q32 | FL-5.1.5 | K3 → K3 | 1,67 | A | Sustituye estimaciones repetidas por aplicación de priorización; diferencia cobertura total/adicional y dependencias. |
| ctfl-e10-q33 | FL-5.1.6 | K2 → K1 | Pruebas E2E | Pruebas E2E | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. No identifica API con un único nivel. |
| ctfl-e10-q34 | FL-5.1.1 | K2 → K2 | Caso de prueba | Plan de prueba | Reemplaza pregunta sobre caso de prueba sin LO de capítulo 5 claro. |
| ctfl-e10-q35 | FL-5.2.1 | K2 → K1 | Implementar acciones que reduzcan la probabilidad o el impacto del riesgo | 4500 | Introduce cálculo cuantitativo de riesgo según FL-5.2.1 (K1). |
| ctfl-e10-q36 | FL-5.1.3 | K2 → K2 | Que se alcance el nivel de cobertura definido | Que se alcance el nivel de cobertura definido | Conserva la clave tras contraste de opciones; añade LO/página y alinea K oficial. |
| ctfl-e10-q37 | FL-5.1.2 | K1 → K1 | Calcular E = (O + 4M + P) / 6 | Participar en riesgos, estimación de esfuerzo de las historias y definición del enfoque de prueba de la entrega | Añade planificación de entrega, elimina pregunta repetida de fórmula K1 mal alineada. |
