/* Banco migrado del examen de práctica 6. */
(function (g) {
  'use strict';
  g.PREGUNTAS = g.PREGUNTAS || [];
  g.PREGUNTAS.push(...[
  {
    "id": "ctfl-e06-q01",
    "enunciado": "¿Cuál de las siguientes es una razón correcta para probar el software?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Probar todas las combinaciones posibles siempre",
        "correcta": false,
        "explicacion": "No. La prueba exhaustiva es imposible en la práctica; se prioriza por riesgo."
      },
      {
        "texto": "Sustituir el aseguramiento de la calidad",
        "correcta": false,
        "explicacion": "No. La prueba complementa al QA centrado en procesos; no lo reemplaza."
      },
      {
        "texto": "Encontrar fallos antes de la entrega",
        "correcta": true,
        "explicacion": "Correcto. La prueba busca detectar defectos y fallos lo antes posible para reducir el coste y el riesgo."
      },
      {
        "texto": "Eliminar la necesidad de escribir código",
        "correcta": false,
        "explicacion": "No. La prueba no sustituye al desarrollo del código."
      }
    ]
  },
  {
    "id": "ctfl-e06-q02",
    "enunciado": "¿Qué actividad pertenece a la depuración y no a la prueba de software?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Diseñar casos de prueba",
        "correcta": false,
        "explicacion": "No. Diseñar casos es una actividad del proceso de prueba."
      },
      {
        "texto": "Ejecutar los casos de prueba",
        "correcta": false,
        "explicacion": "No. La ejecución es una actividad propia de la prueba."
      },
      {
        "texto": "Reportar los fallos observados",
        "correcta": false,
        "explicacion": "No. Registrar y comunicar los fallos es tarea de la prueba."
      },
      {
        "texto": "Localizar y corregir la causa raíz de un defecto",
        "correcta": true,
        "explicacion": "Correcto. La depuración encuentra, analiza y corrige la causa del defecto; la prueba lo detecta y reporta."
      }
    ]
  },
  {
    "id": "ctfl-e06-q03",
    "enunciado": "¿Qué principio de prueba afirma que probar en etapas tempranas reduce el coste de corrección?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Pruebas tempranas (early testing)",
        "correcta": true,
        "explicacion": "Correcto. Cuanto antes se empiece a probar, antes se detectan defectos y más barato es corregirlos."
      },
      {
        "texto": "Agrupación de defectos",
        "correcta": false,
        "explicacion": "No. Describe la concentración de defectos en pocas áreas."
      },
      {
        "texto": "Falacia de ausencia de errores",
        "correcta": false,
        "explicacion": "No. Advierte de que un sistema sin errores conocidos puede seguir siendo inadecuado."
      },
      {
        "texto": "Paradoja del pesticida",
        "correcta": false,
        "explicacion": "No. Se refiere a que las pruebas repetidas dejan de encontrar defectos nuevos."
      }
    ]
  },
  {
    "id": "ctfl-e06-q04",
    "enunciado": "El sistema cumple todos los requisitos funcionales y no tiene defectos conocidos, pero el usuario final lo rechaza por inutilizable. ¿Qué principio de prueba describe esta situación?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Paradoja del pesticida",
        "correcta": false,
        "explicacion": "No. Esa paradoja habla de pruebas repetidas que pierden eficacia."
      },
      {
        "texto": "Falacia de ausencia de errores",
        "correcta": true,
        "explicacion": "Correcto. Encontrar y corregir defectos no sirve si el sistema no satisface las necesidades del usuario: sin errores no implica sistema utilizable."
      },
      {
        "texto": "Agrupación de defectos",
        "correcta": false,
        "explicacion": "No. La agrupación trata de la concentración de defectos, no de la utilidad del sistema."
      },
      {
        "texto": "Pruebas exhaustivas imposibles",
        "correcta": false,
        "explicacion": "No. Aquí el problema no es la cantidad de pruebas, sino la adecuación al usuario."
      }
    ]
  },
  {
    "id": "ctfl-e06-q05",
    "enunciado": "¿Qué función cumplen los resultados de la prueba respecto a la gestión del riesgo?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Eliminar la necesidad de supervisión del proyecto",
        "correcta": false,
        "explicacion": "No. La prueba no sustituye a la gestión del proyecto."
      },
      {
        "texto": "Ser irrelevante para las decisiones de liberación",
        "correcta": false,
        "explicacion": "No. Los resultados de la prueba son clave para decidir si liberar."
      },
      {
        "texto": "Permitir decisiones informadas sobre el riesgo residual",
        "correcta": true,
        "explicacion": "Correcto. La información de las pruebas ayuda a evaluar el riesgo residual y a decidir si el producto está listo."
      },
      {
        "texto": "Garantizar la ausencia total de riesgos",
        "correcta": false,
        "explicacion": "No. El riesgo residual siempre existe; la prueba solo lo reduce o lo hace visible."
      }
    ]
  },
  {
    "id": "ctfl-e06-q06",
    "enunciado": "¿Cuál de las siguientes refleja correctamente la relación entre aseguramiento de la calidad (QA) y prueba?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Son exactamente lo mismo",
        "correcta": false,
        "explicacion": "No. Son complementarias pero distintas en foco y actividades."
      },
      {
        "texto": "La prueba mejora los procesos; QA evalúa los productos",
        "correcta": false,
        "explicacion": "No. Está invertido: la prueba evalúa el producto y QA orienta los procesos."
      },
      {
        "texto": "Nunca se relacionan entre sí",
        "correcta": false,
        "explicacion": "No. La prueba es una fuente de información valiosa para las decisiones de QA."
      },
      {
        "texto": "QA mejora los procesos para prevenir defectos; la prueba evalúa el producto",
        "correcta": true,
        "explicacion": "Correcto. QA es proactiva sobre los procesos de desarrollo y entrega; la prueba, producto o sistema, evalúa mediante su ejecución y análisis."
      }
    ]
  },
  {
    "id": "ctfl-e06-q07",
    "enunciado": "¿Qué nivel de independencia suele aportar MÁS objetividad a la prueba?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Un tester independiente externo a la organización",
        "correcta": true,
        "explicacion": "Correcto. La máxima independencia (probadores externos) reduce el sesgo y aporta la mayor objetividad, aunque puede comprometer la colaboración."
      },
      {
        "texto": "El propio desarrollador que escribió el código",
        "correcta": false,
        "explicacion": "No. Es el nivel de menor independencia y el más expuesto al sesgo."
      },
      {
        "texto": "Un desarrollador del mismo equipo",
        "correcta": false,
        "explicacion": "No. Aporta cierta independencia, pero menos que un tester externo."
      },
      {
        "texto": "Ninguna: la independencia no influye en la objetividad",
        "correcta": false,
        "explicacion": "No. La independencia influye directamente en el sesgo de la evaluación."
      }
    ]
  },
  {
    "id": "ctfl-e06-q08",
    "enunciado": "¿Qué actividad del proceso de prueba produce las condiciones de prueba y los casos de prueba de alto nivel?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Planificación de la prueba",
        "correcta": false,
        "explicacion": "No. La planificación define alcance, recursos y calendario, no las condiciones de prueba."
      },
      {
        "texto": "Análisis y diseño de la prueba",
        "correcta": true,
        "explicacion": "Correcto. En el análisis y diseño se estudia la base de prueba, se definen condiciones de prueba y se diseñan casos y procedimientos."
      },
      {
        "texto": "Ejecución de la prueba",
        "correcta": false,
        "explicacion": "No. La ejecución pone en marcha los casos ya diseñados y registra resultados."
      },
      {
        "texto": "Compleción de la prueba",
        "correcta": false,
        "explicacion": "No. La compleción cierra el proceso y resume lo realizado."
      }
    ]
  },
  {
    "id": "ctfl-e06-q09",
    "enunciado": "¿En qué nivel de prueba se verifica que los componentes, ya probados por separado, funcionan correctamente al combinarse dentro del sistema?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de aceptación",
        "correcta": false,
        "explicacion": "No. La aceptación valida las necesidades del usuario y el negocio."
      },
      {
        "texto": "Prueba de componente",
        "correcta": false,
        "explicacion": "No. La de componente prueba cada módulo de forma aislada, antes de la integración."
      },
      {
        "texto": "Prueba de integración de componentes",
        "correcta": true,
        "explicacion": "Correcto. La integración de componentes comprueba las interacciones e interfaces entre componentes unidos."
      },
      {
        "texto": "Prueba de sistema",
        "correcta": false,
        "explicacion": "No. La de sistema prueba el sistema completo como un todo."
      }
    ]
  },
  {
    "id": "ctfl-e06-q10",
    "enunciado": "¿Qué nivel de prueba evalúa la aplicación completa, verificando atributos como rendimiento, fiabilidad y seguridad del sistema como un todo?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de componente",
        "correcta": false,
        "explicacion": "No. La de componente se limita a un módulo aislado."
      },
      {
        "texto": "Prueba de integración de componentes",
        "correcta": false,
        "explicacion": "No. Se centra en las interfaces entre módulos, no en el todo."
      },
      {
        "texto": "Prueba de humo",
        "correcta": false,
        "explicacion": "No. La prueba de humo es un chequeo rápido de funciones principales, no una evaluación completa."
      },
      {
        "texto": "Prueba de sistema",
        "correcta": true,
        "explicacion": "Correcto. La prueba de sistema contrasta el sistema completo con los requisitos funcionales y no funcionales acordados."
      }
    ]
  },
  {
    "id": "ctfl-e06-q11",
    "enunciado": "¿Qué es una prueba de humo (smoke test)?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Un conjunto limitado de pruebas sobre las funciones principales para decidir si se continúa probando",
        "correcta": true,
        "explicacion": "Correcto. La prueba de humo verifica rápidamente que el build o nueva versión es lo bastante estable como para seguir con la prueba detallada."
      },
      {
        "texto": "Una prueba que simula miles de usuarios concurrentes",
        "correcta": false,
        "explicacion": "No. Eso describe una prueba de carga o estrés."
      },
      {
        "texto": "Una revisión del código fuente por pares",
        "correcta": false,
        "explicacion": "No. Es una actividad estática, no una prueba de humo."
      },
      {
        "texto": "La prueba de aceptación final del usuario",
        "correcta": false,
        "explicacion": "No. La prueba de humo se realiza al inicio, antes de una validación formal."
      }
    ]
  },
  {
    "id": "ctfl-e06-q12",
    "enunciado": "¿Cuándo resulta más barato corregir un defecto, en general?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Solo se reduce si la prueba es automatizada",
        "correcta": false,
        "explicacion": "No. La automatización ayuda, pero el principio de detección temprana aplica siempre."
      },
      {
        "texto": "Cuanto antes se detecte en el ciclo de vida",
        "correcta": true,
        "explicacion": "Correcto. El coste de corrección crece cuanto más tarde se detecta: pasa de ser mínimo en requisitos a máximo en producción."
      },
      {
        "texto": "Cuanto más tarde se detecte",
        "correcta": false,
        "explicacion": "No. Retrasar la detección encarece la corrección (reclamos, entornos, re-trabajo)."
      },
      {
        "texto": "El coste es idéntico en cualquier fase",
        "correcta": false,
        "explicacion": "No. El coste varía notablemente según la fase."
      }
    ]
  },
  {
    "id": "ctfl-e06-q13",
    "enunciado": "¿Qué tipo de prueba no funcional evalúa la facilidad con la que los usuarios aprenden y utilizan el sistema?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de rendimiento",
        "correcta": false,
        "explicacion": "No. El rendimiento mide tiempos de respuesta y recursos."
      },
      {
        "texto": "Prueba de capacidad de recuperación",
        "correcta": false,
        "explicacion": "No. Se ocupa de la reanudación del servicio ante interrupciones o desastres."
      },
      {
        "texto": "Prueba de usabilidad",
        "correcta": true,
        "explicacion": "Correcto. La usabilidad mide qué tan fácil resulta entender, aprender y operar el sistema."
      },
      {
        "texto": "Prueba de seguridad",
        "correcta": false,
        "explicacion": "No. La seguridad evalúa la protección ante accesos o ataques no deseados."
      }
    ]
  },
  {
    "id": "ctfl-e06-q14",
    "enunciado": "¿Qué analiza una prueba estática?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "El comportamiento del código en ejecución",
        "correcta": false,
        "explicacion": "No. Eso es prueba dinámica."
      },
      {
        "texto": "Únicamente el código fuente",
        "correcta": false,
        "explicacion": "No. También se aplica a requisitos, documentación, especificaciones de diseño, etc."
      },
      {
        "texto": "El desempeño del sistema en producción",
        "correcta": false,
        "explicacion": "No. Medir producción requiere ejecutar el sistema."
      },
      {
        "texto": "Los productos de trabajo (requisitos, diseño, código) sin ejecutarlos",
        "correcta": true,
        "explicacion": "Correcto. La prueba estática analiza y revisa productos de trabajo sin ejecutar el software."
      }
    ]
  },
  {
    "id": "ctfl-e06-q15",
    "enunciado": "En una revisión formal, ¿quién convoca y dirige la reunión, asegurando que el debate se mantenga ordenado y en el tema?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "El moderador",
        "correcta": true,
        "explicacion": "Correcto. El moderador planifica y dirige la reunión de la revisión, gestiona la participación y garantiza el cumplimiento del proceso."
      },
      {
        "texto": "El autor",
        "correcta": false,
        "explicacion": "No. El autor escribe el producto de trabajo y corrige los defectos; no modera."
      },
      {
        "texto": "El escribano",
        "correcta": false,
        "explicacion": "No. El escribano registra los hallazgos y acciones, no modera."
      },
      {
        "texto": "El gestor del proyecto",
        "correcta": false,
        "explicacion": "No. El gestor decide sobre la ejecución de la revisión, pero no la modera."
      }
    ]
  },
  {
    "id": "ctfl-e06-q16",
    "enunciado": "¿Cuál es la diferencia clave entre una inspección y una revisión técnica?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Son idénticas en formalidad",
        "correcta": false,
        "explicacion": "No. La inspección supera en formalidad y rigor documental a la revisión técnica."
      },
      {
        "texto": "La inspección es más formal, con roles, listas de verificación, métricas y un proceso riguroso",
        "correcta": true,
        "explicacion": "Correcto. La inspección es la revisión más formal; la técnica es formal en menor grado, centrada en el contenido técnico."
      },
      {
        "texto": "La revisión técnica no utiliza expertos",
        "correcta": false,
        "explicacion": "No. La revisión técnica reúne precisamente a expertos, aunque con menos formalismo que la inspección."
      },
      {
        "texto": "La inspección siempre detecta defectos de rendimiento",
        "correcta": false,
        "explicacion": "No. La inspección es estática y no ejecuta; no mide rendimiento."
      }
    ]
  },
  {
    "id": "ctfl-e06-q17",
    "enunciado": "¿Cuál es un beneficio del testing estático?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Medir los tiempos de respuesta de la aplicación",
        "correcta": false,
        "explicacion": "No. Requiere ejecución."
      },
      {
        "texto": "Generar casos de prueba automáticamente desde la ejecución",
        "correcta": false,
        "explicacion": "No. El testing estático no ejecuta código ni genera casos por sí mismo."
      },
      {
        "texto": "Detectar defectos en los requisitos antes de empezar a codificar",
        "correcta": true,
        "explicacion": "Correcto. Revisar los requisitos evita propagar defectos de especificación al diseño y al código."
      },
      {
        "texto": "Ejecutar pruebas de carga contra el servicio web",
        "correcta": false,
        "explicacion": "No. La carga es una prueba dinámica."
      }
    ]
  },
  {
    "id": "ctfl-e06-q18",
    "enunciado": "¿Qué defecto se descubre típicamente mediante una prueba estática y NO en una prueba dinámica?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Un error de lógica que se manifiesta solo al ejecutar",
        "correcta": false,
        "explicacion": "No. Ese tipo de defecto se observa típicamente durante la ejecución de la prueba."
      },
      {
        "texto": "Una respuesta lenta bajo mucha carga",
        "correcta": false,
        "explicacion": "No. El rendimiento requiere prueba dinámica de carga."
      },
      {
        "texto": "Una fuga de memoria tras muchas peticiones",
        "correcta": false,
        "explicacion": "No. La fuga de memoria solo se evidencia tras ejecutar el sistema."
      },
      {
        "texto": "La omisión de un requisito de negocio en la especificación",
        "correcta": true,
        "explicacion": "Correcto. La omisión de un requisito se detecta revisando la especificación antes de codificar; una prueba dinámica difícilmente la descubriría."
      }
    ]
  },
  {
    "id": "ctfl-e06-q19",
    "enunciado": "¿A qué categoría de técnicas de caja negra pertenece la transición de estados?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Técnicas basadas en la especificación",
        "correcta": true,
        "explicacion": "Correcto. La transición de estados deriva sus casos del modelo de estados definido en la especificación: es una técnica de caja negra."
      },
      {
        "texto": "Técnicas estructurales (caja blanca)",
        "correcta": false,
        "explicacion": "No. La caja blanca usa la estructura interna del código."
      },
      {
        "texto": "Técnicas basadas en la experiencia",
        "correcta": false,
        "explicacion": "No. La experiencia (exploratoria, error guessing) no requiere modelo de estados."
      },
      {
        "texto": "Técnicas de colaboración",
        "correcta": false,
        "explicacion": "No. Las colaborativas (historias, ATDD) acuerdan el comportamiento, pero no modelan transiciones."
      }
    ]
  },
  {
    "id": "ctfl-e06-q20",
    "enunciado": "Un campo de puntos de fidelidad recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 100, válido de 100 a 500 inclusive y mayor que 500. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con particiones de equivalencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.1, p. 47; FL-4.2.1 (K3).",
    "origen": "autorada",
    "nota": "PE: 99, 300, 501; un representante por cada una de las tres particiones.",
    "opciones": [
      {
        "texto": "100, 500",
        "correcta": false,
        "explicacion": "Incorrecto. Ambos valores pertenecen a la partición válida; faltan las dos particiones inválidas."
      },
      {
        "texto": "99, 300, 501",
        "correcta": true,
        "explicacion": "Correcto. Las tres particiones están representadas por 99, 300 y 501, respectivamente. Basta un representante por partición; tres valores son necesarios y suficientes."
      },
      {
        "texto": "99, 100, 500, 501",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre las tres particiones, pero usa 4 valores; no es mínimo. Este conjunto corresponde al AVF-2 para el dominio indicado."
      },
      {
        "texto": "99, 300",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre la partición inferior y la válida, pero no la partición superior."
      }
    ]
  },
  {
    "id": "ctfl-e06-q21",
    "enunciado": "Un campo de puntos de fidelidad recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 100, válido de 100 a 500 inclusive y mayor que 500. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 2 valores (AVF-2)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-2: 99, 100, 500, 501; todos los valores frontera.",
    "opciones": [
      {
        "texto": "99, 300, 501",
        "correcta": false,
        "explicacion": "Incorrecto. Un representante por partición basta para PE, pero no cubre los valores frontera 100, 500."
      },
      {
        "texto": "99, 100, 300, 500, 501",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre todas las fronteras, pero 300 es un valor interior innecesario; no es un conjunto mínimo."
      },
      {
        "texto": "99, 100, 500, 501",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera de las tres particiones son 99, 100, 500, 501. El AVF-2 cubre todos esos elementos sin repetirlos."
      },
      {
        "texto": "100, 101, 499, 500",
        "correcta": false,
        "explicacion": "Incorrecto. Faltan valores frontera del dominio: 99, 501."
      }
    ]
  },
  {
    "id": "ctfl-e06-q22",
    "enunciado": "Un campo de puntos de fidelidad recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 100, válido de 100 a 500 inclusive y mayor que 500. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 3 valores (AVF-3)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-3: 98, 99, 100, 101, 499, 500, 501, 502; valores frontera y sus vecinos dentro del dominio.",
    "opciones": [
      {
        "texto": "99, 100, 101, 499, 500, 501",
        "correcta": false,
        "explicacion": "Incorrecto. Se han tomado vecinos de los dos límites válidos, pero faltan estos elementos de cobertura: 98, 502."
      },
      {
        "texto": "99, 100, 500, 501",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo cubre el AVF-2; faltan los vecinos 98, 101, 499, 502."
      },
      {
        "texto": "100, 101, 499, 500",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo usa valores de la partición válida; faltan 98, 99, 501, 502."
      },
      {
        "texto": "98, 99, 100, 101, 499, 500, 501, 502",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera son 99, 100, 500, 501. Para cada uno se incluyen también sus vecinos inmediatos que pertenezcan al dominio; la unión sin duplicados es 98, 99, 100, 101, 499, 500, 501, 502."
      }
    ]
  },
  {
    "id": "ctfl-e06-q23",
    "enunciado": "Un hotel evalúa el acceso a sus instalaciones. Condiciones (en este orden): reserva, huésped VIP. V = verdadero, F = falso, - = condición irrelevante. Reglas factibles de la tabla: R1: VV → acceso VIP; R2: VF → acceso normal; R3: FV → verificar reserva; R4: FF → denegar. Las combinaciones no representadas son inviables. Para el vector FV, ¿cuál es la acción esperada del caso de prueba?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.3, pp. 48–49; FL-4.2.3 (K3).",
    "origen": "autorada",
    "nota": "Reglas factibles: 4. ",
    "opciones": [
      {
        "texto": "denegar",
        "correcta": false,
        "explicacion": "Incorrecto. FV satisface R3, cuya acción es «verificar reserva»."
      },
      {
        "texto": "acceso VIP",
        "correcta": false,
        "explicacion": "Incorrecto. FV satisface R3, cuya acción es «verificar reserva»."
      },
      {
        "texto": "acceso normal",
        "correcta": false,
        "explicacion": "Incorrecto. FV satisface R3, cuya acción es «verificar reserva»."
      },
      {
        "texto": "verificar reserva",
        "correcta": true,
        "explicacion": "Correcto. FV satisface R3, cuya acción es «verificar reserva»."
      }
    ]
  },
  {
    "id": "ctfl-e06-q24",
    "enunciado": "Cuenta de streaming. Estados: Activa, Pausada, Cancelada. Estado inicial: Activa; cada caso nuevo comienza en él. Transiciones válidas (origen — evento → destino): Activa — pausar → Pausada; Pausada — reanudar → Activa; Activa — cancelar → Cancelada; Pausada — cancelar → Cancelada. No existen otras transiciones válidas. ¿Qué secuencia de eventos válida logra la mayor cobertura de transiciones válidas únicas?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.4, pp. 49–50; FL-4.2.4 (K3).",
    "origen": "autorada",
    "nota": "Contar transiciones válidas únicas, no eventos repetidos. Total en el modelo: 4.",
    "opciones": [
      {
        "texto": "pausar, cancelar",
        "correcta": false,
        "explicacion": "Incorrecto. La secuencia practica 2 de 4 transiciones válidas distintas. La mayor cobertura disponible es 3/4."
      },
      {
        "texto": "pausar, reanudar, pausar",
        "correcta": false,
        "explicacion": "Incorrecto. La secuencia practica 2 de 4 transiciones válidas distintas. La mayor cobertura disponible es 3/4."
      },
      {
        "texto": "cancelar",
        "correcta": false,
        "explicacion": "Incorrecto. La secuencia practica 1 de 4 transiciones válidas distintas. La mayor cobertura disponible es 3/4."
      },
      {
        "texto": "pausar, reanudar, cancelar",
        "correcta": true,
        "explicacion": "Correcto. La secuencia practica 3 de 4 transiciones válidas distintas. La mayor cobertura disponible es 3/4."
      }
    ]
  },
  {
    "id": "ctfl-e06-q25",
    "enunciado": "Una sentencia calcula a / b. Una prueba la ejecuta con b = 2. ¿Qué demuestra esa ejecución respecto a la cobertura de sentencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.1, p. 51; FL-4.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Que la sentencia fue practicada, no que sea correcta para todo b",
        "correcta": true,
        "explicacion": "Correcto. La sentencia cuenta como practicada; la cobertura no demuestra ausencia de defectos dependientes de datos."
      },
      {
        "texto": "Que se han cubierto todos los valores de b",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo se ha usado un valor de b."
      },
      {
        "texto": "Que el programa no tiene defectos",
        "correcta": false,
        "explicacion": "Incorrecto. Ejecutar una sentencia no garantiza detectar todos sus defectos."
      },
      {
        "texto": "Que se ha practicado una división por cero",
        "correcta": false,
        "explicacion": "Incorrecto. El denominador es 2, no 0."
      }
    ],
    "nota": "La sentencia cuenta como practicada; la cobertura no demuestra ausencia de defectos dependientes de datos."
  },
  {
    "id": "ctfl-e06-q26",
    "enunciado": "Un grafo contiene transferencias incondicionales además de las salidas de decisiones. ¿Cuáles son los elementos de cobertura de rama?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.2, p. 51; FL-4.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Sólo las salidas verdaderas",
        "correcta": false,
        "explicacion": "Incorrecto. Se omiten otras ramas."
      },
      {
        "texto": "Todas las transferencias de control del grafo, condicionales e incondicionales",
        "correcta": true,
        "explicacion": "Correcto. CTFL define rama como transferencia entre nodos del grafo de flujo de control."
      },
      {
        "texto": "Sólo las salidas falsas",
        "correcta": false,
        "explicacion": "Incorrecto. Se omiten otras ramas."
      },
      {
        "texto": "Sólo las sentencias de asignación",
        "correcta": false,
        "explicacion": "Incorrecto. Las asignaciones son sentencias, no la definición de rama."
      }
    ],
    "nota": "CTFL define rama como transferencia entre nodos del grafo de flujo de control."
  },
  {
    "id": "ctfl-e06-q27",
    "enunciado": "¿Qué técnica se caracteriza por diseñar y ejecutar las pruebas de forma simultánea, sin casos predefinidos redactados de antemano?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba exploratoria",
        "correcta": true,
        "explicacion": "Correcto. La prueba exploratoria diseña y ejecuta al mismo tiempo: los casos surgen a medida que se explora el sistema, guiados por un charter."
      },
      {
        "texto": "Prueba basada en lista de comprobación",
        "correcta": false,
        "explicacion": "No. La lista define de antemano qué comprobar."
      },
      {
        "texto": "Partición de equivalencia",
        "correcta": false,
        "explicacion": "No. Proviene de la especificación, no de la exploración."
      },
      {
        "texto": "Cobertura de sentencia",
        "correcta": false,
        "explicacion": "No. Es una medida estructural, no una técnica exploratoria."
      }
    ]
  },
  {
    "id": "ctfl-e06-q28",
    "enunciado": "El conocimiento de defectos típicos de las aplicaciones web (campos vacíos, entradas malformadas, inyección) se usa para dirigir casos a esas zonas. ¿Qué técnica de prueba es?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Análisis del valor frontera",
        "correcta": false,
        "explicacion": "No. Se centra en límites de particiones, no en defectos típicos aprendidos."
      },
      {
        "texto": "Predicción de errores",
        "correcta": true,
        "explicacion": "Correcto. La predicción de errores aprovecha la experiencia sobre defectos típicos para enfocar las pruebas en las áreas de mayor probabilidad."
      },
      {
        "texto": "Cobertura de rama",
        "correcta": false,
        "explicacion": "No. Es estructural y deriva del código."
      },
      {
        "texto": "Tabla de decisión",
        "correcta": false,
        "explicacion": "No. Se basa en la lógica de negocio especificada."
      }
    ]
  },
  {
    "id": "ctfl-e06-q29",
    "enunciado": "¿Qué defectos ayuda a encontrar especialmente la prueba basada en listas de comprobación construidas con experiencia previa?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Degradación del rendimiento bajo carga",
        "correcta": false,
        "explicacion": "No. La carga es una prueba no funcional dinámica."
      },
      {
        "texto": "Problemas de cifrado en las comunicaciones",
        "correcta": false,
        "explicacion": "No. Susceptible a pruebas técnicas específicas, no a una checklist general."
      },
      {
        "texto": "Omisiones e inconsistencias respecto a la especificación",
        "correcta": true,
        "explicacion": "Correcto. Las listas de comprobación ayudan a detectar omisiones y fallos de consistencia cubriendo áreas repetidamente probadas."
      },
      {
        "texto": "Fugas de memoria en tareas prolongadas",
        "correcta": false,
        "explicacion": "No. Eso requiere pruebas dinámicas de larga ejecución."
      }
    ]
  },
  {
    "id": "ctfl-e06-q30",
    "enunciado": "En ATDD, ¿qué práctica permite automatizar la verificación de los criterios de aceptación?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Medir la cobertura de rama al final del proyecto",
        "correcta": false,
        "explicacion": "No. La cobertura de rama se mide sobre el código, no valida aceptación."
      },
      {
        "texto": "Realizar la prueba de carga manual de la historia",
        "correcta": false,
        "explicacion": "No. La aceptación no se prueba con carga manual."
      },
      {
        "texto": "Analizar estáticamente el código sin ejecutarlo",
        "correcta": false,
        "explicacion": "No. La verificación de criterios de aceptación requiere ejecutar."
      },
      {
        "texto": "Escribir las pruebas con la técnica de caja negra y del comportamiento esperado antes de implementar cada historia",
        "correcta": true,
        "explicacion": "Correcto. En ATDD los casos de aceptación se definen y, a menudo, se automatizan antes de codificar para guiar la implementación."
      }
    ]
  },
  {
    "id": "ctfl-e06-q31",
    "enunciado": "¿Qué información detalla una historia de usuario de buena calidad?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Quién (rol), qué (función) y para qué (beneficio)",
        "correcta": true,
        "explicacion": "Correcto. La historia responde a quién la necesita, qué necesita y qué beneficio obtiene: \"Como [rol] quiero [función] para [beneficio]\"."
      },
      {
        "texto": "Cada línea de código a implementar",
        "correcta": false,
        "explicacion": "No. La historia describe el valor de negocio, no la implementación."
      },
      {
        "texto": "El esquema físico de la base de datos",
        "correcta": false,
        "explicacion": "No. Es un detalle de diseño técnico, no propio de la historia."
      },
      {
        "texto": "La estrategia de despliegue en producción",
        "correcta": false,
        "explicacion": "No. La historia describe funcionalidad, no infraestructura de despliegue."
      }
    ]
  },
  {
    "id": "ctfl-e06-q32",
    "enunciado": "¿Qué significa la letra \"T\" del acrónimo INVEST?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Transaccional",
        "correcta": false,
        "explicacion": "No. No es uno de los criterios INVEST."
      },
      {
        "texto": "Testable (probable)",
        "correcta": true,
        "explicacion": "Correcto. INVEST: Independent, Negotiable, Valuable, Estimable, Small y Testable; la T es Testable (que se puede probar)."
      },
      {
        "texto": "Terrible",
        "correcta": false,
        "explicacion": "No. No forma parte del acrónimo."
      },
      {
        "texto": "Temporal",
        "correcta": false,
        "explicacion": "No. INVEST no habla de duración."
      }
    ]
  },
  {
    "id": "ctfl-e06-q33",
    "enunciado": "¿Qué se entiende por criterios de aceptación en una historia de usuario?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Los nombres de las herramientas de integración continua",
        "correcta": false,
        "explicacion": "No. La herramienta no define la aceptación de la funcionalidad."
      },
      {
        "texto": "El número de horas estimadas para desarrollarla",
        "correcta": false,
        "explicacion": "No. El esfuerzo estimado no verifica el comportamiento."
      },
      {
        "texto": "Las condiciones que deben cumplirse para que la historia se considere completa y correcta",
        "correcta": true,
        "explicacion": "Correcto. Los criterios de aceptación definen las condiciones verificables que marcan cuándo la historia satisface lo pedido."
      },
      {
        "texto": "El presupuesto asignado a la historia",
        "correcta": false,
        "explicacion": "No. El coste no es un criterio de aceptación funcional."
      }
    ]
  },
  {
    "id": "ctfl-e06-q34",
    "enunciado": "En el ciclo de vida del defecto, ¿quién suele verificar la corrección y cerrar la incidencia una vez arreglada?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "El responsable de ventas siempre",
        "correcta": false,
        "explicacion": "No. La verificación técnica corresponde al equipo de prueba."
      },
      {
        "texto": "El autor de la documentación técnica",
        "correcta": false,
        "explicacion": "No. Documentar no conlleva cerrar defectos."
      },
      {
        "texto": "Cualquier usuario final sin ejecutar pruebas",
        "correcta": false,
        "explicacion": "No. Para cerrarlo hay que verificar la corrección ejecutando la prueba."
      },
      {
        "texto": "La persona que reportó el defecto, re-ejecutando la prueba en la nueva versión",
        "correcta": true,
        "explicacion": "Correcto. El tester que lo reportó verifica la corrección en la versión que la contiene y, si procede, cierra la incidencia."
      }
    ]
  },
  {
    "id": "ctfl-e06-q35",
    "enunciado": "¿Cuál de las siguientes es una amenaza al PRODUCTO (riesgo de producto)?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.2, pp. 65–66; FL-5.2.2 (K2).",
    "origen": "autorada",
    "varianteDe": "cual-de-las-siguientes-es-una-amenaza-al-producto-riesgo-de-",
    "opciones": [
      {
        "texto": "La aplicación no tolera los picos de carga previstos",
        "correcta": true,
        "explicacion": "Correcto. La incapacidad de soportar la carga esperada amenaza la calidad del propio sistema: es un riesgo de producto."
      },
      {
        "texto": "El cronograma del proyecto se retrasa",
        "correcta": false,
        "explicacion": "No. Es un riesgo de proyecto."
      },
      {
        "texto": "Falta presupuesto para las herramientas",
        "correcta": false,
        "explicacion": "No. Es un riesgo de proyecto (recursos)."
      },
      {
        "texto": "El equipo carece de experiencia en la tecnología",
        "correcta": false,
        "explicacion": "No. Es un riesgo de proyecto."
      }
    ]
  },
  {
    "id": "ctfl-e06-q36",
    "enunciado": "Los datos de proyectos comparables indican una proporción de esfuerzo de desarrollo a prueba de 4:3. En el nuevo proyecto se estiman 240 horas-persona de desarrollo. Aplicando la estimación basada en proporciones, ¿cuántas horas-persona de prueba se estiman?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.4, pp. 61–62; FL-5.1.4 (K3).",
    "origen": "autorada",
    "nota": "Esfuerzo de prueba = 240 × 3/4 = 180 horas-persona.",
    "opciones": [
      {
        "texto": "60",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 60 no corresponde al procedimiento indicado. Esfuerzo de prueba = 240 × 3/4 = 180 horas-persona."
      },
      {
        "texto": "80",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 80 no corresponde al procedimiento indicado. Esfuerzo de prueba = 240 × 3/4 = 180 horas-persona."
      },
      {
        "texto": "180",
        "correcta": true,
        "explicacion": "Correcto. Esfuerzo de prueba = 240 × 3/4 = 180 horas-persona."
      },
      {
        "texto": "320",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 320 no corresponde al procedimiento indicado. Esfuerzo de prueba = 240 × 3/4 = 180 horas-persona."
      }
    ]
  },
  {
    "id": "ctfl-e06-q37",
    "enunciado": "Se aplica priorización basada en cobertura adicional (mayor número de requisitos aún no cubiertos primero). Casos: A: cubre {1, 2, 3, 4}, sin dependencias; B: cubre {2, 3, 4, 5}, sin dependencias; C: cubre {5, 6}, sin dependencias; D: cubre {1, 7}, sin dependencias. Casos ya ejecutados: A. Todos los recursos están disponibles; sólo pueden ejecutarse casos pendientes cuyas dependencias ya se hayan ejecutado. ¿Qué caso debe ejecutarse a continuación?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.5, pp. 62–63; FL-5.1.5 (K3).",
    "origen": "autorada",
    "nota": "C tiene 2 requisitos adicionales; el máximo entre los casos disponibles es 2 (C).",
    "opciones": [
      {
        "texto": "A",
        "correcta": false,
        "explicacion": "Incorrecto. A ya se ejecutó y no está pendiente."
      },
      {
        "texto": "B",
        "correcta": false,
        "explicacion": "Incorrecto. B tiene 1 requisitos adicionales; el máximo entre los casos disponibles es 2 (C)."
      },
      {
        "texto": "C",
        "correcta": true,
        "explicacion": "Correcto. C tiene 2 requisitos adicionales; el máximo entre los casos disponibles es 2 (C)."
      },
      {
        "texto": "D",
        "correcta": false,
        "explicacion": "Incorrecto. D tiene 1 requisitos adicionales; el máximo entre los casos disponibles es 2 (C)."
      }
    ]
  },
  {
    "id": "ctfl-e06-q38",
    "enunciado": "Un equipo automatiza pruebas de rendimiento para medir el producto frente a objetivos técnicos de respuesta. ¿Qué cuadrante del modelo del syllabus describe mejor estas pruebas?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.7, pp. 63–64; FL-5.1.7 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Q2: negocio, apoya al equipo",
        "correcta": false,
        "explicacion": "Incorrecto. Q2 guía el desarrollo con criterios y ejemplos de negocio."
      },
      {
        "texto": "Q1: tecnología, apoya al equipo",
        "correcta": false,
        "explicacion": "Incorrecto. Q1 se centra en componentes e integración de componentes."
      },
      {
        "texto": "Q4: tecnología, critica al producto",
        "correcta": true,
        "explicacion": "Correcto. Q4 incluye pruebas no funcionales excepto usabilidad, orientadas a tecnología y evaluación del producto."
      },
      {
        "texto": "Q3: negocio, critica al producto",
        "correcta": false,
        "explicacion": "Incorrecto. Q3 incluye usabilidad, exploración y aceptación de usuario."
      }
    ],
    "nota": "Q4 incluye pruebas no funcionales excepto usabilidad, orientadas a tecnología y evaluación del producto."
  },
  {
    "id": "ctfl-e06-q39",
    "enunciado": "¿Qué informe se genera durante la ejecución para comunicar el progreso real frente al plan?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.2, p. 69; FL-5.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "El informe de progreso de la prueba",
        "correcta": true,
        "explicacion": "Correcto. El informe de progreso se elabora periódicamente y compara lo ejecutado con lo planificado, apoyado en métricas."
      },
      {
        "texto": "La estimación de tres puntos",
        "correcta": false,
        "explicacion": "No. Es una técnica de estimación previa, no un informe de progreso."
      },
      {
        "texto": "El informe de compleción",
        "correcta": false,
        "explicacion": "No. Ese informe se elabora al término del proceso, no durante."
      },
      {
        "texto": "El charter de la sesión exploratoria",
        "correcta": false,
        "explicacion": "No. El charter planifica la misión de una sesión, no reporta el progreso del plan."
      }
    ]
  },
  {
    "id": "ctfl-e06-q40",
    "enunciado": "Seleccionar DOS opciones. ¿Cuáles de las siguientes son herramientas de AUTOMATIZACIÓN de pruebas de interfaz de usuario (UI)?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "seleccionar": 2,
    "nota": "d y e (Selenium y Cypress automatizan UI; Jenkins, TestRail y GitLab CI no)",
    "opciones": [
      {
        "texto": "Jenkins",
        "correcta": false,
        "explicacion": "No. Jenkins es un servidor de integración continua; orquesta la ejecución pero no automatiza la UI."
      },
      {
        "texto": "TestRail",
        "correcta": false,
        "explicacion": "No. TestRail es una herramienta de gestión de casos y resultados, no de automatización de UI."
      },
      {
        "texto": "GitLab CI",
        "correcta": false,
        "explicacion": "No. GitLab CI es una plataforma de integración continua/entrega; no automatiza la interfaz de usuario."
      },
      {
        "texto": "Selenium",
        "correcta": true,
        "explicacion": "Correcto. Selenium es un framework ampliamente usado para automatizar las pruebas de interfaz web."
      },
      {
        "texto": "Cypress",
        "correcta": true,
        "explicacion": "Correcto. Cypress es una herramienta moderna de automatización de pruebas de interfaz (UI) web."
      }
    ]
  }
]);
})(typeof window !== 'undefined' ? window : globalThis);
