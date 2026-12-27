/* HANA · Proyectos
 * ----------------------------------------------------------------------------
 * Aquí viven los planes de tus proyectos. Para agregar uno nuevo, copia el
 * bloque de "maestria", cámbiale el id y llénalo. No necesitas compilar: basta
 * con subir este archivo y el número de CACHE en sw.js.
 *
 * OJO: el repositorio es público. Aquí va el PLAN (tareas, fechas, temas).
 * Montos, saldos o datos personales se capturan dentro de la app (se guardan
 * sólo en tu iPhone), no aquí.
 *
 * Tipos de tarea (campos):
 *   fecha:'AAAA-MM-DD'            -> aparece ese día exacto en Rutina diaria.
 *   antes:'AAAA-MM-DD' [desde]    -> sin día fijo: HANA la acomoda sola en un día
 *                                    entre semana con poca carga, antes del límite.
 *   cada:'lun'..'dom', desde, hasta -> se repite cada semana hasta que la cierres.
 *   espera:'texto'                -> depende de algo (ej. que salga la convocatoria).
 *                                    Desde Proyectos la mandas a "hoy" cuando pase.
 *   si:'texto'                    -> condicional: puedes marcarla "No aplica".
 *   estimado:true                 -> la fecha es aproximada.
 * Estudio: bloques por semana (desde lunes, hasta domingo); salen en el
 * "Estudio" del sábado y domingo. Lecturas: un libro a la vez por camino;
 * salen en "Leer".
 */
