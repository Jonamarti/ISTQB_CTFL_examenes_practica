# Auditoría inicial: particiones de equivalencia y valores frontera

## Fuentes de referencia

- ISTQB CTFL v4.0, Programa de Estudio, traducción SSTQB/HASTQB ES V01.01 (21-04-2023), apartados 4.2.1 y 4.2.2, páginas 47–48.
- ISTQB CTFL v4.0 Sample Exam set B, Answers v1.6 (08-07-2024), preguntas 20 y 21, páginas 24–25. En la pregunta 21 se tienen en cuenta los extremos del dominio de entrada, no sólo los límites de la partición válida. La traducción española de la pregunta 21 omite la distinción explícita entre AVF-2 y AVF-3; se contrasta con la justificación inglesa.

Documentos oficiales usados como referencia, no incluidos ni reproducidos como bancos de preguntas en este repositorio público.

## Decisiones

- Las 30 preguntas se han redactado de forma autónoma con tres resultados distintos y dominio entero explícito. En nueve exámenes se modela un entero sin límites adicionales; en el quinto se utiliza un dominio acotado [0,100] para practicar el extremo inferior y superior. Por eso también cambia la clave de e05-q21. e05-q22 pasa de una pregunta conceptual a un ejercicio de aplicación.
- PE: un representante de cada partición. AVF-2: valores frontera. AVF-3: frontera y sus vecinos dentro del dominio, sin repetir elementos. Una opción que cubre todo con más valores no responde al mínimo solicitado.
- Las referencias específicas se guardan en `fuente`; los IDs se mantienen. El nivel K3 y capítulo 4 se mantienen. No se alteran las restantes 370 preguntas ni el blueprint en esta PR.
- El oráculo de regresión verifica la unicidad y la clave de los 30 ejercicios. No certifica el resto del banco ni sustituye la auditoría pedagógica.
- Los TXT no estaban en el árbol de main; se mantienen como salidas generadas (ignoradas) y se comprueba su contenido y claves contra los 400 registros, en lugar de depender de git diff sobre archivos no rastreados.
- Las estadísticas históricas de los IDs revisados pueden estar contaminadas por las claves antiguas; no se modifican datos locales del usuario. La migración/versionado corresponde a #5.

## Registro de cambios

| ID | Clave anterior | Clave corregida / revisada |
|---|---|---|
| ctfl-e01-q20 | 0, 1, 100, 101 | 0, 50, 101 |
| ctfl-e01-q21 | 0, 1, 100, 101 | 0, 1, 100, 101 |
| ctfl-e01-q22 | 0, 1, 2, 99, 100, 101 | -1, 0, 1, 2, 99, 100, 101, 102 |
| ctfl-e02-q20 | 17, 18, 65, 66 | 17, 41, 66 |
| ctfl-e02-q21 | 17, 18, 65, 66 | 17, 18, 65, 66 |
| ctfl-e02-q22 | 17, 18, 19, 64, 65, 66 | 16, 17, 18, 19, 64, 65, 66, 67 |
| ctfl-e03-q20 | -11, -10, 40, 41 | -11, 15, 41 |
| ctfl-e03-q21 | -11, -10, 40, 41 | -11, -10, 40, 41 |
| ctfl-e03-q22 | -11, -10, -9, 39, 40, 41 | -12, -11, -10, -9, 39, 40, 41, 42 |
| ctfl-e04-q20 | 9, 10, 50, 51 | 9, 30, 51 |
| ctfl-e04-q21 | 9, 10, 50, 51 | 9, 10, 50, 51 |
| ctfl-e04-q22 | 9, 10, 11, 49, 50, 51 | 8, 9, 10, 11, 49, 50, 51, 52 |
| ctfl-e05-q20 | 17, 18, 65, 66 | 17, 41, 66 |
| ctfl-e05-q21 | 17, 18, 65, 66 | 0, 17, 18, 65, 66, 100 |
| ctfl-e05-q22 | Añade el primer valor interior a cada lado del límite | 0, 1, 16, 17, 18, 19, 64, 65, 66, 67, 99, 100 |
| ctfl-e06-q20 | 99, 100, 500, 501 | 99, 300, 501 |
| ctfl-e06-q21 | 99, 100, 500, 501 | 99, 100, 500, 501 |
| ctfl-e06-q22 | 99, 100, 101, 499, 500, 501 | 98, 99, 100, 101, 499, 500, 501, 502 |
| ctfl-e07-q20 | -6, -5, 25, 26 | -6, 10, 26 |
| ctfl-e07-q21 | -6, -5, 25, 26 | -6, -5, 25, 26 |
| ctfl-e07-q22 | -6, -5, -4, 24, 25, 26 | -7, -6, -5, -4, 24, 25, 26, 27 |
| ctfl-e08-q20 | 19, 20, 80, 81 | 19, 50, 81 |
| ctfl-e08-q21 | 19, 20, 80, 81 | 19, 20, 80, 81 |
| ctfl-e08-q22 | 19, 20, 21, 79, 80, 81 | 18, 19, 20, 21, 79, 80, 81, 82 |
| ctfl-e09-q20 | 29, 30, 90, 91 | 29, 60, 91 |
| ctfl-e09-q21 | 29, 30, 90, 91 | 29, 30, 90, 91 |
| ctfl-e09-q22 | 29, 30, 31, 89, 90, 91 | 28, 29, 30, 31, 89, 90, 91, 92 |
| ctfl-e10-q20 | -51, -50, 50, 51 | -51, 0, 51 |
| ctfl-e10-q21 | -51, -50, 50, 51 | -51, -50, 50, 51 |
| ctfl-e10-q22 | -51, -50, -49, 49, 50, 51 | -52, -51, -50, -49, 49, 50, 51, 52 |
