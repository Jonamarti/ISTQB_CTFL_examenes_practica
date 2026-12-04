/* Banco migrado del examen de práctica 9. */
(function (g) {
  'use strict';
  g.PREGUNTAS = g.PREGUNTAS || [];
  g.PREGUNTAS.push(...[
  {
    "id": "ctfl-e09-q01",
    "enunciado": "Un equipo de desarrollo consigue que todas las pruebas dinámicas pasen sin encontrar defectos. Sin embargo, el producto no satisface las necesidades del usuario. ¿Qué principio de prueba describe esta situación?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Falacia de ausencia de errores",
        "correcta": true,
        "explicacion": "Correcto. La falacia de ausencia de errores: que el sistema pase las pruebas sin errores no implica que sea válido; si no satisface las necesidades del usuario, no tiene valor."
      },
      {
        "texto": "Paradoja del pesticida",
        "correcta": false,
        "explicacion": "No. Esa paradoja habla de las pruebas repetidas que pierden eficacia, no de la validez del producto."
      },
      {
        "texto": "Agrupación de defectos",
        "correcta": false,
        "explicacion": "No. La agrupación describe la concentración de defectos en pocas áreas."
      },
      {
        "texto": "Pruebas exhaustivas imposibles",
        "correcta": false,
        "explicacion": "No. Ese principio trata de la imposibilidad de probar todo, no de la validez del producto."
      }
    ]
  },
  {
    "id": "ctfl-e09-q02",
    "enunciado": "En una revisión de código se detecta una condición lógica errónea en un módulo. ¿Según la terminología ISTQB, qué es la condición lógica errónea?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Un error",
        "correcta": false,
        "explicacion": "No. El error es la acción humana; la condición errónea en el código es el defecto."
      },
      {
        "texto": "Un defecto",
        "correcta": true,
        "explicacion": "Correcto. La condición lógica errónea es una anomalía en el producto de trabajo (el código): es un defecto."
      },
      {
        "texto": "Un fallo",
        "correcta": false,
        "explicacion": "No. El fallo es la manifestación observable al ejecutar; aquí aún no se ha ejecutado."
      },
      {
        "texto": "Una causa raíz",
        "correcta": false,
        "explicacion": "No. La causa raíz es el origen último, no la denominación de la anomalía del código."
      }
    ]
  },
  {
    "id": "ctfl-e09-q03",
    "enunciado": "¿Cuál de las siguientes opciones describe una estrategia de prueba basada en el riesgo?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Probar todo de manera uniforme sin priorización",
        "correcta": false,
        "explicacion": "No. Probar todo uniformemente no considera el riesgo; la estrategia por riesgo prioriza áreas."
      },
      {
        "texto": "Priorizar las pruebas en función de la probabilidad e impacto de los fallos",
        "correcta": true,
        "explicacion": "Correcto. La prueba basada en riesgo prioriza las áreas con mayor probabilidad e impacto de fallo, concentrando el esfuerzo donde más se reduce el riesgo."
      },
      {
        "texto": "Probar solo al final del proyecto",
        "correcta": false,
        "explicacion": "No. Probar al final es tardío y no refleja una gestión de riesgo."
      },
      {
        "texto": "Eliminar las pruebas no funcionales",
        "correcta": false,
        "explicacion": "No. Una estrategia por riesgo puede incluir pruebas no funcionales según el riesgo identificado."
      }
    ]
  },
  {
    "id": "ctfl-e09-q04",
    "enunciado": "¿Cuál de las siguientes es una actividad del proceso de prueba?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "varianteDe": "cual-de-las-siguientes-es-una-actividad-del-proceso-de-prueb",
    "opciones": [
      {
        "texto": "Análisis y diseño de la prueba",
        "correcta": true,
        "explicacion": "Correcto. El proceso de prueba incluye planificación, monitorización y control, análisis, diseño, implementación, ejecución y compleción."
      },
      {
        "texto": "Redacción de la documentación de usuario",
        "correcta": false,
        "explicacion": "No. La documentación de usuario es un producto de desarrollo, no una actividad del proceso de prueba."
      },
      {
        "texto": "Definición de la arquitectura del sistema",
        "correcta": false,
        "explicacion": "No. La arquitectura es parte del diseño del producto."
      },
      {
        "texto": "Gestión de ventas del producto",
        "correcta": false,
        "explicacion": "No. La gestión comercial no es una actividad del proceso de prueba."
      }
    ]
  },
  {
    "id": "ctfl-e09-q05",
    "enunciado": "¿Cuál es la diferencia principal entre un error y un defecto según ISTQB?",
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
        "explicacion": "No. Son conceptos distintos: el error es humano y el defecto está en el producto."
      },
      {
        "texto": "El error es la acción humana que introduce un defecto en el producto de trabajo",
        "correcta": true,
        "explicacion": "Correcto. Un error es la equivocación de una persona que causa un defecto en el código, diseño o especificación."
      },
      {
        "texto": "El defecto es la acción humana; el error es el resultado observable",
        "correcta": false,
        "explicacion": "No. El defecto es la anomalía en el producto; el error es la acción humana."
      },
      {
        "texto": "El defecto se observa al ejecutar; el error es la causa raíz del fallo",
        "correcta": false,
        "explicacion": "No. El fallo es lo que se observa al ejecutar; el debido error es la acción humana."
      }
    ]
  },
  {
    "id": "ctfl-e09-q06",
    "enunciado": "¿Qué ventaja supone contar con un equipo de prueba independiente?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Elimina la necesidad de probar el software",
        "correcta": false,
        "explicacion": "No. La independencia cambia quién prueba, no si se prueba."
      },
      {
        "texto": "Aporta menor sesgo y mayor objetividad al evaluar el producto",
        "correcta": true,
        "explicacion": "Correcto. Quien no participó en la creación del producto tiene más distancia y, por tanto, menos sesgo y más objetividad para detectar defectos."
      },
      {
        "texto": "Garantiza que todos los defectos se encontraron",
        "correcta": false,
        "explicacion": "No. Ninguna estrategia garantiza la detección completa de defectos."
      },
      {
        "texto": "Reduce automáticamente el tiempo total del proyecto",
        "correcta": false,
        "explicacion": "No. La independencia no garantiza la reducción de tiempo; puede incluso requerir más coordinación."
      }
    ]
  },
  {
    "id": "ctfl-e09-q07",
    "enunciado": "¿Cuál es el objetivo de la trazabilidad en las pruebas?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Eliminar los defectos encontrados en el código",
        "correcta": false,
        "explicacion": "No. La trazabilidad no corrige defectos."
      },
      {
        "texto": "Conectar la base de prueba con las condiciones, casos y resultados de la prueba",
        "correcta": true,
        "explicacion": "Correcto. La trazabilidad vincula base de prueba, condiciones, casos de prueba y resultados para evaluar el impacto de los cambios y la cobertura."
      },
      {
        "texto": "Asegurar que todos los testers tienen el mismo equipo",
        "correcta": false,
        "explicacion": "No. La trazabilidad no trata sobre el equipamiento de los testers."
      },
      {
        "texto": "Reducir el número de casos de prueba necesarios",
        "correcta": false,
        "explicacion": "No. La trazabilidad no reduce casos; ayuda a determinar la cobertura y el impacto."
      }
    ]
  },
  {
    "id": "ctfl-e09-q08",
    "enunciado": "¿Qué nivel de prueba confirma que el sistema responde a lo que el negocio espera y está listo para usarse en producción?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de integración de sistemas",
        "correcta": false,
        "explicacion": "No. La integración de sistemas verifica interfaces entre sistemas, no las necesidades del cliente."
      },
      {
        "texto": "Prueba de sistema",
        "correcta": false,
        "explicacion": "No. La de sistema verifica el comportamiento global frente a la especificación, no las necesidades de negocio finales."
      },
      {
        "texto": "Prueba de aceptación",
        "correcta": true,
        "explicacion": "Correcto. La prueba de aceptación valida que el sistema satisface las necesidades del usuario/negocio y está listo para su despliegue."
      },
      {
        "texto": "Prueba de componente",
        "correcta": false,
        "explicacion": "No. La de componente prueba módulos aislados, no cubre las necesidades del cliente."
      }
    ]
  },
  {
    "id": "ctfl-e09-q09",
    "enunciado": "En el modelo V, ¿en qué fase se planifica la prueba de sistema?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "En paralelo con el diseño del sistema",
        "correcta": true,
        "explicacion": "Correcto. En el modelo V, la prueba de sistema se planifica en paralelo con el diseño del sistema; la prueba de aceptación con los requisitos."
      },
      {
        "texto": "Después de la implementación",
        "correcta": false,
        "explicacion": "No. En el modelo V la planificación es temprana y paralela al desarrollo."
      },
      {
        "texto": "Solo durante el mantenimiento",
        "correcta": false,
        "explicacion": "No. La planificación de pruebas ocurre al inicio del ciclo de desarrollo."
      },
      {
        "texto": "En paralelo con la codificación",
        "correcta": false,
        "explicacion": "No. La prueba de sistema se planifica a nivel de diseño del sistema, no de codificación."
      }
    ]
  },
  {
    "id": "ctfl-e09-q10",
    "enunciado": "¿Qué beneficio aporta el enfoque de desplazamiento a la izquierda (shift-left) en la prueba?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Detectar defectos tarde para ahorrar tiempo de desarrollo",
        "correcta": false,
        "explicacion": "No. El shift-left busca detectar defectos temprano, no tarde."
      },
      {
        "texto": "Reducir el coste de corrección detectando defectos en etapas tempranas",
        "correcta": true,
        "explicacion": "Correcto. Al adelantar las pruebas (revisar requisitos, análisis estático, CI temprano), los defectos se detectan antes y su corrección es más barata."
      },
      {
        "texto": "Aumentar el número de pruebas al final del ciclo",
        "correcta": false,
        "explicacion": "No. El shift-left mueve las actividades de prueba hacia el inicio del ciclo de vida."
      },
      {
        "texto": "Eliminar las pruebas dinámicas",
        "correcta": false,
        "explicacion": "No. El shift-left complementa las pruebas; no elimina la dinámica."
      }
    ]
  },
  {
    "id": "ctfl-e09-q11",
    "enunciado": "¿Cuál de los siguientes es un tipo de prueba de cambio (change-related testing)?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de humo",
        "correcta": false,
        "explicacion": "No. La prueba de humo es un chequeo rápido inicial, no necesariamente relacionada con un cambio."
      },
      {
        "texto": "Prueba de regresión",
        "correcta": true,
        "explicacion": "Correcto. La regresión es un tipo de prueba relacionado con el cambio: verifica que los cambios no introdujeron defectos en áreas previamente funcionales."
      },
      {
        "texto": "Prueba de carga",
        "correcta": false,
        "explicacion": "No. La carga es una prueba no funcional, no un tipo de prueba por cambio."
      },
      {
        "texto": "Prueba de seguridad",
        "correcta": false,
        "explicacion": "No. La seguridad es una prueba no funcional, no un tipo de prueba por cambio."
      }
    ]
  },
  {
    "id": "ctfl-e09-q12",
    "enunciado": "¿Qué tipo de prueba evalúa la facilidad con la que los usuarios con discapacidades pueden utilizar el sistema?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de compatibilidad",
        "correcta": false,
        "explicacion": "No. La compatibilidad verifica el funcionamiento en distintos entornos, no la accesibilidad."
      },
      {
        "texto": "Prueba de accesibilidad",
        "correcta": true,
        "explicacion": "Correcto. La prueba de accesibilidad evalúa que el sistema sea utilizable por personas con discapacidades (visual, auditiva, motora, cognitiva)."
      },
      {
        "texto": "Prueba de seguridad",
        "correcta": false,
        "explicacion": "No. La seguridad evalúa la protección ante accesos no autorizados."
      },
      {
        "texto": "Prueba de regresión",
        "correcta": false,
        "explicacion": "No. La regresión verifica que los cambios no rompen funcionalidad existente."
      }
    ]
  },
  {
    "id": "ctfl-e09-q13",
    "enunciado": "¿Cuál de las siguientes es una característica de DevOps que beneficia a la prueba?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Reduce la necesidad de integrar el código",
        "correcta": false,
        "explicacion": "No. DevOps se basa en integración continua; no la reduce."
      },
      {
        "texto": "Proporciona retroalimentación rápida de calidad gracias a la integración y entrega continuas",
        "correcta": true,
        "explicacion": "Correcto. DevOps integra pruebas y despliegue en tuberías CI/CD, dando retroalimentación rápida y continua sobre la calidad."
      },
      {
        "texto": "Elimina las pruebas manuales por completo",
        "correcta": false,
        "explicacion": "No. DevOps automatiza muchas pruebas, pero no elimina el criterio manual."
      },
      {
        "texto": "Reduce la visibilidad de las características de calidad",
        "correcta": false,
        "explicacion": "No. Al contrario, DevOps suele aumentar la visibilidad de la calidad."
      }
    ]
  },
  {
    "id": "ctfl-e09-q14",
    "enunciado": "¿Qué tipo de prueba estática se caracteriza por el análisis automático del código fuente sin ejecutarlo?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Revisión informal",
        "correcta": false,
        "explicacion": "No. La revisión informal es realizada por personas, no automáticamente."
      },
      {
        "texto": "Análisis estático",
        "correcta": true,
        "explicacion": "Correcto. El análisis estático usa herramientas que examinan automáticamente el código en busca de violaciones de estándares, código muerto y otros defectos."
      },
      {
        "texto": "Inspección",
        "correcta": false,
        "explicacion": "No. La inspección es una revisión humana formal, no un análisis automático."
      },
      {
        "texto": "Revisión técnica",
        "correcta": false,
        "explicacion": "No. La revisión técnica la realizan expertos, no herramientas automáticas."
      }
    ]
  },
  {
    "id": "ctfl-e09-q15",
    "enunciado": "Según ISO/IEC 20246, ¿cuál es la ÚLTIMA actividad del proceso de revisión?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Planificación",
        "correcta": false,
        "explicacion": "No. La planificación es la primera actividad."
      },
      {
        "texto": "Corrección y cierre",
        "correcta": true,
        "explicacion": "Correcto. Las actividades son: Planificación, Inicio, Revisión individual, Comunicación y análisis, y Corrección y cierre (la última)."
      },
      {
        "texto": "Inicio",
        "correcta": false,
        "explicacion": "No. El inicio es la segunda actividad."
      },
      {
        "texto": "Revisión individual",
        "correcta": false,
        "explicacion": "No. La revisión individual es la tercera actividad."
      }
    ]
  },
  {
    "id": "ctfl-e09-q16",
    "enunciado": "¿Qué rol en una inspección registra las anomalías y los puntos de acción de forma imparcial?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "El escribano",
        "correcta": true,
        "explicacion": "Correcto. El escribano registra de manera imparcial los defectos encontrados, las decisiones y los puntos de acción durante la revisión."
      },
      {
        "texto": "El autor",
        "correcta": false,
        "explicacion": "No. El autor explica el producto y corrige defectos; no registra de forma imparcial."
      },
      {
        "texto": "El moderador",
        "correcta": false,
        "explicacion": "No. El moderador facilita y dirige la reunión, pero no registra los hallazgos."
      },
      {
        "texto": "El gestor",
        "correcta": false,
        "explicacion": "No. El gestor decide sobre la ejecución de la revisión, no registra las anomalías."
      }
    ]
  },
  {
    "id": "ctfl-e09-q17",
    "enunciado": "¿Cuál de los siguientes es un factor de ÉXITO en las revisiones?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Revisar el documento completo de una sola vez",
        "correcta": false,
        "explicacion": "No. Revisar todo de una vez es ineficaz; conviene dividir en fragmentos."
      },
      {
        "texto": "Dar a los participantes margen para repasar el material con antelación",
        "correcta": true,
        "explicacion": "Correcto. Dar tiempo de preparación, objetivos claros, fragmentos pequeños y formación son factores de éxito."
      },
      {
        "texto": "Culpar a los participantes por los defectos que no encontraron",
        "correcta": false,
        "explicacion": "No. La revisión debe centrarse en el producto, no en juzgar personas."
      },
      {
        "texto": "No definir criterios de salida",
        "correcta": false,
        "explicacion": "No. Definir criterios de salida es esencial en las revisiones formales."
      }
    ]
  },
  {
    "id": "ctfl-e09-q18",
    "enunciado": "¿Qué indica la \"formalidad\" de una revisión?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "El grado de estructura, uso de roles y requisitos de documentación",
        "correcta": true,
        "explicacion": "Correcto. La formalidad se refiere a cuán estructurado es el proceso: roles definidos, reuniones, métricas, criterios de entrada/salida y documentación."
      },
      {
        "texto": "El tamaño del equipo que participa",
        "correcta": false,
        "explicacion": "No. El tamaño del equipo no determina la formalidad."
      },
      {
        "texto": "La antigüedad de la empresa",
        "correcta": false,
        "explicacion": "No. La formalidad es técnica y de proceso, no de antigüedad."
      },
      {
        "texto": "El lenguaje de programación utilizado",
        "correcta": false,
        "explicacion": "No. La formalidad de una revisión no depende del lenguaje de programación."
      }
    ]
  },
  {
    "id": "ctfl-e09-q19",
    "enunciado": "¿Qué técnica de caja negra divide el dominio de entrada en clases de datos equivalentes?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Partición de equivalencia",
        "correcta": true,
        "explicacion": "Correcto. La partición de equivalencia divide el rango de entrada en clases (particiones) donde un representante de cada clase se comporta de forma equivalente."
      },
      {
        "texto": "Análisis del valor frontera",
        "correcta": false,
        "explicacion": "No. El AVF se centra en los límites de las particiones, no en su división."
      },
      {
        "texto": "Tabla de decisión",
        "correcta": false,
        "explicacion": "No. La tabla de decisión combina condiciones y acciones."
      },
      {
        "texto": "Transición de estados",
        "correcta": false,
        "explicacion": "No. La transición de estados modela estados y transiciones, no divide entradas."
      }
    ]
  },
  {
    "id": "ctfl-e09-q20",
    "enunciado": "Un formulario que valida pesos enteros recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 30, válido de 30 a 90 inclusive y mayor que 90. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con particiones de equivalencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.1, p. 47; FL-4.2.1 (K3).",
    "origen": "autorada",
    "nota": "PE: 29, 60, 91; un representante por cada una de las tres particiones.",
    "opciones": [
      {
        "texto": "29, 60, 91",
        "correcta": true,
        "explicacion": "Correcto. Las tres particiones están representadas por 29, 60 y 91, respectivamente. Basta un representante por partición; tres valores son necesarios y suficientes."
      },
      {
        "texto": "30, 90",
        "correcta": false,
        "explicacion": "Incorrecto. Ambos valores pertenecen a la partición válida; faltan las dos particiones inválidas."
      },
      {
        "texto": "29, 30, 90, 91",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre las tres particiones, pero usa 4 valores; no es mínimo. Este conjunto corresponde al AVF-2 para el dominio indicado."
      },
      {
        "texto": "29, 60",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre la partición inferior y la válida, pero no la partición superior."
      }
    ]
  },
  {
    "id": "ctfl-e09-q21",
    "enunciado": "Un formulario que valida pesos enteros recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 30, válido de 30 a 90 inclusive y mayor que 90. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 2 valores (AVF-2)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-2: 29, 30, 90, 91; todos los valores frontera.",
    "opciones": [
      {
        "texto": "29, 60, 91",
        "correcta": false,
        "explicacion": "Incorrecto. Un representante por partición basta para PE, pero no cubre los valores frontera 30, 90."
      },
      {
        "texto": "29, 30, 90, 91",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera de las tres particiones son 29, 30, 90, 91. El AVF-2 cubre todos esos elementos sin repetirlos."
      },
      {
        "texto": "29, 30, 60, 90, 91",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre todas las fronteras, pero 60 es un valor interior innecesario; no es un conjunto mínimo."
      },
      {
        "texto": "30, 31, 89, 90",
        "correcta": false,
        "explicacion": "Incorrecto. Faltan valores frontera del dominio: 29, 91."
      }
    ]
  },
  {
    "id": "ctfl-e09-q22",
    "enunciado": "Un formulario que valida pesos enteros recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 30, válido de 30 a 90 inclusive y mayor que 90. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 3 valores (AVF-3)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-3: 28, 29, 30, 31, 89, 90, 91, 92; valores frontera y sus vecinos dentro del dominio.",
    "opciones": [
      {
        "texto": "29, 30, 31, 89, 90, 91",
        "correcta": false,
        "explicacion": "Incorrecto. Se han tomado vecinos de los dos límites válidos, pero faltan estos elementos de cobertura: 28, 92."
      },
      {
        "texto": "29, 30, 90, 91",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo cubre el AVF-2; faltan los vecinos 28, 31, 89, 92."
      },
      {
        "texto": "28, 29, 30, 31, 89, 90, 91, 92",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera son 29, 30, 90, 91. Para cada uno se incluyen también sus vecinos inmediatos que pertenezcan al dominio; la unión sin duplicados es 28, 29, 30, 31, 89, 90, 91, 92."
      },
      {
        "texto": "30, 31, 89, 90",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo usa valores de la partición válida; faltan 28, 29, 91, 92."
      }
    ]
  },
  {
    "id": "ctfl-e09-q23",
    "enunciado": "Un sistema de crédito utiliza una tabla minimizada. Condiciones (en este orden): ingresos altos, buen historial, empleo estable, edad superior a 21. V = verdadero, F = falso, - = condición irrelevante. Reglas factibles de la tabla: R1: F--- → rechazar; R2: VF-- → revisar; R3: VVF- → revisar; R4: VVVF → revisar; R5: VVVV → aceptar. Las combinaciones no representadas son inviables. Casos ya ejecutados (vectores en ese mismo orden): FVVV, VFFF, VVVV, VFFV. ¿Qué fracción de las reglas factibles está cubierta por los casos ejecutados?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.3, pp. 48–49; FL-4.2.3 (K3).",
    "origen": "autorada",
    "nota": "Cobertura: 3/5 = 60 %.",
    "opciones": [
      {
        "texto": "4/5",
        "correcta": false,
        "explicacion": "Incorrecto. Las reglas distintas practicadas son R1, R2, R5 (3); la tabla tiene 5 reglas factibles. La cobertura es 3/5."
      },
      {
        "texto": "2/5",
        "correcta": false,
        "explicacion": "Incorrecto. Las reglas distintas practicadas son R1, R2, R5 (3); la tabla tiene 5 reglas factibles. La cobertura es 3/5."
      },
      {
        "texto": "5/5",
        "correcta": false,
        "explicacion": "Incorrecto. Las reglas distintas practicadas son R1, R2, R5 (3); la tabla tiene 5 reglas factibles. La cobertura es 3/5."
      },
      {
        "texto": "3/5",
        "correcta": true,
        "explicacion": "Correcto. Las reglas distintas practicadas son R1, R2, R5 (3); la tabla tiene 5 reglas factibles. La cobertura es 3/5."
      }
    ]
  },
  {
    "id": "ctfl-e09-q24",
    "enunciado": "Un aparcamiento usa una tabla de decisión completa, con cuatro combinaciones factibles. Condiciones (en este orden): residente, festivo. V = verdadero, F = falso, - = condición irrelevante. Reglas factibles de la tabla: R1: VV → sin descuento; R2: VF → descuento; R3: FV → sin descuento; R4: FF → sin descuento. Las combinaciones no representadas son inviables. Para el vector VF, ¿cuál es la acción esperada del caso de prueba?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.3, pp. 48–49; FL-4.2.3 (K3).",
    "origen": "autorada",
    "nota": "Reglas factibles: 4. ",
    "opciones": [
      {
        "texto": "sin descuento",
        "correcta": false,
        "explicacion": "Incorrecto. VF satisface R2, cuya acción es «descuento»."
      },
      {
        "texto": "descuento",
        "correcta": true,
        "explicacion": "Correcto. VF satisface R2, cuya acción es «descuento»."
      },
      {
        "texto": "rechazar entrada",
        "correcta": false,
        "explicacion": "Incorrecto. VF satisface R2, cuya acción es «descuento»."
      },
      {
        "texto": "pedir autorización",
        "correcta": false,
        "explicacion": "Incorrecto. VF satisface R2, cuya acción es «descuento»."
      }
    ]
  },
  {
    "id": "ctfl-e09-q25",
    "enunciado": "¿Qué mide el porcentaje de cobertura de rama definido en CTFL v4.0?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.2, p. 51; FL-4.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Ramas distintas practicadas divididas por el total de ramas del grafo de flujo de control",
        "correcta": true,
        "explicacion": "Correcto. El denominador incluye ramas condicionales e incondicionales; se cuentan las ramas distintas practicadas."
      },
      {
        "texto": "Resultados verdaderos divididos por los casos ejecutados",
        "correcta": false,
        "explicacion": "Incorrecto. No mide solamente resultados verdaderos ni usa el número de casos como denominador."
      },
      {
        "texto": "Sentencias ejecutadas divididas por el total de líneas del fichero",
        "correcta": false,
        "explicacion": "Incorrecto. Esta fórmula no corresponde a la cobertura de rama ni a la de sentencia correctamente definida."
      },
      {
        "texto": "Defectos detectados divididos por los requisitos",
        "correcta": false,
        "explicacion": "Incorrecto. No es una métrica de cobertura estructural."
      }
    ],
    "nota": "El denominador incluye ramas condicionales e incondicionales; se cuentan las ramas distintas practicadas."
  },
  {
    "id": "ctfl-e09-q26",
    "enunciado": "¿Qué técnica basada en la experiencia es útil cuando hay poca documentación y el tester aprende el sistema mientras lo prueba?",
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
        "explicacion": "Correcto. La prueba exploratoria combina diseño y ejecución simultáneos; es ideal cuando la documentación es escasa y el tester aprende explorando."
      },
      {
        "texto": "Tabla de decisión",
        "correcta": false,
        "explicacion": "No. La tabla de decisión requiere conocer la lógica de negocio especificada."
      },
      {
        "texto": "Análisis del valor frontera",
        "correcta": false,
        "explicacion": "No. El AVF necesita conocer las fronteras de la especificación."
      },
      {
        "texto": "Cobertura de rama",
        "correcta": false,
        "explicacion": "No. La cobertura de rama requiere acceso al código y a las herramientas de medición."
      }
    ]
  },
  {
    "id": "ctfl-e09-q27",
    "enunciado": "¿Qué formato se utiliza para los criterios de aceptación que permiten verificar el comportamiento observable?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Como/quiero/para",
        "correcta": false,
        "explicacion": "No. Ese formato es para historias de usuario."
      },
      {
        "texto": "Dado/cuando/entonces (Given/When/Then)",
        "correcta": true,
        "explicacion": "Correcto. Los criterios de aceptación se expresan en Given/When/Then: precondiciones, acción y resultado observable esperado."
      },
      {
        "texto": "Si/entonces/sino",
        "correcta": false,
        "explicacion": "No. Es una estructura de programación, no el estándar de criterios de aceptación."
      },
      {
        "texto": "Rojo/verde/refactorizar",
        "correcta": false,
        "explicacion": "No. Es el ciclo de TDD, no el formato de criterios de aceptación."
      }
    ]
  },
  {
    "id": "ctfl-e09-q28",
    "enunciado": "En el ciclo de vida de un defecto, ¿en qué estado suele quedar tras la corrección y verificación exitosa?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Abierto",
        "correcta": false,
        "explicacion": "No. \"Abierto\" es el estado inicial cuando se reporta."
      },
      {
        "texto": "Cerrado",
        "correcta": true,
        "explicacion": "Correcto. Tras corregir el defecto y verificar (prueba de confirmación) que se resuelve, el defecto se marca como \"cerrado\"."
      },
      {
        "texto": "Duplicado",
        "correcta": false,
        "explicacion": "No. \"Duplicado\" indica que ya existe otro informe del mismo defecto."
      },
      {
        "texto": "Diferido",
        "correcta": false,
        "explicacion": "No. \"Diferido\" indica que se pospone la corrección, no que esté resuelto."
      }
    ]
  },
  {
    "id": "ctfl-e09-q29",
    "enunciado": "¿Cuál de los siguientes es un ejemplo de riesgo de producto?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.2, pp. 65–66; FL-5.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "El equipo de prueba pierde a un miembro clave",
        "correcta": false,
        "explicacion": "No. Es un riesgo de proyecto (recursos)."
      },
      {
        "texto": "El sistema no es lo bastante seguro",
        "correcta": true,
        "explicacion": "Correcto. Una debilidad de seguridad amenaza la calidad del propio sistema: es un riesgo de producto."
      },
      {
        "texto": "Falta de presupuesto para herramientas",
        "correcta": false,
        "explicacion": "No. Es un riesgo de proyecto."
      },
      {
        "texto": "Cambio de prioridades por la dirección",
        "correcta": false,
        "explicacion": "No. Es un riesgo de proyecto (gestión y alcance)."
      }
    ]
  },
  {
    "id": "ctfl-e09-q30",
    "enunciado": "¿Cuál de las siguientes es una métrica de defectos?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.1, p. 68; FL-5.3.1 (K1).",
    "origen": "autorada",
    "varianteDe": "cual-de-las-siguientes-es-una-metrica-de-defectos",
    "opciones": [
      {
        "texto": "Número total de defectos abiertos en el proyecto",
        "correcta": true,
        "explicacion": "Correcto. El total de defectos, la densidad y los pendientes son métricas de defectos."
      },
      {
        "texto": "Porcentaje de casos de prueba ejecutados",
        "correcta": false,
        "explicacion": "No. Es una métrica de avance de la prueba."
      },
      {
        "texto": "Tiempo de respuesta del sistema",
        "correcta": false,
        "explicacion": "No. Es una métrica de calidad de producto (rendimiento)."
      },
      {
        "texto": "Horas invertidas en pruebas",
        "correcta": false,
        "explicacion": "No. Las horas son métrica de esfuerzo, no de defectos."
      }
    ]
  },
  {
    "id": "ctfl-e09-q31",
    "enunciado": "Para una tarea de prueba, las estimaciones optimista (a), más probable (m) y pesimista (b) son 2, 10 y 24 horas-persona, respectivamente. Con la versión ponderada de la estimación de tres puntos del syllabus, ¿cuál es la desviación estándar en horas-persona? Redondea a dos decimales si es necesario.",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.4, pp. 61–62; FL-5.1.4 (K3).",
    "origen": "autorada",
    "nota": "SD = (b − a)/6 = (24 − 2)/6 = 3,67 horas-persona. La estimación ponderada E es 11, no SD.",
    "opciones": [
      {
        "texto": "3,67",
        "correcta": true,
        "explicacion": "Correcto. SD = (b − a)/6 = (24 − 2)/6 = 3,67 horas-persona. La estimación ponderada E es 11, no SD."
      },
      {
        "texto": "2,67",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 2,67 no corresponde al procedimiento indicado. SD = (b − a)/6 = (24 − 2)/6 = 3,67 horas-persona. La estimación ponderada E es 11, no SD."
      },
      {
        "texto": "3",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 3 no corresponde al procedimiento indicado. SD = (b − a)/6 = (24 − 2)/6 = 3,67 horas-persona. La estimación ponderada E es 11, no SD."
      },
      {
        "texto": "4",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 4 no corresponde al procedimiento indicado. SD = (b − a)/6 = (24 − 2)/6 = 3,67 horas-persona. La estimación ponderada E es 11, no SD."
      }
    ]
  },
  {
    "id": "ctfl-e09-q32",
    "enunciado": "Se aplica priorización basada en requisitos (mayor prioridad numérica primero). Casos: A: prioridad 6, sin dependencias; B: prioridad 9, depende de D; C: prioridad 4, sin dependencias; D: prioridad 8, sin dependencias. Casos ya ejecutados: D. Todos los recursos están disponibles; sólo pueden ejecutarse casos pendientes cuyas dependencias ya se hayan ejecutado. ¿Qué caso debe ejecutarse a continuación?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.5, pp. 62–63; FL-5.1.5 (K3).",
    "origen": "autorada",
    "nota": "B tiene 9 puntos de prioridad; el máximo entre los casos disponibles es 9 (B).",
    "opciones": [
      {
        "texto": "A",
        "correcta": false,
        "explicacion": "Incorrecto. A tiene 6 puntos de prioridad; el máximo entre los casos disponibles es 9 (B)."
      },
      {
        "texto": "B",
        "correcta": true,
        "explicacion": "Correcto. B tiene 9 puntos de prioridad; el máximo entre los casos disponibles es 9 (B)."
      },
      {
        "texto": "C",
        "correcta": false,
        "explicacion": "Incorrecto. C tiene 4 puntos de prioridad; el máximo entre los casos disponibles es 9 (B)."
      },
      {
        "texto": "D",
        "correcta": false,
        "explicacion": "Incorrecto. D ya se ejecutó y no está pendiente."
      }
    ]
  },
  {
    "id": "ctfl-e09-q33",
    "enunciado": "Según la pirámide de prueba, ¿qué características tienen las pruebas de la base?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.6, p. 63; FL-5.1.6 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Son numerosas, rápidas y baratas",
        "correcta": true,
        "explicacion": "Correcto. La base de la pirámide está formada por muchas pruebas de componente/unitarias, rápidas, baratas y estables."
      },
      {
        "texto": "Son pocas, lentas y costosas",
        "correcta": false,
        "explicacion": "No. Esas caracterizan a las pruebas E2E de la cúspide."
      },
      {
        "texto": "Son de aceptación del usuario",
        "correcta": false,
        "explicacion": "No. La aceptación está en la parte superior de la pirámide."
      },
      {
        "texto": "Son pruebas de carga y estrés",
        "correcta": false,
        "explicacion": "No. La base son pruebas de componente, no de carga."
      }
    ]
  },
  {
    "id": "ctfl-e09-q34",
    "enunciado": "¿Qué deben incluir los criterios de entrada para comenzar un nivel de prueba?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.3, p. 61; FL-5.1.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Que todos los defectos estén corregidos",
        "correcta": false,
        "explicacion": "No. No es un criterio de entrada típico universal. Los criterios concretos se definen para cada nivel de prueba."
      },
      {
        "texto": "Que la base de prueba esté disponible y el entorno esté listo",
        "correcta": true,
        "explicacion": "Correcto. Para comenzar suele exigirse que la base de prueba, el entorno, los datos y las pruebas ya estén listos y disponibles."
      },
      {
        "texto": "Que se haya entregado el informe de compleción",
        "correcta": false,
        "explicacion": "No. Eso ocurre al finalizar el nivel, no para comenzarlo."
      },
      {
        "texto": "Que el 100% de las pruebas hayan pasado",
        "correcta": false,
        "explicacion": "No. Eso es un criterio de salida, no para comenzar."
      }
    ]
  },
  {
    "id": "ctfl-e09-q35",
    "enunciado": "Un informe registra que los usuarios no pueden iniciar sesión con ninguna cuenta válida en la versión candidata. La entrega está bloqueada hasta resolverlo y se requiere corrección inmediata. ¿Qué combinación de campos es coherente?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.5.1, p. 72; FL-5.5.1 (K3).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Severidad baja y prioridad baja",
        "correcta": false,
        "explicacion": "Incorrecto. El impacto y la urgencia indicados son altos."
      },
      {
        "texto": "Severidad baja y prioridad alta necesariamente",
        "correcta": false,
        "explicacion": "Incorrecto. La imposibilidad de iniciar sesión afecta a la funcionalidad principal."
      },
      {
        "texto": "Severidad alta y prioridad baja",
        "correcta": false,
        "explicacion": "Incorrecto. Se ha indicado urgencia inmediata."
      },
      {
        "texto": "Severidad alta por impacto y prioridad alta por bloqueo de la entrega",
        "correcta": true,
        "explicacion": "Correcto. El impacto sobre el requisito es alto y la corrección es urgente para la entrega."
      }
    ],
    "nota": "El impacto sobre el requisito es alto y la corrección es urgente para la entrega."
  },
  {
    "id": "ctfl-e09-q36",
    "enunciado": "Se estima que un riesgo de producto tiene una probabilidad del 60 % y un impacto económico de 500 euros si se materializa. En un análisis cuantitativo, ¿cuál es su nivel de riesgo, expresado en euros?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.1, pp. 65–66; FL-5.2.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "50",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 50 no corresponde al procedimiento indicado. Nivel = probabilidad × impacto = 0,6 × 500 = 300 euros."
      },
      {
        "texto": "300",
        "correcta": true,
        "explicacion": "Correcto. Nivel = probabilidad × impacto = 0,6 × 500 = 300 euros."
      },
      {
        "texto": "500",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 500 no corresponde al procedimiento indicado. Nivel = probabilidad × impacto = 0,6 × 500 = 300 euros."
      },
      {
        "texto": "800",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 800 no corresponde al procedimiento indicado. Nivel = probabilidad × impacto = 0,6 × 500 = 300 euros."
      }
    ],
    "nota": "Nivel = probabilidad × impacto = 0,6 × 500 = 300 euros."
  },
  {
    "id": "ctfl-e09-q37",
    "enunciado": "Un equipo distribuido en diferentes husos horarios necesita que los implicados consulten el avance actualizado sin coincidir en una reunión. ¿Qué forma de comunicar el estado resulta apropiada?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.3, p. 70; FL-5.3.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Un cuadro de mando en línea con métricas y contexto, complementado con informes según las necesidades de los implicados",
        "correcta": true,
        "explicacion": "Correcto. El syllabus contempla cuadros de mando y documentación en línea; la comunicación se adapta a la audiencia."
      },
      {
        "texto": "Únicamente una explicación verbal presencial al final del proyecto",
        "correcta": false,
        "explicacion": "Incorrecto. La reunión presencial no satisface la disponibilidad asíncrona descrita."
      },
      {
        "texto": "No comunicar el estado hasta que todas las pruebas terminen",
        "correcta": false,
        "explicacion": "Incorrecto. La comunicación durante la prueba apoya el control."
      },
      {
        "texto": "Entregar exclusivamente el código fuente sin información de prueba",
        "correcta": false,
        "explicacion": "Incorrecto. El código no comunica por sí solo el estado de prueba."
      }
    ],
    "nota": "El syllabus contempla cuadros de mando y documentación en línea; la comunicación se adapta a la audiencia."
  },
  {
    "id": "ctfl-e09-q38",
    "enunciado": "¿Qué tipo de herramienta es GitLab CI en el contexto de DevOps?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Herramienta de gestión de defectos",
        "correcta": false,
        "explicacion": "No. GitLab CI no gestiona defectos."
      },
      {
        "texto": "Herramienta de integración continua y entrega continua (CI/CD)",
        "correcta": true,
        "explicacion": "Correcto. GitLab CI/CD es una plataforma integrada en GitLab que orquesta integración continua, pruebas automatizadas y despliegue."
      },
      {
        "texto": "Herramienta de análisis estático",
        "correcta": false,
        "explicacion": "No. GitLab CI no analiza código estáticamente por sí misma (aunque puede integrar analizadores)."
      },
      {
        "texto": "Herramienta de pruebas de rendimiento",
        "correcta": false,
        "explicacion": "No. GitLab CI orquesta ejecuciones, no mide rendimiento directamente."
      }
    ]
  },
  {
    "id": "ctfl-e09-q39",
    "enunciado": "En un pipeline de CI/CD, ¿para qué se usa una herramienta de automatización de pruebas?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Para ejecutar automáticamente las pruebas en cada integración y dar retroalimentación rápida",
        "correcta": true,
        "explicacion": "Correcto. La automatización integrada en CI/CD ejecuta las pruebas de forma automática ante cada cambio, proporcionando retroalimentación rápida de calidad."
      },
      {
        "texto": "Para escribir automáticamente el código de producción",
        "correcta": false,
        "explicacion": "No. La automatización de pruebas ejecuta y verifica, no escribe el código de producción."
      },
      {
        "texto": "Para reemplazar el criterio humano de los testers",
        "correcta": false,
        "explicacion": "No. La automatización complementa el criterio humano; no lo reemplaza."
      },
      {
        "texto": "Para desplegar el software en producción",
        "correcta": false,
        "explicacion": "No. El despliegue es tarea de las herramientas de CI/CD, no de automatización de pruebas."
      }
    ]
  },
  {
    "id": "ctfl-e09-q40",
    "enunciado": "Seleccionar DOS opciones. ¿Cuáles son ejemplos de herramientas de análisis estático?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "seleccionar": 2,
    "opciones": [
      {
        "texto": "PMD",
        "correcta": true,
        "explicacion": "Correcto. PMD es una herramienta de análisis estático para Java que detecta code smells, código duplicado y problemas de estilo."
      },
      {
        "texto": "Jenkins",
        "correcta": false,
        "explicacion": "No. Jenkins es un servidor de CI/CD, no un analizador estático."
      },
      {
        "texto": "Checkstyle",
        "correcta": true,
        "explicacion": "Correcto. Checkstyle es una herramienta de análisis estático que verifica estándares de codificación en Java."
      },
      {
        "texto": "Selenium",
        "correcta": false,
        "explicacion": "No. Selenium automatiza pruebas de interfaz web."
      },
      {
        "texto": "Postman",
        "correcta": false,
        "explicacion": "No. Postman es una herramienta de prueba de APIs."
      }
    ]
  }
]);
})(typeof window !== 'undefined' ? window : globalThis);