window.HANA_PROYECTOS = [
{
  id: 'maestria',
  nombre: 'Maestría en IA · TESJo',
  emoji: '🎓',
  color: '#7c3aed',
  meta: 'Entrar a la Maestría en IA en línea del TES Jocotitlán (clases desde ago-2027)',
  fuente: 'https://claude.ai/artifact/QfDUn9fUr4nkqB9cUxm8zZ',
  enlaces: [
    {t: 'Plan de admisión (doc)', u: 'https://claude.ai/artifact/QfDUn9fUr4nkqB9cUxm8zZ'},
    {t: 'Correo: maestria.ia@jocotitlan.tecnm.mx', u: 'mailto:maestria.ia@jocotitlan.tecnm.mx'},
    {t: 'Correo: maestria.ia@tesjo.edu.mx', u: 'mailto:maestria.ia@tesjo.edu.mx'},
    {t: 'Teléfono TESJo: 712 123 1313', u: 'tel:7121231313'}
  ],
  hitos: [
    {f: '2027-01-04', t: 'Arranca la guía de estudio (semana 1)'},
    {f: '2027-03-01', t: 'Sale la convocatoria 2027', estimado: true},
    {f: '2027-03-31', t: 'Meta: ya preinscrito'},
    {f: '2027-05-07', t: 'Empieza el propedéutico (3 módulos)', estimado: true},
    {f: '2027-07-09', t: 'Termina el propedéutico', estimado: true},
    {f: '2027-07-17', t: 'Examen de admisión, 8:00 a 13:00', estimado: true},
    {f: '2027-07-30', t: 'Resultados por correo', estimado: true},
    {f: '2027-08-05', t: 'Inscripción (5 a 7 ago)', estimado: true},
    {f: '2027-08-16', t: 'Inicio de clases en línea', estimado: true}
  ],
  tareas: [
    {id: 'm-libro1', t: 'Conseguir "Pensar rápido, pensar despacio"', nota: 'Lo empiezas el 1-ene (lectura de antes de dormir).', antes: '2026-12-31'},
    {id: 'm-repo', fecha: '2027-01-04', t: 'Crear tu repositorio de portafolio en GitHub', nota: 'Ahí subes cada reto de la guía al terminarlo.'},
    {id: 'm-notatesis', fecha: '2027-01-04', t: 'Crear tu nota de ideas de tesis', nota: 'Apunta ideas mientras estudias y lees.'},
    {id: 'm-correo1', fecha: '2027-01-11', t: 'Enviar correo 1 pidiendo informes', nota: 'A los dos correos de la maestría. Pregunta: fechas de la convocatoria ago-2027; colegiatura y costo total; temario del propedéutico y del examen y calificación mínima; si hay clases en vivo; si el examen de grado es en línea; qué profesores asesoran tesis en modelos de aprendizaje y ciencia de datos.'},
    {id: 'm-correo2', fecha: '2027-01-18', t: 'Correo 2 de seguimiento', si: 'Sólo si no contestaron el primero'},
    {id: 'm-correo3', fecha: '2027-01-25', t: 'Correo 3 y llamar al 712 123 1313', si: 'Sólo si siguen sin contestar'},
    {id: 'm-cartarec', fecha: '2027-02-01', t: 'Pedir carta de recomendación', nota: 'A un exprofesor o a tu jefe, dirigida a la Coordinación del Programa.'},
    {id: 'm-motivos', fecha: '2027-02-15', t: 'Borrador de la carta de exposición de motivos', nota: 'Dirigida al comité académico.'},
    {id: 'm-doc-acta', t: 'Escanear acta de nacimiento en PDF', desde: '2027-02-01', antes: '2027-02-28'},
    {id: 'm-doc-curp', t: 'Descargar tu CURP actualizada en PDF', desde: '2027-02-01', antes: '2027-02-28'},
    {id: 'm-doc-cert', t: 'Escanear certificado de licenciatura (con promedio)', desde: '2027-02-01', antes: '2027-02-28'},
    {id: 'm-doc-titulo', t: 'Escanear título de licenciatura', desde: '2027-02-01', antes: '2027-02-28'},
    {id: 'm-doc-cv', t: 'Actualizar tu currículum en PDF', desde: '2027-02-01', antes: '2027-02-28'},
    {id: 'm-doc-ingles', t: 'Revisar que tu constancia B1 siga vigente y escanearla', desde: '2027-02-01', antes: '2027-02-28'},
    {id: 'm-cartarec2', t: 'Recibir y escanear la carta de recomendación', desde: '2027-02-15', antes: '2027-02-28'},
    {id: 'm-motivos2', t: 'Versión final de la carta de motivos en PDF', desde: '2027-02-16', antes: '2027-02-28'},
    {id: 'm-conv', cada: 'lun', desde: '2027-02-15', hasta: '2027-04-30', t: 'Revisar si ya salió la convocatoria 2027', nota: 'Página de admisión del Campus Virtual TESJo. Cuando salga, ciérrala en Proyectos ("Ya salió").'},
    {id: 'm-solicitud', espera: 'Cuando salga la convocatoria', t: 'Descargar y llenar la solicitud de admisión del TESJo'},
    {id: 'm-preinsc', espera: 'Cuando salga la convocatoria', antes: '2027-03-31', t: 'Preinscribirte en Campus Virtual (en la primera semana)'},
    {id: 'm-valida', espera: 'Después de preinscribirte', t: 'Revisar el correo: validación de documentos (hasta 3 días hábiles)'},
    {id: 'm-pago', espera: 'Cuando llegue el Formato Único de Pago', t: 'Pagar $1,560 y subir el comprobante el mismo día'},
    {id: 'm-investig', t: 'Seguir a 5 investigadores mexicanos de IA', desde: '2027-03-01', antes: '2027-03-31'},
    {id: 'm-sim1', fecha: '2027-05-01', t: 'Simulacro completo de 5 horas (8:00 a 13:00)'},
    {id: 'm-sim2', fecha: '2027-06-05', t: 'Simulacro a mitad del propedéutico'},
    {id: 'm-smia', t: 'Elegir un congreso de la Sociedad Mexicana de IA (aunque sea en línea)', desde: '2027-06-01', antes: '2027-06-30'},
    {id: 'm-sim3', fecha: '2027-07-03', t: 'Simulacro final del propedéutico'},
    {id: 'm-descanso', fecha: '2027-07-16', t: 'Repaso ligero y dormir temprano: mañana es el examen'},
    {id: 'm-examen', fecha: '2027-07-17', t: 'Examen de admisión, 8:00 a 13:00', estimado: true},
    {id: 'm-result', fecha: '2027-07-30', t: 'Revisar tu correo: resultados', estimado: true},
    {id: 'm-inscr', fecha: '2027-08-05', t: 'Inscripción: seguir el instructivo del correo', estimado: true},
    {id: 'm-tesis3', t: 'Elegir tus 3 ideas de tesis y sus posibles asesores', desde: '2027-08-01', antes: '2027-08-15'}
  ],
  estudio: [
    {desde: '2027-01-04', hasta: '2027-01-10', t: 'Semana 1 · Python', temas: 'Tipos de datos, operadores, if/elif/else, for y while; arquitectura Von Neumann y binario', listo: 'Resuelves 10 ejercicios de control de flujo sin consultar'},
    {desde: '2027-01-11', hasta: '2027-01-17', t: 'Semana 2 · Python', temas: 'Funciones, paso de argumentos, ámbitos y recursión', listo: 'Factorial, Fibonacci y búsqueda binaria recursivos'},
    {desde: '2027-01-18', hasta: '2027-01-24', t: 'Semana 3 · Python', temas: 'Clases, herencia, polimorfismo, excepciones y archivos', listo: 'Modelas un sistema pequeño con 3 clases'},
    {desde: '2027-01-25', hasta: '2027-01-31', t: 'Semana 4 · Python', temas: 'NumPy, Pandas y Matplotlib básicos', listo: 'Cargas un dataset, lo limpias y lo graficas', reto: 'Simular 10,000 lanzamientos de dados con NumPy y ver cómo se estabiliza el promedio'},
    {desde: '2027-02-01', hasta: '2027-02-07', t: 'Semana 5 · Estructuras de datos', temas: 'Complejidad (Big-O); listas enlazadas simples, dobles y circulares', listo: 'Implementas una lista doble desde cero'},
    {desde: '2027-02-08', hasta: '2027-02-14', t: 'Semana 6 · Estructuras de datos', temas: 'Pilas, colas, colas de prioridad y sus usos', listo: 'Validas paréntesis y simulas una fila con tus clases'},
    {desde: '2027-02-15', hasta: '2027-02-21', t: 'Semana 7 · Estructuras de datos', temas: 'Árboles binarios, de búsqueda y recorridos', listo: 'Insertas, buscas, borras y recorres en los 3 órdenes'},
    {desde: '2027-02-22', hasta: '2027-02-28', t: 'Semana 8 · Estructuras de datos', temas: 'Heaps, tablas hash y árboles balanceados (AVL)', listo: 'Explicas cuándo usar cada estructura y su costo', medio: true},
    {desde: '2027-03-01', hasta: '2027-03-07', t: 'Semana 9 · Grafos', temas: 'Representación, BFS, DFS y Dijkstra', listo: 'Ruta más corta en un grafo propio', reto: 'Dibujar una cadena de Markov como grafo con probabilidades en las aristas'},
    {desde: '2027-03-08', hasta: '2027-03-14', t: 'Semana 10 · Intro a la IA', temas: 'Qué es la IA, historia, agentes y tipos de entorno', listo: 'Clasificas 5 problemas por tipo de agente y entorno', libro: 'Russell y Norvig (consulta)'},
    {desde: '2027-03-15', hasta: '2027-03-21', t: 'Semana 11 · Intro a la IA', temas: 'Búsqueda no informada e informada (A*, heurísticas) y minimax', listo: 'Programas A* en una cuadrícula', libro: 'Russell y Norvig (consulta)'},
    {desde: '2027-03-22', hasta: '2027-03-28', t: 'Semana 12 · Intro a la IA', temas: 'Lógica proposicional y difusa, representación del conocimiento, sistemas expertos', listo: 'Armas un sistema difuso sencillo', medio: true, libro: 'Russell y Norvig (consulta)'},
    {desde: '2027-03-29', hasta: '2027-04-04', t: 'Semana 13 · Intro a la IA', temas: 'Supervisado y no supervisado: regresión, k-NN, árboles, k-means, métricas; ética de la IA', listo: 'Entrenas y evalúas 2 modelos con scikit-learn', reto: 'Entender por qué el descenso de gradiente estocástico usa muestras al azar'},
    {desde: '2027-04-05', hasta: '2027-04-11', t: 'Semana 14 · Matemáticas', temas: 'Álgebra lineal: vectores, matrices, producto, transformaciones y sistemas', listo: 'Operaciones a mano y con NumPy'},
    {desde: '2027-04-12', hasta: '2027-04-18', t: 'Semana 15 · Matemáticas', temas: 'Probabilidad: reglas, Bayes, variables aleatorias y distribuciones', listo: '10 problemas de probabilidad condicional'},
    {desde: '2027-04-19', hasta: '2027-04-25', t: 'Semana 16 · Matemáticas', temas: 'Estadística descriptiva: tendencia central, dispersión y correlación', listo: 'Describes un dataset con sus estadísticos', reto: 'Arranque formal: caminata aleatoria, simulada en Python y analizada a mano'},
    {desde: '2027-04-26', hasta: '2027-05-02', t: 'Semana 17 · Cierre', temas: 'Simulacro de 5 horas y repaso de tus puntos débiles', listo: 'Sabes qué repasar en el propedéutico'},
    {desde: '2027-05-03', hasta: '2027-07-11', t: 'Propedéutico', temas: 'Acreditar los 3 módulos: Intro a la IA, Estructuras de datos dinámicas y Programación en alto nivel', listo: 'Entregas al día', reto: 'Un reto por semana de cadenas de Markov: matriz de transición, n pasos, distribución estacionaria, PageRank y generador de texto'},
    {desde: '2027-07-12', hasta: '2027-07-18', t: 'Semana del examen', temas: 'Repaso ligero, sin temas nuevos. Examen el sábado', listo: 'Llegas descansado'},
    {desde: '2027-07-19', hasta: '2027-07-25', t: 'Antes de entrar 1 · Cálculo', temas: 'Derivadas, parciales, gradiente y regla de la cadena', listo: 'Gradiente de una función de error a mano', reto: 'Proceso de Poisson y procesos de decisión de Markov'},
    {desde: '2027-07-26', hasta: '2027-08-01', t: 'Antes de entrar 2 · Redes neuronales', temas: 'Perceptrón y retropropagación con NumPy; luego lo básico de PyTorch', listo: 'La misma red en NumPy y en PyTorch'},
    {desde: '2027-08-02', hasta: '2027-08-08', t: 'Antes de entrar 3 · Artículos', temas: 'Cómo leer un paper; leer dos, entre ellos Attention Is All You Need', listo: 'Resumes cada uno en media página'},
    {desde: '2027-08-09', hasta: '2027-08-15', t: 'Antes de entrar 4 · Herramientas', temas: 'LaTeX en Overleaf y tu entorno (Python, Jupyter, Git y GPU en la nube)', listo: 'Plantilla de tesis con un capítulo de prueba'},
    {desde: '2027-08-16', hasta: '2027-12-31', t: 'Primer semestre', temas: 'Materias de la maestría + Dive into Deep Learning como apoyo', listo: 'Vas al día con tus materias', reto: 'Cadenas de Markov ocultas'}
  ],
  lecturas: [
    {id: 'l-kahneman', camino: 'Mente', t: 'Pensar rápido, pensar despacio', autor: 'Daniel Kahneman', desde: '2027-01-01', meta: '2027-02-28'},
    {id: 'l-pearl', camino: 'Mente', t: 'El libro del porqué', autor: 'Judea Pearl', desde: '2027-03-01', meta: '2027-04-30'},
    {id: 'l-hawkins', camino: 'Mente', t: 'Mil cerebros', autor: 'Jeff Hawkins', desde: '2027-05-01', meta: '2027-06-30'},
    {id: 'l-sapolsky', camino: 'Mente', t: 'Compórtate', autor: 'Robert Sapolsky', desde: '2027-07-01', meta: '2027-09-30'},
    {id: 'l-geb', camino: 'Mente', t: 'Gödel, Escher, Bach', autor: 'Douglas Hofstadter', desde: '2027-10-01', meta: '2027-12-31'},
    {id: 'l-blitz', camino: 'Matemáticas', t: 'Introduction to Probability (cap. 1 a 7)', autor: 'Blitzstein y Hwang', desde: '2027-04-01', meta: '2027-06-30'},
    {id: 'l-ross', camino: 'Matemáticas', t: 'Introduction to Probability Models (Markov y Poisson)', autor: 'Sheldon Ross', desde: '2027-07-01', meta: '2027-09-30'},
    {id: 'l-mml', camino: 'Matemáticas', t: 'Mathematics for Machine Learning', autor: 'Deisenroth, Faisal y Ong', desde: '2027-10-01', meta: '2027-12-31'},
    {id: 'l-aima', camino: 'IA (consulta)', t: 'Inteligencia artificial: un enfoque moderno', autor: 'Russell y Norvig', desde: '2027-03-01', meta: '2027-04-04'},
    {id: 'l-d2l', camino: 'IA (consulta)', t: 'Dive into Deep Learning', autor: 'Zhang y otros', desde: '2027-08-01', meta: '2027-12-31'},
    {id: 'l-sutton', camino: 'IA (consulta)', t: 'Reinforcement Learning: An Introduction (opcional)', autor: 'Sutton y Barto', desde: '2027-10-01', meta: '2027-12-31'}
  ]
},
{
  id: 'negocio',
  nombre: 'Negocio y finanzas',
  emoji: '💼',
  color: '#0f766e',
  meta: 'Aprender contabilidad, finanzas e impuestos, y definir y lanzar mi negocio',
  enlaces: [],
  hitos: [
    {f: '2026-12-27', t: 'Arranque: elegir el negocio'},
    {f: '2027-01-31', t: 'Negocio definido y números hechos'},
    {f: '2027-02-28', t: 'Plan de lanzamiento y plan de trabajo listos'}
  ],
  // bloque 'act' = domingo 9:00 a 10:00 · bloque 'curso' = domingo 10:00 a 12:00
  tareas: [
    {id: 'n-a01', bloque: 'act', fecha: '2026-12-27', t: 'Elegir mi negocio', nota: 'De tus 5 ideas: Landa.inc (desarrollo), Pie Feliz (tenis y ropa por pedido), Farmacia, Aniland (agencia de viajes) o Agencia Financiera Landa.'},
    {id: 'n-c01', bloque: 'curso', fecha: '2026-12-27', t: 'Coursera · Contabilidad para no contadores, módulos 1 y 2'},
    {id: 'n-a02', bloque: 'act', fecha: '2027-01-03', t: '¿Quién es mi cliente? ¿Qué problema resuelvo? ¿Qué vendo exactamente? ¿Por qué alguien me compraría a mí?', nota: 'Escribe tus respuestas en las notas 📝 de esta tarea.'},
    {id: 'n-c02', bloque: 'curso', fecha: '2027-01-03', t: 'Coursera · Contabilidad para no contadores, módulos 3, 4 y 5'},
    {id: 'n-a03', bloque: 'act', fecha: '2027-01-10', t: '¿Quiénes son mis competidores? ¿Cómo consigo mis primeros 10 clientes? ¿Cuánto cobraré? ¿Gastos fijos?'},
    {id: 'n-c03', bloque: 'curso', fecha: '2027-01-10', t: 'Coursera · Contabilidad para no contadores, módulos 6 a 9'},
    {id: 'n-a04', bloque: 'act', fecha: '2027-01-17', t: '¿Cuánto tiempo voy a invertir? ¿Cuántas personas necesito? ¿Qué necesito legalmente para operar? ¿Quiero hacer esto por 30 años?'},
    {id: 'n-c04', bloque: 'curso', fecha: '2027-01-17', t: 'Platzi · Curso para comenzar tu camino emprendedor'},
    {id: 'n-a05', bloque: 'act', fecha: '2027-01-24', t: 'Números: inversión y precios de productos, proveedores y precios, precios de venta'},
    {id: 'n-c05', bloque: 'curso', fecha: '2027-01-24', t: 'Platzi · Curso de contabilidad con Siigo'},
    {id: 'n-a06', bloque: 'act', fecha: '2027-01-31', t: 'Números: costos, margen de utilidad y punto de equilibrio'},
    {id: 'n-c06', bloque: 'curso', fecha: '2027-01-31', t: 'Platzi · Curso de educación financiera y finanzas'},
    {id: 'n-a07', bloque: 'act', fecha: '2027-02-07', t: '¿Cómo va a funcionar el negocio? Procesos del negocio y requerimientos de software'},
    {id: 'n-c07', bloque: 'curso', fecha: '2027-02-07', t: 'Platzi · Curso de impuestos para el SAT'},
    {id: 'n-a08', bloque: 'act', fecha: '2027-02-14', t: 'Documentar todo el negocio en la Mac (no en papel)'},
    {id: 'n-c08', bloque: 'curso', fecha: '2027-02-14', t: 'GBM · Curso de trading'},
    {id: 'n-a09', bloque: 'act', fecha: '2027-02-21', t: 'Plan de lanzamiento: ¿qué necesito para comenzar a vender?'},
    {id: 'n-c09', bloque: 'curso', fecha: '2027-02-21', t: 'Ponerte al día con los cursos pendientes', si: 'Sólo si te quedó algún curso pendiente'},
    {id: 'n-a10', bloque: 'act', fecha: '2027-02-28', t: 'APLICATIVO: plan de trabajo', nota: 'En tu libreta (25-oct) venía después del plan de lanzamiento; lo más probable es que sea el aplicativo del negocio, ligado a "procesos y requerimientos de software" (11-oct). Defínelo aquí.'},
    {id: 'n-c10', bloque: 'curso', fecha: '2027-02-28', t: 'Ponerte al día con los cursos pendientes', si: 'Sólo si te quedó algún curso pendiente'},
    {id: 'n-a11', bloque: 'act', fecha: '2027-03-07', t: 'Decidir si hago el módulo de Finanzas en HANA', nota: 'Con lo que aprendiste en los cursos y lo que llevas registrado en tu hoja de inversiones: ¿la hoja ya se te queda corta? ¿Qué quieres medir (rendimiento, meta de la casa, ingresos del negocio)?'}
  ],
  estudio: [],
  lecturas: []
}
];
