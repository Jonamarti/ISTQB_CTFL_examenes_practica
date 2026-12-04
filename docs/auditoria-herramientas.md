# Auditoría lote 7b: herramientas de prueba

Fuente: CTFL 4.0 ES V01.01, pp.73–75. 24 preguntas cap6, dos objetivos oficiales; IDs, capítulo y número de opciones y respuestas preservados. Se sustituyen preguntas de reconocimiento de marcas por categorías y funciones oficiales. Incluye herramientas de diseño/implementación, colaboración, entornos, cobertura, DevOps y hoja de cálculo utilizada para apoyar prueba. Beneficios potenciales y riesgos sin prometer rentabilidad ni cobertura; dependencia de proveedor, abandono de código abierto, compatibilidad, normativa y pensamiento crítico. Se preservan las nueve preguntas de doble selección. No todas las claves originales eran erróneas. 6 cambios K, 4 etiquetas varianteDe retiradas. 26 pruebas estructurales: 24 preguntas, inventario de cap6 e inventario global; no certifican la verdad semántica. Con lote 7a: 77 pruebas añadidas, 518 acumuladas. No se redistribuyen PDFs.

## Objetivos cap6

| LO | K | Preguntas |
|---|---|---:|
| FL-6.1.1 | K2 | 14 |
| FL-6.2.1 | K1 | 10 |

## Inventario acumulado de 400 preguntas por capítulo y K

| Capítulo | K1 | K2 | K3 | Total |
|---|---:|---:|---:|---:|
| cap1 | 14 | 56 | 0 | 70 |
| cap2 | 9 | 51 | 0 | 60 |
| cap3 | 20 | 30 | 0 | 50 |
| cap4 | 0 | 58 | 58 | 116 |
| cap5 | 22 | 32 | 26 | 80 |
| cap6 | 10 | 14 | 0 | 24 |

64 objetivos distintos referenciados. La cobertura de objetivos y la distribución de los presets respecto al blueprint oficial deben comprobarse en #4. No confundir trazabilidad declarada con certificación de todas las claves. Revisión independiente y gestión de revisiones históricas (#5) pendientes. Los siete lotes son acumulativos, revisar cadena antes de fusionar.

## Registro por ID

