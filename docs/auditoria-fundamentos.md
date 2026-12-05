# Auditoría lote 5: fundamentos del proceso de prueba

## Fuente y alcance

Programa de estudio CTFL v4.0 ES V01.01 (21-04-2023), p.15 (objetivos), pp.16–26 (§1.1–1.5). Se revisan los 70 registros etiquetados cap1, incluyendo clave y distractores. Se mantienen los IDs y capítulos; se sustituyen preguntas redundantes o cuyo contenido encaja mejor en otro capítulo por preguntas originales del capítulo 1. No se modifica la distribución de presets; pendiente #4. No se redistribuyen los PDF oficiales.

## Hallazgos

- e01-q03 y e04-q02: distinguir la equivocación humana de la persona y de condiciones que la favorecen. e05-q02: el estado de una prueba fallida no demuestra por sí solo un fallo del objeto de prueba; se debe comprobar el comportamiento observado. Los defectos pueden existir en documentación, código y artefactos de soporte, y no todos se manifiestan. El fallo también puede deberse a condiciones ambientales.
- Prueba y depuración son actividades distintas, no roles exclusivos; la prueba de confirmación comprueba la corrección. La depuración de un defecto identificado estáticamente no requiere reproducción de un fallo. AC y CC se distinguen por enfoque preventivo de procesos y correctivo de producto; AC es responsabilidad de todos.
- Principios: denominaciones actuales «las pruebas se desgastan» y «falacia de la ausencia de defectos»; repetir regresiones puede ser útil. Prueba exhaustiva imposible salvo casos triviales. Pareto no impone 80/20. e07-q07 no debe presentar el coste de corrección como una función exponencial universal. Verificación y validación son complementarias.
- Independencia: perspectivas distintas y cuestionamiento de suposiciones, no garantía de objetividad; familiaridad del autor sigue siendo útil. Se explicita que conviene combinar niveles en la mayoría de proyectos. Se introducen competencias, equipo completo, roles, contexto y productos de trabajo específicos.
- 67 cambios de contenido; 10 cambios K; trazabilidad a los 14 LO. No todas las claves originales eran erróneas. 72 nuevas pruebas estructurales (70 IDs, inventario/LO y terminología); no demuestran la corrección semántica general. Revisión externa independiente pendiente. Se deberá revisar agrupación de variantes (#4) y preservar revisiones semánticas en estadísticas (#5).
- Total acumulado: 266/400 preguntas revisadas en los cinco lotes. Quedan 134 de capítulos 2, 3 y 6. PR apilada sobre #12, no fusionar antes de las anteriores.

## Cobertura de objetivos

| LO | K | Preguntas |
|---|---|---:|
| FL-1.1.1 | K1 | 8 |
| FL-1.1.2 | K2 | 3 |
| FL-1.2.1 | K2 | 3 |
| FL-1.2.2 | K1 | 4 |
| FL-1.2.3 | K2 | 10 |
| FL-1.3.1 | K2 | 14 |
| FL-1.4.1 | K2 | 5 |
| FL-1.4.2 | K2 | 2 |
| FL-1.4.3 | K2 | 3 |
| FL-1.4.4 | K2 | 4 |
| FL-1.4.5 | K2 | 2 |
| FL-1.5.1 | K2 | 2 |
| FL-1.5.2 | K1 | 2 |
| FL-1.5.3 | K2 | 8 |

## Registro por ID

| ID | LO | K anterior → nuevo | Clave anterior | Clave revisada | Motivo |
|---|---|---|---|---|---|
| ctfl-e01-q01 | FL-1.1.1 | K1 → K1 | Ofrecer datos objetivos sobre la calidad del software que se está probando | Ofrecer datos objetivos sobre la calidad del software que se está probando | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Se ajusta a la lista explícita de objetivos. |
| ctfl-e01-q02 | FL-1.1.2 | K2 → K2 | Probar encuentra defectos; depurar localiza y corrige la causa raíz de los fallos | La prueba reproduce el comportamiento para evaluar y revelar fallos; la depuración reproduce el fallo, diagnostica y corrige su causa | Distingue prueba dinámica, depuración y confirmación sin asignación rígida por rol. |
| ctfl-e01-q03 | FL-1.2.3 | K2 → K2 | La distracción es un error, la condición incorrecta es un defecto, el resultado incorrecto es un fallo | Presión = causa raíz; interpretación equivocada = error; condición invertida = defecto; descuento incorrecto observado = fallo | Corrige distracción/error y distingue causa raíz explícitamente confirmada. |
| ctfl-e01-q04 | FL-1.3.1 | K2 → K2 | Las pruebas exhaustivas son imposibles | La prueba exhaustiva es imposible salvo en casos triviales | Evita formulación tautológica y mantiene excepción de casos triviales. |
| ctfl-e01-q05 | FL-1.3.1 | K2 → K2 | Un pequeño número de módulos contiene la mayoría de los defectos | Un pequeño número de módulos contiene la mayoría de los defectos | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Pareto no exige proporción fija. |
| ctfl-e01-q06 | FL-1.4.1 | K2 → K2 | Codificación del software | Implementación de la prueba | Sustituye exclusión genérica de codificación por diferenciación de tareas. |
| ctfl-e01-q07 | FL-1.4.4 | K2 → K2 | Permite evaluar el impacto de los cambios y determinar la cobertura alcanzada | Permite evaluar el impacto de los cambios y determinar la cobertura alcanzada | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. |
| ctfl-e02-q01 | FL-1.1.1 | K1 → K1 | Garantizar que el software no tenga defectos | Garantizar que no quede ningún defecto | Evita confundir prevención como beneficio con la lista de objetivos característicos. |
| ctfl-e02-q02 | FL-1.2.2 | K2 → K1 | QA se centra en los procesos; la prueba se centra en detectar defectos en el producto | AC es preventivo y orientado a procesos; la prueba es una forma correctiva de CC orientada al producto | Alinea terminología AC/CC y K1. |
| ctfl-e02-q03 | FL-1.2.3 | K2 → K2 | Error → Defecto → Fallo | Copiar mal es el error, la constante incorrecta es el defecto y puede causar un fallo en ciertas condiciones | Evita presentar la cadena error→defecto→fallo como inevitable. |
| ctfl-e02-q04 | FL-1.3.1 | K2 → K2 | Paradoja del pesticida | Mantener las regresiones útiles y revisar datos y casos o añadir otros para descubrir defectos nuevos | Terminología CTFL 4.0 y excepción de regresión. |
| ctfl-e02-q05 | FL-1.3.1 | K2 → K2 | Si el sistema no es usable ni satisface las necesidades del usuario, encontrar y corregir defectos no sirve de nada | Validar si satisface necesidades y expectativas de los implicados | Matiza la falacia y la relación verificación/validación. |
| ctfl-e02-q06 | FL-1.4.1 | K2 → K2 | Análisis de la prueba | Análisis de la prueba | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Evita secuencia obligatoria. |
| ctfl-e02-q07 | FL-1.5.3 | K2 → K2 | Menor sesgo y mayor objetividad al evaluar el producto | Puede reconocer defectos diferentes y cuestionar las suposiciones del autor | Sustituye garantía de objetividad por la ventaja descrita en el syllabus. |
| ctfl-e03-q01 | FL-1.3.1 | K2 → K2 | Paradoja del pesticida | Actualizar datos y casos existentes e incorporar pruebas nuevas cuando sea necesario | Emplea denominación actual y decisión práctica. |
| ctfl-e03-q02 | FL-1.1.2 | K2 → K2 | La depuración incluye la corrección de la causa raíz del defecto | Puede eliminarse el defecto directamente, sin reproducir ni diagnosticar previamente un fallo | Introduce diferencia entre depuración tras prueba estática y dinámica. |
| ctfl-e03-q03 | FL-1.2.1 | K2 → K2 | Identificando defectos tempranamente para reducir costes de corrección | Identificando defectos tempranamente para reducir costes de corrección | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Distingue detección de corrección. |
| ctfl-e03-q04 | FL-1.2.3 | K2 → K2 | Un defecto es una anomalía en el código; un fallo es la manifestación observable del defecto durante la ejecución | Un defecto de un producto de trabajo, sin necesidad de que exista un fallo en ejecución | Evita restringir defecto al código. |
| ctfl-e03-q05 | FL-1.3.1 | K2 → K2 | Falacia de ausencia de errores | Falacia de la ausencia de defectos | Alinea nombre y concepto con §1.3. |
| ctfl-e03-q06 | FL-1.4.1 | K2 → K2 | Ejecución de la prueba | Ejecución de la prueba | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Distingue requisitos de datos de datos preparados. |
| ctfl-e03-q07 | FL-1.4.3 | K2 → K2 | Caso de prueba | Casos de prueba priorizados y requisitos de datos de prueba | Evalúa productos por actividad, no sólo reconocer testware. |
| ctfl-e04-q01 | FL-1.1.1 | K1 → K1 | Detectar defectos y proporcionar información sobre el nivel de calidad | Detectar defectos y proporcionar información sobre el nivel de calidad | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Evita asignación exclusiva por rol. |
| ctfl-e04-q02 | FL-1.2.3 | K2 → K2 | Condición escrita al revés = defecto; resultados incorrectos = fallo; quien la programó = error | Confundir la regla al programar es el error; la condición incorrecta es el defecto; el total incorrecto observado es el fallo | Corrige clave falsa que llamaba error a quien programó. |
| ctfl-e04-q03 | FL-1.4.5 | K2 → K2 | Paradoja del pesticida | El primero se concentra en planificación, monitorización, control y compleción; el segundo en análisis, diseño, implementación y ejecución | Introduce FL-1.4.5 en lugar de otro ejercicio de desgaste. |
| ctfl-e04-q04 | FL-1.4.1 | K2 → K2 | Codificación del software | Monitorización y control | Distingue monitorización y control. |
| ctfl-e04-q05 | FL-1.4.4 | K2 → K2 | Para evaluar el impacto de los cambios y determinar la cobertura alcanzada | Para evaluar el impacto de los cambios y determinar la cobertura alcanzada | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. |
| ctfl-e04-q06 | FL-1.2.2 | K2 → K1 | QA se centra en los procesos; la prueba se centra en el producto | Es responsabilidad de todas las personas del proyecto y se aplica a procesos de desarrollo y prueba | Introduce responsabilidad compartida del AC (K1). |
| ctfl-e04-q07 | FL-1.5.3 | K2 → K2 | Puede reducirse la colaboración y la comunicación con quienes desarrollan | Puede reducirse la colaboración y la comunicación con quienes desarrollan | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Elimina garantía de objetividad. |
| ctfl-e05-q01 | FL-1.1.1 | K1 → K1 | Aumentar el número de defectos en la aplicación | Aumentar el número de defectos en la aplicación | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Se ciñe a objetivos del syllabus. |
| ctfl-e05-q02 | FL-1.2.3 | K2 → K2 | Defecto, fallo y error | La factura incorrecta de 80 € generada en la ejecución | Distingue estado de prueba de fallo confirmado del objeto. |
| ctfl-e05-q03 | FL-1.3.1 | K2 → K2 | Pruebas exhaustivas imposibles | La prueba exhaustiva es imposible | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Incluye excepción de casos triviales. Terminología armonizada con CTFL v4.0. |
| ctfl-e05-q04 | FL-1.3.1 | K2 → K2 | Agrupación de defectos | Agrupación de defectos | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Evita generalización de la proporción del ejemplo. Terminología armonizada con CTFL v4.0. |
| ctfl-e05-q05 | FL-1.5.2 | K2 → K1 | La dinámica ejecuta el código; la estática analiza productos de trabajo sin ejecutarlos | Mejora comunicación y colaboración y aprovecha las distintas competencias del equipo | Introduce FL-1.5.2 (K1), reemplaza comparación estática/dinámica repetida en otros capítulos. |
| ctfl-e05-q06 | FL-1.5.3 | K2 → K2 | Menor objetividad al evaluar su propio trabajo | No tiene independencia respecto al autor, pero su familiaridad puede ayudarle a encontrar muchos defectos | Evita suponer incompetencia o menor objetividad garantizada del autor. |
| ctfl-e05-q07 | FL-1.2.1 | K2 → K2 | Garantizar que el software no tendrá nunca fallos | Garantizar que el software no tendrá nunca fallos | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. |
| ctfl-e06-q01 | FL-1.1.1 | K1 → K1 | Encontrar fallos antes de la entrega | Encontrar fallos antes de la entrega | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Usa denominación explícita de objetivos. |
| ctfl-e06-q02 | FL-1.1.2 | K1 → K2 | Localizar y corregir la causa raíz de un defecto | Prueba de confirmación | Alinea K2 y diferencia actividades de prueba y depuración. |
| ctfl-e06-q03 | FL-1.3.1 | K1 → K2 | Pruebas tempranas (early testing) | Porque eliminar el defecto temprano puede evitar que se propague a productos derivados y reducir costes de calidad | Alinea K2 y explica mecanismo de ahorro, no sólo nombre del principio. |
| ctfl-e06-q04 | FL-1.3.1 | K2 → K2 | Falacia de ausencia de errores | Falacia de la ausencia de defectos | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Evita confundir sólo requisitos funcionales con toda la calidad. Terminología armonizada con CTFL v4.0. |
| ctfl-e06-q05 | FL-1.2.1 | K2 → K2 | Permitir decisiones informadas sobre el riesgo residual | Permitir decisiones informadas sobre el riesgo residual | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. No afirma que siempre exista un nivel residual concreto. |
| ctfl-e06-q06 | FL-1.2.2 | K2 → K1 | QA mejora los procesos para prevenir defectos; la prueba evalúa el producto | Para aportar retroalimentación sobre el rendimiento de los procesos de desarrollo y prueba | Contribución de resultados al AC, K1. |
| ctfl-e06-q07 | FL-1.5.3 | K2 → K2 | Un tester independiente externo a la organización | Una persona probadora ajena a la organización prueba el producto | Corrige confusión entre grado de independencia y objetividad garantizada. |
| ctfl-e07-q01 | FL-1.1.1 | K1 → K1 | Evaluar productos de trabajo y proporcionar información sobre la calidad | Evaluar productos de trabajo y proporcionar información sobre la calidad | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Separa actividad de rol. |
| ctfl-e07-q02 | FL-1.2.3 | K2 → K2 | El cálculo erróneo es el defecto; el resultado incorrecto es el fallo | El cálculo erróneo es el defecto; el resultado incorrecto es el fallo | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Corrige errata y usa términos del syllabus. |
| ctfl-e07-q03 | FL-1.3.1 | K2 → K2 | Agrupación de defectos | Agrupación de defectos | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Elimina regla numérica universal. Terminología armonizada con CTFL v4.0. |
| ctfl-e07-q04 | FL-1.5.2 | K2 → K1 | Incluir tanto prueba dinámica como estática durante el ciclo de vida | Cualquier integrante que posea los conocimientos y competencias necesarios | Refuerza equipo completo K1. |
| ctfl-e07-q05 | FL-1.5.3 | K2 → K2 | Un tester independiente externo a la organización | Combinar varios niveles de independencia, adecuados al contexto | Reemplaza supuesto de máxima objetividad por combinación de niveles. |
| ctfl-e07-q06 | FL-1.3.1 | K2 → K2 | Las pruebas exhaustivas son imposibles; siempre puede haber defectos no detectados | La prueba muestra la presencia de defectos, no su ausencia | Distingue no demostrar ausencia de imposibilidad de exhaustividad. |
| ctfl-e07-q07 | FL-1.3.1 | K2 → K2 | El coste de corrección crece cuanto más tarde se detecta el defecto | Porque eliminarlo antes puede evitar defectos derivados, retrabajo y costes de fallos posteriores | Elimina afirmación no respaldada de crecimiento exponencial. |
| ctfl-e08-q01 | FL-1.1.1 | K1 → K1 | Para reducir el nivel de riesgo del software proporcionando información | Para reducir el nivel de riesgo del software proporcionando información | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Precisa objetivo. |
| ctfl-e08-q02 | FL-1.2.3 | K2 → K2 | Error → Defecto → Fallo | Los fallos también pueden deberse a condiciones ambientales | Introduce causas ambientales y evita causalidad universal. |
| ctfl-e08-q03 | FL-1.4.5 | K2 → K2 | Paradoja del pesticida | La misma persona puede asumir roles de prueba y de gestión de prueba; su reparto depende del contexto | Introduce asignación flexible de roles. |
| ctfl-e08-q04 | FL-1.4.3 | K2 → K2 | Implementación de la prueba | Datos de prueba preparados, guiones, procedimientos y elementos del entorno | Diferencia requisitos de datos de datos preparados. |
| ctfl-e08-q05 | FL-1.5.1 | K2 → K2 | Que encontrar y corregir defectos no sirve de nada si el sistema no satisface las necesidades del usuario | Comunicación constructiva, escucha activa y explicación de hechos y resultados | Introduce FL-1.5.1 y comunicación constructiva. |
| ctfl-e08-q06 | FL-1.5.3 | K2 → K2 | Mayor objetividad pero posible reducción de la colaboración con desarrollo | Perspectivas y sesgos diferentes, pero posible reducción de colaboración con desarrollo | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Sustituye garantía de objetividad por ventajas e inconvenientes potenciales. |
| ctfl-e08-q07 | FL-1.2.2 | K2 → K1 | QA se centra en procesos; la prueba evalúa el producto | La prueba es una forma de control de calidad orientado al producto; AC es preventivo y orientado a procesos | Corrige K y terminología española. |
| ctfl-e09-q01 | FL-1.3.1 | K2 → K2 | Falacia de ausencia de errores | Falacia de la ausencia de defectos | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Precisa falacia. Terminología armonizada con CTFL v4.0. |
| ctfl-e09-q02 | FL-1.2.3 | K2 → K2 | Un defecto | Un defecto | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. No presupone causa raíz. |
| ctfl-e09-q03 | FL-1.4.2 | K2 → K2 | Priorizar las pruebas en función de la probabilidad e impacto de los fallos | Pueden cambiar las técnicas, cobertura, documentación, grado de automatización y forma de informar | Reemplaza pregunta de estrategia de riesgo por objetivo explícito FL-1.4.2. |
| ctfl-e09-q04 | FL-1.4.3 | K1 → K2 | Análisis y diseño de la prueba | Análisis de la prueba | Alinea K2 y productos de análisis. |
| ctfl-e09-q05 | FL-1.2.3 | K2 → K2 | El error es la acción humana que introduce un defecto en el producto de trabajo | El error es la acción humana que introduce un defecto en el producto de trabajo | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Corrige redacción y distinción causal. |
| ctfl-e09-q06 | FL-1.5.3 | K2 → K2 | Aporta menor sesgo y mayor objetividad al evaluar el producto | Puede reconocer tipos de defectos diferentes y cuestionar suposiciones sobre la implementación | No garantiza objetividad ni tiempo. |
| ctfl-e09-q07 | FL-1.4.4 | K2 → K2 | Conectar la base de prueba con las condiciones, casos y resultados de la prueba | Evaluar el nivel de riesgo residual considerando los resultados de las pruebas relacionadas | Refuerza uso específico de trazabilidad y riesgo residual. |
| ctfl-e10-q01 | FL-1.1.1 | K1 → K1 | Prevenir defectos mediante actividades de prueba tempranas | Proporcionar información que permita tomar decisiones informadas | Usa objetivo explícito §1.1.1 en vez de prevención presentada como lista literal. |
| ctfl-e10-q02 | FL-1.2.3 | K2 → K2 | Un fallo | Fallo | Asegura que la discrepancia se atribuye al comportamiento requerido, no sólo al oráculo de prueba. |
| ctfl-e10-q03 | FL-1.4.2 | K2 → K2 | La prueba depende del contexto | Las restricciones del proyecto y competencias del equipo pueden influir en el enfoque de prueba | Introduce impacto del contexto FL-1.4.2. |
| ctfl-e10-q04 | FL-1.4.1 | K1 → K2 | Compleción de la prueba | Compleción de prueba | Alinea K2 y actividades iterativas de compleción. |
| ctfl-e10-q05 | FL-1.5.3 | K2 → K2 | Menor colaboración y comunicación con el desarrollo | Menor colaboración y comunicación con el desarrollo | Clave conservada tras contraste de opciones; referencia y nivel K según objetivo oficial. Evita garantizar objetividad. |
| ctfl-e10-q06 | FL-1.4.4 | K2 → K2 | La capacidad de evaluar el impacto de los cambios y la cobertura alcanzada | Permite identificar pruebas afectadas y facilitar auditorías y comunicación de cobertura | Diversifica utilidad de trazabilidad. |
| ctfl-e10-q07 | FL-1.5.1 | K2 → K2 | Análisis estático | Conocimiento del dominio y habilidades de comunicación | Reemplaza análisis estático de otro capítulo por competencias FL-1.5.1. |
