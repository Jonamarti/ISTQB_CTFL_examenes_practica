# Auditoría lote 4: experiencia y enfoques de prueba basados en la colaboración

## Fuentes

- CTFL v4.0, Programa de estudio ES V01.01 (21-04-2023), pp. 44–46 (objetivos y clasificación), 51–52 (valor de caja blanca), 53–54 (experiencia), 55–57 (colaboración, criterios de aceptación y DGPA).
- Se usa el material oficial para comprobar conceptos, no como banco copiado. Las historias y situaciones de los ejercicios son originales.

## Resultados

- Se revisan los 51 IDs cap4 sin referencia específica FL de los lotes anteriores. Quedan trazadas las 116 preguntas de cap4 a sus 14 objetivos oficiales; las 80 cap5 ya fueron trazadas en #11. No se afirma que todas las explicaciones de los 400 registros estén certificadas externamente.
- Distinguir prueba exploratoria de la variante basada en sesiones: el contrato guía esa variante, no toda exploración; pueden usarse hojas de sesión, recapitulación y otras técnicas. Las listas de comprobación pueden basarse en experiencia y apoyar pruebas funcionales/no funcionales; deben contener elementos concretos y actualizarse. No excluir otras técnicas por aprovechar experiencia.
- Criterios de aceptación: escenarios, reglas y formatos personalizados inequívocos; INVEST T = comprobable, no probable. Añadir 3 C y colaboración de negocio, desarrollo y prueba. DGPA: diseño antes de implementación; ejecución manual o automatizada; casos de prueba positivos, negativos y de calidad no funcional, sin duplicar ni ir más allá del alcance acordado.
- e05-q34, e06-q34, e08-q27 y e09-q28 eran contenidos de otros capítulos. Para mantener los presets y no mezclar con el rebalanceo (#4), se sustituyen por ejercicios originales pertinentes a cap4, conservando IDs. No se afirma que las cuatro claves fueran erróneas. Se incorpora FL-4.3.3, ausente de los primeros lotes.
- 46 preguntas con ajustes de enunciado/opciones/explicaciones, 8 cambios K, 9 ejercicios DGPA con modelo explícito de criterios. El comprobador valida pares condición/resultado frente al modelo fijado; no interpreta semántica general de lenguaje natural. 116 pruebas de trazabilidad y una de inventario, nueve de claves modeladas y una del oráculo.
- 196/400 IDs abordados acumulativamente. Quedan los capítulos 1, 2, 3 y 6 (204 registros según etiqueta actual). Se conserva la distribución de capítulos de los presets, que aún no es la oficial (#4). No mezclar resultados históricos de preguntas cambiadas sin revisión (#5). PR apilada sobre #11; no fusionar antes de #9–11.

## Inventario cap4 completo

| LO | K | Preguntas |
|---|---|---:|
| FL-4.1.1 | K2 | 9 |
| FL-4.2.1 | K3 | 10 |
| FL-4.2.2 | K3 | 20 |
| FL-4.2.3 | K3 | 12 |
| FL-4.2.4 | K3 | 7 |
| FL-4.3.1 | K2 | 5 |
| FL-4.3.2 | K2 | 9 |
| FL-4.3.3 | K2 | 3 |
| FL-4.4.1 | K2 | 4 |
| FL-4.4.2 | K2 | 8 |
| FL-4.4.3 | K2 | 4 |
| FL-4.5.1 | K2 | 11 |
| FL-4.5.2 | K2 | 5 |
| FL-4.5.3 | K3 | 9 |

## Registro del cuarto lote

| ID | LO | K anterior → nuevo | Clave anterior | Clave revisada | Motivo |
|---|---|---|---|---|---|
| ctfl-e01-q19 | FL-4.1.1 | K2 → K2 | Las de caja negra se basan en la especificación; las de caja blanca en la estructura interna | Las de caja negra se basan en la especificación; las de caja blanca en la estructura interna | Conserva clave tras revisión de opciones; añade referencia y LO. |
| ctfl-e01-q25 | FL-4.4.2 | K2 → K2 | Prueba exploratoria | Diseñar, ejecutar y evaluar pruebas mientras se aprende sobre el objeto de prueba | Aclarar carácter opcional de la estructura por sesiones. |
| ctfl-e01-q26 | FL-4.5.3 | K2 → K3 | De los criterios de aceptación | recibo de otro cliente → denegar acceso | Convierte o refuerza el ejercicio como derivación de caso DGPA K3 con alcance, condición y resultado esperado explícitos. |
| ctfl-e01-q27 | FL-4.5.2 | K2 → K2 | Dado/cuando/entonces (Given/When/Then) | Orientado al escenario y orientado a reglas | Practicar los dos formatos principales, no sólo Given/When/Then. |
| ctfl-e02-q19 | FL-4.1.1 | K2 → K2 | Técnicas de caja negra | Técnicas de caja negra | Conserva clave tras revisión de opciones; añade referencia y LO. Evita presentar las familias como incompatibles. |
| ctfl-e02-q25 | FL-4.4.1 | K2 → K2 | Predicción de errores | Predicción de errores | Evitar afirmar que otras técnicas no pueden aprovechar experiencia. |
| ctfl-e02-q26 | FL-4.5.1 | K2 → K2 | Representantes de negocio, desarrolladores y probadores (enfoque colaborativo) | Representantes de negocio, desarrolladores y probadores (enfoque colaborativo) | Conserva clave tras revisión de opciones; añade referencia y LO. |
| ctfl-e02-q27 | FL-4.5.1 | K2 → K2 | Un conjunto de criterios de calidad para historias de usuario | Comprobable (Testable) | Aplicación conceptual INVEST sin imponer causas. |
| ctfl-e03-q25 | FL-4.4.2 | K2 → K2 | Prueba exploratoria | Indicar los objetivos de la sesión que guiarán la exploración | Distinguir contrato de guion prescrito. |
| ctfl-e03-q26 | FL-4.5.3 | K3 → K3 | Usuario registrado inicia sesión con credenciales correctas y se muestra el panel principal | cuenta activa y contraseña errónea → mostrar aviso de credenciales incorrectas | Convierte o refuerza el ejercicio como derivación de caso DGPA K3 con alcance, condición y resultado esperado explícitos. |
| ctfl-e03-q27 | FL-4.5.1 | K2 → K2 | Las crean conjuntamente representantes de negocio, desarrolladores y probadores | Cuartilla = ficha; Conversación = debate; Confirmación = criterios | Introduce las 3 C del syllabus. |
| ctfl-e04-q19 | FL-4.1.1 | K2 → K2 | Caja negra | Caja negra | Conserva clave tras revisión de opciones; añade referencia y LO. |
| ctfl-e04-q27 | FL-4.4.2 | K2 → K2 | Prueba exploratoria | Recapitular los resultados de la sesión y compartir lo aprendido | Diversifica las preguntas sobre sesiones. |
| ctfl-e04-q28 | FL-4.4.1 | K2 → K2 | Predicción de errores | Crear o adquirir una lista de posibles errores, defectos y fallos y diseñar pruebas para exponerlos | Añade ataques de defecto. |
| ctfl-e04-q29 | FL-4.5.3 | K2 → K3 | De los criterios de aceptación de la historia de usuario | stock 8 y petición 8 → reserva confirmada y stock 0 | Convierte o refuerza el ejercicio como derivación de caso DGPA K3 con alcance, condición y resultado esperado explícitos. |
| ctfl-e04-q30 | FL-4.5.1 | K2 → K2 | Como [rol] quiero [función] para [beneficio] | Como cliente, quiero consultar mis recibos para controlar mis gastos | Distinguir formato habitual de obligación universal. |
| ctfl-e04-q31 | FL-4.5.1 | K2 → K2 | Un conjunto de criterios de calidad que debe cumplir una historia de usuario | Negociable | Sustituye reconocimiento repetido del acrónimo por interpretación. |
| ctfl-e04-q32 | FL-4.5.2 | K2 → K2 | Dado/cuando/entonces (Given/When/Then) | Es un formato orientado a reglas, válido si es inequívoco | Incluye formato orientado a reglas. |
| ctfl-e04-q34 | FL-4.4.3 | K2 → K2 | Prueba basada en lista de comprobación (checklist) | ¿Pueden distinguirse visualmente los mensajes de error del texto ordinario, sin depender sólo del color? | Practicar calidad de los elementos de checklist. |
| ctfl-e05-q19 | FL-4.3.3 | K2 → K2 | PE usa un valor representativo por partición; AVF se centra en los límites de cada partición | Porque analiza la estructura existente y puede no revelar requisitos ausentes | Introduce FL-4.3.3, antes sin representación; evita K2 sobre aplicación PE. |
| ctfl-e05-q27 | FL-4.4.2 | K2 → K2 | Prueba exploratoria | La prueba exploratoria puede incorporar otras técnicas, incluida la partición de equivalencia | Corregir falsa exclusividad entre técnicas. |
| ctfl-e05-q28 | FL-4.4.1 | K2 → K2 | Predicción de errores | Predicción de errores | Conserva clave tras revisión de opciones; añade referencia y LO. Distingue base de diseño sin negar complementariedad. |
| ctfl-e05-q29 | FL-4.4.3 | K2 → K2 | Prueba basada en lista de comprobación | Revisar las entradas a partir del análisis de defectos, retirar las poco útiles cuando proceda y añadir las relevantes | Introducir mantenimiento periódico de checklists. |
| ctfl-e05-q30 | FL-4.5.3 | K2 → K3 | Antes de codificar, a partir de los criterios de aceptación | cambio válido bajo carga especificada de 100 usuarios simultáneos → confirmar cambio con respuesta no superior a 2 segundos | Convierte o refuerza el ejercicio como derivación de caso DGPA K3 con alcance, condición y resultado esperado explícitos. |
| ctfl-e05-q31 | FL-4.5.1 | K2 → K2 | Como [rol], quiero [función], para [beneficio] | Para alcanzar una visión compartida del valor, la implementación y la comprobación desde negocio, desarrollo y prueba | Evalúa beneficio de colaboración y no un formato obligatorio. |
| ctfl-e05-q32 | FL-4.5.1 | K2 → K2 | Independiente (Independent) | Independiente (Independent) | Conserva clave tras revisión de opciones; añade referencia y LO. |
| ctfl-e05-q33 | FL-4.5.2 | K2 → K2 | Dado/cuando/entonces (Given/When/Then) | Definir su alcance y servir de base a la prueba de aceptación | Diversificar propósitos y formatos. |
| ctfl-e05-q34 | FL-4.3.3 | K2 → K2 | Pasos para reproducir y resultados esperado/actual | Puede utilizarse también en actividades estáticas sobre código o lógica aún no ejecutable | Sustituye informe de defecto de capítulo 5 por LO de capítulo 4. |
| ctfl-e06-q19 | FL-4.1.1 | K2 → K2 | Técnicas basadas en la especificación | Los casos derivados del comportamiento requerido pueden seguir siendo útiles | Elimina pregunta tautológica y compara familias. |
| ctfl-e06-q27 | FL-4.4.2 | K2 → K2 | Prueba exploratoria | Especificaciones escasas o inadecuadas y presión importante de tiempo | Evitar que charter se presente como requisito universal. |
| ctfl-e06-q28 | FL-4.4.1 | K2 → K2 | Predicción de errores | Predicción de errores | Conserva clave tras revisión de opciones; añade referencia y LO. |
| ctfl-e06-q29 | FL-4.4.3 | K2 → K2 | Omisiones e inconsistencias respecto a la especificación | Pueden aportar mayor cobertura por la variabilidad de las pruebas, pero reducir la repetibilidad | Corrige restricción injustificada de tipos de defectos; evalúa cobertura/repetibilidad. |
| ctfl-e06-q30 | FL-4.5.3 | K2 → K3 | Escribir las pruebas con la técnica de caja negra y del comportamiento esperado antes de implementar cada historia | pedido sin factura emitida → informar que la factura no está disponible | Convierte o refuerza el ejercicio como derivación de caso DGPA K3 con alcance, condición y resultado esperado explícitos. |
| ctfl-e06-q31 | FL-4.5.1 | K2 → K2 | Quién (rol), qué (función) y para qué (beneficio) | Quién (rol), qué (función) y para qué (beneficio) | Conserva clave tras revisión de opciones; añade referencia y LO. Precisa formato habitual, no único. |
| ctfl-e06-q32 | FL-4.5.1 | K2 → K2 | Testable (probable) | Testable: comprobable, que puede probarse | Corrige traducción Testable. |
| ctfl-e06-q33 | FL-4.5.2 | K2 → K2 | Las condiciones que deben cumplirse para que la historia se considere completa y correcta | Las condiciones que debe cumplir su implementación para que los implicados la acepten | Precisa definición e incluye aceptación por implicados. |
| ctfl-e06-q34 | FL-4.5.3 | K2 → K3 | La persona que reportó el defecto, re-ejecutando la prueba en la nueva versión | uso mediante teclado desde el inicio del formulario → foco alcanza todos los campos y el botón de envío | Convierte o refuerza el ejercicio como derivación de caso DGPA K3 con alcance, condición y resultado esperado explícitos. |
| ctfl-e07-q19 | FL-4.1.1 | K2 → K2 | Transición de estados | Caja negra | Alinea identificación de técnica con LO K2 de clasificación. |
| ctfl-e07-q26 | FL-4.4.3 | K2 → K2 | Prueba basada en lista de comprobación | De experiencia, necesidades del usuario y conocimiento de cómo puede fallar el software | Evita exclusividad respecto a predicción de errores. |
| ctfl-e07-q27 | FL-4.5.1 | K2 → K2 | Que los detalles de la implementación se pueden negociar entre negocio y desarrollo | Permite a negocio, desarrollo y prueba acordar y aclarar detalles de la prestación y sus criterios | Incluye la perspectiva de prueba en la negociación. |
| ctfl-e07-q28 | FL-4.5.1 | K2 → K2 | Que sea lo bastante pequeña como para completarse en una iteración | Que sea lo bastante pequeña como para completarse en una iteración | Conserva clave tras revisión de opciones; añade referencia y LO. Distingue significado del ejemplo práctico. |
| ctfl-e08-q19 | FL-4.1.1 | K2 → K2 | Tabla de decisión | Caja negra | Alinea con LO K2 de clasificación. |
| ctfl-e08-q26 | FL-4.4.2 | K2 → K2 | Prueba exploratoria | Una hoja de sesión de prueba | Introduce documentación de sesión. |
| ctfl-e08-q27 | FL-4.3.3 | K2 → K2 | Inconsistencias y omisiones en la especificación de requisitos | Permite diseñar pruebas de la implementación y medir objetivamente su cobertura, incluso con una especificación deficiente | Sustituye prueba estática genérica de capítulo 3 por valor de caja blanca. |
| ctfl-e08-q28 | FL-4.5.3 | K2 → K3 | Los casos de prueba de aceptación derivados de los criterios de aceptación | modalidad taquilla y taquilla disponible → confirmar recogida en taquilla | Convierte o refuerza el ejercicio como derivación de caso DGPA K3 con alcance, condición y resultado esperado explícitos. |
| ctfl-e09-q19 | FL-4.1.1 | K2 → K2 | Partición de equivalencia | La experiencia del probador | Diversifica clasificación de familias. |
| ctfl-e09-q26 | FL-4.4.2 | K2 → K2 | Prueba exploratoria | Puede complementar otras técnicas, especialmente cuando se necesita aprender sobre el objeto de prueba | Evitar exclusividad y absolutismos. |
| ctfl-e09-q27 | FL-4.5.2 | K2 → K2 | Dado/cuando/entonces (Given/When/Then) | Si quedan bien definidos y son inequívocos | Reconoce formatos personalizados. |
| ctfl-e09-q28 | FL-4.5.3 | K2 → K3 | Cerrado | listado de 0 filas y formato CSV → generar CSV sólo con cabecera | Convierte o refuerza el ejercicio como derivación de caso DGPA K3 con alcance, condición y resultado esperado explícitos. |
| ctfl-e10-q26 | FL-4.4.2 | K2 → K2 | Prueba exploratoria | Experiencia, conocimiento del dominio, capacidad analítica, curiosidad y creatividad | Diversifica preguntas exploratorias. |
| ctfl-e10-q27 | FL-4.5.3 | K2 → K3 | Los casos de prueba se derivan de los criterios de aceptación | aviso desactivado → guardar preferencia sin programar aviso | Convierte o refuerza el ejercicio como derivación de caso DGPA K3 con alcance, condición y resultado esperado explícitos. |