| ID | LO | K anterior → nuevo | Clave anterior | Clave revisada | Motivo |
|---|---|---|---|---|---|
| ctfl-e01-q38 | FL-6.1.1 | K2 → K2 | Herramienta de prueba estática (análisis estático de código) | Herramientas de prueba estática. | Clasifica por función, no marca. |
| ctfl-e01-q39 | FL-6.2.1 | K1 → K1 | Puede no dedicarse suficiente esfuerzo al mantenimiento de las pruebas automatizadas | Subestimar esfuerzo de introducción de herramienta y mantenimiento de guiones. | Alinea riesgo al catálogo. |
| ctfl-e01-q40 | FL-6.1.1 | K2 → K2 | Jenkins | Herramientas DevOps. | Evalúa función CI/CD. |
| ctfl-e02-q38 | FL-6.1.1 | K2 → K2 | Herramienta de pruebas no funcionales (rendimiento) | Herramientas de pruebas no funcionales. | Sustituye reconocimiento de marca. |
| ctfl-e02-q39 | FL-6.2.1 | K1 → K1 | Expectativas poco realistas sobre lo que la automatización puede lograr | Suponer que comprar una herramienta sustituirá pensamiento crítico humano. | Distingue riesgo de beneficios. |
| ctfl-e02-q40 | FL-6.1.1 | K2 → K2 | Herramientas de diseño e implementación de pruebas; Herramientas de gestión de pruebas | Generar datos de prueba.; Generar procedimientos de prueba. | Mantiene selección doble, centrada en categorías. |
| ctfl-e03-q38 | FL-6.1.1 | K2 → K2 | Herramienta de ejecución de pruebas (automatización de interfaz web) | Herramientas de ejecución y cobertura. | Introduce ejecución y cobertura. |
| ctfl-e03-q39 | FL-6.2.1 | K2 → K1 | Reduce el esfuerzo en pruebas repetitivas y proporciona retroalimentación rápida | Más tiempo para que los probadores diseñen pruebas nuevas, profundas y eficaces. | Corrige K1, no garantiza rentabilidad. |
| ctfl-e03-q40 | FL-6.1.1 | K2 → K2 | Jira; TestRail | Gestionar requisitos y su relación con pruebas.; Gestionar defectos y configuración. | Reemplaza marcas por funciones. |
| ctfl-e04-q40 | FL-6.1.1 | K2 → K2 | Jenkins; GitLab CI | Construcción automatizada del software.; Integración continua y entrega continua. | Conserva doble selección y función IC/EC. |
| ctfl-e05-q40 | FL-6.2.1 | K2 → K1 | Jira; MantisBT | Usar una herramienta cuando sería más apropiada la prueba manual.; Confiar excesivamente en la herramienta e ignorar pensamiento crítico. | Añade riesgos K1. |
| ctfl-e06-q40 | FL-6.2.1 | K2 → K1 | Selenium; Cypress | Liberar tiempo para diseñar pruebas nuevas y profundas.; Prevenir errores humanos simples mediante consistencia y repetibilidad. | Añade beneficios K1. |
| ctfl-e07-q38 | FL-6.1.1 | K2 → K2 | Herramienta de gestión de pruebas y defectos | Herramientas de gestión. | Evita atribuciones a marcas o extensiones. |
| ctfl-e07-q39 | FL-6.2.1 | K1 → K1 | Proporciona retroalimentación más rápida y ejecuta pruebas repetitivas de forma consistente | Mayor consistencia y repetibilidad, con prevención de errores humanos simples. | Refuerza repetibilidad K1. |
| ctfl-e07-q40 | FL-6.1.1 | K2 → K2 | SonarQube; ESLint | Apoyar revisiones de productos de trabajo.; Realizar análisis estático de código. | Distingue revisión y análisis. |
| ctfl-e08-q38 | FL-6.1.1 | K2 → K2 | Herramienta de prueba de APIs (interfaces de programación) | Herramientas de diseño e implementación. | Introduce categoría de generación. |
| ctfl-e08-q39 | FL-6.2.1 | K1 → K1 | Expectativas poco realistas sobre lo que la automatización puede lograr | Que se abandone el proyecto y dejen de publicarse actualizaciones. | Introduce riesgo de dependencias. |
| ctfl-e08-q40 | FL-6.1.1 | K2 → K2 | Apache JMeter; Gatling | Ejecutar casos de prueba automáticamente.; Medir elementos de cobertura alcanzados. | Sustituye marcas por funciones. |
| ctfl-e09-q38 | FL-6.1.1 | K2 → K2 | Herramienta de integración continua y entrega continua (CI/CD) | Máquinas virtuales y herramientas de contenerización. | Introduce entornos y escalabilidad. |
| ctfl-e09-q39 | FL-6.2.1 | K2 → K1 | Para ejecutar automáticamente las pruebas en cada integración y dar retroalimentación rápida | No es compatible con la plataforma o no cumple requisitos regulatorios. | Amplía riesgos K1. |
| ctfl-e09-q40 | FL-6.2.1 | K2 → K1 | PMD; Checkstyle | Estimar de forma imprecisa tiempo y coste de introducción y mantenimiento.; Seleccionar herramienta que no cumpla estándares o requisitos regulatorios. | Refuerza riesgos K1. |
| ctfl-e10-q38 | FL-6.1.1 | K2 → K2 | Herramienta de automatización de pruebas de interfaz web | Herramientas de colaboración. | Introduce colaboración. |
| ctfl-e10-q39 | FL-6.2.1 | K2 → K1 | Facilitan la trazabilidad y el seguimiento de casos, ejecuciones y defectos | Que el proveedor retire el producto o deje de proporcionar soporte adecuado. | Amplía riesgo de proveedor. |
| ctfl-e10-q40 | FL-6.1.1 | K2 → K2 | TestRail; Zephyr | Hoja de cálculo utilizada para apoyar actividades de prueba.; Herramienta de contenerización para normalizar despliegues de entornos de prueba. | Introduce contexto de uso. |
