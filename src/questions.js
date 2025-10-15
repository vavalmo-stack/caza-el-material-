const questions = [
  {
    "objective": "Diseñar una actividad para introducir un tema nuevo en secundaria",
    "options": [
      {
        "title": "Libro de texto actualizado con licencia educativa",
        "meta": "Fuente fiable, ejercicios",
        "emoji": "📗",
        "id": "a"
      },
      {
        "title": "Página web con contenido sin autoría",
        "meta": "Licencia desconocida",
        "emoji": "🌐",
        "id": "b"
      },
      {
        "title": "Fichas escaneadas de una editorial sin permiso",
        "meta": "Infringe derechos",
        "emoji": "📄",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "El libro actualizado con licencia educativa ofrece contenidos verificados y permisos para uso escolar."
  },
  {
    "objective": "Preparar material de refuerzo para estudiantes con dificultades",
    "options": [
      {
        "title": "Cuaderno de ejercicios propio del docente",
        "meta": "Adaptado a necesidades",
        "emoji": "📝",
        "id": "a"
      },
      {
        "title": "Capítulos de libro reciente escaneados",
        "meta": "Sin permiso",
        "emoji": "📘",
        "id": "b"
      },
      {
        "title": "Fichas comerciales compradas sin licencia educativa",
        "meta": "Uso restringido",
        "emoji": "📦",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "Crear materiales propios permite adaptarlos y evita problemas de copyright."
  },
  {
    "objective": "Realizar una exposición sobre patrimonio local",
    "options": [
      {
        "title": "Folleto municipal con permiso educativo",
        "meta": "Permiso para uso escolar",
        "emoji": "🏛️",
        "id": "a"
      },
      {
        "title": "Fotos encontradas en internet sin licencia",
        "meta": "Riesgo legal",
        "emoji": "📸",
        "id": "b"
      },
      {
        "title": "Artículo de prensa con paywall",
        "meta": "Acceso restringido",
        "emoji": "📰",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "Materiales oficiales suelen conceder permisos para usos educativos bajo condiciones claras."
  },
  {
    "objective": "Diseñar actividades para aprendizaje visual (imágenes)",
    "options": [
      {
        "title": "Imágenes con licencia CC-BY",
        "meta": "Permiten reutilizar con atribución",
        "emoji": "🖼️",
        "id": "a"
      },
      {
        "title": "Imágenes protegidas sin permiso",
        "meta": "No reutilizables",
        "emoji": "📷",
        "id": "b"
      },
      {
        "title": "Capturas de pantalla de sitios con copyright",
        "meta": "Restringido",
        "emoji": "🖥️",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "CC-BY permite reutilizar y adaptar siempre que se atribuya al autor."
  },
  {
    "objective": "Crear material para evaluación sumativa",
    "options": [
      {
        "title": "Batería de preguntas propia",
        "meta": "Control y adaptación",
        "emoji": "✍️",
        "id": "a"
      },
      {
        "title": "Exámenes publicados sin permiso",
        "meta": "Derechos reservados",
        "emoji": "📕",
        "id": "b"
      },
      {
        "title": "Banco de preguntas de pago sin licencia",
        "meta": "Uso limitado",
        "emoji": "💳",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "Elaborar tus propias pruebas garantiza validez y evita infracciones."
  },
  {
    "objective": "Material para fomentar lectura autónoma",
    "options": [
      {
        "title": "Colección de lecturas en dominio público",
        "meta": "Libre uso",
        "emoji": "📚",
        "id": "a"
      },
      {
        "title": "Fragmentos de novelas recientes",
        "meta": "Copyright",
        "emoji": "📕",
        "id": "b"
      },
      {
        "title": "Copias distribuidas por alumnos",
        "meta": "Licencia desconocida",
        "emoji": "🗒️",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "Obras en dominio público pueden usarse libremente y distribuirse."
  },
  {
    "objective": "Material para aula multilingüe",
    "options": [
      {
        "title": "Recursos con licencia abierta en varias lenguas",
        "meta": "Adaptable",
        "emoji": "🌍",
        "id": "a"
      },
      {
        "title": "Documentos sin traducción ni permiso",
        "meta": "Riesgo",
        "emoji": "📄",
        "id": "b"
      },
      {
        "title": "Material comercial sin versión multilingüe",
        "meta": "No ideal",
        "emoji": "🏷️",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "Licencias abiertas facilitan adaptación y traducción por el docente."
  },
  {
    "objective": "Crear póster para explicar un proceso",
    "options": [
      {
        "title": "Póster propio diseñado por docentes",
        "meta": "Creación propia",
        "emoji": "🎨",
        "id": "a"
      },
      {
        "title": "Póster comercial sin licencia",
        "meta": "No reutilizable",
        "emoji": "🖼️",
        "id": "b"
      },
      {
        "title": "Imagen recortada de internet sin permiso",
        "meta": "Infringe derechos",
        "emoji": "📸",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "Diseñar tu propio póster asegura permisos y customización pedagógica."
  },
  {
    "objective": "Material para trabajo por proyectos",
    "options": [
      {
        "title": "Guías CC-BY-SA",
        "meta": "Compatibles con compartir y adaptar",
        "emoji": "📘",
        "id": "a"
      },
      {
        "title": "Documentos escaneados de manuales",
        "meta": "Protegidos",
        "emoji": "📄",
        "id": "b"
      },
      {
        "title": "Recopilación de artículos sin licencia",
        "meta": "Evitar",
        "emoji": "🗞️",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "CC-BY-SA permite compartir adaptando si se mantiene la misma licencia."
  },
  {
    "objective": "Recurso para aprendizaje basado en investigación",
    "options": [
      {
        "title": "Dataset con licencia abierta y atribución",
        "meta": "Reutilizable",
        "emoji": "📊",
        "id": "a"
      },
      {
        "title": "Informes protegidos por copyright",
        "meta": "No reutilizables",
        "emoji": "📑",
        "id": "b"
      },
      {
        "title": "Material sin metadatos ni autor",
        "meta": "Evitar",
        "emoji": "❓",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "Datasets abiertos permiten reproducibilidad y reutilización en clase."
  },
  {
    "objective": "Seleccionar lectura para debate crítico",
    "options": [
      {
        "title": "Artículo de acceso abierto revisado por pares",
        "meta": "Fiable",
        "emoji": "📰",
        "id": "a"
      },
      {
        "title": "Entrada de blog sin autoría",
        "meta": "Poca fiabilidad",
        "emoji": "📝",
        "id": "b"
      },
      {
        "title": "Extracto de libro con copyright sin permiso",
        "meta": "No usar",
        "emoji": "📘",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "Artículos de acceso abierto garantizan veracidad y permiso de uso."
  },
  {
    "objective": "Material para taller de creación artística",
    "options": [
      {
        "title": "Banco de imágenes CC0",
        "meta": "Dominio público",
        "emoji": "🎭",
        "id": "a"
      },
      {
        "title": "Imágenes con watermark",
        "meta": "No usar",
        "emoji": "🚫",
        "id": "b"
      },
      {
        "title": "Adquisición de una licencia comercial sin permiso pedagógico",
        "meta": "Coste",
        "emoji": "💳",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "CC0 permite uso sin atribución, ideal para crear materiales artísticos."
  },
  {
    "objective": "Preparar manual de seguridad y PRL",
    "options": [
      {
        "title": "Documento oficial del centro con permisos",
        "meta": "Apto",
        "emoji": "🏥",
        "id": "a"
      },
      {
        "title": "Ficha técnica comercial sin autorización",
        "meta": "Restringida",
        "emoji": "⚠️",
        "id": "b"
      },
      {
        "title": "Guía encontrada en foros sin autor",
        "meta": "No fiable",
        "emoji": "❓",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "Documentos oficiales son recomendables por su validez y permisos."
  },
  {
    "objective": "Material para alfabetización digital",
    "options": [
      {
        "title": "Tutorial open-source con licencia libre",
        "meta": "Reutilizable",
        "emoji": "💻",
        "id": "a"
      },
      {
        "title": "Capturas de software con EULA restrictiva",
        "meta": "Restringido",
        "emoji": "📸",
        "id": "b"
      },
      {
        "title": "PDF sin autor ni licencia",
        "meta": "Evitar",
        "emoji": "📄",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "Tutoriales con licencia libre facilitan su distribución y adaptación."
  },
  {
    "objective": "Diseñar folletos para padres",
    "options": [
      {
        "title": "Folleto creado por centro",
        "meta": "Creación propia",
        "emoji": "📣",
        "id": "a"
      },
      {
        "title": "Contenido tomado de redes sin permiso",
        "meta": "Riesgo legal",
        "emoji": "🌐",
        "id": "b"
      },
      {
        "title": "Material publicitario reutilizado",
        "meta": "No apropiado",
        "emoji": "📢",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "Crear material propio evita problemas y permite personalizar el mensaje."
  },
  {
    "objective": "Material para formación en temas sensibles",
    "options": [
      {
        "title": "Guía validada por expertos y con permisos",
        "meta": "Apropiado",
        "emoji": "⚖️",
        "id": "a"
      },
      {
        "title": "Contenido no verificado de internet",
        "meta": "Peligroso",
        "emoji": "🚫",
        "id": "b"
      },
      {
        "title": "Documento con derechos restringidos",
        "meta": "No usar",
        "emoji": "🔒",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "Validar fuente y permisos es crítico en contenidos sensibles."
  },
  {
    "objective": "Crear recurso para educación inclusiva",
    "options": [
      {
        "title": "Material adaptado y con licencia abierta",
        "meta": "Reutilizable",
        "emoji": "♿",
        "id": "a"
      },
      {
        "title": "Documentos en PDF sin etiquetado",
        "meta": "No accesible",
        "emoji": "📄",
        "id": "b"
      },
      {
        "title": "Recortes de material sin permiso",
        "meta": "Evitar",
        "emoji": "✂️",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "La accesibilidad y licencia abierta aseguran uso inclusivo."
  },
  {
    "objective": "Material para sesiones de evaluación entre pares",
    "options": [
      {
        "title": "Rubricas propias y compartibles",
        "meta": "Creación docente",
        "emoji": "🧾",
        "id": "a"
      },
      {
        "title": "Pruebas de banco comercial sin permiso",
        "meta": "Restringido",
        "emoji": "📚",
        "id": "b"
      },
      {
        "title": "Copias de exámenes publicados",
        "meta": "No usar",
        "emoji": "📕",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "Diseñar rúbricas propias facilita evaluación formativa y su reutilización."
  },
  {
    "objective": "Preparar dossier informativo para prácticas",
    "options": [
      {
        "title": "Dossier con recursos CC-BY",
        "meta": "Permite adaptación",
        "emoji": "📁",
        "id": "a"
      },
      {
        "title": "Documentos con derechos editoriales",
        "meta": "Restringidos",
        "emoji": "📘",
        "id": "b"
      },
      {
        "title": "Material capturado de redes sin crédito",
        "meta": "Evitar",
        "emoji": "📱",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "CC-BY permite adaptar los recursos ofreciendo atribución al autor original."
  },
  {
    "objective": "Crear actividad de gamificación impresa",
    "options": [
      {
        "title": "Tarjetas imprimibles con licencia abierta",
        "meta": "Adaptables",
        "emoji": "🎴",
        "id": "a"
      },
      {
        "title": "Material protegido por editorial sin permiso",
        "meta": "No usar",
        "emoji": "📕",
        "id": "b"
      },
      {
        "title": "Imágenes con marcas registradas",
        "meta": "Problemas legales",
        "emoji": "®️",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "Licencias abiertas permiten imprimir y adaptar materiales lúdicos."
  },
  {
    "objective": "Material de comunicación pública del centro",
    "options": [
      {
        "title": "Textos propios revisados por dirección",
        "meta": "Creación institucional",
        "emoji": "🏫",
        "id": "a"
      },
      {
        "title": "Copias de publicaciones ajenas sin permiso",
        "meta": "Inapropiado",
        "emoji": "📄",
        "id": "b"
      },
      {
        "title": "Reutilización de material promocional sin licencia",
        "meta": "Evitar",
        "emoji": "📣",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "La comunicación institucional debe usar contenidos propios o con permisos."
  },
  {
    "objective": "Recopilar recursos para una asignatura nueva",
    "options": [
      {
        "title": "Lista de recursos abiertos y citados",
        "meta": "Legal y útil",
        "emoji": "📚",
        "id": "a"
      },
      {
        "title": "Compilación de PDFs sin licencia",
        "meta": "Problema legal",
        "emoji": "📄",
        "id": "b"
      },
      {
        "title": "Materiales sin metadatos ni autor",
        "meta": "No recomendable",
        "emoji": "❓",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "Crear una curación de recursos abiertos facilita su uso y reutilización."
  },
  {
    "objective": "Diseñar manual práctico para formación profesional",
    "options": [
      {
        "title": "Manual con licencia educativa y pruebas",
        "meta": "Apto para formación",
        "emoji": "🔧",
        "id": "a"
      },
      {
        "title": "Manual comercial sin sublicencia",
        "meta": "Restringido",
        "emoji": "📘",
        "id": "b"
      },
      {
        "title": "Documento online sin autor",
        "meta": "Evitar",
        "emoji": "🌐",
        "id": "c"
      }
    ],
    "correct": "a",
    "explanation": "Los manuales con licencia educativa suelen permitir su uso en formación profesional."
  }
];
export default questions;
