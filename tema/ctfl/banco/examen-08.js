/* Banco migrado del examen de práctica 8. */
(function (g) {
  'use strict';
  g.PREGUNTAS = g.PREGUNTAS || [];
  g.PREGUNTAS.push(...[
  {
    "id": "ctfl-e08-q01",
    "enunciado": "¿Cuál de las siguientes es una razón válida para realizar pruebas de software?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.1.1, pp. 16–17; FL-1.1.1 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Para demostrar que el software no tiene defectos",
        "correcta": false,
        "explicacion": "No. La prueba demuestra la presencia, no la ausencia de defectos; siempre puede haber defectos no detectados."
      },
      {
        "texto": "Para reducir el nivel de riesgo del software proporcionando información",
        "correcta": true,
        "explicacion": "Correcto. Reducir el nivel de riesgo asociado a calidad inadecuada y proporcionar información para decisiones son objetivos característicos."
      },
      {
        "texto": "Para encontrar todos los defectos posibles antes de la entrega",
        "correcta": false,
        "explicacion": "No. Las pruebas exhaustivas son imposibles; no se pueden encontrar todos los defectos."
      },
      {
        "texto": "Para reemplazar los procesos de aseguramiento de la calidad",
        "correcta": false,
        "explicacion": "No. La prueba complementa a QA; no lo reemplaza."
      }
    ]
  },
  {
    "id": "ctfl-e08-q02",
    "enunciado": "Una perturbación electromagnética produce un funcionamiento incorrecto de un sistema. No se ha identificado una equivocación de programación. ¿Qué permite concluir el syllabus?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.3, pp. 18–19; FL-1.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Un fallo sólo puede proceder de un error humano",
        "correcta": false,
        "explicacion": "Incorrecto. La cadena error humano–defecto–fallo no es el único origen posible."
      },
      {
        "texto": "Los fallos también pueden deberse a condiciones ambientales",
        "correcta": true,
        "explicacion": "Correcto. El syllabus cita condiciones ambientales que pueden provocar defectos o fallos."
      },
      {
        "texto": "Si hay fallo debe haber un programador culpable",
        "correcta": false,
        "explicacion": "Incorrecto. No corresponde atribuir una acción humana sin evidencia."
      },
      {
        "texto": "No puede existir fallo si no se ha encontrado un defecto en el código fuente",
        "correcta": false,
        "explicacion": "Incorrecto. La existencia de un fallo no exige localizar previamente un defecto del código."
      }
    ],
    "nota": "El syllabus cita condiciones ambientales que pueden provocar defectos o fallos."
  },
  {
    "id": "ctfl-e08-q03",
    "enunciado": "En un equipo ágil una misma persona asume parte de la planificación de prueba y también diseña y ejecuta casos. ¿Qué afirma CTFL sobre los roles?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.4.5, p. 24; FL-1.4.5 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "El rol de prueba no puede planificar nunca",
        "correcta": false,
        "explicacion": "Incorrecto. Las tareas concretas se asignan según contexto y organización."
      },
      {
        "texto": "La planificación convierte toda su actividad en depuración",
        "correcta": false,
        "explicacion": "Incorrecto. Planificar es una actividad de prueba, no depuración."
      },
      {
        "texto": "Los roles no pueden coexistir en una persona",
        "correcta": false,
        "explicacion": "Incorrecto. El syllabus admite que una persona asuma ambos roles."
      },
      {
        "texto": "La misma persona puede asumir roles de prueba y de gestión de prueba; su reparto depende del contexto",
        "correcta": true,
        "explicacion": "Correcto. Los roles definen responsabilidades, no cargos obligatoriamente separados."
      }
    ],
    "nota": "Los roles definen responsabilidades, no cargos obligatoriamente separados."
  },
  {
    "id": "ctfl-e08-q04",
    "enunciado": "¿Qué productos de trabajo corresponden típicamente a la implementación de la prueba, frente al diseño?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.4.3, p. 23; FL-1.4.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Datos de prueba preparados, guiones, procedimientos y elementos del entorno",
        "correcta": true,
        "explicacion": "Correcto. La implementación crea o adquiere productos para ejecutar, organiza casos y construye el entorno."
      },
      {
        "texto": "Sólo criterios de salida del proyecto",
        "correcta": false,
        "explicacion": "Incorrecto. Los criterios de salida suelen formar parte de planificación."
      },
      {
        "texto": "Únicamente requisitos de datos todavía por definir",
        "correcta": false,
        "explicacion": "Incorrecto. Los requisitos de datos se definen en el diseño; los datos se preparan en implementación."
      },
      {
        "texto": "Informes de compleción y lecciones aprendidas",
        "correcta": false,
        "explicacion": "Incorrecto. Esos productos son de compleción."
      }
    ],
    "nota": "La implementación crea o adquiere productos para ejecutar, organiza casos y construye el entorno."
  },
  {
    "id": "ctfl-e08-q05",
    "enunciado": "Un probador comunica una anomalía y el autor del software percibe la información como una crítica personal. ¿Qué competencia y práctica favorecen la colaboración?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.5.1, p. 25; FL-1.5.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Ocultar el resultado hasta que se entregue el producto",
        "correcta": false,
        "explicacion": "Incorrecto. La ocultación dificulta decisiones informadas."
      },
      {
        "texto": "Acusar al autor para demostrar independencia",
        "correcta": false,
        "explicacion": "Incorrecto. Se comunica la información sobre el producto, evitando personalizarla."
      },
      {
        "texto": "Comunicación constructiva, escucha activa y explicación de hechos y resultados",
        "correcta": true,
        "explicacion": "Correcto. El syllabus destaca comunicación y escucha activa, especialmente al transmitir noticias negativas."
      },
      {
        "texto": "Eliminar toda discusión con otros implicados",
        "correcta": false,
        "explicacion": "Incorrecto. La comunicación con implicados es importante."
      }
    ],
    "nota": "El syllabus destaca comunicación y escucha activa, especialmente al transmitir noticias negativas."
  },
  {
    "id": "ctfl-e08-q06",
    "enunciado": "¿Cuál es un posible equilibrio al incorporar probadores independientes?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.5.3, p. 26; FL-1.5.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Mayor sesgo y menos objetividad",
        "correcta": false,
        "explicacion": "No. No se establece una relación universal de mayor sesgo al incorporar independencia."
      },
      {
        "texto": "Perspectivas y sesgos diferentes, pero posible reducción de colaboración con desarrollo",
        "correcta": true,
        "explicacion": "Correcto. La independencia puede aportar distintos tipos de defectos detectados y cuestionar suposiciones; el aislamiento puede dificultar colaboración y comunicación."
      },
      {
        "texto": "Eliminación de la necesidad de pruebas manuales",
        "correcta": false,
        "explicacion": "No. La independencia no elimina las pruebas manuales; ambas son complementarias."
      },
      {
        "texto": "Reducción automática del coste del proyecto",
        "correcta": false,
        "explicacion": "No. La independencia no determina automáticamente el coste del proyecto."
      }
    ]
  },
  {
    "id": "ctfl-e08-q07",
    "enunciado": "¿Cuál de las siguientes afirmaciones distingue correctamente AC y prueba?",
    "facetas": {
      "capitulo": "cap1",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §1.2.2, p. 18; FL-1.2.2 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "AC y prueba son idénticos",
        "correcta": false,
        "explicacion": "Incorrecto. Son enfoques distintos."
      },
      {
        "texto": "La prueba es una forma de control de calidad orientado al producto; AC es preventivo y orientado a procesos",
        "correcta": true,
        "explicacion": "Correcto. El AC se aplica a procesos de desarrollo y prueba y los resultados de prueba aportan información a ambos."
      },
      {
        "texto": "AC es exclusivo de proyectos ágiles",
        "correcta": false,
        "explicacion": "Incorrecto. Se aplica en diferentes contextos de desarrollo."
      },
      {
        "texto": "La prueba hace innecesario el AC",
        "correcta": false,
        "explicacion": "Incorrecto. No se sustituyen mutuamente."
      }
    ],
    "nota": "El AC se aplica a procesos de desarrollo y prueba y los resultados de prueba aportan información a ambos."
  },
  {
    "id": "ctfl-e08-q08",
    "enunciado": "¿Qué nivel de prueba verifica las interacciones entre sistemas diferentes que trabajan juntos?",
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
        "explicacion": "No. La de componente prueba módulos aislados."
      },
      {
        "texto": "Prueba de integración de sistemas",
        "correcta": true,
        "explicacion": "Correcto. La integración de sistemas verifica las interfaces y el comportamiento entre sistemas diferentes que deben interoperar."
      },
      {
        "texto": "Prueba de aceptación",
        "correcta": false,
        "explicacion": "No. La aceptación valida las necesidades del usuario/negocio, no las interfaces entre sistemas."
      },
      {
        "texto": "Prueba de sistema",
        "correcta": false,
        "explicacion": "No. Sistema se centra en comportamiento y capacidades del sistema completo; el objetivo descrito es la interacción entre sistemas."
      }
    ]
  },
  {
    "id": "ctfl-e08-q09",
    "enunciado": "Un proyecto usa incrementos frecuentes del producto. ¿Qué diferencia frente a una ejecución dinámica tardía en un modelo secuencial puede aparecer?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.1.1, p. 29; FL-2.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Las actividades de prueba dejan de necesitar planificación",
        "correcta": false,
        "explicacion": "Incorrecto. La planificación sigue siendo necesaria y se adapta al contexto."
      },
      {
        "texto": "Sólo existe prueba estática durante todas las iteraciones",
        "correcta": false,
        "explicacion": "Incorrecto. Los incrementos ejecutables permiten pruebas dinámicas."
      },
      {
        "texto": "Se pueden solapar niveles y probar incrementos en diferentes niveles, con necesidad de retroalimentación y regresión frecuentes",
        "correcta": true,
        "explicacion": "Correcto. El modelo iterativo puede permitir varios niveles en una iteración y exige retroalimentación rápida."
      },
      {
        "texto": "Los criterios de salida de un nivel son siempre condición de entrada del siguiente en todos los modelos",
        "correcta": false,
        "explicacion": "Incorrecto. Esa relación suele darse en modelos secuenciales, pero puede no aplicarse en iterativos."
      }
    ],
    "nota": "El modelo iterativo puede permitir varios niveles en una iteración y exige retroalimentación rápida."
  },
  {
    "id": "ctfl-e08-q10",
    "enunciado": "La validación de preparación para despliegue se realiza frente a criterios de aceptación definidos en el contrato con el cliente. ¿Qué forma de aceptación describe mejor ese objetivo?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.1, pp. 33–34; FL-2.2.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Prueba alfa necesariamente",
        "correcta": false,
        "explicacion": "No. No hay información sobre esa modalidad; el criterio descrito es contractual."
      },
      {
        "texto": "Prueba de aceptación contractual",
        "correcta": true,
        "explicacion": "Correcto. El criterio explicitado es el cumplimiento de lo acordado contractualmente; el syllabus enumera la aceptación contractual entre las formas de aceptación."
      },
      {
        "texto": "Prueba de componente",
        "correcta": false,
        "explicacion": "No. Componente se centra en elementos aislados."
      },
      {
        "texto": "Prueba de integración de sistemas",
        "correcta": false,
        "explicacion": "No. Este nivel se centra en interfaces con sistemas externos."
      }
    ],
    "nota": "La aceptación contractual es una de las formas de aceptación enumeradas por §2.2.1."
  },
  {
    "id": "ctfl-e08-q11",
    "enunciado": "Una prueba se deriva de las especificaciones de un servicio sin consultar su código; otra se diseña a partir de los flujos de datos internos. ¿Qué tipos se describen respectivamente?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.2, pp. 34–35; FL-2.2.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Funcional y no funcional, necesariamente",
        "correcta": false,
        "explicacion": "Incorrecto. La base utilizada no determina si se evalúan características funcionales o no funcionales."
      },
      {
        "texto": "Caja blanca y caja negra",
        "correcta": false,
        "explicacion": "Incorrecto. El orden está invertido."
      },
      {
        "texto": "Aceptación e integración de componentes",
        "correcta": false,
        "explicacion": "Incorrecto. Son niveles y no se deducen de la información dada."
      },
      {
        "texto": "Caja negra y caja blanca",
        "correcta": true,
        "explicacion": "Correcto. Caja negra se basa en especificaciones externas al objeto; caja blanca en su implementación o estructura interna."
      }
    ],
    "nota": "Caja negra se basa en especificaciones externas al objeto; caja blanca en su implementación o estructura interna."
  },
  {
    "id": "ctfl-e08-q12",
    "enunciado": "Un servicio actualizado sigue superando la confirmación del defecto original, pero un componente que antes funcionaba empieza a fallar. ¿Qué finalidad de prueba aborda ese segundo problema?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.2.3, p. 35; FL-2.2.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Regresión: comprobar consecuencias adversas del cambio",
        "correcta": true,
        "explicacion": "Correcto. Una corrección confirmada puede producir regresiones en el mismo componente u otros."
      },
      {
        "texto": "Confirmación: comprobar sólo que desapareció el fallo original",
        "correcta": false,
        "explicacion": "Incorrecto. El defecto original ya pasó confirmación; ahora interesa el efecto adverso."
      },
      {
        "texto": "Determinar automáticamente la causa raíz sin investigación",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado de prueba no diagnostica necesariamente la causa."
      },
      {
        "texto": "Certificar ausencia de cualquier defecto",
        "correcta": false,
        "explicacion": "Incorrecto. La prueba no garantiza ausencia de defectos."
      }
    ],
    "nota": "Una corrección confirmada puede producir regresiones en el mismo componente u otros."
  },
  {
    "id": "ctfl-e08-q13",
    "enunciado": "Dos cambios de mantenimiento tienen tamaño parecido, pero uno afecta a un sistema crítico de gran tamaño y con riesgo elevado. ¿Qué factores determinan normalmente el alcance de la prueba de mantenimiento?",
    "facetas": {
      "capitulo": "cap2",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §2.3.1, p. 36; FL-2.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Sólo el número de programadores",
        "correcta": false,
        "explicacion": "Incorrecto. El personal disponible es un factor contextual, pero no sustituye los tres factores del apartado."
      },
      {
        "texto": "Grado de riesgo del cambio, tamaño del sistema existente y magnitud del cambio",
        "correcta": true,
        "explicacion": "Correcto. El syllabus enumera estos tres factores para definir el alcance."
      },
      {
        "texto": "Únicamente la edad del software",
        "correcta": false,
        "explicacion": "Incorrecto. La edad no basta para decidir cobertura."
      },
      {
        "texto": "Sólo el número de archivos editados",
        "correcta": false,
        "explicacion": "Incorrecto. La magnitud de cambio no se reduce al número de archivos."
      }
    ],
    "nota": "El syllabus enumera estos tres factores para definir el alcance."
  },
  {
    "id": "ctfl-e08-q14",
    "enunciado": "¿Cuál de las siguientes es una característica de la prueba estática?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Requiere siempre ejecutar el software para detectar defectos",
        "correcta": false,
        "explicacion": "No. La prueba estática NO ejecuta el software; es su característica principal."
      },
      {
        "texto": "Solo se aplica al código fuente compilado",
        "correcta": false,
        "explicacion": "No. Se aplica a cualquier producto de trabajo: requisitos, diseño, documentación y código."
      },
      {
        "texto": "Puede detectar defectos en requisitos y diseño antes de codificar",
        "correcta": true,
        "explicacion": "Correcto. La prueba estática (revisiones, análisis estático) examina productos de trabajo sin ejecutar el software, pudiendo encontrar defectos en etapas tempranas."
      },
      {
        "texto": "Es menos eficaz que la prueba dinámica en todos los casos",
        "correcta": false,
        "explicacion": "No. La estática es muy eficaz para defectos tempranos, de mantenibilidad y de estándares; la dinámica es más eficaz para defectos de ejecución."
      }
    ]
  },
  {
    "id": "ctfl-e08-q15",
    "enunciado": "Según ISO/IEC 20246, ¿cuál es el orden CORRECTO de las actividades del proceso de revisión?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Inicio, Planificación, Revisión individual, Comunicación y análisis, Corrección",
        "correcta": false,
        "explicacion": "No. La planificación debe ir antes del inicio (kick-off)."
      },
      {
        "texto": "Planificación, Inicio, Revisión individual, Comunicación y análisis, Corrección",
        "correcta": true,
        "explicacion": "Correcto. El proceso es: Planificación, Inicio (kick-off), Revisión individual, Comunicación y análisis, y Corrección y cierre."
      },
      {
        "texto": "Revisión individual, Planificación, Inicio, Comunicación, Corrección",
        "correcta": false,
        "explicacion": "No. No se puede revisar antes de planificar."
      },
      {
        "texto": "Planificación, Revisión individual, Inicio, Corrección, Comunicación",
        "correcta": false,
        "explicacion": "No. El inicio debe preceder a la revisión individual."
      }
    ]
  },
  {
    "id": "ctfl-e08-q16",
    "enunciado": "¿Qué rol en una inspección es responsable de dirigir la reunión y asegurar que se siga el proceso?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "El autor",
        "correcta": false,
        "explicacion": "No. El autor presenta el producto y aclara dudas; no dirige la reunión."
      },
      {
        "texto": "El moderador",
        "correcta": true,
        "explicacion": "Correcto. El moderador (líder de revisión) gestiona la reunión, facilita la discusión y garantiza que se siga el proceso de revisión."
      },
      {
        "texto": "El gestor",
        "correcta": false,
        "explicacion": "No. El gestor decide el alcance y asigna recursos, pero no modera la reunión."
      },
      {
        "texto": "El escriba",
        "correcta": false,
        "explicacion": "No. El escriba registra hallazgos y decisiones; no modera."
      }
    ]
  },
  {
    "id": "ctfl-e08-q17",
    "enunciado": "¿Cuál de los siguientes es un factor de ÉXITO para las revisiones?",
    "facetas": {
      "capitulo": "cap3",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "varianteDe": "cual-de-los-siguientes-es-un-factor-de-exito-para-las-revisi",
    "opciones": [
      {
        "texto": "Evaluar el desempeño de los participantes",
        "correcta": false,
        "explicacion": "No. Evaluar a las personas genera un clima negativo y reduce la eficacia."
      },
      {
        "texto": "Revisar todo el documento de una sola vez",
        "correcta": false,
        "explicacion": "No. Es ineficaz; conviene dividir en fragmentos pequeños y manejables."
      },
      {
        "texto": "Definir objetivos claros y dar tiempo de preparación a los participantes",
        "correcta": true,
        "explicacion": "Correcto. Objetivos claros, fragmentos pequeños, tiempo de preparación, formación y apoyo de la dirección son factores de éxito."
      },
      {
        "texto": "No proporcionar formación a los participantes",
        "correcta": false,
        "explicacion": "No. La formación es un factor de éxito, no de fracaso."
      }
    ]
  },
  {
    "id": "ctfl-e08-q18",
    "enunciado": "¿Qué tipo de revisión se centra en encontrar defectos y sigue el proceso más riguroso con métricas y datos del proceso?",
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
        "explicacion": "No. La informal es la menos formal, sin proceso estructurado."
      },
      {
        "texto": "Revisión guiada (walkthrough)",
        "correcta": false,
        "explicacion": "No. El walkthrough es de formalidad media, dirigido por el autor."
      },
      {
        "texto": "Revisión técnica",
        "correcta": false,
        "explicacion": "No. La técnica es formal pero menos rigurosa que la inspección."
      },
      {
        "texto": "Inspección",
        "correcta": true,
        "explicacion": "Correcto. La inspección es la más formal: roles definidos, listas de verificación, métricas, datos del proceso y reunión de decisión."
      }
    ]
  },
  {
    "id": "ctfl-e08-q19",
    "enunciado": "Un equipo deriva pruebas de una tabla que combina condiciones de negocio con acciones especificadas, sin consultar código. ¿Qué familia aplica?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.1.1, p. 46; FL-4.1.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Caja blanca",
        "correcta": false,
        "explicacion": "Incorrecto. No se analiza estructura interna."
      },
      {
        "texto": "Prueba basada sólo en experiencia",
        "correcta": false,
        "explicacion": "Incorrecto. No se describe experiencia como base principal."
      },
      {
        "texto": "Caja negra",
        "correcta": true,
        "explicacion": "Correcto. Se aplica una tabla de decisión, técnica de caja negra basada en el comportamiento especificado."
      },
      {
        "texto": "Análisis estático estructural",
        "correcta": false,
        "explicacion": "Incorrecto. El supuesto no analiza código ni otro modelo estructural."
      }
    ],
    "nota": "Se aplica una tabla de decisión, técnica de caja negra basada en el comportamiento especificado."
  },
  {
    "id": "ctfl-e08-q20",
    "enunciado": "Un formulario que valida el tamaño de un grupo recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 20, válido de 20 a 80 inclusive y mayor que 80. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con particiones de equivalencia?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.1, p. 47; FL-4.2.1 (K3).",
    "origen": "autorada",
    "nota": "PE: 19, 50, 81; un representante por cada una de las tres particiones.",
    "opciones": [
      {
        "texto": "20, 80",
        "correcta": false,
        "explicacion": "Incorrecto. Ambos valores pertenecen a la partición válida; faltan las dos particiones inválidas."
      },
      {
        "texto": "19, 20, 80, 81",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre las tres particiones, pero usa 4 valores; no es mínimo. Este conjunto corresponde al AVF-2 para el dominio indicado."
      },
      {
        "texto": "19, 50",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre la partición inferior y la válida, pero no la partición superior."
      },
      {
        "texto": "19, 50, 81",
        "correcta": true,
        "explicacion": "Correcto. Las tres particiones están representadas por 19, 50 y 81, respectivamente. Basta un representante por partición; tres valores son necesarios y suficientes."
      }
    ]
  },
  {
    "id": "ctfl-e08-q21",
    "enunciado": "Un formulario que valida el tamaño de un grupo recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 20, válido de 20 a 80 inclusive y mayor que 80. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 2 valores (AVF-2)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-2: 19, 20, 80, 81; todos los valores frontera.",
    "opciones": [
      {
        "texto": "19, 20, 80, 81",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera de las tres particiones son 19, 20, 80, 81. El AVF-2 cubre todos esos elementos sin repetirlos."
      },
      {
        "texto": "19, 50, 81",
        "correcta": false,
        "explicacion": "Incorrecto. Un representante por partición basta para PE, pero no cubre los valores frontera 20, 80."
      },
      {
        "texto": "19, 20, 50, 80, 81",
        "correcta": false,
        "explicacion": "Incorrecto. Cubre todas las fronteras, pero 50 es un valor interior innecesario; no es un conjunto mínimo."
      },
      {
        "texto": "20, 21, 79, 80",
        "correcta": false,
        "explicacion": "Incorrecto. Faltan valores frontera del dominio: 19, 81."
      }
    ]
  },
  {
    "id": "ctfl-e08-q22",
    "enunciado": "Un formulario que valida el tamaño de un grupo recibe cualquier número entero como entrada, sin límites adicionales. El sistema distingue tres resultados: menor que 20, válido de 20 a 80 inclusive y mayor que 80. ¿Cuál es el conjunto mínimo que consigue el 100 % de cobertura con análisis del valor frontera de 3 valores (AVF-3)?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.2, p. 48; FL-4.2.2 (K3). Contraste: modelo B, Answers v1.6, pregunta 21, p. 25.",
    "origen": "autorada",
    "nota": "AVF-3: 18, 19, 20, 21, 79, 80, 81, 82; valores frontera y sus vecinos dentro del dominio.",
    "opciones": [
      {
        "texto": "19, 20, 21, 79, 80, 81",
        "correcta": false,
        "explicacion": "Incorrecto. Se han tomado vecinos de los dos límites válidos, pero faltan estos elementos de cobertura: 18, 82."
      },
      {
        "texto": "18, 19, 20, 21, 79, 80, 81, 82",
        "correcta": true,
        "explicacion": "Correcto. Los valores frontera son 19, 20, 80, 81. Para cada uno se incluyen también sus vecinos inmediatos que pertenezcan al dominio; la unión sin duplicados es 18, 19, 20, 21, 79, 80, 81, 82."
      },
      {
        "texto": "19, 20, 80, 81",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo cubre el AVF-2; faltan los vecinos 18, 21, 79, 82."
      },
      {
        "texto": "20, 21, 79, 80",
        "correcta": false,
        "explicacion": "Incorrecto. Sólo usa valores de la partición válida; faltan 18, 19, 81, 82."
      }
    ]
  },
  {
    "id": "ctfl-e08-q23",
    "enunciado": "Un servicio de envío aplica una tabla de decisión minimizada. Condiciones (en este orden): urgente, nacional, peso superior a 5 kg. V = verdadero, F = falso, - = condición irrelevante. Reglas factibles de la tabla: R1: VV- → urgente nacional; R2: VF- → urgente internacional; R3: FVV → nacional pesado; R4: FVF → nacional normal; R5: FF- → internacional. Las combinaciones no representadas son inviables. Casos ya ejecutados (vectores en ese mismo orden): VVV, VFF, FVV, FFF. ¿Cuál de los siguientes vectores añadiría la cobertura de una regla aún no practicada?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.3, pp. 48–49; FL-4.2.3 (K3).",
    "origen": "autorada",
    "nota": "Reglas factibles: 5. Reglas ya cubiertas: R1, R2, R3, R5.",
    "opciones": [
      {
        "texto": "VVF",
        "correcta": false,
        "explicacion": "Incorrecto. VVF practica R1, ya cubierta por los casos ejecutados."
      },
      {
        "texto": "VFV",
        "correcta": false,
        "explicacion": "Incorrecto. VFV practica R2, ya cubierta por los casos ejecutados."
      },
      {
        "texto": "FVF",
        "correcta": true,
        "explicacion": "Correcto. FVF practica R4, aún no cubierta."
      },
      {
        "texto": "FFV",
        "correcta": false,
        "explicacion": "Incorrecto. FFV practica R5, ya cubierta por los casos ejecutados."
      }
    ]
  },
  {
    "id": "ctfl-e08-q24",
    "enunciado": "Sistema de tickets. Estados: Abierta, EnCurso, Cerrada. Estado inicial: Abierta; cada caso nuevo comienza en él. Transiciones válidas (origen — evento → destino): Abierta — asignar → EnCurso; EnCurso — cerrar → Cerrada; Abierta — cerrar → Cerrada. No existen otras transiciones válidas. Caso ejecutado: asignar, cerrar. ¿Qué nuevo caso de prueba válido aumenta la cobertura de transiciones válidas?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.2.4, pp. 49–50; FL-4.2.4 (K3).",
    "origen": "autorada",
    "nota": "Contar transiciones válidas únicas, no eventos repetidos. Total en el modelo: 3.",
    "opciones": [
      {
        "texto": "asignar, cerrar",
        "correcta": false,
        "explicacion": "Incorrecto. La secuencia practica 2 transiciones válidas distintas y añade 0 no cubiertas antes."
      },
      {
        "texto": "cerrar",
        "correcta": true,
        "explicacion": "Correcto. La secuencia practica 1 transiciones válidas distintas y añade 1 no cubiertas antes."
      },
      {
        "texto": "asignar",
        "correcta": false,
        "explicacion": "Incorrecto. La secuencia practica 1 transiciones válidas distintas y añade 0 no cubiertas antes."
      },
      {
        "texto": "cerrar, asignar",
        "correcta": false,
        "explicacion": "Incorrecto. El evento asignar no está permitido desde Cerrada. La secuencia no es válida."
      }
    ]
  },
  {
    "id": "ctfl-e08-q25",
    "enunciado": "Si se elimina un caso de una suite que tenía 100 % de cobertura de sentencia, ¿qué puede afirmarse?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.1, p. 51; FL-4.3.1 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "La cobertura restante siempre sigue al 100 %",
        "correcta": false,
        "explicacion": "Incorrecto. Es posible perder cobertura exclusiva del caso eliminado."
      },
      {
        "texto": "La cobertura restante será exactamente 50 %",
        "correcta": false,
        "explicacion": "Incorrecto. No hay datos para calcular esa cifra."
      },
      {
        "texto": "La cobertura restante será siempre cero",
        "correcta": false,
        "explicacion": "Incorrecto. Otros casos pueden seguir cubriendo sentencias."
      },
      {
        "texto": "La cobertura restante puede disminuir si el caso eliminado era el único que practicaba alguna sentencia",
        "correcta": true,
        "explicacion": "Correcto. La cobertura se calcula sobre las sentencias distintas practicadas por los casos restantes."
      }
    ],
    "nota": "La cobertura se calcula sobre las sentencias distintas practicadas por los casos restantes."
  },
  {
    "id": "ctfl-e08-q26",
    "enunciado": "¿Qué puede utilizar un probador para documentar los pasos y descubrimientos durante una sesión exploratoria?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.4.2, pp. 53–54; FL-4.4.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Únicamente un informe presupuestario",
        "correcta": false,
        "explicacion": "Incorrecto. No describe los pasos y hallazgos de la sesión."
      },
      {
        "texto": "Una hoja de sesión de prueba",
        "correcta": true,
        "explicacion": "Correcto. Las hojas de sesión permiten registrar pasos seguidos y descubrimientos."
      },
      {
        "texto": "Sólo un registro de cobertura de rama obligatorio",
        "correcta": false,
        "explicacion": "Incorrecto. La cobertura estructural no es un requisito universal de esta actividad."
      },
      {
        "texto": "Nada, porque la exploración prohíbe documentar",
        "correcta": false,
        "explicacion": "Incorrecto. Explorar no significa trabajar sin documentación."
      }
    ],
    "nota": "Las hojas de sesión permiten registrar pasos seguidos y descubrimientos."
  },
  {
    "id": "ctfl-e08-q27",
    "enunciado": "Un equipo dispone de una especificación incompleta, pero sí puede analizar la estructura del software. ¿Qué ventaja ofrece la prueba de caja blanca?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.3.3, pp. 51–52; FL-4.3.3 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Garantiza detectar todas las funcionalidades omitidas",
        "correcta": false,
        "explicacion": "Incorrecto. Las funcionalidades ausentes pueden escapar al análisis estructural."
      },
      {
        "texto": "Elimina la necesidad de usar otras técnicas",
        "correcta": false,
        "explicacion": "Incorrecto. Caja negra y otras técnicas siguen siendo complementarias."
      },
      {
        "texto": "Demuestra que el código carece de defectos",
        "correcta": false,
        "explicacion": "Incorrecto. La cobertura no demuestra ausencia de defectos."
      },
      {
        "texto": "Permite diseñar pruebas de la implementación y medir objetivamente su cobertura, incluso con una especificación deficiente",
        "correcta": true,
        "explicacion": "Correcto. El conocimiento de la implementación ayuda a detectar defectos y orientar pruebas adicionales."
      }
    ],
    "nota": "El conocimiento de la implementación ayuda a detectar defectos y orientar pruebas adicionales."
  },
  {
    "id": "ctfl-e08-q28",
    "enunciado": "En un taller de DGPA (ATDD) se acuerda esta historia: Como usuario quiero elegir la modalidad de recogida de un pedido. Criterios de aceptación: C1: modalidad tienda y tienda abierta → confirmar recogida; C2: modalidad tienda y tienda cerrada → informar indisponibilidad; C3: modalidad taquilla y taquilla disponible → confirmar recogida en taquilla. La suite contiene casos correctos para C1, C2. Antes de implementar, ¿qué caso de prueba nuevo cubre el criterio pendiente sin salirse del alcance ni duplicar los ya cubiertos?",
    "facetas": {
      "capitulo": "cap4",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §4.5.3, pp. 56–57; FL-4.5.3 (K3).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "modalidad taquilla y taquilla disponible → confirmar recogida en taquilla",
        "correcta": true,
        "explicacion": "Correcto. Cubre C3, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente."
      },
      {
        "texto": "modalidad taquilla y taquilla disponible → informar indisponibilidad",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado esperado no coincide con C3: confirmar recogida en taquilla."
      },
      {
        "texto": "modalidad tienda y tienda cerrada → informar indisponibilidad",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C2, ya cubierto."
      },
      {
        "texto": "modalidad tienda y tienda abierta → confirmar recogida",
        "correcta": false,
        "explicacion": "Incorrecto. Duplica el criterio C1, ya cubierto."
      }
    ],
    "nota": "Cubre C3, aún pendiente, con el resultado esperado acordado. La prueba puede ejecutarse manualmente o automatizarse posteriormente."
  },
  {
    "id": "ctfl-e08-q29",
    "enunciado": "¿Qué respuesta al riesgo implica tomar medidas para reducir la probabilidad o el impacto del riesgo?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.4, pp. 66–67; FL-5.2.4 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Aceptar el riesgo",
        "correcta": false,
        "explicacion": "No. Aceptar implica asumir el riesgo sin tomar medidas adicionales."
      },
      {
        "texto": "Transferir el riesgo",
        "correcta": false,
        "explicacion": "No. Transferir el riesgo a un tercero es otra respuesta; no equivale a mitigar su nivel mediante acciones de reducción."
      },
      {
        "texto": "Mitigar el riesgo",
        "correcta": true,
        "explicacion": "Correcto. Mitigar consiste en implementar acciones (como pruebas adicionales) que reduzcan la probabilidad o el impacto del riesgo."
      },
      {
        "texto": "Evitar el riesgo",
        "correcta": false,
        "explicacion": "No. Evitar implica eliminar la causa del riesgo, no solo reducirlo."
      }
    ]
  },
  {
    "id": "ctfl-e08-q30",
    "enunciado": "¿Cuál de las siguientes es una métrica de calidad de producto?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.1, p. 68; FL-5.3.1 (K1).",
    "origen": "autorada",
    "varianteDe": "cual-de-las-siguientes-es-una-metrica-de-calidad-de-producto",
    "opciones": [
      {
        "texto": "Porcentaje de casos de prueba ejecutados",
        "correcta": false,
        "explicacion": "No. Es una métrica de avance de la prueba."
      },
      {
        "texto": "Número de defectos encontrados",
        "correcta": false,
        "explicacion": "No. Contar defectos es una métrica de defectos/proceso."
      },
      {
        "texto": "Tiempo medio entre fallos (MTBF)",
        "correcta": true,
        "explicacion": "Correcto. El MTBF es una métrica de fiabilidad del producto; mide la calidad del sistema en funcionamiento."
      },
      {
        "texto": "Horas invertidas en pruebas",
        "correcta": false,
        "explicacion": "No. Las horas son una métrica de esfuerzo, no de calidad del producto."
      }
    ]
  },
  {
    "id": "ctfl-e08-q31",
    "enunciado": "Para una tarea de prueba, las estimaciones optimista (a), más probable (m) y pesimista (b) son 6, 12 y 18 horas-persona, respectivamente. ¿Cuál es la estimación ponderada de tres puntos en horas-persona?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.4, pp. 61–62; FL-5.1.4 (K3).",
    "origen": "autorada",
    "nota": "E = (a + 4m + b)/6 = (6 + 4 × 12 + 18)/6 = 12 horas-persona.",
    "opciones": [
      {
        "texto": "10",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 10 no corresponde al procedimiento indicado. E = (a + 4m + b)/6 = (6 + 4 × 12 + 18)/6 = 12 horas-persona."
      },
      {
        "texto": "14",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 14 no corresponde al procedimiento indicado. E = (a + 4m + b)/6 = (6 + 4 × 12 + 18)/6 = 12 horas-persona."
      },
      {
        "texto": "18",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 18 no corresponde al procedimiento indicado. E = (a + 4m + b)/6 = (6 + 4 × 12 + 18)/6 = 12 horas-persona."
      },
      {
        "texto": "12",
        "correcta": true,
        "explicacion": "Correcto. E = (a + 4m + b)/6 = (6 + 4 × 12 + 18)/6 = 12 horas-persona."
      }
    ]
  },
  {
    "id": "ctfl-e08-q32",
    "enunciado": "Se aplica priorización basada en cobertura adicional (mayor número de requisitos aún no cubiertos primero). Casos: A: cubre {1, 2, 3}, sin dependencias; B: cubre {1, 4, 5, 6}, sin dependencias; C: cubre {2, 3, 4}, sin dependencias; D: cubre {5, 7}, sin dependencias. Casos ya ejecutados: A. Todos los recursos están disponibles; sólo pueden ejecutarse casos pendientes cuyas dependencias ya se hayan ejecutado. ¿Qué caso debe ejecutarse a continuación?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.5, pp. 62–63; FL-5.1.5 (K3).",
    "origen": "autorada",
    "nota": "B tiene 3 requisitos adicionales; el máximo entre los casos disponibles es 3 (B).",
    "opciones": [
      {
        "texto": "A",
        "correcta": false,
        "explicacion": "Incorrecto. A ya se ejecutó y no está pendiente."
      },
      {
        "texto": "B",
        "correcta": true,
        "explicacion": "Correcto. B tiene 3 requisitos adicionales; el máximo entre los casos disponibles es 3 (B)."
      },
      {
        "texto": "C",
        "correcta": false,
        "explicacion": "Incorrecto. C tiene 1 requisitos adicionales; el máximo entre los casos disponibles es 3 (B)."
      },
      {
        "texto": "D",
        "correcta": false,
        "explicacion": "Incorrecto. D tiene 2 requisitos adicionales; el máximo entre los casos disponibles es 3 (B)."
      }
    ]
  },
  {
    "id": "ctfl-e08-q33",
    "enunciado": "¿Qué informe se genera periódicamente durante la ejecución de pruebas para comunicar el progreso real frente al plan?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.3.2, p. 69; FL-5.3.2 (K2).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Informe de compleción",
        "correcta": false,
        "explicacion": "No. El informe de compleción se elabora al finalizar las pruebas."
      },
      {
        "texto": "Informe de avance de la prueba",
        "correcta": true,
        "explicacion": "Correcto. El informe de avance se produce periódicamente y compara el progreso real con lo planificado, apoyado en métricas e indicadores."
      },
      {
        "texto": "Plan de prueba",
        "correcta": false,
        "explicacion": "No. El plan es el documento de planificación, no un informe de progreso."
      },
      {
        "texto": "Informe de defectos",
        "correcta": false,
        "explicacion": "No. El informe de defectos describe un defecto individual, no el progreso del plan."
      }
    ]
  },
  {
    "id": "ctfl-e08-q34",
    "enunciado": "En la versión 1.8 de un producto, una prueba de pago con tarjeta de prueba debería mostrar confirmación pero muestra «operación fallida». El informe ya tiene identificador, autor, fecha, entorno, pasos y resultado esperado. ¿Qué debe registrarse para completar la comparación del fallo?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K3"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.5.1, p. 72; FL-5.5.1 (K3).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "El esquema completo de todas las bases de datos",
        "correcta": false,
        "explicacion": "Incorrecto. No se necesita el esquema completo para la comparación descrita."
      },
      {
        "texto": "El resultado real observado («operación fallida») y la evidencia pertinente",
        "correcta": true,
        "explicacion": "Correcto. El resultado real y la evidencia permiten contrastar lo observado con lo esperado."
      },
      {
        "texto": "Eliminar los pasos para no repetir información",
        "correcta": false,
        "explicacion": "Incorrecto. Los pasos permiten reproducir el fallo."
      },
      {
        "texto": "Afirmar que todos los pagos del sistema fallan, sin haberlo comprobado",
        "correcta": false,
        "explicacion": "Incorrecto. No se debe generalizar más allá de lo observado."
      }
    ],
    "nota": "El resultado real y la evidencia permiten contrastar lo observado con lo esperado."
  },
  {
    "id": "ctfl-e08-q35",
    "enunciado": "En un análisis cuantitativo, el nivel de un riesgo de producto es de 900 euros y su probabilidad es del 30 %. ¿Cuál es el impacto económico estimado si se materializa, en euros?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.2.1, pp. 65–66; FL-5.2.1 (K1).",
    "origen": "autorada",
    "varianteDe": "cual-de-los-siguientes-es-un-ejemplo-de-riesgo-de-proyecto",
    "opciones": [
      {
        "texto": "270",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 270 no corresponde al procedimiento indicado. Impacto = nivel/probabilidad = 900/0,3 = 3000 euros."
      },
      {
        "texto": "900",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 900 no corresponde al procedimiento indicado. Impacto = nivel/probabilidad = 900/0,3 = 3000 euros."
      },
      {
        "texto": "30000",
        "correcta": false,
        "explicacion": "Incorrecto. El resultado 30000 no corresponde al procedimiento indicado. Impacto = nivel/probabilidad = 900/0,3 = 3000 euros."
      },
      {
        "texto": "3000",
        "correcta": true,
        "explicacion": "Correcto. Impacto = nivel/probabilidad = 900/0,3 = 3000 euros."
      }
    ],
    "nota": "Impacto = nivel/probabilidad = 900/0,3 = 3000 euros."
  },
  {
    "id": "ctfl-e08-q36",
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
        "texto": "Densidad de defectos (defectos por unidad de tamaño del producto)",
        "correcta": true,
        "explicacion": "Correcto. La densidad de defectos, el total de defectos encontrados y los defectos pendientes son métricas de defectos."
      },
      {
        "texto": "Tiempo de respuesta del sistema",
        "correcta": false,
        "explicacion": "No. Es una métrica de calidad de producto (rendimiento)."
      },
      {
        "texto": "Horas de prueba invertidas",
        "correcta": false,
        "explicacion": "No. Las horas son una métrica de esfuerzo, no de defectos."
      }
    ]
  },
  {
    "id": "ctfl-e08-q37",
    "enunciado": "¿En qué actividad de planificación se desglosan las historias seleccionadas para una única iteración en tareas de prueba y se estima el esfuerzo de esas tareas?",
    "facetas": {
      "capitulo": "cap5",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0, traducción ES V01.01 (21-04-2023), §5.1.2, pp. 60–61; FL-5.1.2 (K1).",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Planificación de la entrega exclusivamente",
        "correcta": false,
        "explicacion": "Incorrecto. La entrega mira hacia el lanzamiento y la lista de trabajo del producto."
      },
      {
        "texto": "Compleción de la prueba",
        "correcta": false,
        "explicacion": "Incorrecto. La compleción consolida información al finalizar una actividad."
      },
      {
        "texto": "Planificación de la iteración",
        "correcta": true,
        "explicacion": "Correcto. El syllabus atribuye el desglose de historias en tareas y estimación detallada a la planificación de la iteración."
      },
      {
        "texto": "Gestión de la configuración",
        "correcta": false,
        "explicacion": "Incorrecto. La gestión de configuración controla elementos y versiones."
      }
    ],
    "nota": "El syllabus atribuye el desglose de historias en tareas y estimación detallada a la planificación de la iteración."
  },
  {
    "id": "ctfl-e08-q38",
    "enunciado": "¿Qué tipo de herramienta es Postman en el contexto de las pruebas de software?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Herramienta de gestión de pruebas",
        "correcta": false,
        "explicacion": "No. Postman no gestiona casos ni defectos."
      },
      {
        "texto": "Herramienta de prueba de APIs (interfaces de programación)",
        "correcta": true,
        "explicacion": "Correcto. Postman se usa para desarrollar, probar y documentar APIs, permitiendo enviar peticiones y validar respuestas."
      },
      {
        "texto": "Herramienta de análisis estático",
        "correcta": false,
        "explicacion": "No. Postman ejecuta peticiones HTTP, no analiza código estáticamente."
      },
      {
        "texto": "Herramienta de gestión de proyectos",
        "correcta": false,
        "explicacion": "No. Postman es una herramienta de prueba de APIs, no de gestión de proyectos."
      }
    ]
  },
  {
    "id": "ctfl-e08-q39",
    "enunciado": "¿Cuál de los siguientes es un riesgo de automatizar las pruebas?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K1"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "opciones": [
      {
        "texto": "Reduce el tiempo de ejecución de pruebas repetitivas",
        "correcta": false,
        "explicacion": "No es un riesgo, es una ventaja de la automatización."
      },
      {
        "texto": "Expectativas poco realistas sobre lo que la automatización puede lograr",
        "correcta": true,
        "explicacion": "Correcto. Un riesgo típico es esperar que la automatización encuentre muchos defectos nuevos o que sustituya todo el esfuerzo de prueba manual; esas expectativas generan frustración."
      },
      {
        "texto": "Proporciona retroalimentación más rápida",
        "correcta": false,
        "explicacion": "No es un riesgo, es una ventaja de la automatización."
      },
      {
        "texto": "Aumenta la cobertura de pruebas",
        "correcta": false,
        "explicacion": "No es un riesgo, es una ventaja potencial."
      }
    ]
  },
  {
    "id": "ctfl-e08-q40",
    "enunciado": "Seleccionar DOS opciones. ¿Cuáles de las siguientes son herramientas de pruebas de rendimiento?",
    "facetas": {
      "capitulo": "cap6",
      "nivel": "K2"
    },
    "fuente": "Programa de estudio CTFL v4.0 (público)",
    "origen": "autorada",
    "seleccionar": 2,
    "opciones": [
      {
        "texto": "Apache JMeter",
        "correcta": true,
        "explicacion": "Correcto. JMeter genera carga masiva y mide tiempos de respuesta, throughput y utilización de recursos."
      },
      {
        "texto": "Selenium",
        "correcta": false,
        "explicacion": "No. Selenium automatiza pruebas de interfaz web; no mide rendimiento."
      },
      {
        "texto": "Gatling",
        "correcta": true,
        "explicacion": "Correcto. Gatling es una herramienta de pruebas de rendimiento basada en Scala, Akka y Netty."
      },
      {
        "texto": "Jira",
        "correcta": false,
        "explicacion": "No. Jira es una herramienta de gestión de proyectos y defectos."
      },
      {
        "texto": "Postman",
        "correcta": false,
        "explicacion": "No. Postman es una herramienta de prueba de APIs, no de rendimiento."
      }
    ]
  }
]);
})(typeof window !== 'undefined' ? window : globalThis);
