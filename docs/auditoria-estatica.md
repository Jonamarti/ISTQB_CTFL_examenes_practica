# Auditoría lote 7a: prueba estática

Fuente: CTFL 4.0 ES V01.01, pp. 37–43. 50 registros de cap3, ocho objetivos, IDs y capítulos preservados. Se revisan y reformulan enunciados, opciones y explicaciones; se distinguen errores de mejoras pedagógicas. Moderador y líder son roles distintos; gestor decide qué revisar y aporta recursos; comunicación y análisis determina estado, propiedad y acciones de anomalías. Autor crea y corrige, y no actúa como revisor ni escriba en inspección. La última actividad es corrección y suministro de información. No se presupone análisis de causa raíz obligatorio, orden rígido entre revisión guiada y técnica ni uso obligatorio de lista de comprobación. Se refuerzan productos de trabajo, retroalimentación y valor de la prueba estática. 51 pruebas estructurales, no validación semántica general. No redistribuir PDFs. Pendientes revisión independiente y #4/#5.

## Objetivos

| LO | K | Preguntas |
|---|---|---:|
| FL-3.1.1 | K1 | 4 |
| FL-3.1.2 | K2 | 5 |
| FL-3.1.3 | K2 | 5 |
| FL-3.2.1 | K1 | 2 |
| FL-3.2.2 | K2 | 8 |
| FL-3.2.3 | K1 | 9 |
| FL-3.2.4 | K2 | 12 |
| FL-3.2.5 | K1 | 5 |

## Registro por ID

