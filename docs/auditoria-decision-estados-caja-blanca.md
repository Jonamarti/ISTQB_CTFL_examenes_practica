# Auditoría lote 2: tablas de decisión, estados y caja blanca

## Fuente primaria y alcance

CTFL v4.0 ES V01.01, pp. 44–51: FL-4.2.3 (K3), FL-4.2.4 (K3), FL-4.3.1 y FL-4.3.2 (K2), FL-4.1.1 (K2). Contraste adicional: modelos oficiales A, Answers ES V01.00 pp. 17–18, y D, Answers v1.4 pp. 23–25. No se reproducen los PDF ni sus preguntas.

- 12 ejercicios de tabla de decisión: sus claves antiguas eran correctas para tablas completas de booleanos independientes; en varios enunciados no se precisaba ese supuesto. Se sustituyen por reglas explícitas, combinación inviable, minimización, cobertura de columnas y derivación de casos. No se afirma que los doce tuvieran una clave errónea.
- 7 ejercicios de transición de estado: cinco enunciados ambiguos previamente identificados (e01-q28, e04-q24, e07-q24, e08-q24, e10-q24), e06-q24 usa «estados activos» sin definirlo, y e05-q24 era correcto pero demasiado elemental. Se fijan estados iniciales, eventos y transiciones, y se calculan recorridos/coberturas únicas.
- 16 preguntas de caja blanca: se revisan definiciones y distractores. La cobertura de rama incluye transferencias condicionales e incondicionales, no sólo resultados de decisión; la de sentencia cuenta sentencias ejecutables, no líneas. Se corrigen tres K3 que corresponden a objetivos K2 (e01-q24, e04-q25 y e04-q26). Dos preguntas clasificatorias se vinculan a FL-4.1.1. No se cambia el blueprint todavía.
- 19 comprobaciones de claves con modelos explícitos, dos pruebas de oráculo y 16 comprobaciones estructurales de LO/K2/clave única. Estas últimas NO prueban automáticamente la verdad de las explicaciones conceptuales: se revisaron semánticamente al redactarlas.
- Se preservan IDs; revisar estadísticas previas (#5). No se altera el resto del banco. Esta PR se apila sobre #9, no se debe fusionar antes de ésta.

## Registro

| ID | LO | K anterior → nuevo | Clave anterior | Clave nueva | Motivo |
|---|---|---|---|---|---|
| ctfl-e01-q23 | FL-4.2.3 | K3 → K3 | 4 | FV | Sustituye recuento repetitivo 2^n por reglas factibles, cobertura o derivación explícita de casos. |
| ctfl-e02-q23 | FL-4.2.3 | K3 → K3 | 8 | 6 | Sustituye recuento repetitivo 2^n por reglas factibles, cobertura o derivación explícita de casos. |
| ctfl-e03-q23 | FL-4.2.3 | K3 → K3 | 8 | 3/4 | Sustituye recuento repetitivo 2^n por reglas factibles, cobertura o derivación explícita de casos. |
| ctfl-e04-q23 | FL-4.2.3 | K3 → K3 | 4 | FV | Sustituye recuento repetitivo 2^n por reglas factibles, cobertura o derivación explícita de casos. |
| ctfl-e04-q33 | FL-4.2.3 | K3 → K3 | 8 | recargo | Sustituye recuento repetitivo 2^n por reglas factibles, cobertura o derivación explícita de casos. |
| ctfl-e05-q23 | FL-4.2.3 | K3 → K3 | 8 | 3/8 | Sustituye recuento repetitivo 2^n por reglas factibles, cobertura o derivación explícita de casos. |
| ctfl-e06-q23 | FL-4.2.3 | K3 → K3 | 4 | verificar reserva | Sustituye recuento repetitivo 2^n por reglas factibles, cobertura o derivación explícita de casos. |
| ctfl-e07-q23 | FL-4.2.3 | K3 → K3 | 4 | 3 | Sustituye recuento repetitivo 2^n por reglas factibles, cobertura o derivación explícita de casos. |
| ctfl-e08-q23 | FL-4.2.3 | K3 → K3 | 8 | FVF | Sustituye recuento repetitivo 2^n por reglas factibles, cobertura o derivación explícita de casos. |
| ctfl-e09-q23 | FL-4.2.3 | K3 → K3 | 16 | 3/5 | Sustituye recuento repetitivo 2^n por reglas factibles, cobertura o derivación explícita de casos. |
| ctfl-e09-q24 | FL-4.2.3 | K3 → K3 | 4 | descuento | Sustituye recuento repetitivo 2^n por reglas factibles, cobertura o derivación explícita de casos. |
| ctfl-e10-q23 | FL-4.2.3 | K3 → K3 | 8 | VVV | Sustituye recuento repetitivo 2^n por reglas factibles, cobertura o derivación explícita de casos. |
| ctfl-e01-q28 | FL-4.2.4 | K3 → K3 | 5 | 4/5 | Modelo de estados explícito; se practican recorridos y cobertura en vez de inferir transiciones implícitas. |
| ctfl-e04-q24 | FL-4.2.4 | K3 → K3 | 5 | iniciar, pausar, reanudar, finalizar | Modelo de estados explícito; se practican recorridos y cobertura en vez de inferir transiciones implícitas. |
| ctfl-e05-q24 | FL-4.2.4 | K3 → K3 | 3 | 3/3 estados; 2/3 transiciones | Modelo de estados explícito; se practican recorridos y cobertura en vez de inferir transiciones implícitas. |
| ctfl-e06-q24 | FL-4.2.4 | K3 → K3 | 4 | pausar, reanudar, cancelar | Modelo de estados explícito; se practican recorridos y cobertura en vez de inferir transiciones implícitas. |
| ctfl-e07-q24 | FL-4.2.4 | K3 → K3 | 5 | reproducir, pausar, reanudar, detener | Modelo de estados explícito; se practican recorridos y cobertura en vez de inferir transiciones implícitas. |
| ctfl-e08-q24 | FL-4.2.4 | K3 → K3 | 4 | cerrar | Modelo de estados explícito; se practican recorridos y cobertura en vez de inferir transiciones implícitas. |
| ctfl-e10-q24 | FL-4.2.4 | K3 → K3 | 4 | 4/4 | Modelo de estados explícito; se practican recorridos y cobertura en vez de inferir transiciones implícitas. |
| ctfl-e01-q24 | FL-4.3.2 | K3 → K2 | Cobertura de rama | El 100 % de rama garantiza el 100 % de sentencia | Alineación K2 y definiciones de sentencia/rama; no equiparar rama a decisión ni sentencia a línea. |
| ctfl-e02-q24 | FL-4.3.2 | K2 → K2 | También será del 100% | Ejecutó cada sentencia ejecutable al menos una vez | Alineación K2 y definiciones de sentencia/rama; no equiparar rama a decisión ni sentencia a línea. |
| ctfl-e03-q19 | FL-4.1.1 | K2 → K2 | Caja blanca | Porque utiliza la estructura interna del objeto de prueba | Alineación K2 y definiciones de sentencia/rama; no equiparar rama a decisión ni sentencia a línea. |
| ctfl-e03-q24 | FL-4.3.2 | K2 → K2 | 100% de rama implica 100% de sentencia | Puede tener 100 % de sentencia y menos de 100 % de rama | Alineación K2 y definiciones de sentencia/rama; no equiparar rama a decisión ni sentencia a línea. |
| ctfl-e04-q25 | FL-4.3.2 | K3 → K2 | Cobertura de rama | Una transferencia condicional o incondicional entre nodos | Alineación K2 y definiciones de sentencia/rama; no equiparar rama a decisión ni sentencia a línea. |
| ctfl-e04-q26 | FL-4.3.1 | K3 → K2 | Puede ser inferior al 100% | Puede faltar la rama correspondiente a x no positivo | Alineación K2 y definiciones de sentencia/rama; no equiparar rama a decisión ni sentencia a línea. |
| ctfl-e05-q25 | FL-4.3.1 | K2 → K2 | Que toda sentencia ejecutable se haya ejecutado al menos una vez | Las sentencias ejecutables practicadas respecto al total de sentencias ejecutables | Alineación K2 y definiciones de sentencia/rama; no equiparar rama a decisión ni sentencia a línea. |
| ctfl-e05-q26 | FL-4.3.2 | K2 → K2 | Será también del 100 % | Que se detectaron todos los defectos del código | Alineación K2 y definiciones de sentencia/rama; no equiparar rama a decisión ni sentencia a línea. |
| ctfl-e06-q25 | FL-4.3.1 | K2 → K2 | Ejecutar cada sentencia ejecutable del código al menos una vez | Que la sentencia fue practicada, no que sea correcta para todo b | Alineación K2 y definiciones de sentencia/rama; no equiparar rama a decisión ni sentencia a línea. |
| ctfl-e06-q26 | FL-4.3.2 | K2 → K2 | También se habrán ejecutado todas las sentencias | Todas las transferencias de control del grafo, condicionales e incondicionales | Alineación K2 y definiciones de sentencia/rama; no equiparar rama a decisión ni sentencia a línea. |
| ctfl-e07-q25 | FL-4.3.2 | K2 → K2 | 100% de cobertura de rama implica 100% de cobertura de sentencia | Es posible: algunas transferencias de control no se practicaron | Alineación K2 y definiciones de sentencia/rama; no equiparar rama a decisión ni sentencia a línea. |
| ctfl-e08-q25 | FL-4.3.1 | K2 → K2 | Puede ser inferior al 100% | La cobertura restante puede disminuir si el caso eliminado era el único que practicaba alguna sentencia | Alineación K2 y definiciones de sentencia/rama; no equiparar rama a decisión ni sentencia a línea. |
| ctfl-e09-q25 | FL-4.3.2 | K2 → K2 | Cobertura de rama | Ramas distintas practicadas divididas por el total de ramas del grafo de flujo de control | Alineación K2 y definiciones de sentencia/rama; no equiparar rama a decisión ni sentencia a línea. |
| ctfl-e10-q19 | FL-4.1.1 | K2 → K2 | Caja blanca | Caja blanca | Alineación K2 y definiciones de sentencia/rama; no equiparar rama a decisión ni sentencia a línea. |
| ctfl-e10-q25 | FL-4.3.2 | K2 → K2 | Cobertura de rama | No garantiza haber recorrido todos los caminos posibles del código | Alineación K2 y definiciones de sentencia/rama; no equiparar rama a decisión ni sentencia a línea. |
| ctfl-e10-q28 | FL-4.3.1 | K2 → K2 | El porcentaje de sentencias ejecutables del código que se ejecutaron al menos una vez | Como una sentencia practicada | Alineación K2 y definiciones de sentencia/rama; no equiparar rama a decisión ni sentencia a línea. |
