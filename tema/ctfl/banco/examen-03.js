/* Banco migrado del examen de práctica 3. */
(function (g) {
  'use strict';
  g.PREGUNTAS = g.PREGUNTAS || [];
  g.PREGUNTAS.push(...[
  {
    "id": "ctfl-e03-q01",
    "enunciado": "Después de muchas iteraciones, los mismos datos de prueba apenas permiten descubrir defectos nuevos. ¿Qué medida encaja con el principio «las pruebas se desgastan»?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.3.1, p. 20; FL-1.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Congelar para siempre los datos",
        "correcta": false,
        "explicacion": "Incorrecto. Los datos pueden necesitar revisión."
      },
      {
        "texto": "Actualizar datos y casos existentes e incorporar pruebas nuevas cuando sea necesario",
        "correcta": true,
        "explicacion": "Correcto. Modificar datos y diseñar nuevos casos puede ayudar a encontrar defectos no descubiertos."
      },
      {
        "texto": "Aumentar exclusivamente el número de ejecuciones de los mismos casos",
        "correcta": false,
        "explicacion": "Incorrecto. Repetir sin cambios no aborda por sí mismo el desgaste."
      },
      {
        "texto": "Eliminar todas las pruebas automatizadas",
        "correcta": false,
        "explicacion": "Incorrecto. La regresión automatizada repetida sigue siendo útil."
      }
    ],
    "nota": "Modificar datos y diseñar nuevos casos puede ayudar a encontrar defectos no descubiertos.",
    "objetivo": "FL-1.3.1"
  },
  {
    "id": "ctfl-e03-q02",
    "enunciado": "En una revisión estática se identifica directamente una condición incorrecta en el código. ¿Qué diferencia existe respecto a depurar un fallo provocado por prueba dinámica?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.1.2, p. 17; FL-1.1.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Hay que ejecutar el defecto hasta observar un fallo antes de corregirlo",
        "correcta": false,
        "explicacion": "Incorrecto. La prueba estática identifica el defecto directamente."
      },
      {
        "texto": "Una revisión estática no puede detectar defectos",
        "correcta": false,
        "explicacion": "Incorrecto. Puede encontrar defectos en productos de trabajo sin ejecutarlos."
      },
      {
        "texto": "La corrección se considera parte de ejecutar una prueba dinámica",
        "correcta": false,
        "explicacion": "Incorrecto. La eliminación del defecto pertenece a la depuración."
      },
      {
        "texto": "Puede eliminarse el defecto directamente, sin reproducir ni diagnosticar previamente un fallo",
        "correcta": true,
        "explicacion": "Correcto. No se necesita reproducir ni diagnosticar un fallo cuando el defecto ya fue identificado estáticamente."
      }
    ],
    "nota": "No se necesita reproducir ni diagnosticar un fallo cuando el defecto ya fue identificado estáticamente.",
    "objetivo": "FL-1.1.2"
  },
  {
    "id": "ctfl-e03-q03",
    "enunciado": "¿Cuál de los siguientes es un ejemplo de cómo la prueba contribuye al éxito?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.1, p. 18; FL-1.2.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Aumentando el coste total del proyecto",
        "correcta": false,
        "explicacion": "No. Aumentar el coste no es una contribución al éxito; la prueba lo reduce a largo plazo al evitar defectos caros."
      },
      {
        "texto": "Retrasando la entrega del producto",
        "correcta": false,
        "explicacion": "No. Retrasar la entrega no es éxito; el objetivo es aportar calidad y riesgo controlado."
      },
      {
        "texto": "Identificando defectos tempranamente para reducir costes de corrección",
        "correcta": true,
        "explicacion": "Correcto. Detectar defectos pronto permite corregirlos mediante depuración y puede reducir costes y riesgos; la prueba contribuye indirectamente a la mejora del producto."
      },
      {
        "texto": "Eliminando la necesidad de desarrolladores",
        "correcta": false,
        "explicacion": "No. La prueba no sustituye al desarrollo; ambos son necesarios y se complementan."
      }
    ],
    "objetivo": "FL-1.2.1"
  },
  {
    "id": "ctfl-e03-q04",
    "enunciado": "Una especificación de requisitos incluye por equivocación una tasa del 15 % en vez del 5 % acordado. La revisión descubre la discrepancia antes de implementar. ¿Qué se ha encontrado?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.3, pp. 18–19; FL-1.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Un defecto de un producto de trabajo, sin necesidad de que exista un fallo en ejecución",
        "correcta": true,
        "explicacion": "Correcto. La especificación es un producto de trabajo y puede contener defectos."
      },
      {
        "texto": "Un fallo operativo ya observado",
        "correcta": false,
        "explicacion": "Incorrecto. No se describe ninguna ejecución ni fallo observado."
      },
      {
        "texto": "La demostración de que el producto final no tendrá defectos",
        "correcta": false,
        "explicacion": "Incorrecto. La revisión no demuestra ausencia futura de defectos."
      },
      {
        "texto": "Un defecto exclusivamente posible en código ejecutable",
        "correcta": false,
        "explicacion": "Incorrecto. Los defectos también existen en documentación y artefactos de soporte."
      }
    ],
    "nota": "La especificación es un producto de trabajo y puede contener defectos.",
    "objetivo": "FL-1.2.3"
  },
  {
    "id": "ctfl-e03-q05",
    "enunciado": "Un sistema verifica todas las reglas especificadas de un informe, pero los usuarios necesitaban otro tipo de informe para realizar su trabajo. ¿Qué principio explica que verificar no sea suficiente?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.3.1, p. 20; FL-1.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "La prueba depende del contexto exclusivamente",
        "correcta": false,
        "explicacion": "Incorrecto. El contexto influye en el enfoque, pero el supuesto contrasta requisitos verificados y necesidades no satisfechas."
      },
      {
        "texto": "Falacia de la ausencia de defectos",
        "correcta": true,
        "explicacion": "Correcto. Además de verificar lo especificado, hay que validar necesidades y objetivos de negocio."
      },
      {
        "texto": "Las pruebas se desgastan",
        "correcta": false,
        "explicacion": "Incorrecto. No se describe repetición de pruebas."
      },
      {
        "texto": "Los defectos se agrupan",
        "correcta": false,
        "explicacion": "Incorrecto. No se describe concentración de defectos."
      }
    ],
    "nota": "Además de verificar lo especificado, hay que validar necesidades y objetivos de negocio.",
    "objetivo": "FL-1.3.1"
  },
  {
    "id": "ctfl-e03-q06",
    "enunciado": "¿En qué actividad se comparan los resultados reales con los resultados esperados?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.4.1, pp. 21–22; FL-1.4.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Análisis de la prueba",
        "correcta": false,
        "explicacion": "No. En el análisis se identifican condiciones de prueba a partir de la base de prueba."
      },
      {
        "texto": "Diseño de la prueba",
        "correcta": false,
        "explicacion": "No. El diseño elabora casos y define requisitos de datos y entorno; la implementación crea o adquiere los datos y prepara el entorno."
      },
      {
        "texto": "Ejecución de la prueba",
        "correcta": true,
        "explicacion": "Correcto. En ejecución se comparan resultados reales y esperados, se registran resultados y se analizan anomalías."
      },
      {
        "texto": "Planificación de la prueba",
        "correcta": false,
        "explicacion": "No. La planificación define objetivos, estrategia y recursos; no compara resultados."
      }
    ],
    "objetivo": "FL-1.4.1"
  },
  {
    "id": "ctfl-e03-q07",
    "enunciado": "En el catálogo de productos de trabajo de §1.4.3, ¿cuál es una salida típica del diseño de la prueba?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.4.3, p. 23; FL-1.4.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Registro de las ejecuciones realizadas",
        "correcta": false,
        "explicacion": "Incorrecto. Los registros son productos de ejecución."
      },
      {
        "texto": "Informe de compleción",
        "correcta": false,
        "explicacion": "Incorrecto. El informe de compleción se produce en esa actividad."
      },
      {
        "texto": "Calendario de ejecución de los procedimientos",
        "correcta": false,
        "explicacion": "Incorrecto. El calendario de ejecución se prepara en implementación."
      },
      {
        "texto": "Casos de prueba priorizados y requisitos de datos de prueba",
        "correcta": true,
        "explicacion": "Correcto. El diseño elabora condiciones en casos y define requisitos de datos y entorno."
      }
    ],
    "nota": "El diseño elabora condiciones en casos y define requisitos de datos y entorno.",
    "objetivo": "FL-1.4.3"
  },
  {
    "id": "ctfl-e03-q08",
    "enunciado": "¿Qué nivel se centra en el comportamiento y capacidades del sistema completo frente a sus especificaciones, incluyendo a menudo tareas funcionales de extremo a extremo?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.1, pp. 33–34; FL-2.2.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba de componente",
        "correcta": false,
        "explicacion": "No. La prueba de componente verifica un componente aislado, no el sistema completo."
      },
      {
        "texto": "Prueba de integración de componentes",
        "correcta": false,
        "explicacion": "No. Se centra en las interfaces entre componentes, no en el comportamiento E2E del sistema."
      },
      {
        "texto": "Prueba de sistema",
        "correcta": true,
        "explicacion": "Correcto. La prueba de sistema aborda el comportamiento del sistema completo, con pruebas funcionales de extremo a extremo y no funcionales, sobre el sistema íntegro."
      },
      {
        "texto": "Prueba de aceptación",
        "correcta": false,
        "explicacion": "No. La aceptación tiene como objetivo principal la validación de necesidades de negocio y preparación para despliegue."
      }
    ],
    "objetivo": "FL-2.2.1"
  },
  {
    "id": "ctfl-e03-q09",
    "enunciado": "En una retrospectiva de iteración se identifica que los requisitos ambiguos provocan retrabajo. El equipo acuerda revisar sus borradores antes de implementar. ¿Qué acción favorece que la retrospectiva contribuya a la mejora continua?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.6, p. 32; FL-2.1.6 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "No registrar los acuerdos porque la reunión ya terminó",
        "correcta": false,
        "explicacion": "Incorrecto. El syllabus recomienda registrar resultados."
      },
      {
        "texto": "Asignar toda responsabilidad a los probadores",
        "correcta": false,
        "explicacion": "Incorrecto. Participan distintos roles y se revisa el proceso, no se busca culpables."
      },
      {
        "texto": "Limitar la reunión a la cantidad de defectos encontrados",
        "correcta": false,
        "explicacion": "Incorrecto. Se discuten éxitos, problemas y cómo mejorar."
      },
      {
        "texto": "Registrar la mejora acordada y realizar seguimiento de su aplicación",
        "correcta": true,
        "explicacion": "Correcto. El seguimiento de las mejoras recomendadas es importante para la mejora continua."
      }
    ],
    "nota": "El seguimiento de las mejoras recomendadas es importante para la mejora continua.",
    "objetivo": "FL-2.1.6"
  },
  {
    "id": "ctfl-e03-q10",
    "enunciado": "Un equipo inicia pruebas de rendimiento en un componente aislado antes de disponer del sistema completo, cuando es técnicamente posible. ¿Por qué es una práctica de desplazamiento a la izquierda?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.5, pp. 31–32; FL-2.1.5 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Adelanta una prueba no funcional que podría dejarse para niveles posteriores",
        "correcta": true,
        "explicacion": "Correcto. El temario recomienda iniciar pruebas no funcionales en componente cuando sea posible."
      },
      {
        "texto": "Hace innecesario comprobar rendimiento en un entorno representativo",
        "correcta": false,
        "explicacion": "Incorrecto. Las pruebas posteriores pueden seguir siendo necesarias."
      },
      {
        "texto": "Convierte el rendimiento en prueba funcional",
        "correcta": false,
        "explicacion": "Incorrecto. El objetivo sigue siendo una característica no funcional."
      },
      {
        "texto": "Impide realizar pruebas estáticas",
        "correcta": false,
        "explicacion": "Incorrecto. La estrategia admite también análisis estático."
      }
    ],
    "nota": "El temario recomienda iniciar pruebas no funcionales en componente cuando sea posible.",
    "objetivo": "FL-2.1.5"
  },
  {
    "id": "ctfl-e03-q11",
    "enunciado": "¿Qué secuencia caracteriza el desarrollo guiado por prueba (DGP/TDD)?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.3, p. 30; FL-2.1.3 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Implementar toda la prestación, redactar criterios y después borrar las pruebas",
        "correcta": false,
        "explicacion": "Incorrecto. TDD define pruebas antes de la implementación."
      },
      {
        "texto": "Redactar las pruebas, elaborar el código que las satisface y refactorizar pruebas y código",
        "correcta": true,
        "explicacion": "Correcto. Los casos guían la codificación; se refactorizan código y pruebas posteriormente."
      },
      {
        "texto": "Ejecutar pruebas de aceptación sólo después del despliegue",
        "correcta": false,
        "explicacion": "Incorrecto. No es el enfoque de prueba primero."
      },
      {
        "texto": "Escribir únicamente pruebas de carga sin guiar la implementación",
        "correcta": false,
        "explicacion": "Incorrecto. TDD usa pruebas para dirigir la codificación, no se limita a carga."
      }
    ],
    "nota": "Los casos guían la codificación; se refactorizan código y pruebas posteriormente.",
    "objetivo": "FL-2.1.3"
  },
  {
    "id": "ctfl-e03-q12",
    "enunciado": "¿Cuál es la relación entre los cuatro tipos de prueba descritos en §2.2.2 y los niveles de prueba?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.2, pp. 34–35; FL-2.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Caja negra sólo es válida en aceptación",
        "correcta": false,
        "explicacion": "Incorrecto. Caja negra no se limita a aceptación."
      },
      {
        "texto": "Caja blanca sólo puede aplicarse en componente",
        "correcta": false,
        "explicacion": "Incorrecto. Caja blanca puede aplicarse en otros niveles según la estructura."
      },
      {
        "texto": "Funcional sólo en sistema y no funcional sólo después de integrar",
        "correcta": false,
        "explicacion": "Incorrecto. Ambos tipos pueden aplicarse en todos los niveles."
      },
      {
        "texto": "Funcional, no funcional, caja negra y caja blanca pueden aplicarse a todos los niveles, con enfoques diferentes",
        "correcta": true,
        "explicacion": "Correcto. El syllabus distingue tipos de niveles y permite aplicar los cuatro a todos los niveles."
      }
    ],
    "nota": "El syllabus distingue tipos de niveles y permite aplicar los cuatro a todos los niveles.",
    "objetivo": "FL-2.2.2"
  },
  {
    "id": "ctfl-e03-q13",
    "enunciado": "Un proveedor actualiza el sistema operativo del entorno de prueba sin modificar el código de la aplicación. Se seleccionan casos para comprobar si el cambio provoca consecuencias adversas. ¿Qué prueba responde a ese objetivo?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.3, p. 35; FL-2.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Regresión",
        "correcta": true,
        "explicacion": "Correcto. La regresión también puede estar relacionada con el entorno."
      },
      {
        "texto": "Confirmación de un defecto original corregido",
        "correcta": false,
        "explicacion": "Incorrecto. No se describe una corrección concreta que confirmar."
      },
      {
        "texto": "Sólo prueba de componente, necesariamente",
        "correcta": false,
        "explicacion": "Incorrecto. El alcance se determina según impacto, no por un único nivel obligatorio."
      },
      {
        "texto": "Ninguna, porque no cambió el código",
        "correcta": false,
        "explicacion": "Incorrecto. Un cambio ambiental puede afectar al comportamiento."
      }
    ],
    "nota": "La regresión también puede estar relacionada con el entorno.",
    "objetivo": "FL-2.2.3"
  },
  {
    "id": "ctfl-e03-q14",
    "enunciado": "¿Cuál de estos productos puede ser examinado mediante una revisión sin ejecutar software?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.1.1, p. 38; FL-3.1.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Un tiempo de respuesta real que todavía no se ha medido.",
        "correcta": false,
        "explicacion": "Incorrecto. Esa medición todavía no existe."
      },
      {
        "texto": "El comportamiento observado de un sistema que aún no se ha ejecutado.",
        "correcta": false,
        "explicacion": "Incorrecto. No existe ese comportamiento observado."
      },
      {
        "texto": "Un binario de terceros que no puede interpretarse ni analizarse legalmente.",
        "correcta": false,
        "explicacion": "Incorrecto. Es un ejemplo de producto no adecuado para prueba estática."
      },
      {
        "texto": "Un contrato de prueba que describe los objetivos de una sesión.",
        "correcta": true,
        "explicacion": "Correcto. Es un producto revisable enumerado en el syllabus."
      }
    ],
    "nota": "Es un producto revisable enumerado en el syllabus.",
    "objetivo": "FL-3.1.1"
  },
  {
    "id": "ctfl-e03-q15",
    "enunciado": "Especialistas cualificados necesitan tomar una decisión sobre un diseño técnico en una revisión dirigida por un moderador. ¿Qué tipo encaja mejor?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.4, pp. 42–43; FL-3.2.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Inspección necesariamente.",
        "correcta": false,
        "explicacion": "Incorrecto. Sigue proceso completo y su objetivo principal es detectar el máximo de anomalías; aquí no se exige."
      },
      {
        "texto": "Prueba de aceptación.",
        "correcta": false,
        "explicacion": "Incorrecto. Es un nivel de prueba, no una revisión."
      },
      {
        "texto": "Revisión técnica.",
        "correcta": true,
        "explicacion": "Correcto. Busca consenso y decisiones técnicas, entre otros objetivos."
      },
      {
        "texto": "Revisión guiada.",
        "correcta": false,
        "explicacion": "Incorrecto. La dirige el autor."
      }
    ],
    "nota": "Busca consenso y decisiones técnicas, entre otros objetivos.",
    "objetivo": "FL-3.2.4"
  },
  {
    "id": "ctfl-e03-q16",
    "enunciado": "¿Cuál es un beneficio de la retroalimentación temprana y frecuente de los implicados?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.1, p. 41; FL-3.2.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Aplazar comunicación de problemas hasta despliegue.",
        "correcta": false,
        "explicacion": "Incorrecto. La ventaja es comunicar pronto."
      },
      {
        "texto": "Evitar malentendidos sobre requisitos y comprender antes sus cambios.",
        "correcta": true,
        "explicacion": "Correcto. Permite centrarse en prestaciones de mayor valor y riesgos identificados."
      },
      {
        "texto": "Eliminar la posibilidad de cambios de requisitos.",
        "correcta": false,
        "explicacion": "Incorrecto. Ayuda a comprenderlos, no impide que existan."
      },
      {
        "texto": "Sustituir toda validación de necesidades.",
        "correcta": false,
        "explicacion": "Incorrecto. Facilita esa comprensión, no elimina actividades de prueba."
      }
    ],
    "nota": "Permite centrarse en prestaciones de mayor valor y riesgos identificados.",
    "objetivo": "FL-3.2.1"
  },
  {
    "id": "ctfl-e03-q17",
    "enunciado": "¿Quién recopila anomalías de los revisores y registra las decisiones durante la reunión?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.3, p. 42; FL-3.2.3 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Escriba o grabador.",
        "correcta": true,
        "explicacion": "Correcto. Registra información, decisiones y nuevas anomalías."
      },
      {
        "texto": "Autor.",
        "correcta": false,
        "explicacion": "Incorrecto. Crea y corrige el producto."
      },
      {
        "texto": "Gestor.",
        "correcta": false,
        "explicacion": "Incorrecto. Decide qué revisar y proporciona recursos."
      },
      {
        "texto": "Líder de la revisión.",
        "correcta": false,
        "explicacion": "Incorrecto. Asume responsabilidad general y organiza la revisión."
      }
    ],
    "nota": "Registra información, decisiones y nuevas anomalías.",
    "objetivo": "FL-3.2.3"
  },
  {
    "id": "ctfl-e03-q18",
    "enunciado": "Un producto crítico requiere evidencias para auditorías regulatorias. ¿Qué consideración es pertinente al elegir la formalidad de su revisión?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §3.2.4, pp. 42–43; FL-3.2.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Usar el mismo tipo en todos los proyectos.",
        "correcta": false,
        "explicacion": "Incorrecto. La revisión se adapta al contexto."
      },
      {
        "texto": "Elegir una herramienta de ejecución concreta.",
        "correcta": false,
        "explicacion": "Incorrecto. No determina por sí sola el tipo de revisión."
      },
      {
        "texto": "Exigir siempre el mínimo esfuerzo.",
        "correcta": false,
        "explicacion": "Incorrecto. Los objetivos y criticidad pueden requerir mayor formalidad."
      },
      {
        "texto": "Criticidad, requisitos legales y necesidad de rastro de auditoría.",
        "correcta": true,
        "explicacion": "Correcto. Estos factores pueden justificar mayor formalidad."
      }
    ],
    "nota": "Estos factores pueden justificar mayor formalidad.",
    "objetivo": "FL-3.2.4"
  },
  {
    "id": "ctfl-e03-q19",
    "enunciado": "¿Por qué la prueba de rama se clasifica como una técnica de caja blanca?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.1, p. 46; FL-4.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Porque se basa en los criterios de aceptación",
        "correcta": false,
        "explicacion": "Incorrecto. Los criterios de aceptación pueden ser base de prueba de caja negra."
      },
      {
        "texto": "Porque sólo la ejecutan desarrolladores",
        "correcta": false,
        "explicacion": "Incorrecto. La clasificación depende de la base de prueba, no del rol."
      },
      {
        "texto": "Porque utiliza la estructura interna del objeto de prueba",
        "correcta": true,
        "explicacion": "Correcto. La prueba de rama utiliza el grafo del flujo de control del código."
      },
      {
        "texto": "Porque se basa exclusivamente en la experiencia",
        "correcta": false,
        "explicacion": "Incorrecto. La predicción de errores es una técnica basada en la experiencia."
      }
    ],
    "nota": "La prueba de rama utiliza el grafo del flujo de control del código.",
    "objetivo": "FL-4.1.1"
  },
  {
    "id": "ctfl-e03-q20",
    "enunciado": "Un sensor que valida temperaturas recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que -10, válido de -10 a 40 inclusive y mayor que 40. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con particiones de equivalencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.1, p. 47; FL-4.2.1 (K3).",
    "origen": "autorada",
    "nota": "PE: -11, 15, 41; un representante por cada una de las tres particiones.",
    "opciones": [
      {
        "texto": "-10, 40",
        "correcta": false,
        "explicacion": "Incorrecto. Ambos valores pertenecen a la partición válida; faltan las dos particiones inválidas."
      },
      {
        "texto": "-11, -10, 40, 41",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre las tres particiones, pero usa 4 valores; no es mínimo. Este conjunto corresponde al AVF-2 para el dominio indicado."
      },
      {
        "texto": "-11, 15, 41",
        "correcta": true,
        "explicacion": "Correcto. Las tres particiones están representadas por -11, 15 y 41, respectivamente. Basta un representante por partición; tres valores son necesarios y suficientes."
      },
      {
        "texto": "-11, 15",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre la partición inferior y la válida, pero no la partición superior."
      }
    ],
    "objetivo": "FL-4.2.1"
  },
  {
    "id": "ctfl-e03-q21",
    "enunciado": "Un sensor que valida temperaturas recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que -10, válido de -10 a 40 inclusive y mayor que 40. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 2 valores (AVF-2)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-2: -11, -10, 40, 41; todos los valores frontera.",
    "opciones": [
      {
        "texto": "-11, 15, 41",
        "correcta": false,
        "explicacion": "Incorrecto. Un representante por partición basta para PE, pero no cubre los valores frontera -10, 40."
      },
      {
        "texto": "-11, -10, 15, 40, 41",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre todas las fronteras, pero 15 es un valor interior innecesario; no es un conjunto mínimo."
      },
      {
        "texto": "-10, -9, 39, 40",
        "correcta": false,
        "explicacion": "Incorrecto. Faltan valores frontera del dominio: -11, 41."
      },
      {
        "texto": "-11, -10, 40, 41",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera de las tres particiones son -11, -10, 40, 41. El AVF-2 cubre todos esos elementos sin repetirlos."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e03-q22",
    "enunciado": "Un sensor que valida temperaturas recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que -10, válido de -10 a 40 inclusive y mayor que 40. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 3 valores (AVF-3)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-3: -12, -11, -10, -9, 39, 40, 41, 42; valores frontera y sus vecinos dentro del dominio.",
    "opciones": [
      {
        "texto": "-12, -11, -10, -9, 39, 40, 41, 42",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera son -11, -10, 40, 41. Para cada uno se incluyen también sus vecinos inmediatos que pertenezcan al dominio; la unión sin duplicados es -12, -11, -10, -9, 39, 40, 41, 42."
      },
      {
        "texto": "-11, -10, -9, 39, 40, 41",
        "correcta": false,
        "explicacion": "Incorrecto. Se han tomado vecinos de los dos límites válidos, pero faltan estos elementos de cobertura: -12, 42."
      },
      {
        "texto": "-11, -10, 40, 41",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo cubre el AVF-2; faltan los vecinos -12, -9, 39, 42."
      },
      {
        "texto": "-10, -9, 39, 40",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo usa valores de la partición válida; faltan -12, -11, 41, 42."
      }
    ],
    "objetivo": "FL-4.2.2"
  },
  {
    "id": "ctfl-e03-q23",
    "enunciado": "Una tienda utiliza una tabla de decisión minimizada para el envío. Condiciones (en este orden): registrado, VIP, compra superior a 50 €. V = verdadero, F = falso, - = condición irrelevante. Reglas factibles de la tabla: R1: -V- → gratis; R2: VFV → gratis; R3: FF- → con cargo; R4: VFF → con cargo. Las combinaciones no representadas son inviables. Casos ya ejecutados (vectores en ese mismo orden): VVV, FVF, VFV, FFF. ¿Qué fracción de las reglas factibles está cubierta por los casos ejecutados?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.3, pp. 48–49; FL-4.2.3 (K3).",
    "origen": "autorada",
    "nota": "Cobertura: 3/4 = 75 %.",
    "opciones": [
      {
        "texto": "4/4",
        "correcta": false,
        "explicacion": "Incorrecto. Las reglas distintas practicadas son R1, R2, R3 (3); la tabla tiene 4 reglas factibles. La cobertura es 3/4."
      },
      {
        "texto": "2/4",
        "correcta": false,
        "explicacion": "Incorrecto. Las reglas distintas practicadas son R1, R2, R3 (3); la tabla tiene 4 reglas factibles. La cobertura es 3/4."
      },
      {
        "texto": "3/4",
        "correcta": true,
        "explicacion": "Correcto. Las reglas distintas practicadas son R1, R2, R3 (3); la tabla tiene 4 reglas factibles. La cobertura es 3/4."
      },
      {
        "texto": "1/4",
        "correcta": false,
        "explicacion": "Incorrecto. Las reglas distintas practicadas son R1, R2, R3 (3); la tabla tiene 4 reglas factibles. La cobertura es 3/4."
      }
    ],
    "objetivo": "FL-4.2.3"
  },
  {
    "id": "ctfl-e03-q24",
    "enunciado": "Una suite practica todas las sentencias pero omite una rama de una decisión. ¿Qué afirmación es correcta?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.2, p. 51; FL-4.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Esto es imposible",
        "correcta": false,
        "explicacion": "Incorrecto. Practicar todas las sentencias no exige practicar todas las ramas."
      },
      {
        "texto": "Tiene 100 % de rama",
        "correcta": false,
        "explicacion": "Incorrecto. Una rama omitida impide el 100 % de rama."
      },
      {
        "texto": "No alcanza 100 % de sentencia",
        "correcta": false,
        "explicacion": "Incorrecto. El supuesto indica que todas las sentencias fueron practicadas."
      },
      {
        "texto": "Puede tener 100 % de sentencia y menos de 100 % de rama",
        "correcta": true,
        "explicacion": "Correcto. La cobertura de sentencia no subsume a la de rama."
      }
    ],
    "nota": "La cobertura de sentencia no subsume a la de rama.",
    "objetivo": "FL-4.3.2"
  },
  {
    "id": "ctfl-e03-q25",
    "enunciado": "¿Cuál es la función del contrato de prueba en una prueba exploratoria basada en sesiones?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.4.2, pp. 53–54; FL-4.4.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Enumerar obligatoriamente todos los pasos detallados que se seguirán",
        "correcta": false,
        "explicacion": "Incorrecto. El contrato orienta la sesión; no obliga a predeterminar todos los pasos."
      },
      {
        "texto": "Indicar los objetivos de la sesión que guiarán la exploración",
        "correcta": true,
        "explicacion": "Correcto. El contrato contiene objetivos de prueba; la sesión tiene un marco temporal y puede documentarse y recapitulase."
      },
      {
        "texto": "Sustituir la evaluación de resultados",
        "correcta": false,
        "explicacion": "Incorrecto. La evaluación forma parte de la prueba exploratoria."
      },
      {
        "texto": "Impedir que se apliquen otras técnicas",
        "correcta": false,
        "explicacion": "Incorrecto. Es posible incorporar otras técnicas, como PE."
      }
    ],
    "nota": "El contrato contiene objetivos de prueba; la sesión tiene un marco temporal y puede documentarse y recapitulase.",
    "objetivo": "FL-4.4.2"
  },
  {
    "id": "ctfl-e03-q26",
    "enunciado": "En un taller de DGPA (ATDD) se acuerda esta historia: Como usuario quiero iniciar sesión y recibir información cuando no sea posible. Criterios de aceptación: C1: cuenta activa y contraseña válida → mostrar panel; C2: cuenta activa y contraseña errónea → mostrar aviso de credenciales incorrectas; C3: cuenta bloqueada y contraseña válida → mostrar aviso de cuenta bloqueada. La suite contiene casos correctos para C1, C3. Antes de implementar, ¿qué caso de prueba nuevo cubre el criterio pendiente sin salirse del alcance ni duplicar los ya cubiertos?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.3, pp. 56–57; FL-4.5.3 (K3).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "cuenta activa y contraseña errónea → mostrar panel",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado esperado no coincide con C2: mostrar aviso de credenciales incorrectas."
      },
      {
        "texto": "cuenta activa y contraseña válida → mostrar panel",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C1, ya cubierto."
      },
      {
        "texto": "cuenta bloqueada y contraseña válida → mostrar aviso de cuenta bloqueada",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C3, ya cubierto."
      },
      {
        "texto": "cuenta activa y contraseña errónea → mostrar aviso de credenciales incorrectas",
        "correcta": true,
        "explicacion": "Correcto. Cubre C2, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente."
      }
    ],
    "nota": "Cubre C2, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente.",
    "objetivo": "FL-4.5.3"
  },
  {
    "id": "ctfl-e03-q27",
    "enunciado": "En la redacción colaborativa, el equipo registra la historia en una ficha, debate cómo se usará la prestación y acuerda criterios de aceptación. ¿Qué relación con las 3 C es correcta?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.1, p. 55; FL-4.5.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Cuartilla = ficha; Conversación = debate; Confirmación = criterios",
        "correcta": true,
        "explicacion": "Correcto. Las tres C son Card, Conversation y Confirmation; el debate integra perspectivas de negocio, desarrollo y prueba."
      },
      {
        "texto": "Cuartilla = código; Conversación = compilación; Confirmación = corrección",
        "correcta": false,
        "explicacion": "Incorrecto. No son fases de programación."
      },
      {
        "texto": "Cuartilla = criterios; Conversación = ficha; Confirmación = debate",
        "correcta": false,
        "explicacion": "Incorrecto. El orden y significado están intercambiados."
      },
      {
        "texto": "Confirmación = sólo ejecutar pruebas de regresión",
        "correcta": false,
        "explicacion": "Incorrecto. La confirmación de las 3 C representa los criterios de aceptación, no la prueba de confirmación de un defecto."
      }
    ],
    "nota": "Las tres C son Card, Conversation y Confirmation; el debate integra perspectivas de negocio, desarrollo y prueba.",
    "objetivo": "FL-4.5.1"
  },
  {
    "id": "ctfl-e03-q28",
    "enunciado": "¿Cuál de los siguientes es un riesgo de producto?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.2, pp. 65–66; FL-5.2.2 (K2).",
    "origen": "autorada",
    "varianteDe": "cual-de-los-siguientes-es-un-riesgo-de-producto",
    "opciones": [
      {
        "texto": "Falta de personal cualificado",
        "correcta": false,
        "explicacion": "No. Es un riesgo de proyecto (disponibilidad de recursos)."
      },
      {
        "texto": "El sistema no cumple los requisitos de accesibilidad",
        "correcta": true,
        "explicacion": "Correcto. Incumplir un requisito de accesibilidad es un riesgo de producto: amenaza la calidad del propio sistema."
      },
      {
        "texto": "Recorte del presupuesto del proyecto",
        "correcta": false,
        "explicacion": "No. Es un riesgo de proyecto."
      },
      {
        "texto": "Cambio en la prioridad de los requisitos por la dirección",
        "correcta": false,
        "explicacion": "No. Es un riesgo de proyecto (gestión y alcance)."
      }
    ],
    "objetivo": "FL-5.2.2"
  },
  {
    "id": "ctfl-e03-q29",
    "enunciado": "Se estima que un riesgo de producto tiene una probabilidad del 40 % y un impacto económico de 2500 euros si se materializa. En un análisis cuantitativo, ¿cuál es su nivel de riesgo, expresado en euros?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.1, pp. 65–66; FL-5.2.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "1000",
        "correcta": true,
        "explicacion": "Correcto. Nivel = probabilidad × impacto = 0,4 × 2500 = 1000 euros."
      },
      {
        "texto": "100",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 100 no corresponde al procedimiento indicado. Nivel = probabilidad × impacto = 0,4 × 2500 = 1000 euros."
      },
      {
        "texto": "6250",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 6250 no corresponde al procedimiento indicado. Nivel = probabilidad × impacto = 0,4 × 2500 = 1000 euros."
      },
      {
        "texto": "2500",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 2500 no corresponde al procedimiento indicado. Nivel = probabilidad × impacto = 0,4 × 2500 = 1000 euros."
      }
    ],
    "nota": "Nivel = probabilidad × impacto = 0,4 × 2500 = 1000 euros.",
    "objetivo": "FL-5.2.1"
  },
  {
    "id": "ctfl-e03-q30",
    "enunciado": "El equipo ha registrado 9, 15, 12 horas-persona de prueba en las últimas 3 iteraciones, de alcance comparable. Usa extrapolación mediante la media aritmética. ¿Cuál es la estimación en horas-persona para la siguiente iteración?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.4, pp. 61–62; FL-5.1.4 (K3).",
    "origen": "autorada",
    "nota": "Media = (9 + 15 + 12)/3 = 12 horas-persona.",
    "opciones": [
      {
        "texto": "9",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 9 no corresponde al procedimiento indicado. Media = (9 + 15 + 12)/3 = 12 horas-persona."
      },
      {
        "texto": "12",
        "correcta": true,
        "explicacion": "Correcto. Media = (9 + 15 + 12)/3 = 12 horas-persona."
      },
      {
        "texto": "15",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 15 no corresponde al procedimiento indicado. Media = (9 + 15 + 12)/3 = 12 horas-persona."
      },
      {
        "texto": "36",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 36 no corresponde al procedimiento indicado. Media = (9 + 15 + 12)/3 = 12 horas-persona."
      }
    ],
    "objetivo": "FL-5.1.4"
  },
  {
    "id": "ctfl-e03-q31",
    "enunciado": "Se aplica priorización basada en requisitos (mayor prioridad numérica primero). Casos: A: prioridad 4, sin dependencias; B: prioridad 10, depende de D; C: prioridad 7, sin dependencias; D: prioridad 8, sin dependencias. Casos ya ejecutados: ninguno. Todos los recursos están disponibles; sólo pueden ejecutarse casos pendientes cuyas dependencias ya se hayan ejecutado. ¿Qué caso debe ejecutarse a continuación?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.5, pp. 62–63; FL-5.1.5 (K3).",
    "origen": "autorada",
    "nota": "D tiene 8 puntos de prioridad; el máximo entre los casos disponibles es 8 (D).",
    "opciones": [
      {
        "texto": "A",
        "correcta": false,
        "explicacion": "Incorrecto. A tiene 4 puntos de prioridad; el máximo entre los casos disponibles es 8 (D)."
      },
      {
        "texto": "B",
        "correcta": false,
        "explicacion": "Incorrecto. B todavía depende de D."
      },
      {
        "texto": "C",
        "correcta": false,
        "explicacion": "Incorrecto. C tiene 7 puntos de prioridad; el máximo entre los casos disponibles es 8 (D)."
      },
      {
        "texto": "D",
        "correcta": true,
        "explicacion": "Correcto. D tiene 8 puntos de prioridad; el máximo entre los casos disponibles es 8 (D)."
      }
    ],
    "objetivo": "FL-5.1.5"
  },
  {
    "id": "ctfl-e03-q32",
    "enunciado": "Un equipo ágil quiere incorporar pruebas de usabilidad y exploratorias para evaluar el producto desde la perspectiva del usuario. ¿En qué cuadrante del modelo del syllabus encajan principalmente?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.7, pp. 63–64; FL-5.1.7 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Q1: tecnología, apoya al equipo",
        "correcta": false,
        "explicacion": "Incorrecto. Q1 comprende pruebas de componente e integración de componente."
      },
      {
        "texto": "Q2: negocio, apoya al equipo",
        "correcta": false,
        "explicacion": "Incorrecto. Q2 incluye ejemplos, pruebas funcionales y criterios de aceptación que guían al equipo."
      },
      {
        "texto": "Q3: negocio, critica al producto",
        "correcta": true,
        "explicacion": "Correcto. Q3 contiene pruebas exploratorias, de usabilidad y de aceptación de usuario."
      },
      {
        "texto": "Q4: tecnología, critica al producto",
        "correcta": false,
        "explicacion": "Incorrecto. Q4 incluye humo y pruebas no funcionales salvo usabilidad."
      }
    ],
    "nota": "Q3 contiene pruebas exploratorias, de usabilidad y de aceptación de usuario.",
    "objetivo": "FL-5.1.7"
  },
  {
    "id": "ctfl-e03-q33",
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
        "texto": "Número de casos de prueba ejecutados",
        "correcta": false,
        "explicacion": "No. Es una métrica de avance de la prueba."
      },
      {
        "texto": "Tiempo de respuesta del sistema",
        "correcta": false,
        "explicacion": "No. Es una métrica de calidad de producto (rendimiento)."
      },
      {
        "texto": "Densidad de defectos (defectos/tamaño del producto)",
        "correcta": true,
        "explicacion": "Correcto. La densidad de defectos, el total de defectos encontrados y los defectos pendientes son métricas de defectos."
      },
      {
        "texto": "Horas de prueba invertidas",
        "correcta": false,
        "explicacion": "No. Las horas son una métrica de esfuerzo, no de defectos."
      }
    ],
    "objetivo": "FL-5.3.1"
  },
  {
    "id": "ctfl-e03-q34",
    "enunciado": "¿Quién es la audiencia principal de un informe de avance de la prueba?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.2, p. 69; FL-5.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Solo los testers",
        "correcta": false,
        "explicacion": "No. Los testers lo producen y consumen, pero no es su única audiencia."
      },
      {
        "texto": "Los implicados del proyecto (gestores, desarrolladores, negocio)",
        "correcta": true,
        "explicacion": "Correcto. El informe de avance se dirige a los implicados del proyecto para reportar el estado, métricas, impedimentos y riesgos; útil para que la dirección y otros roles decidan."
      },
      {
        "texto": "Solo los clientes finales",
        "correcta": false,
        "explicacion": "No. El informe interno es para implicados, no solo clientes finales."
      },
      {
        "texto": "El equipo de marketing",
        "correcta": false,
        "explicacion": "No. El informe se adapta a los implicados y no se restringe a un departamento; un área de negocio puede ser destinataria si es relevante."
      }
    ],
    "objetivo": "FL-5.3.2"
  },
  {
    "id": "ctfl-e03-q35",
    "enunciado": "¿Qué documento describe el alcance, el enfoque, los recursos y el cronograma de las actividades de prueba?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.1, p. 60; FL-5.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Informe de defectos",
        "correcta": false,
        "explicacion": "No. El informe de defectos describe defectos individuales, no el plan."
      },
      {
        "texto": "Plan de prueba",
        "correcta": true,
        "explicacion": "Correcto. El plan de prueba define el contexto, los objetivos, el alcance, el enfoque/estrategia, los recursos y el cronograma de las actividades de prueba."
      },
      {
        "texto": "Caso de prueba",
        "correcta": false,
        "explicacion": "No. Un caso de prueba es una condición y pasos concretos para probar algo, no la planificación global."
      },
      {
        "texto": "Informe de compleción",
        "correcta": false,
        "explicacion": "No. El informe de compleción se elabora al final para resumir resultados."
      }
    ],
    "objetivo": "FL-5.1.1"
  },
  {
    "id": "ctfl-e03-q36",
    "enunciado": "¿Qué actividad de gestión de la configuración es especialmente importante al actualizar un script de prueba automatizado?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.4.1, p. 71; FL-5.4.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Estimar el esfuerzo",
        "correcta": false,
        "explicacion": "No. Estimar es parte de la planificación, no de la gestión de configuración."
      },
      {
        "texto": "Crear una nueva versión del script en el repositorio de pruebas",
        "correcta": true,
        "explicacion": "Correcto. Al actualizar un artefacto de prueba hay que versionarlo y almacenarlo en el repositorio de configuración, de forma que todos usen la versión correcta."
      },
      {
        "texto": "Ejecutar el script antiguo",
        "correcta": false,
        "explicacion": "No. Ejecutar el script antiguo no gestiona el cambio; la acción correcta es registrar la nueva versión."
      },
      {
        "texto": "Eliminar el script anterior",
        "correcta": false,
        "explicacion": "No. En lugar de borrar, se mantiene el historial de versiones para poder volver atrás y saber qué versión se probó."
      }
    ],
    "objetivo": "FL-5.4.1"
  },
  {
    "id": "ctfl-e03-q37",
    "enunciado": "Un informe de defecto de una prueba dinámica contiene identificador, título, autor y rol, fecha, entorno, pasos y resultado real. La especificación dice que un pedido válido debe confirmarse; en la prueba queda pendiente. ¿Qué información faltante permite comparar la anomalía con lo exigido?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.5.1, p. 72; FL-5.5.1 (K3).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Resultado esperado: el pedido válido debe confirmarse",
        "correcta": true,
        "explicacion": "Correcto. El resultado esperado junto al real permite identificar la desviación."
      },
      {
        "texto": "Eliminar el nombre del autor",
        "correcta": false,
        "explicacion": "Incorrecto. El autor y su rol son campos típicos del informe según §5.5."
      },
      {
        "texto": "La línea de código exacta que causa el problema, aunque aún no se conozca",
        "correcta": false,
        "explicacion": "Incorrecto. La causa exacta puede investigarse posteriormente; no es necesaria para describir la anomalía."
      },
      {
        "texto": "El salario del probador",
        "correcta": false,
        "explicacion": "Incorrecto. No es información pertinente al informe."
      }
    ],
    "nota": "El resultado esperado junto al real permite identificar la desviación.",
    "objetivo": "FL-5.5.1"
  },
  {
    "id": "ctfl-e03-q38",
    "enunciado": "Un equipo necesita ejecutar automáticamente casos existentes y medir cuántas ramas se practican. ¿Qué grupo apoya ambas actividades?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.1.1, p. 74; FL-6.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Herramientas de colaboración.",
        "correcta": false,
        "explicacion": "Incorrecto. Facilitan comunicación."
      },
      {
        "texto": "Herramientas de diseño e implementación.",
        "correcta": false,
        "explicacion": "Incorrecto. Facilitan generación de casos y datos."
      },
      {
        "texto": "Herramientas de gestión de configuración.",
        "correcta": false,
        "explicacion": "Incorrecto. Gestionan elementos y versiones."
      },
      {
        "texto": "Herramientas de ejecución y cobertura.",
        "correcta": true,
        "explicacion": "Correcto. Facilitan ejecución automatizada y medición de cobertura."
      }
    ],
    "nota": "Facilitan ejecución automatizada y medición de cobertura.",
    "objetivo": "FL-6.1.1"
  },
  {
    "id": "ctfl-e03-q39",
    "enunciado": "¿Cuál es un beneficio potencial de la automatización indicado por el syllabus?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.2.1, p. 75; FL-6.2.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Eliminar coste de mantenimiento.",
        "correcta": false,
        "explicacion": "Incorrecto. Los guiones requieren mantenimiento."
      },
      {
        "texto": "Garantizar compatibilidad con cualquier plataforma.",
        "correcta": false,
        "explicacion": "Incorrecto. La incompatibilidad es un riesgo."
      },
      {
        "texto": "Más tiempo para que los probadores diseñen pruebas nuevas, profundas y eficaces.",
        "correcta": true,
        "explicacion": "Correcto. Reducir trabajo repetitivo puede liberar tiempo."
      },
      {
        "texto": "Garantizar ausencia de defectos.",
        "correcta": false,
        "explicacion": "Incorrecto. No proporciona esa garantía."
      }
    ],
    "nota": "Reducir trabajo repetitivo puede liberar tiempo.",
    "objetivo": "FL-6.2.1"
  },
  {
    "id": "ctfl-e03-q40",
    "enunciado": "Seleccionar DOS opciones. ¿Qué dos funciones describe el syllabus dentro de las herramientas de gestión?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §6.1.1, p. 74; FL-6.1.1 (K2).",
    "origen": "autorada",
    "seleccionar": 2,
    "nota": "La gestión de requisitos y pruebas forma parte de la categoría. Ambos son ámbitos de gestión descritos.",
    "opciones": [
      {
        "texto": "Detectar sintaxis incorrecta mediante análisis estático.",
        "correcta": false,
        "explicacion": "Incorrecto. Es apoyo a prueba estática."
      },
      {
        "texto": "Generar procedimientos de prueba.",
        "correcta": false,
        "explicacion": "Incorrecto. Es diseño e implementación."
      },
      {
        "texto": "Gestionar requisitos y su relación con pruebas.",
        "correcta": true,
        "explicacion": "Correcto. La gestión de requisitos y pruebas forma parte de la categoría."
      },
      {
        "texto": "Gestionar defectos y configuración.",
        "correcta": true,
        "explicacion": "Correcto. Ambos son ámbitos de gestión descritos."
      },
      {
        "texto": "Generar carga para medir tiempos.",
        "correcta": false,
        "explicacion": "Incorrecto. Es apoyo a pruebas no funcionales."
      }
    ],
    "objetivo": "FL-6.1.1"
  }
]);
})(typeof window !== 'undefined' ? window : globalThis);