| ID | LO | K anterior → nuevo | Clave anterior | Clave revisada | Motivo |
|---|---|---|---|---|---|
| ctfl-e01-q14 | FL-3.1.3 | K2 → K2 | La prueba estática también examina artefactos de trabajo que no se ejecutan | La revisión encuentra directamente un defecto y la dinámica provoca un fallo que se analiza después. | Distingue defecto directo y fallo observado. |
| ctfl-e01-q15 | FL-3.2.2 | K2 → K2 | Planificación, Inicio, Revisión individual, Comunicación y análisis, Corrección | Planificación; inicio; revisión individual; comunicación y análisis; corrección y suministro de información. | Denominación oficial de la última actividad. |
| ctfl-e01-q16 | FL-3.2.4 | K1 → K2 | Inspección | Inspección. | Alineación K2. |
| ctfl-e01-q17 | FL-3.2.3 | K2 → K1 | El moderador | Moderador o facilitador. | Distingue moderador y líder; K1. |
| ctfl-e01-q18 | FL-3.2.5 | K1 → K1 | Dar a los revisores margen para repasar el material con antelación | Proporcionar tiempo suficiente para prepararse. | Conserva concepto válido. |
| ctfl-e02-q14 | FL-3.1.3 | K2 → K2 | Desviaciones de los estándares de codificación | Incumplimiento de convenciones de nombres del código. | Evita negar utilidad estática para seguridad o usabilidad. |
| ctfl-e02-q15 | FL-3.2.2 | K2 → K2 | Planificación, inicio, revisión individual, comunicación y análisis, corrección | Inicio de la revisión. | Identifica tareas concretas. |
| ctfl-e02-q16 | FL-3.2.3 | K2 → K1 | El gestor | Gestor. | Retira atribución infundada sobre acciones correctoras; K1. |
| ctfl-e02-q17 | FL-3.2.4 | K2 → K2 | Revisión guiada (walkthrough) | Revisión guiada (walkthrough). | Precisa revisión guiada. |
| ctfl-e02-q18 | FL-3.2.4 | K1 → K2 | El autor | No puede actuar como revisor ni como escriba. | Corrige el matiz normalmente; K2. |
| ctfl-e03-q14 | FL-3.1.1 | K2 → K1 | Software en ejecución | Un contrato de prueba que describe los objetivos de una sesión. | Productos de trabajo y excepción; K1. |
| ctfl-e03-q15 | FL-3.2.4 | K2 → K2 | Inspección | Revisión técnica. | Introduce revisión técnica. |
| ctfl-e03-q16 | FL-3.2.1 | K1 → K1 | Prevención de malentendidos sobre los requisitos | Evitar malentendidos sobre requisitos y comprender antes sus cambios. | Conserva objetivo K1. |
| ctfl-e03-q17 | FL-3.2.3 | K2 → K1 | El escriba | Escriba o grabador. | Armoniza nombre y K1. |
| ctfl-e03-q18 | FL-3.2.4 | K2 → K2 | La madurez del proceso de desarrollo y la criticidad del producto de trabajo | Criticidad, requisitos legales y necesidad de rastro de auditoría. | Reemplaza distractores absurdos. |
| ctfl-e04-q14 | FL-3.1.1 | K2 → K1 | No requiere ejecutar el software y puede examinar productos como requisitos o diseño | Requisitos, planes de prueba, casos de prueba y modelos. | Refuerza variedad de productos; K1. |
| ctfl-e04-q15 | FL-3.2.2 | K2 → K2 | Planificación | Planificación. | Identifica por tareas. |
| ctfl-e04-q16 | FL-3.2.3 | K2 → K1 | El moderador | Líder de la revisión. | Introduce líder; K1. |
| ctfl-e04-q17 | FL-3.2.4 | K1 → K2 | Inspección | Revisión informal. | Amplía revisión informal; K2. |
| ctfl-e04-q18 | FL-3.2.5 | K2 → K1 | Revisar fragmentos pequeños y dar tiempo de preparación a los participantes | Dividirlo en fragmentos pequeños y dar tiempo de preparación. | Ajusta K1. |
| ctfl-e05-q14 | FL-3.1.2 | K1 → K2 | Detectar defectos en etapas tempranas, cuando corregirlos cuesta menos | Puede evitar propagación y reducir retrabajo y coste total. | Valor de estática K2. |
| ctfl-e05-q15 | FL-3.2.4 | K2 → K2 | Inspección | En la guiada la revisión individual previa no es requisito; la inspección sigue el proceso genérico completo. | Compara en lugar de repetir formalidad. |
| ctfl-e05-q16 | FL-3.2.3 | K2 → K1 | Al escribano (scribe) | Autor. | Cubre autor K1. |
| ctfl-e05-q17 | FL-3.2.4 | K2 → K2 | El autor presenta el producto de trabajo y los participantes lo recorren y comentan de forma flexible | Revisión guiada (walkthrough). | No impone formalidad fija. |
| ctfl-e05-q18 | FL-3.2.2 | K2 → K2 | Corregir el código durante la reunión de revisión | Analizar la anomalía, decidir su estado, propiedad y acciones necesarias. | Elimina análisis de causa raíz obligatorio. |
| ctfl-e06-q14 | FL-3.1.1 | K1 → K1 | Los productos de trabajo (requisitos, diseño, código) sin ejecutarlos | Para revisión deben poder leerse y comprenderse; para análisis estático necesitan estructura comprobable. | Distingue requisitos. |
| ctfl-e06-q15 | FL-3.2.3 | K2 → K1 | El moderador | Moderador. | Separa organización y facilitación; K1. |
| ctfl-e06-q16 | FL-3.2.4 | K2 → K2 | La inspección es más formal, con roles, listas de verificación, métricas y un proceso riguroso | La técnica busca consenso y decisiones técnicas con revisores cualificados y moderador; la inspección sigue el proceso completo y recoge métricas. | No presupone checklist obligatorio. |
| ctfl-e06-q17 | FL-3.1.2 | K2 → K2 | Detectar defectos en los requisitos antes de empezar a codificar | Mejora comprensión compartida, comunicación y calidad antes de implementar. | Valor colaborativo y validación. |
| ctfl-e06-q18 | FL-3.1.3 | K2 → K2 | La omisión de un requisito de negocio en la especificación | Código inalcanzable. | Evita afirmar que omisiones sólo se detectan estáticamente. |
| ctfl-e07-q14 | FL-3.2.4 | K2 → K2 | La inspección sigue un proceso riguroso con roles definidos y métricas; la informal no tiene proceso establecido | La inspección sigue el proceso genérico completo y recopila métricas; la informal no exige proceso definido ni salida formal documentada. | Evita orden rígido entre guiada y técnica. |
| ctfl-e07-q15 | FL-3.2.2 | K2 → K2 | El gestor | Comunicación y análisis. | Corrige atribución de decisiones al gestor. |
| ctfl-e07-q16 | FL-3.2.5 | K1 → K1 | Evaluar el desempeño de los participantes durante la revisión | Usar la revisión para evaluar el desempeño de los participantes. | Conserva K1. |
| ctfl-e07-q17 | FL-3.1.1 | K2 → K1 | Análisis estático | Código fuente con sintaxis formal. | Corrige errata; requisito estructural K1. |
| ctfl-e07-q18 | FL-3.1.2 | K2 → K2 | Reduce el coste de corrección porque los defectos se encuentran antes de que se propaguen | Aunque revisar cuesta, el coste total puede ser menor por reducir correcciones tardías. | Matiza coste. |
| ctfl-e08-q14 | FL-3.1.2 | K2 → K2 | Puede detectar defectos en requisitos y diseño antes de codificar | Evitar que inconsistencias se propaguen y mejorar la confianza en los productos. | Diversifica valor. |
| ctfl-e08-q15 | FL-3.2.2 | K2 → K2 | Planificación, Inicio, Revisión individual, Comunicación y análisis, Corrección | Revisión individual. | Identifica tareas. |
| ctfl-e08-q16 | FL-3.2.3 | K2 → K1 | El moderador | Escriba. | Elimina confusión moderador y líder; K1. |
| ctfl-e08-q17 | FL-3.2.5 | K1 → K1 | Definir objetivos claros y dar tiempo de preparación a los participantes | Objetivos claros, criterios de salida medibles y tiempo suficiente de preparación. | Precisa criterios medibles. |
| ctfl-e08-q18 | FL-3.2.4 | K2 → K2 | Inspección | Un mismo producto puede examinarse con distintos tipos de revisión según objetivos y contexto. | Combinación de tipos. |
| ctfl-e09-q14 | FL-3.1.3 | K2 → K2 | Análisis estático | La primera puede apoyarse en prueba estática; la segunda requiere dinámica. | Compara características de calidad. |
| ctfl-e09-q15 | FL-3.2.2 | K2 → K2 | Corrección y cierre | Corrección y suministro de información. | Usa término exacto de última actividad. |
| ctfl-e09-q16 | FL-3.2.3 | K2 → K1 | El escribano | Revisor. | Introduce rol revisor K1. |
| ctfl-e09-q17 | FL-3.2.5 | K2 → K1 | Dar a los participantes margen para repasar el material con antelación | Integrarlas en la cultura y proporcionar retroalimentación a implicados y autores. | Amplía factores de éxito. |
| ctfl-e09-q18 | FL-3.2.1 | K2 → K1 | El grado de estructura, uso de roles y requisitos de documentación | Concentrar el desarrollo en prestaciones que aportan más valor y afectan positivamente a riesgos identificados. | Refuerza retroalimentación K1. |
| ctfl-e10-q14 | FL-3.1.2 | K2 → K2 | Puede detectar defectos en los requisitos antes de que se codifiquen | Apoya validación, comprensión compartida y confianza en el producto. | Introduce validación. |
| ctfl-e10-q15 | FL-3.2.2 | K2 → K2 | Planificación | Sí, el proceso es flexible y puede invocarse varias veces para completar el producto. | Flexibilidad del proceso. |
| ctfl-e10-q16 | FL-3.2.4 | K2 → K2 | Inspección | Inspección. | Corrige enunciado incoherente. |
| ctfl-e10-q17 | FL-3.2.3 | K2 → K1 | El gestor | Gestor: decide qué revisar y proporciona recursos; líder: organiza la revisión y selecciona participantes. | Corrige atribuciones al gestor; K1. |
| ctfl-e10-q18 | FL-3.1.3 | K2 → K2 | Examinar el código y otros artefactos sin ejecutarlos para detectar defectos | Puede identificar directamente defectos de interfaz antes de que se manifiesten mediante fallos durante ejecución. | Complementariedad y defectos de interfaz. |
