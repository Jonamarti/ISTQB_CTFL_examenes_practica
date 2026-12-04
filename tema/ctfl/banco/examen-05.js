/* Banco migrado del examen de práctica 5. */
(function (g) {
  'use strict';
  g.PREGUNTAS = g.PREGUNTAS || [];
  g.PREGUNTAS.push(...[
  {
    "id": "ctfl-e05-q01",
    "enunciado": "¿Cuál de las siguientes NO es un objetivo típico de la prueba de software?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Encontrar defectos en el producto de trabajo",
        "correcta": false,
        "explicacion": "No. Detectar defectos es uno de los objetivos principales de la prueba."
      },
      {
        "texto": "Proporcionar información sobre el nivel de calidad",
        "correcta": false,
        "explicacion": "No. La prueba genera información objetiva que apoya las decisiones de calidad."
      },
      {
        "texto": "Generar confianza en el nivel de calidad del producto",
        "correcta": false,
        "explicacion": "No. Proporcionar confianza sobre el nivel de riesgo residual es otro objetivo típico."
      },
      {
        "texto": "Aumentar el número de defectos en la aplicación",
        "correcta": true,
        "explicacion": "Correcto. La prueba busca detectar defectos, no incrementarlos; además se espera prevenir defectos con actividades tempranas."
      }
    ]
  },
  {
    "id": "ctfl-e05-q02",
    "enunciado": "Una prueba automatizada termina en estado \"fallida\". El técnico revisa el código y descubre una variable no inicializada que causa los resultados incorrectos. Según la terminología ISTQB, ¿cómo se denominan la variable mal inicializada, la prueba en estado \"fallida\" y la acción del programador que la dejó sin inicializar?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Defecto, fallo y error",
        "correcta": true,
        "explicacion": "Correcto. El programador cometió un error que introdujo un defecto (variable sin inicializar en el código); al ejecutarse, la prueba finalizada en \"fallida\" muestra el fallo."
      },
      {
        "texto": "Error, defecto y fallo",
        "correcta": false,
        "explicacion": "No. El orden está invertido: el defecto está en el código, el fallo es el resultado observable y el error es la acción humana que lo originó."
      },
      {
        "texto": "Fallo, error y defecto",
        "correcta": false,
        "explicacion": "No. La variable sin inicializar es el defecto (en el producto), no el fallo."
      },
      {
        "texto": "Incidencia, anomalía y error",
        "correcta": false,
        "explicacion": "No. Esos términos operativos no sustituyen a la terminología formal error, defecto y fallo del programa de estudios."
      }
    ]
  },
  {
    "id": "ctfl-e05-q03",
    "enunciado": "Una plataforma de video se ha probado con 100.000 casos de prueba y el equipo quiere seguir añadiendo casos para \"cubrirlo todo\". ¿Qué principio de prueba recomienda aceptar que no se puede probar todo?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Pruebas tempranas",
        "correcta": false,
        "explicacion": "No. Este principio recomienda probar pronto, no abordar la exhaustividad."
      },
      {
        "texto": "Pruebas exhaustivas imposibles",
        "correcta": true,
        "explicacion": "Correcto. Probar todas las combinaciones de entradas, estados y datos es inviable; la prueba debe priorizar atendiendo al riesgo."
      },
      {
        "texto": "Paradoja del pesticida",
        "correcta": false,
        "explicacion": "No. Esa paradoja se refiere a que las pruebas repetidas dejan de descubrir defectos nuevos."
      },
      {
        "texto": "Agrupación de defectos",
        "correcta": false,
        "explicacion": "No. La agrupación describe la concentración de defectos en pocos módulos."
      }
    ]
  },
  {
    "id": "ctfl-e05-q04",
    "enunciado": "En una aplicación bancaria, el 80 % de los defectos se concentran en dos módulos históricamente complejos. ¿Qué principio de prueba describe esta situación?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Falacia de ausencia de errores",
        "correcta": false,
        "explicacion": "No. Esa falacia advierte de que corregir defectos no sirve si el sistema no satisface al usuario."
      },
      {
        "texto": "Pruebas dependientes del contexto",
        "correcta": false,
        "explicacion": "No. El contexto condiciona cómo probar, pero no explica esta concentración de defectos."
      },
      {
        "texto": "Agrupación de defectos",
        "correcta": true,
        "explicacion": "Correcto. La agrupación de defectos señala que una pequeña parte de las áreas suele contener la mayoría de los defectos; hay que priorizarlas."
      },
      {
        "texto": "Paradoja del pesticida",
        "correcta": false,
        "explicacion": "No. Habla de la pérdida de eficacia de las pruebas repetidas, no de la concentración de defectos."
      }
    ]
  },
  {
    "id": "ctfl-e05-q05",
    "enunciado": "¿Cuál es la diferencia principal entre una prueba dinámica y una prueba estática?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "La estática la realizan únicamente los desarrolladores",
        "correcta": false,
        "explicacion": "No. Cualquier rol con la preparación adecuada puede realizar análisis estático o revisiones."
      },
      {
        "texto": "La dinámica siempre precede a la estática",
        "correcta": false,
        "explicacion": "No. Es al contrario: la estática se puede (y suele) aplicar antes, sobre requisitos y diseños."
      },
      {
        "texto": "No existe diferencia entre ambas",
        "correcta": false,
        "explicacion": "No. Se distinguen por el hecho de ejecutar o no el componente o sistema."
      },
      {
        "texto": "La dinámica ejecuta el código; la estática analiza productos de trabajo sin ejecutarlos",
        "correcta": true,
        "explicacion": "Correcto. La prueba dinámica requiere ejecutar el software; la estática (revisiones y análisis) se aplica a requisitos, código u otros productos sin ejecución."
      }
    ]
  },
  {
    "id": "ctfl-e05-q06",
    "enunciado": "El equipo de prueba depende del director de desarrollo y prueba el producto que él mismo contribuyó a construir. ¿Qué consecuencia suele tener este esquema de independencia BAJA?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Menor objetividad al evaluar su propio trabajo",
        "correcta": true,
        "explicacion": "Correcto. A menor independencia, mayor riesgo de sesgo porque quien prueba tiene menos distancia frente al trabajo que él mismo produjo."
      },
      {
        "texto": "Mayor velocidad garantizada en la ejecución",
        "correcta": false,
        "explicacion": "No. La independencia no determina la velocidad de ejecución."
      },
      {
        "texto": "Eliminación de la necesidad de documentar",
        "correcta": false,
        "explicacion": "No. La documentación de las pruebas sigue siendo necesaria en cualquier esquema."
      },
      {
        "texto": "Pérdida del acceso a la especificación",
        "correcta": false,
        "explicacion": "No. El acceso a la especificación depende de la organización, no del grado de independencia."
      }
    ]
  },
  {
    "id": "ctfl-e05-q07",
    "enunciado": "¿Cuál de las siguientes NO es una contribución esperada de las pruebas al éxito del proyecto?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Reducir el riesgo de fallo del software",
        "correcta": false,
        "explicacion": "No. Probar adecuadamente es una medida clave para reducir el riesgo de fallos."
      },
      {
        "texto": "Garantizar que el software no tendrá nunca fallos",
        "correcta": true,
        "explicacion": "Correcto. Esa garantía es imposible: la prueba puede reducir el riesgo, pero no demostrar la ausencia de defectos."
      },
      {
        "texto": "Detectar defectos antes de la entrega",
        "correcta": false,
        "explicacion": "No. Detectar pronto reduce el coste y sí es una contribución esperada."
      },
      {
        "texto": "Proporcionar información para las decisiones de gestión",
        "correcta": false,
        "explicacion": "No. Los resultados de la prueba alimentan las decisiones sobre el riesgo residual."
      }
    ]
  },
  {
    "id": "ctfl-e05-q08",
    "enunciado": "¿Cuál de las siguientes es una actividad del proceso de prueba?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "varianteDe": "cual-de-las-siguientes-es-una-actividad-del-proceso-de-prueb",
    "opciones": [
      {
        "texto": "Definir la arquitectura del sistema",
        "correcta": false,
        "explicacion": "No. La arquitectura es un artefacto de diseño del producto, no una actividad de prueba."
      },
      {
        "texto": "Negociar el presupuesto de marketing",
        "correcta": false,
        "explicacion": "No. Eso pertenece a la gestión comercial del proyecto, no al proceso de prueba."
      },
      {
        "texto": "Análisis y diseño de las pruebas",
        "correcta": true,
        "explicacion": "Correcto. El proceso de prueba incluye planificación, monitorización y control, análisis, diseño, implementación, ejecución y compleción."
      },
      {
        "texto": "Escribir el código de producción",
        "correcta": false,
        "explicacion": "No. Codificar es una actividad de desarrollo, no del proceso de prueba."
      }
    ]
  },
  {
    "id": "ctfl-e05-q09",
    "enunciado": "En la prueba de aceptación del usuario (UAT), usuarios finales validan los flujos de trabajo reales de su proceso de negocio. ¿Qué caracteriza a este nivel?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Verifica las interfaces entre componentes internos",
        "correcta": false,
        "explicacion": "No. Esa es la prueba de integración de componentes."
      },
      {
        "texto": "Se centra en las interfaces con sistemas vecinos externos",
        "correcta": false,
        "explicacion": "No. Eso corresponde a la integración de sistemas."
      },
      {
        "texto": "Comprueba que una función aislada cumple su especificación",
        "correcta": false,
        "explicacion": "No. Eso describe la prueba de componente."
      },
      {
        "texto": "Verifica que el sistema es adecuado para el uso del negocio en condiciones reales",
        "correcta": true,
        "explicacion": "Correcto. La UAT valida las necesidades y procesos de negocio del usuario, usando datos y escenarios reales."
      }
    ]
  },
  {
    "id": "ctfl-e05-q10",
    "enunciado": "Tras corregir un defecto en el módulo de pagos, el equipo desea comprobar que el carrito de la compra sigue funcionando. ¿Qué tipo de prueba es el más adecuado?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de regresión",
        "correcta": true,
        "explicacion": "Correcto. La prueba de regresión re-ejecuta pruebas existentes para verificar que los cambios no han introducido efectos colaterales."
      },
      {
        "texto": "Prueba de humo",
        "correcta": false,
        "explicacion": "No. La prueba de humo valida las funciones principales para decidir si continuar, pero no se enfoca en el impacto del cambio."
      },
      {
        "texto": "Prueba de aceptación del usuario",
        "correcta": false,
        "explicacion": "No. La UAT valida la adecuación al negocio, no el impacto de una corrección concreta."
      },
      {
        "texto": "Prueba de componente aislado",
        "correcta": false,
        "explicacion": "No. Se requiere probar también la integración con el resto del sistema, no solo el módulo aislado."
      }
    ]
  },
  {
    "id": "ctfl-e05-q11",
    "enunciado": "El equipo quiere medir los tiempos de respuesta y el consumo de memoria de una API antes de que exista la interfaz gráfica. ¿Qué tipo de prueba no funcional es la más indicada?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Análisis estático",
        "correcta": false,
        "explicacion": "No. El análisis estático no ejecuta la API y no puede medir el rendimiento real."
      },
      {
        "texto": "Prueba de rendimiento",
        "correcta": true,
        "explicacion": "Correcto. La prueba de rendimiento evalúa tiempos de respuesta, rendimiento, utilización de recursos y capacidad de la API."
      },
      {
        "texto": "Prueba de usabilidad",
        "correcta": false,
        "explicacion": "No. La usabilidad requiere interactuar con la interfaz de usuario y no mide memoria ni tiempos de la API."
      },
      {
        "texto": "Prueba de accesibilidad",
        "correcta": false,
        "explicacion": "No. La accesibilidad evalúa el uso para personas con discapacidad, no el rendimiento."
      }
    ]
  },
  {
    "id": "ctfl-e05-q12",
    "enunciado": "¿Qué caracteriza a la prueba de integración de componentes?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba el sistema contra sus homólogos externos",
        "correcta": false,
        "explicacion": "No. Eso corresponde a la integración de sistemas."
      },
      {
        "texto": "Solo puede ejecutarse de forma manual",
        "correcta": false,
        "explicacion": "No. Puede automatizarse igual que el resto de niveles."
      },
      {
        "texto": "Verifica las interfaces entre componentes del mismo sistema, probándolos juntos",
        "correcta": true,
        "explicacion": "Correcto. La integración de componentes comprueba que los componentes interactúan adecuadamente, tras probarlos por separado."
      },
      {
        "texto": "Valida los requisitos del cliente final",
        "correcta": false,
        "explicacion": "No. Eso es propio de la prueba de aceptación."
      }
    ]
  },
  {
    "id": "ctfl-e05-q13",
    "enunciado": "¿Qué significa \"cambio a la izquierda\" (shift-left) en el contexto de la verificación?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Aplazar las pruebas hasta el final del desarrollo",
        "correcta": false,
        "explicacion": "No. Es lo contrario: el shift-left adelanta, no retrasa."
      },
      {
        "texto": "Eliminar las pruebas manuales del proyecto",
        "correcta": false,
        "explicacion": "No. No tiene relación con la automatización ni la eliminación de pruebas."
      },
      {
        "texto": "Probar únicamente en el entorno de producción",
        "correcta": false,
        "explicacion": "No. Probar tarde y en producción es lo opuesto al enfoque temprano."
      },
      {
        "texto": "Realizar las actividades de prueba lo antes posible en el ciclo de vida",
        "correcta": true,
        "explicacion": "Correcto. El shift-left adelanta la verificación y validación a etapas tempranas para reducir costes y detectar defectos cuanto antes."
      }
    ]
  },
  {
    "id": "ctfl-e05-q14",
    "enunciado": "¿Cuál de los siguientes es un beneficio de las pruebas estáticas?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Detectar defectos en etapas tempranas, cuando corregirlos cuesta menos",
        "correcta": true,
        "explicacion": "Correcto. La revisión y el análisis estático encuentran defectos en requisitos, diseño o código antes de ejecutarlos, con menor coste de corrección."
      },
      {
        "texto": "Ejecutar el código para medir su rendimiento",
        "correcta": false,
        "explicacion": "No. El rendimiento se mide con pruebas dinámicas."
      },
      {
        "texto": "Sustituir por completo a las pruebas dinámicas",
        "correcta": false,
        "explicacion": "No. Ambas se complementan; cada una encuentra defectos que la otra no."
      },
      {
        "texto": "Calcular la cobertura de rama alcanzada",
        "correcta": false,
        "explicacion": "No. La cobertura de rama se mide durante la ejecución de pruebas dinámicas."
      }
    ]
  },
  {
    "id": "ctfl-e05-q15",
    "enunciado": "¿Qué tipo de revisión es la más formal, con roles definidos, procesos rigurosos y uso de listas de verificación?",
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
        "explicacion": "No. La informal es la de menor formalidad, sin proceso estructurado."
      },
      {
        "texto": "Inspección",
        "correcta": true,
        "explicacion": "Correcto. La inspección es la revisión más formal: roles definidos, listas de verificación, métricas y un proceso riguroso con reunión de decisión."
      },
      {
        "texto": "Revisión técnica",
        "correcta": false,
        "explicacion": "No. La revisión técnica es formal pero menos rigurosa que la inspección."
      },
      {
        "texto": "Walkthrough",
        "correcta": false,
        "explicacion": "No. El walkthrough es de formalidad media y está centrado en la exposición del autor."
      }
    ]
  },
  {
    "id": "ctfl-e05-q16",
    "enunciado": "En una revisión formal, ¿a quién corresponde registrar los defectos, las acciones y los criterios de salida de forma imparcial?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Al moderador",
        "correcta": false,
        "explicacion": "No. El moderador dirige y agenda la reunión; no es quien toma las notas."
      },
      {
        "texto": "Al gestor del proyecto",
        "correcta": false,
        "explicacion": "No. El gestor suele asumir la responsabilidad de que la revisión se complete, sin registrar los hallazgos."
      },
      {
        "texto": "Al escribano (scribe)",
        "correcta": true,
        "explicacion": "Correcto. El escribano registra de manera imparcial los defectos encontrados, los puntos de acción y el estado del proceso."
      },
      {
        "texto": "Al autor",
        "correcta": false,
        "explicacion": "No. El autor escribió el producto de trabajo y corrige los defectos; registrarlos imparcialmente no es su función."
      }
    ]
  },
  {
    "id": "ctfl-e05-q17",
    "enunciado": "¿Cuál es la característica principal del walkthrough?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Es el tipo de revisión más formal que existe",
        "correcta": false,
        "explicacion": "No. La más formal es la inspección."
      },
      {
        "texto": "Descubre defectos de rendimiento ejecutando el sistema",
        "correcta": false,
        "explicacion": "No. El walkthrough no ejecuta el sistema; es una revisión estática."
      },
      {
        "texto": "Requiere siempre herramientas de medición del código",
        "correcta": false,
        "explicacion": "No. No necesita instrumentos de medida porque no ejecuta código."
      },
      {
        "texto": "El autor presenta el producto de trabajo y los participantes lo recorren y comentan de forma flexible",
        "correcta": true,
        "explicacion": "Correcto. El walkthrough es una revisión guiada por el autor, informal en estructura, que favorece el aprendizaje y la detección de defectos."
      }
    ]
  },
  {
    "id": "ctfl-e05-q18",
    "enunciado": "¿Cuál de las siguientes NO es habitual en el proceso de una revisión formal?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Corregir el código durante la reunión de revisión",
        "correcta": true,
        "explicacion": "Correcto. En la reunión se identifican y registran los defectos; las correcciones las realiza el autor con posterioridad, fuera de la reunión."
      },
      {
        "texto": "Reunión de revisión y análisis de la causa raíz",
        "correcta": false,
        "explicacion": "No. El análisis de causa raíz forma parte de la revisión formal de defectos."
      },
      {
        "texto": "Definición de criterios de salida",
        "correcta": false,
        "explicacion": "No. Los criterios de entrada y salida son parte del proceso formal."
      },
      {
        "texto": "Preparación individual de los participantes",
        "correcta": false,
        "explicacion": "No. La preparación individual es una fase estándar de la revisión formal."
      }
    ]
  },
  {
    "id": "ctfl-e05-q19",
    "enunciado": "¿Cuál es la diferencia esencial entre la partición de equivalencia (PE) y el análisis del valor frontera (AVF)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Son exactamente la misma técnica",
        "correcta": false,
        "explicacion": "No. Se complementan, pero PE elige representantes de clase y AVF trabaja sobre las fronteras."
      },
      {
        "texto": "PE usa un valor representativo por partición; AVF se centra en los límites de cada partición",
        "correcta": true,
        "explicacion": "Correcto. La partición divide el dominio y toma un valor por clase; el valor frontera explora justo en y junto a los límites."
      },
      {
        "texto": "PE es de caja blanca y AVF de caja negra",
        "correcta": false,
        "explicacion": "No. Ambas son técnicas de caja negra basadas en la especificación."
      },
      {
        "texto": "AVF no necesita la especificación del sistema",
        "correcta": false,
        "explicacion": "No. AVF deriva los límites de la especificación."
      }
    ]
  },
  {
    "id": "ctfl-e05-q20",
    "enunciado": "Un campo de puntuación recibe entradas enteras de 0 a 100 inclusive. El sistema distingue tres resultados: menor que 18, válido de 18 a 65 inclusive y mayor que 65. No recibe entradas fuera de 0 a 100. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con particiones de equivalencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.1, p. 47; FL-4.2.1 (K3).",
    "origen": "autorada",
    "nota": "PE: 17, 41, 66; un representante por cada una de las tres particiones.",
    "opciones": [
      {
        "texto": "17, 41, 66",
        "correcta": true,
        "explicacion": "Correcto. Las tres particiones están representadas por 17, 41 y 66, respectivamente. Basta un representante por partición; tres valores son necesarios y suficientes."
      },
      {
        "texto": "18, 65",
        "correcta": false,
        "explicacion": "Incorrecto. Ambos valores pertenecen a la partición válida; faltan las dos particiones inválidas."
      },
      {
        "texto": "0, 17, 18, 65, 66, 100",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre las tres particiones, pero usa 6 valores; no es mínimo. Este conjunto corresponde al AVF-2 para el dominio indicado."
      },
      {
        "texto": "17, 41",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre la partición inferior y la válida, pero no la partición superior."
      }
    ]
  },
  {
    "id": "ctfl-e05-q21",
    "enunciado": "Un campo de puntuación recibe entradas enteras de 0 a 100 inclusive. El sistema distingue tres resultados: menor que 18, válido de 18 a 65 inclusive y mayor que 65. No recibe entradas fuera de 0 a 100. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 2 valores (AVF-2)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-2: 0, 17, 18, 65, 66, 100; todos los valores frontera.",
    "opciones": [
      {
        "texto": "17, 41, 66",
        "correcta": false,
        "explicacion": "Incorrecto. Un representante por partición basta para PE, pero no cubre los valores frontera 0, 18, 65, 100."
      },
      {
        "texto": "0, 17, 18, 65, 66, 100",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera de las tres particiones son 0, 17, 18, 65, 66, 100. El AVF-2 cubre todos esos elementos sin repetirlos."
      },
      {
        "texto": "0, 17, 18, 41, 65, 66, 100",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre todas las fronteras, pero 41 es un valor interior innecesario; no es un conjunto mínimo."
      },
      {
        "texto": "17, 18, 65, 66",
        "correcta": false,
        "explicacion": "Incorrecto. Faltan valores frontera del dominio: 0, 100."
      }
    ]
  },
  {
    "id": "ctfl-e05-q22",
    "enunciado": "Un campo de puntuación recibe entradas enteras de 0 a 100 inclusive. El sistema distingue tres resultados: menor que 18, válido de 18 a 65 inclusive y mayor que 65. No recibe entradas fuera de 0 a 100. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 3 valores (AVF-3)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "17, 18, 19, 64, 65, 66",
        "correcta": false,
        "explicacion": "Incorrecto. Se han tomado vecinos de los dos límites válidos, pero faltan estos elementos de cobertura: 0, 1, 16, 67, 99, 100."
      },
      {
        "texto": "0, 17, 18, 65, 66, 100",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo cubre el AVF-2; faltan los vecinos 1, 16, 19, 64, 67, 99."
      },
      {
        "texto": "0, 1, 16, 17, 18, 19, 64, 65, 66, 67, 99, 100",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera son 0, 17, 18, 65, 66, 100. Para cada uno se incluyen también sus vecinos inmediatos que pertenezcan al dominio; la unión sin duplicados es 0, 1, 16, 17, 18, 19, 64, 65, 66, 67, 99, 100."
      },
      {
        "texto": "18, 19, 64, 65",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo usa valores de la partición válida; faltan 0, 1, 16, 17, 66, 67, 99, 100."
      }
    ],
    "nota": "AVF-3: 0, 1, 16, 17, 18, 19, 64, 65, 66, 67, 99, 100; valores frontera y sus vecinos dentro del dominio."
  },
  {
    "id": "ctfl-e05-q23",
    "enunciado": "Una tienda usa una tabla de decisión completa, sin combinaciones inviables. Condiciones (en este orden): premium, pedido superior a 100 €, cupón. V = verdadero, F = falso, - = condición irrelevante. Reglas factibles de la tabla: R1: FFF → sin descuento; R2: FFV → 5 %; R3: FVF → 5 %; R4: FVV → 10 %; R5: VFF → 10 %; R6: VFV → 15 %; R7: VVF → 15 %; R8: VVV → 20 %. Las combinaciones no representadas son inviables. Casos ya ejecutados (vectores en ese mismo orden): FFF, FFV, FFF, VVV. ¿Qué fracción de las reglas factibles está cubierta por los casos ejecutados?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.3, pp. 48–49; FL-4.2.3 (K3).",
    "origen": "autorada",
    "nota": "Cobertura: 3/8 = 37,5 %.",
    "opciones": [
      {
        "texto": "4/8",
        "correcta": false,
        "explicacion": "Incorrecto. Las reglas distintas practicadas son R1, R2, R8 (3); la tabla tiene 8 reglas factibles. La cobertura es 3/8."
      },
      {
        "texto": "3/8",
        "correcta": true,
        "explicacion": "Correcto. Las reglas distintas practicadas son R1, R2, R8 (3); la tabla tiene 8 reglas factibles. La cobertura es 3/8."
      },
      {
        "texto": "2/8",
        "correcta": false,
        "explicacion": "Incorrecto. Las reglas distintas practicadas son R1, R2, R8 (3); la tabla tiene 8 reglas factibles. La cobertura es 3/8."
      },
      {
        "texto": "8/8",
        "correcta": false,
        "explicacion": "Incorrecto. Las reglas distintas practicadas son R1, R2, R8 (3); la tabla tiene 8 reglas factibles. La cobertura es 3/8."
      }
    ]
  },
  {
    "id": "ctfl-e05-q24",
    "enunciado": "Semáforo. Estados: Rojo, Verde, Ámbar. Estado inicial: Rojo; cada caso nuevo comienza en él. Transiciones válidas (origen — evento → destino): Rojo — tick → Verde; Verde — tick → Ámbar; Ámbar — tick → Rojo. No existen otras transiciones válidas. Caso ejecutado: tick, tick. ¿Qué cobertura de estados y de transiciones válidas, respectivamente, consigue el caso?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.4, pp. 49–50; FL-4.2.4 (K3).",
    "origen": "autorada",
    "nota": "Contar transiciones válidas únicas, no eventos repetidos. Total en el modelo: 3.",
    "opciones": [
      {
        "texto": "3/3 estados; 2/3 transiciones",
        "correcta": true,
        "explicacion": "Correcto. Se visitan 3 de 3 estados (incluido el inicial) y se practican 2 de 3 transiciones válidas distintas."
      },
      {
        "texto": "2/3 estados; 2/3 transiciones",
        "correcta": false,
        "explicacion": "Incorrecto. Se visitan 3 de 3 estados (incluido el inicial) y se practican 2 de 3 transiciones válidas distintas."
      },
      {
        "texto": "3/3 estados; 3/3 transiciones",
        "correcta": false,
        "explicacion": "Incorrecto. Se visitan 3 de 3 estados (incluido el inicial) y se practican 2 de 3 transiciones válidas distintas."
      },
      {
        "texto": "2/3 estados; 3/3 transiciones",
        "correcta": false,
        "explicacion": "Incorrecto. Se visitan 3 de 3 estados (incluido el inicial) y se practican 2 de 3 transiciones válidas distintas."
      }
    ]
  },
  {
    "id": "ctfl-e05-q25",
    "enunciado": "¿Qué elementos se cuentan para medir la cobertura de sentencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.1, p. 51; FL-4.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Todas las líneas, incluso comentarios",
        "correcta": false,
        "explicacion": "Incorrecto. Los comentarios no son sentencias ejecutables."
      },
      {
        "texto": "Todas las combinaciones de condiciones",
        "correcta": false,
        "explicacion": "Incorrecto. No se trata de la cobertura de combinaciones de condiciones."
      },
      {
        "texto": "Las sentencias ejecutables practicadas respecto al total de sentencias ejecutables",
        "correcta": true,
        "explicacion": "Correcto. La cobertura de sentencia utiliza las sentencias ejecutables como elementos de cobertura."
      },
      {
        "texto": "Los defectos detectados respecto a los existentes",
        "correcta": false,
        "explicacion": "Incorrecto. El número de defectos no es el denominador de esta métrica."
      }
    ],
    "nota": "La cobertura de sentencia utiliza las sentencias ejecutables como elementos de cobertura."
  },
  {
    "id": "ctfl-e05-q26",
    "enunciado": "Una prueba logra el 100 % de cobertura de rama. ¿Qué NO puede concluirse únicamente con esa información?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.2, p. 51; FL-4.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Que se practicaron las ramas condicionales",
        "correcta": false,
        "explicacion": "Incorrecto. El 100 % de rama incluye las ramas condicionales."
      },
      {
        "texto": "Que se practicaron las ramas incondicionales",
        "correcta": false,
        "explicacion": "Incorrecto. También incluye las transferencias incondicionales."
      },
      {
        "texto": "Que se alcanzó el 100 % de sentencia",
        "correcta": false,
        "explicacion": "Incorrecto. La cobertura de rama subsume la de sentencia."
      },
      {
        "texto": "Que se detectaron todos los defectos del código",
        "correcta": true,
        "explicacion": "Correcto. Un defecto dependiente de ciertos datos o caminos podría pasar desapercibido."
      }
    ],
    "nota": "Un defecto dependiente de ciertos datos o caminos podría pasar desapercibido."
  },
  {
    "id": "ctfl-e05-q27",
    "enunciado": "Durante una sesión guiada por un charter con misión y límite de tiempo, el tester aprende la aplicación mientras la prueba. ¿Qué técnica está empleando?",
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
        "explicacion": "No. Es una técnica de caja negra derivada de la especificación."
      },
      {
        "texto": "Prueba exploratoria",
        "correcta": true,
        "explicacion": "Correcto. La prueba exploratoria combina diseño y ejecución simultáneos, dirigida por un charter con misión, área de exploración y tiempo."
      },
      {
        "texto": "Predicción de errores",
        "correcta": false,
        "explicacion": "No. La predicción de errores anticipa defectos por experiencia, sin sesiones con charter."
      },
      {
        "texto": "Prueba basada en lista de comprobación",
        "correcta": false,
        "explicacion": "No. La lista de comprobación sigue una guía fija, no una exploración libre."
      }
    ]
  },
  {
    "id": "ctfl-e05-q28",
    "enunciado": "Una tester experta en sistemas de facturación anticipa dónde acostumbran a fallar y diseña casos específicamente dirigidos a esas zonas. ¿Qué técnica emplea?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Cobertura de rama",
        "correcta": false,
        "explicacion": "No. Es una técnica estructural basada en el código."
      },
      {
        "texto": "Transición de estados",
        "correcta": false,
        "explicacion": "No. Se apoya en el modelo de estados del sistema, no en la intuición del tester."
      },
      {
        "texto": "Predicción de errores",
        "correcta": true,
        "explicacion": "Correcto. La predicción de errores (error guessing) usa la experiencia en sistemas similares para atacar las áreas donde suelen aparecer defectos."
      },
      {
        "texto": "Tabla de decisión",
        "correcta": false,
        "explicacion": "No. La tabla de decisión se construye desde la lógica de negocio, no desde la experiencia."
      }
    ]
  },
  {
    "id": "ctfl-e05-q29",
    "enunciado": "Ante cada nueva versión, el equipo recorre una lista predefinida de aspectos a comprobar en la instalación del sistema. ¿Qué técnica de prueba es?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba exploratoria",
        "correcta": false,
        "explicacion": "No. La exploratoria es libre y no se limita a una lista fija."
      },
      {
        "texto": "Partición de equivalencia",
        "correcta": false,
        "explicacion": "No. Deriva valores de prueba de las particiones de la especificación."
      },
      {
        "texto": "Revisión informal",
        "correcta": false,
        "explicacion": "No. Es una revisión estática de producto de trabajo, no una prueba de instalación."
      },
      {
        "texto": "Prueba basada en lista de comprobación",
        "correcta": true,
        "explicacion": "Correcto. La técnica basada en una lista de comprobación (checklist) encamina la verificación mediante criterios predefinidos."
      }
    ]
  },
  {
    "id": "ctfl-e05-q30",
    "enunciado": "En ATDD, ¿cuándo se escriben los casos de prueba de aceptación?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Antes de codificar, a partir de los criterios de aceptación",
        "correcta": true,
        "explicacion": "Correcto. En ATDD los casos de aceptación se definen y acuerdan antes de implementar, derivados de los criterios de aceptación."
      },
      {
        "texto": "Después de codificar la funcionalidad",
        "correcta": false,
        "explicacion": "No. El sentido de ATDD es definir la verificación antes del código."
      },
      {
        "texto": "Solo al final del proyecto",
        "correcta": false,
        "explicacion": "No. Se hacen de forma iterativa junto con cada historia, no al final."
      },
      {
        "texto": "En el entorno de producción",
        "correcta": false,
        "explicacion": "No. Se diseñan y ejecutan en entornos de prueba, no en producción."
      }
    ]
  },
  {
    "id": "ctfl-e05-q31",
    "enunciado": "¿Qué formato debe seguir una buena historia de usuario?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "SI/ENTONCES/SINO",
        "correcta": false,
        "explicacion": "No. Es una construcción de programación, no una historia de usuario."
      },
      {
        "texto": "Como [rol], quiero [función], para [beneficio]",
        "correcta": true,
        "explicacion": "Correcto. La estructura clásica de historia de usuario es \"Como [rol] quiero [funcionalidad] para [beneficio]\"."
      },
      {
        "texto": "Dado/cuando/entonces",
        "correcta": false,
        "explicacion": "No. Ese es el formato de los criterios de aceptación."
      },
      {
        "texto": "START/STOP/CONTINUE",
        "correcta": false,
        "explicacion": "No. Es un formato de retrospectiva, no de historias de usuario."
      }
    ]
  },
  {
    "id": "ctfl-e05-q32",
    "enunciado": "¿Qué significa la letra \"I\" del acrónimo INVEST para historias de usuario?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Inmediata",
        "correcta": false,
        "explicacion": "No. No es uno de los criterios INVEST."
      },
      {
        "texto": "Inflable",
        "correcta": false,
        "explicacion": "No. El acrónimo habla de calidad de las historias, no de tamaño ilimitado."
      },
      {
        "texto": "Independiente (Independent)",
        "correcta": true,
        "explicacion": "Correcto. INVEST: Independent, Negotiable, Valuable, Estimable, Small y Testable; la I es Independent (independiente)."
      },
      {
        "texto": "Iterativa",
        "correcta": false,
        "explicacion": "No. \"Iterativa\" no forma parte del acrónimo INVEST."
      }
    ]
  },
  {
    "id": "ctfl-e05-q33",
    "enunciado": "¿En qué formato se expresan habitualmente los criterios de aceptación?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "varianteDe": "en-que-formato-se-expresan-habitualmente-los-criterios-de-ac",
    "opciones": [
      {
        "texto": "Como/quiero/para",
        "correcta": false,
        "explicacion": "No. Ese es el formato de la historia de usuario."
      },
      {
        "texto": "Registrar/analizar/seguir",
        "correcta": false,
        "explicacion": "No. Es un flujo de gestión de incidencias, no el formato estándar de criterios."
      },
      {
        "texto": "Rojo/verde/refactorizar",
        "correcta": false,
        "explicacion": "No. Es el ciclo TDD, no el formato de los criterios de aceptación."
      },
      {
        "texto": "Dado/cuando/entonces (Given/When/Then)",
        "correcta": true,
        "explicacion": "Correcto. Los criterios de aceptación se escriben como Given/When/Then: precondición, acción y resultado observable."
      }
    ]
  },
  {
    "id": "ctfl-e05-q34",
    "enunciado": "¿Qué información es imprescindible en un informe de defecto bien documentado?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Pasos para reproducir y resultados esperado/actual",
        "correcta": true,
        "explicacion": "Correcto. Un buen informe incluye pasos de reproducción, resultado esperado y actual, severidad, prioridad y trazabilidad al requisito."
      },
      {
        "texto": "Únicamente la fecha en que se encontró",
        "correcta": false,
        "explicacion": "No. La fecha es un dato, pero sin pasos de reproducción el defecto no se puede diagnosticar."
      },
      {
        "texto": "El nombre del responsable del entorno",
        "correcta": false,
        "explicacion": "No. Eso no describe el fallo ni cómo reproducirlo."
      },
      {
        "texto": "El presupuesto del módulo implicado",
        "correcta": false,
        "explicacion": "No. El coste no es parte del contenido técnico del informe de defecto."
      }
    ]
  },
  {
    "id": "ctfl-e05-q35",
    "enunciado": "¿Cuál de las siguientes es una amenaza al PROYECTO (riesgo de proyecto)?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.2, pp. 65–66; FL-5.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "La aplicación resulta poco usable",
        "correcta": false,
        "explicacion": "No. Es un riesgo de producto (calidad no funcional)."
      },
      {
        "texto": "Falta de personal cualificado para las pruebas",
        "correcta": true,
        "explicacion": "Correcto. La disponibilidad de recursos, plazos y personal son riesgos de proyecto; afectan a la gestión de la prueba."
      },
      {
        "texto": "El sistema no cumple el rendimiento esperado",
        "correcta": false,
        "explicacion": "No. Es un riesgo de producto: una característica del sistema amenaza su calidad."
      },
      {
        "texto": "Errores de cálculo en la lógica de negocio",
        "correcta": false,
        "explicacion": "No. Es un riesgo de producto intrínseco al sistema."
      }
    ]
  },
  {
    "id": "ctfl-e05-q36",
    "enunciado": "Para una tarea de prueba, las estimaciones optimista (a), más probable (m) y pesimista (b) son 3, 6 y 15 horas-persona, respectivamente. Hay 4 tareas independientes, cada una con esas mismas estimaciones, que se ejecutarán íntegramente. ¿Cuál es el esfuerzo total estimado en horas-persona con la versión ponderada de tres puntos?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.4, pp. 61–62; FL-5.1.4 (K3).",
    "origen": "autorada",
    "nota": "E por tarea = (3 + 4 × 6 + 15)/6 = 7; esfuerzo total = 7 × 4 = 28 horas-persona.",
    "opciones": [
      {
        "texto": "24",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 24 no corresponde al procedimiento indicado. E por tarea = (3 + 4 × 6 + 15)/6 = 7; esfuerzo total = 7 × 4 = 28 horas-persona."
      },
      {
        "texto": "28",
        "correcta": true,
        "explicacion": "Correcto. E por tarea = (3 + 4 × 6 + 15)/6 = 7; esfuerzo total = 7 × 4 = 28 horas-persona."
      },
      {
        "texto": "32",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 32 no corresponde al procedimiento indicado. E por tarea = (3 + 4 × 6 + 15)/6 = 7; esfuerzo total = 7 × 4 = 28 horas-persona."
      },
      {
        "texto": "36",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 36 no corresponde al procedimiento indicado. E por tarea = (3 + 4 × 6 + 15)/6 = 7; esfuerzo total = 7 × 4 = 28 horas-persona."
      }
    ]
  },
  {
    "id": "ctfl-e05-q37",
    "enunciado": "Se aplica priorización basada en cobertura total (mayor número de requisitos cubiertos primero). Casos: A: cubre {1, 2}, sin dependencias; B: cubre {1, 2, 3, 4}, sin dependencias; C: cubre {3, 5, 6}, sin dependencias; D: cubre {7}, sin dependencias. Casos ya ejecutados: ninguno. Todos los recursos están disponibles; sólo pueden ejecutarse casos pendientes cuyas dependencias ya se hayan ejecutado. ¿Qué caso debe ejecutarse a continuación?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.5, pp. 62–63; FL-5.1.5 (K3).",
    "origen": "autorada",
    "nota": "B tiene 4 requisitos cubiertos; el máximo entre los casos disponibles es 4 (B).",
    "opciones": [
      {
        "texto": "A",
        "correcta": false,
        "explicacion": "Incorrecto. A tiene 2 requisitos cubiertos; el máximo entre los casos disponibles es 4 (B)."
      },
      {
        "texto": "B",
        "correcta": true,
        "explicacion": "Correcto. B tiene 4 requisitos cubiertos; el máximo entre los casos disponibles es 4 (B)."
      },
      {
        "texto": "C",
        "correcta": false,
        "explicacion": "Incorrecto. C tiene 3 requisitos cubiertos; el máximo entre los casos disponibles es 4 (B)."
      },
      {
        "texto": "D",
        "correcta": false,
        "explicacion": "Incorrecto. D tiene 1 requisitos cubiertos; el máximo entre los casos disponibles es 4 (B)."
      }
    ]
  },
  {
    "id": "ctfl-e05-q38",
    "enunciado": "Según la pirámide de pruebas, ¿qué niveles de prueba dominan la base?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.6, p. 63; FL-5.1.6 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Las pruebas de componente/unitarias, numerosas y rápidas",
        "correcta": true,
        "explicacion": "Correcto. En la base de la pirámide predominan muchas pruebas de componente rápidas y baratas; hacia la cúspide, pocas E2E."
      },
      {
        "texto": "Las pruebas de extremo a extremo (E2E)",
        "correcta": false,
        "explicacion": "No. Las E2E ocupan la cúspide, en poca cantidad, por ser lentas y costosas."
      },
      {
        "texto": "Las pruebas manuales de aceptación",
        "correcta": false,
        "explicacion": "No. La pirámide prioriza la automatización en capas inferiores."
      },
      {
        "texto": "Las pruebas de carga",
        "correcta": false,
        "explicacion": "No. La pirámide describe niveles de prueba, no un tipo de no funcional en la base."
      }
    ]
  },
  {
    "id": "ctfl-e05-q39",
    "enunciado": "Durante una iteración, el entorno de prueba se entrega tarde y el avance se desvía del plan. ¿Qué información debería comunicar el informe de avance para apoyar el control de prueba?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.2, p. 69; FL-5.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Sólo el número de casos aprobados",
        "correcta": false,
        "explicacion": "Incorrecto. No describe la desviación ni los obstáculos."
      },
      {
        "texto": "Desviación, obstáculos, métricas, riesgos nuevos y pruebas previstas para el siguiente periodo",
        "correcta": true,
        "explicacion": "Correcto. El informe de avance proporciona información para decidir ajustes de calendario, recursos o plan."
      },
      {
        "texto": "Sólo el informe de compleción final",
        "correcta": false,
        "explicacion": "Incorrecto. El informe de compleción resume una etapa finalizada."
      },
      {
        "texto": "El código fuente de todo el producto",
        "correcta": false,
        "explicacion": "Incorrecto. No es el propósito de un informe de avance."
      }
    ],
    "nota": "El informe de avance proporciona información para decidir ajustes de calendario, recursos o plan."
  },
  {
    "id": "ctfl-e05-q40",
    "enunciado": "Seleccionar DOS opciones. ¿Cuáles de las siguientes son herramientas de GESTIÓN de defectos?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "seleccionar": 2,
    "nota": "c y e (Jira y MantisBT gestionan defectos; Jenkins, Selenium y JMeter son de otro tipo)",
    "opciones": [
      {
        "texto": "Selenium",
        "correcta": false,
        "explicacion": "No. Selenium automatiza pruebas de interfaz web; no gestiona defectos."
      },
      {
        "texto": "Apache JMeter",
        "correcta": false,
        "explicacion": "No. JMeter se usa para pruebas de rendimiento y carga, no para la gestión de defectos."
      },
      {
        "texto": "Jira",
        "correcta": true,
        "explicacion": "Correcto. Jira es una herramienta de gestión de proyectos e incidencias usada habitualmente para gestionar defectos."
      },
      {
        "texto": "Jenkins",
        "correcta": false,
        "explicacion": "No. Jenkins es un servidor de integración continua, no una herramienta de gestión de defectos."
      },
      {
        "texto": "MantisBT",
        "correcta": true,
        "explicacion": "Correcto. MantisBT es un sistema de seguimiento de defectos (issue tracker) de uso extendido."
      }
    ]
  }
]);
})(typeof window !== 'undefined' ? window : globalThis);
