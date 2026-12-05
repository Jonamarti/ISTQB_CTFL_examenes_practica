# Blueprint CTFL: fase 1 de #4

## Fuentes y decisiones

Catálogo de restricciones factuales derivado de ISTQB® Exam Structures & Rules tables v1.21 (9-11-2026), pp.1,4–6; los límites de celdas agrupadas se contrastan con la tabla CTFL de v1.10 p.4 (27-11-2024), porque la captura de la edición reciente no estuvo disponible y la extracción de texto repite celdas. https://istqb.org/wp-content/uploads/2026/11/ISTQB_Exam-Structure-Tables_v1.21.pdf y https://istqb.org/wp-content/uploads/2024/11/ISTQB_Exam-Structure-Tables_v1.10.pdf#page=4 . Syllabus CTFL ES V01.01 para K y objetivos. No se redistribuyen PDF ni preguntas oficiales.

Los 64 objetivos aparecen una única vez en 29 grupos; 40 preguntas, 40 puntos, 26 para aprobar, 60 min (75 si procede extensión del 25%). Cada grupo de CTFL tiene cuota menor o igual a su número de objetivos, por lo que un LO no puede repetirse dentro de ese grupo. La selección exige ID, capítulo/K/LO coherente y referencia explícita, y evita familias declaradas y enunciados normalizados iguales incluso entre los dos simulacros fijos. No equivale a certificar semántica, dificultad o independencia de patrones no etiquetados.

Se preservan diez presets y sus IDs como práctica libre. Se incorporan dos candidatos con semilla reproducible. Comparten banco con la práctica libre: no son preguntas inéditas para quien ya hizo los conjuntos originales. No se reutilizan IDs o familias declaradas entre esos dos simulacros. El modo de generación libre del motor continúa siendo libre.

## Déficit para diez simulacros disjuntos

Para un grupo con cuota q y N simulacros, un LO con c registros puede aportar como máximo min(c,N), pues no puede repetirse en un mismo simulacro. Déficit mínimo = max(0,N*q - suma(min(c,N))). Este cálculo ignora conflictos de variantes o similitud semántica, así que es cota inferior, no promesa de factibilidad.

| Grupo | K | LO y disponibles | Necesarias | Déficit mínimo |
|---|---|---|---:|---:|
| 1b | K1 | FL-1.5.2: 2 | 10 | 8 |
| 1e | K2 | FL-1.4.1: 5; FL-1.4.2: 2; FL-1.4.3: 3; FL-1.4.4: 4; FL-1.4.5: 2 | 30 | 14 |
| 2a | K1 | FL-2.1.2: 4 | 10 | 6 |
| 2b | K1 | FL-2.1.3: 5 | 10 | 5 |
| 2e | K2 | FL-2.1.1: 3; FL-2.1.6: 3 | 10 | 4 |
| 4a | K2 | FL-4.1.1: 9 | 10 | 1 |
| 4b | K2 | FL-4.3.1: 5; FL-4.3.2: 9; FL-4.3.3: 3 | 20 | 3 |
| 4c | K2 | FL-4.4.1: 4; FL-4.4.2: 8; FL-4.4.3: 4 | 20 | 4 |
| 4e | K3 | FL-4.2.1: 10; FL-4.2.2: 20; FL-4.2.3: 12; FL-4.2.4: 7; FL-4.5.3: 9 | 50 | 4 |
| 5b | K2 | FL-5.1.1: 3; FL-5.1.3: 3 | 10 | 4 |
| 5c | K2 | FL-5.1.7: 3 | 10 | 7 |
| 5e | K2 | FL-5.3.2: 7; FL-5.3.3: 1 | 10 | 2 |
| 5f | K2 | FL-5.4.1: 4 | 10 | 6 |
| 5g | K3 | FL-5.1.4: 10; FL-5.1.5: 10; FL-5.5.1: 6 | 30 | 4 |

Total mínimo: 72 nuevas preguntas (cap1:22; cap2:15; cap4:12; cap5:23). Capacidad máxima por IDs y LO: 2. Se han construido dos simulacros completos sin IDs, familias declaradas ni enunciados normalizados repetidos. No reclasificar preguntas para ocultar el déficit. Priorizar FL-1.5.2 (8), FL-2.1.2 (6), FL-2.1.3 (5), FL-5.1.7 (7), FL-5.4.1 (6), FL-5.5.1 (4), FL-4.2.4 (3), FL-4.5.3 (1), y distribuir déficits de grupos restantes entre objetivos con poca representación. Reservar un conjunto de evaluación inédito tras ampliar banco; requerirá excluirlo también de práctica libre y generación aleatoria.

## Validación

Selección reproducible a partir de semilla e independiente del orden de entrada. Búsqueda conjunta acotada, sin relajación de cuotas; diferencia insuficiencia por capacidad, conflicto de diversidad y límite de búsqueda. Comprobados dos simulacros fijos, 50 semillas individuales, exclusión de IDs y capacidad por LO antes del commit. CI y revisión independiente pendientes. No se modifica quizEngine ni persistencia (#5). Pendientes ampliación, revisión global de familias, reserva inédita y modo equilibrado dinámico en navegador.

## Integración fase 1

Se incorporan dos presets fijos (examen-11 y examen-12) con grupo simulacro, y los diez originales pasan a práctica libre. El CI comprueba la reproducción por semilla. CLI `npm run simulacros -- --cantidad=2 --semilla=mi-estudio` devuelve IDs; `npm run simulacros -- --cantidad=10 --diagnostico` devuelve déficits. 17 pruebas nuevas de matriz/LO, incoherencia de metadata, IDs repetidos, cuotas, diversidad, insuficiencia, límite y 50 semillas; 535 acumuladas incluyendo las 518 previas. Pruebas que fijan línea base de 400 preguntas deben actualizarse con ampliaciones. El motor y el historial no cambian. CI pendiente.
