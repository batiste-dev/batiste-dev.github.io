/* =========================================================
   Proyectos generados con IA · datos + render con filtros
   Para añadir uno: copia un objeto de P. fr/de usan el texto en inglés.
   ========================================================= */
(() => {
  const P = [
    // ---- Apps
    { cat: 'apps', st: 'active', name: 'Veta', tags: ['Python', 'FastAPI', 'Electron', 'SQLite'],
      es: ['Gestor de inversiones de escritorio: bancos, fondos, oro y alquileres en un solo panel.', 'Tener el patrimonio disperso en varios bancos y hojas de cálculo; importa los formatos reales de los bancos y lo consolida con datos locales.'],
      en: ['Desktop investment manager: banks, funds, gold and rentals in one dashboard.', 'Wealth scattered across banks and spreadsheets; imports real bank formats and consolidates them locally.'] },
    { cat: 'apps', st: 'active', name: 'OptimizaPC', tags: ['Tauri', 'Rust', 'TypeScript'],
      es: ['App de escritorio (Windows/macOS) que analiza el equipo y arregla lo que lo ralentiza con un clic.', 'Equipos lentos sin saber por qué; cada cambio se puede deshacer y se desarrolló con especificación previa.'],
      en: ['Desktop app (Windows/macOS) that analyses the computer and fixes what slows it down in one click.', 'Slow machines with no obvious cause; every change is reversible and it was built spec-first.'] },
    { cat: 'apps', st: 'active', name: 'MonitorConsumo', tags: ['Tauri', 'TypeScript'],
      es: ['Gadget que mide o estima el consumo eléctrico del ordenador y lo traduce a kWh y €.', 'No saber cuánto cuesta realmente tener el PC encendido.'],
      en: ['Gadget that measures or estimates the computer’s power draw and converts it to kWh and €.', 'Not knowing what running the PC actually costs.'] },
    { cat: 'apps', st: 'paused', name: 'Cuadernos', tags: ['Google Apps Script', 'Sheets'],
      es: ['Cuadernos de ideas y tareas compartidos, con resumen por correo a las 7:00 y avisos anticipados.', 'Tareas que se pierden: pasa lo no terminado al día siguiente y avisa 3 días antes.'],
      en: ['Shared notebooks for ideas and tasks, with a 7:00 email digest and early reminders.', 'Lost tasks: unfinished items roll over to the next day and reminders start 3 days ahead.'] },
    { cat: 'apps', st: 'paused', name: 'AEAT Project', tags: ['Python'],
      es: ['Asistente fiscal de IRPF con deducciones estatales y autonómicas.', 'La complejidad de saber qué deducciones aplican en cada comunidad.'],
      en: ['Spanish income-tax (IRPF) assistant with national and regional deductions.', 'The complexity of knowing which deductions apply in each region.'] },
    { cat: 'apps', st: 'paused', name: 'AlquilerPisos', tags: ['FastAPI', 'React', 'Elasticsearch'],
      es: ['Agregador de pisos de varios portales, con deduplicado y filtro de mascotas.', 'Buscar piso en muchos portales a la vez sin ver el mismo anuncio repetido.'],
      en: ['Flat-rental aggregator across portals, with de-duplication and a pets filter.', 'Searching many portals at once without seeing the same listing twice.'] },
    { cat: 'apps', st: 'paused', name: 'Jarvis', tags: ['Python', 'Google Calendar'],
      es: ['Asistente personal local que detecta tus reuniones y te prepara el día.', 'Llegar a las reuniones sin contexto.'],
      en: ['Local personal assistant that detects your meetings and prepares your day.', 'Walking into meetings without context.'] },
    { cat: 'apps', st: 'paused', name: 'Gamificación', tags: ['Node', 'React'],
      es: ['SaaS de control de uso del ordenador con gamificación.', 'Autocontrol del tiempo frente a pantalla de forma motivadora.'],
      en: ['SaaS that tracks computer usage with gamification.', 'Self-control of screen time in a motivating way.'] },
    { cat: 'apps', st: 'done', name: 'Portfolio', tags: ['HTML', 'CSS', 'JS'],
      es: ['Esta web: portfolio estático en 4 idiomas con modo oscuro.', 'Presentar trayectoria y proyectos sin depender de frameworks.'],
      en: ['This site: static, 4-language portfolio with dark mode.', 'Presenting experience and projects without depending on frameworks.'] },

    // ---- Industrial
    { cat: 'industrial', st: 'paused', name: 'CONFIG IP MANAGER', tags: ['Python', 'Desktop'],
      es: ['Herramienta de escritorio para cambiar de IP al vuelo entre PLCs, robots y redes.', 'Perder tiempo reconfigurando la tarjeta de red en cada equipo durante una puesta en marcha.'],
      en: ['Desktop tool to switch IP on the fly between PLCs, robots and networks.', 'Time lost reconfiguring the network card for every device during commissioning.'] },
    { cat: 'industrial', st: 'paused', name: 'Dispensadores Cerveza', tags: ['CODESYS', 'OMRON'],
      es: ['Dispensación automática de cerveza (AUTOMIX) con CODESYS y OMRON.', 'Automatizar el servido de forma repetible.'],
      en: ['Automatic beer dispensing (AUTOMIX) with CODESYS and OMRON.', 'Automating repeatable pouring.'] },
    { cat: 'industrial', st: 'done', name: 'Extractor AML / GSDML', tags: ['Python', 'tkinter', 'AutomationML'],
      es: ['Aplicación de escritorio que lee el .aml exportado de TIA Portal y lista los dispositivos, sus direcciones IP y los archivos GSDML que usa el proyecto, con exportación a CSV.', 'Sacar la topología y los GSDML de un proyecto sin revisarlo a mano.'],
      en: ['Desktop app that reads the .aml exported from TIA Portal and lists the devices, their IP addresses and the GSDML files the project uses, with CSV export.', 'Pulling the topology and GSDML files out of a project without checking it by hand.'] },
    { cat: 'industrial', st: 'doc', name: 'TIA Openness Export', tags: ['TIA Portal', 'C#', 'Openness'],
      es: ['Programa en C# con TIA Openness que exporta a XML los bloques del PLC de un proyecto.', 'Tener los bloques en XML para revisarlos o procesarlos fuera de TIA Portal.'],
      en: ['C# program using TIA Openness that exports a project’s PLC blocks to XML.', 'Having the blocks as XML to review or process outside TIA Portal.'] },

    // ---- RAG
    { cat: 'rag', st: 'paused', name: 'SiemensRAG', tags: ['Python', 'RAG', 'Vector DB'],
      es: ['Descarga masiva de manuales de Siemens (≈20.000 PDFs) y base RAG para consultarlos.', 'Encontrar la respuesta exacta en miles de páginas de documentación técnica.'],
      en: ['Bulk download of Siemens manuals (~20,000 PDFs) and a RAG base to query them.', 'Finding the exact answer across thousands of pages of technical documentation.'] },
    { cat: 'rag', st: 'paused', name: 'Chatbot Local IA', tags: ['FastAPI', 'Docker', 'RAG'],
      es: ['Chatbot RAG industrial estilo NotebookLM, 100 % local.', 'Consultar documentación sin enviarla a la nube.'],
      en: ['NotebookLM-style industrial RAG chatbot, fully local.', 'Querying documentation without sending it to the cloud.'] },
    { cat: 'rag', st: 'proto', name: 'IA Program Assistant', tags: ['Python', 'FastAPI', 'Ollama', 'Vector DB', 'Three.js', 'MQTT', 'ONNX'],
      es: ['Asistente de programación industrial para PLC con backend, frontend y base vectorial.', 'Acelerar la programación de PLC apoyándose en manuales y ejemplos.'],
      en: ['Industrial programming assistant for PLCs with backend, frontend and vector store.', 'Speeding up PLC programming using manuals and examples.'] },

    // ---- Trading
    { cat: 'trading', st: 'active', name: 'Bot Oro MT5', tags: ['Python', 'MQL5', 'ML'],
      es: ['Dos EAs de ML para oro (XAUUSD): uno horario (descartado, sin ventaja) y uno diario con macro (prometedor, aún sin confirmar, solo demo).', 'Comprobar con rigor si hay ventaja real antes de arriesgar dinero: ticks y costes reales, periodo reservado y control aleatorio.'],
      en: ['Two ML EAs for gold (XAUUSD): hourly (discarded, no edge) and daily with macro data (promising, unconfirmed, demo only).', 'Checking rigorously whether a real edge exists before risking money: real ticks and costs, hold-out period and random control.'] },
    { cat: 'trading', st: 'active', name: 'Agentes de trading', tags: ['Claude Code', 'Subagentes'],
      es: ['7 subagentes (datos, investigador, backtester, escéptico, MQL5, riesgo, vigilante) con panel de estado.', 'Separar quien propone de quien ataca el resultado para no engañarse con backtests.'],
      en: ['7 sub-agents (data, researcher, backtester, sceptic, MQL5, risk, watcher) with a status panel.', 'Separating who proposes from who attacks the result, to avoid fooling oneself with backtests.'] },
    { cat: 'trading', st: 'done', name: 'Bases de conocimiento (Alex Ruiz · Hobbiecode)', tags: ['Transcripciones', 'LLM'],
      es: ['Métodos de trading destilados leyendo íntegros 100 y 292 vídeos respectivamente.', 'Convertir horas de vídeo en un checklist consultable y verificable.'],
      en: ['Trading methods distilled by reading 100 and 292 videos in full.', 'Turning hours of video into a searchable, checkable checklist.'] },

    // ---- Investigación
    { cat: 'research', st: 'done', name: 'Primitiva · Análisis temporal', tags: ['Python', 'Estadística', 'ML'],
      es: ['Análisis del histórico de La Primitiva (4.187 sorteos, 1985–2026). Conclusión: no hay señal predictiva.', 'Responder con estadística y ML si había algo que explotar. No lo había, y eso también es resultado.'],
      en: ['Analysis of La Primitiva lottery history (4,187 draws, 1985–2026). Conclusion: no predictive signal.', 'Answering with statistics and ML whether anything was exploitable. There wasn’t, and that is a result too.'] },

    // ---- Estudios
    { cat: 'study', st: 'done', name: 'MetGone APS (TFM)', tags: ['React', 'FastAPI', 'Prophet', 'XGBoost'],
      es: ['TFM del máster: planificación y programación (APS) para fabricación HMLV con predicción M+3, MPS, MRP y scheduling.', 'Planificar producción de alta variedad y bajo volumen cuando la demanda es irregular.'],
      en: ['Master’s thesis: planning and scheduling (APS) for HMLV manufacturing with M+3 forecasting, MPS, MRP and scheduling.', 'Planning high-mix low-volume production when demand is irregular.'] },
    { cat: 'study', st: 'done', name: 'Gemelo digital · CMAPSS', tags: ['Python', 'Deep learning'],
      es: ['Asignatura IA y optimización de procesos: gemelo digital sobre el dataset CMAPSS.', 'Estimar la vida útil restante de un motor a partir de sus sensores.'],
      en: ['AI & process optimisation course: digital twin on the CMAPSS dataset.', 'Estimating an engine’s remaining useful life from its sensors.'] },
    { cat: 'study', st: 'done', name: 'Mantenimiento inteligente', tags: ['Python', 'Notebooks'],
      es: ['Asignatura: notebooks de mantenimiento predictivo.', 'Anticipar averías en lugar de repararlas cuando ya han parado la línea.'],
      en: ['Course: predictive-maintenance notebooks.', 'Anticipating failures instead of fixing them after they stop the line.'] },
    { cat: 'study', st: 'active', name: 'Modelos IA local', tags: ['Ollama', 'Claude Code'],
      es: ['Guía de modelos de IA local y arnés común para Claude Code / OpenCode.', 'Trabajar con IA sin depender siempre de la nube.'],
      en: ['Guide to local AI models and a shared harness for Claude Code / OpenCode.', 'Working with AI without always depending on the cloud.'] }
  ];

  /* Nivel (1 flagship · 2 avanzado · 3 menor), complejidad 1-5, captura y dato clave.
     Criterio: módulos/integraciones, ML o datos reales, tamaño de los datos y madurez. */
  // Nivel (1 grandes · 2 programación/tecnología · 3 resto, plegado) y orden dentro del nivel. Editable desde el panel (?admin=1).
  const TIER = {'IA Program Assistant': 1, 'Extractor AML / GSDML': 1, 'TIA Openness Export': 2, 'Modelos IA local': 2, 'Mantenimiento inteligente': 2, 'Veta': 1, 'OptimizaPC': 2, 'MonitorConsumo': 2, 'AlquilerPisos': 2, 'Jarvis': 2, 'Gamificación': 2, 'AEAT Project': 2, 'Cuadernos': 2, 'Portfolio': 2, 'SiemensRAG': 2, 'Chatbot Local IA': 2, 'CONFIG IP MANAGER': 2, 'Dispensadores Cerveza': 2, 'Bot Oro MT5': 2, 'Agentes de trading': 2, 'MetGone APS (TFM)': 1, 'Primitiva · Análisis temporal': 3, 'Bases de conocimiento (Alex Ruiz · Hobbiecode)': 3, 'Gemelo digital · CMAPSS': 3};
  const ORD = {'IA Program Assistant': 1, 'MetGone APS (TFM)': 2, 'Extractor AML / GSDML': 3, 'Veta': 4};
  const M = {
    'MetGone APS (TFM)': { s: 5, img: 'metgone-aps',
      h: ['Una fábrica de alta variedad, planificada con datos.', 'A high-mix factory, planned with data.'],
      sp: { es: [['Modelos de previsión', '6'], ['Nodos del flujo APS', '4'], ['Histórico real', '1.595 pedidos'], ['Horizonte', 'M+3']],
            en: [['Forecast models', '6'], ['APS flow nodes', '4'], ['Real history', '1,595 orders'], ['Horizon', 'M+3']] } },
    'Veta': { s: 5, img: 'veta',
      h: ['Tu patrimonio, sin salir de tu ordenador.', 'Your wealth, without leaving your computer.'],
      sp: { es: [['Versión', '2.21.3'], ['Datos', 'Solo en tu equipo'], ['Cubre', 'Bancos · fondos · oro · alquileres'], ['Formato', 'App de escritorio']],
            en: [['Version', '2.21.3'], ['Data', 'Only on your machine'], ['Covers', 'Banks · funds · gold · rentals'], ['Format', 'Desktop app']] } },
    'Bot Oro MT5': { s: 4, img: 'bot-oro-mt5',
      h: ['Probar antes de arriesgar.', 'Test before you risk.'],
      sp: { es: [['Ticks analizados', '109 GB'], ['EAs construidos', '2'], ['Validación', 'Periodo reservado · control aleatorio'], ['Veredicto', 'Sin ventaja confirmada']],
            en: [['Ticks analysed', '109 GB'], ['EAs built', '2'], ['Validation', 'Hold-out period · random control'], ['Verdict', 'No confirmed edge']] } },
    'SiemensRAG': { s: 4,
      h: ['20.000 manuales, una sola pregunta.', '20,000 manuals, one question.'],
      sp: { es: [['PDFs indexados', '20.492'], ['Tamaño', '50 GB'], ['Ejecución', 'Local'], ['Estado', 'Parado (abr. 2026)']],
            en: [['PDFs indexed', '20,492'], ['Size', '50 GB'], ['Runs', 'Locally'], ['Status', 'Paused (Apr 2026)']] } },
    'Agentes de trading': { s: 4, img: 'agentes' }, 'IA Program Assistant': { s: 5, img: 'ia-program-asistant',
      h: ['Chatbot, planta en 3D y mantenimiento predictivo.', 'Chatbot, 3D plant view and predictive maintenance.'],
      sp: { es: [['LLM local', 'Llama 3.1 8B'], ['Visor 3D', 'Three.js · glTF/GLB'], ['Predictivo', 'MQTT · Spark · ONNX'], ['Conexión PLC', 'OPC-UA (Codesys)']],
            en: [['Local LLM', 'Llama 3.1 8B'], ['3D viewer', 'Three.js · glTF/GLB'], ['Predictive', 'MQTT · Spark · ONNX'], ['PLC link', 'OPC-UA (Codesys)']] } }, 'CONFIG IP MANAGER': { s: 3, img: 'config-ip-manager' },
    'Chatbot Local IA': { s: 3, img: 'chatbot-local-ia' }, 'OptimizaPC': { s: 4, img: 'optimizapc' },
    'AlquilerPisos': { s: 3, img: 'alquilerpisos' }, 'Primitiva · Análisis temporal': { s: 4, img: 'primitiva' },
    'Gemelo digital · CMAPSS': { s: 3, img: 'gemelo-digital-cmapss' }, 'Jarvis': { s: 3, img: 'jarvis' }, 'MonitorConsumo': { s: 3, img: 'monitorconsumo' },
    'Bases de conocimiento (Alex Ruiz · Hobbiecode)': { s: 3 },
    'AEAT Project': { img: 'aeat-project' }, 'Extractor AML / GSDML': { img: 'extractor-aml-gsdml' }, 'Modelos IA local': { img: 'modelos-ia-local' }, 'Portfolio': { img: 'portfolio' }
  };
  // d: puntos de detalle de las tarjetas grandes (salen de los README y del código de cada proyecto)
  const D = {
    'IA Program Assistant': { es: ['LLM local (Llama 3.1 8B con Ollama): nada sale a la nube', 'RAG sobre documentación técnica en PDF, DOCX, TXT y MD con LangChain y ChromaDB', 'Lee variables y modifica valores de receta del PLC por OPC-UA (Codesys), con lista blanca, límite de peticiones y saneado de entradas', 'Visor 3D de la planta (Three.js, modelos glTF/GLB): las señales y equipos en error se resaltan en su color según la gravedad', 'Alarmas en tiempo real: el PLC activa la señal, el visor ilumina la pieza afectada y se puede pulsar un equipo para ver su estado', 'Mantenimiento predictivo: PLC → MQTT → Spark → modelo (Gradient Boosting y Random Forest en ONNX) que estima la probabilidad de fallo y clasifica Sano, Aviso o Crítico', 'Genera órdenes de mantenimiento según el riesgo (más de 0,9 crítica, 0,7 alta, 0,5 media) y las muestra en un panel con activos, órdenes y umbrales de sensores', 'Modo simulación de PLC y de datos para desarrollar sin equipo; el modelo predictivo se entrenó con datos sintéticos'],
      en: ['Local LLM (Llama 3.1 8B via Ollama): nothing leaves the machine', 'RAG over technical documentation in PDF, DOCX, TXT and MD with LangChain and ChromaDB', 'Reads variables and edits PLC recipe values over OPC-UA (Codesys), with a whitelist, rate limiting and input sanitising', '3D plant viewer (Three.js, glTF/GLB models): signals and equipment in error are highlighted in their severity colour', 'Real-time alarms: the PLC raises the signal, the viewer lights up the affected part and you can click equipment to see its state', 'Predictive maintenance: PLC → MQTT → Spark → model (Gradient Boosting and Random Forest in ONNX) estimating failure probability and classing Healthy, Warning or Critical', 'Creates maintenance orders by risk (above 0.9 critical, 0.7 high, 0.5 medium) and shows them in a dashboard with assets, orders and sensor thresholds', 'PLC and data simulation mode to develop without hardware; the predictive model was trained on synthetic data'] },
    'Extractor AML / GSDML': { es: ['Lee el .aml (AutomationML) que exporta TIA Portal', 'Tabla de dispositivos: categoría, grupo, nombre PROFINET, IP, máscara y modelo', 'Pestaña de archivos GSDML con fabricante, producto, versión y fecha', 'Búsqueda y filtros por categoría y grupo', 'Copia la tabla y exporta a CSV y Markdown'],
      en: ['Reads the .aml (AutomationML) that TIA Portal exports', 'Device table: category, group, PROFINET name, IP, mask and model', 'GSDML tab with vendor, product, version and date', 'Search and filters by category and group', 'Copies the table and exports to CSV and Markdown'] },
    'Modelos IA local': { es: ['Parte de una guía de 6 modelos locales de un repositorio de terceros: qué usar para cada tarea y cómo conectarlo al editor con Continue', 'Arnés común para Claude Code y OpenCode: Claude planifica y un modelo local (Qwen3.5 35B-A3B) programa', 'Motor con llama-server: en mi RTX 3070 lee prompts a ~280 t/s frente a ~2,5 t/s con Ollama', 'Panel con el estado del modelo (velocidad, contexto, GPU/RAM) y autopiloto que completa una lista de tareas una a una'],
      en: ['Built on a 6-model local guide from a third-party repository: what to use for each task and how to connect it to the editor with Continue', 'Shared harness for Claude Code and OpenCode: Claude plans and a local model (Qwen3.5 35B-A3B) codes', 'llama-server engine: on my RTX 3070 it reads prompts at ~280 t/s versus ~2.5 t/s with Ollama', 'Status panel (speed, context, GPU/RAM) and an autopilot that completes a task list one by one'] },
    'MetGone APS (TFM)': { es: ['Previsión de demanda a 3 meses (M+3) con 6 modelos, entre ellos Prophet y XGBoost', 'Plan maestro (MPS), explosión de materiales (MRP) y programación de la producción', 'Probado con el histórico real de 1.595 pedidos de una fábrica de alta variedad', 'Backend FastAPI con tests pytest y frontend en React', 'Empaquetado como aplicación de escritorio con Electron'],
      en: ['3-month demand forecast (M+3) with 6 models, including Prophet and XGBoost', 'Master schedule (MPS), material requirements (MRP) and production scheduling', 'Tested on the real history of 1,595 orders from a high-mix factory', 'FastAPI backend with pytest tests and a React frontend', 'Packaged as a desktop app with Electron'] }
  };
  P.forEach(p => Object.assign(p, { t: 3, s: 2 }, M[p.name]));
  P.forEach(p => { if (D[p.name] && !p.d) p.d = D[p.name]; });
  // galería (capturas con datos de demostración); se muestran junto a la principal y se recorren al ampliar
  const GAL = { 'IA Program Assistant': [
    { src: 'assets/img/projects/ipa-mantenimiento.webp', es: 'Panel de mantenimiento predictivo: monitorización, predicción de fallos, activos y órdenes (datos de demostración)', en: 'Predictive maintenance dashboard: monitoring, failure prediction, assets and orders (demo data)' }] };
  P.forEach(p => { if (GAL[p.name] && !p.imgs) p.imgs = GAL[p.name]; });
  P.forEach(p => { p.t = TIER[p.name] || 3; if (ORD[p.name]) p.o = ORD[p.name]; });
  // Traducciones al francés y alemán (es/en van en cada objeto de P)
  const TR = {"Veta": [["Gestionnaire d’investissements de bureau : banques, fonds, or et locations dans un seul tableau de bord.", "Un patrimoine dispersé entre plusieurs banques et feuilles de calcul ; importe les formats bancaires réels et les consolide en local."], ["Desktop-Anlagenverwaltung: Banken, Fonds, Gold und Vermietungen in einem Dashboard.", "Vermögen verstreut über mehrere Banken und Tabellen; importiert echte Bankformate und konsolidiert sie lokal."]], "MetGone APS (TFM)": [["Mémoire de master : planification et ordonnancement (APS) pour la fabrication HMLV, avec prévision M+3, MPS, MRP et ordonnancement.", "Planifier une production à forte variété et faible volume quand la demande est irrégulière."], ["Masterarbeit: Planung und Feinplanung (APS) für HMLV-Fertigung mit M+3-Prognose, MPS, MRP und Scheduling.", "Produktion mit hoher Variantenvielfalt und kleinen Stückzahlen planen, wenn die Nachfrage unregelmäßig ist."]], "Bot Oro MT5": [["Deux EA de ML pour l’or (XAUUSD) : un horaire (écarté, sans avantage) et un quotidien avec données macro (prometteur, non confirmé, démo uniquement).", "Vérifier rigoureusement qu’un avantage réel existe avant de risquer de l’argent : ticks et coûts réels, période réservée et contrôle aléatoire."], ["Zwei ML-EAs für Gold (XAUUSD): ein stündlicher (verworfen, kein Vorteil) und ein täglicher mit Makrodaten (vielversprechend, unbestätigt, nur Demo).", "Sorgfältig prüfen, ob ein echter Vorteil besteht, bevor Geld riskiert wird: echte Ticks und Kosten, Hold-out-Zeitraum und Zufallskontrolle."]], "SiemensRAG": [["Téléchargement en masse de manuels Siemens (≈20 000 PDF) et base RAG pour les interroger.", "Trouver la réponse exacte parmi des milliers de pages de documentation technique."], ["Massen-Download von Siemens-Handbüchern (≈20.000 PDFs) und eine RAG-Basis zum Abfragen.", "Die genaue Antwort in tausenden Seiten technischer Dokumentation finden."]], "OptimizaPC": [["Application de bureau (Windows/macOS) qui analyse l’ordinateur et corrige en un clic ce qui le ralentit.", "Machines lentes sans cause évidente ; chaque modification est réversible et l’app a été conçue à partir d’une spécification."], ["Desktop-App (Windows/macOS), die den Rechner analysiert und mit einem Klick behebt, was ihn ausbremst.", "Langsame Rechner ohne erkennbare Ursache; jede Änderung ist umkehrbar, entwickelt nach vorheriger Spezifikation."]], "IA Program Assistant": [["Assistant de programmation industrielle pour automates, avec backend, frontend et base vectorielle.", "Accélérer la programmation d’automates en s’appuyant sur des manuels et des exemples."], ["Assistent für industrielle SPS-Programmierung mit Backend, Frontend und Vektordatenbank.", "SPS-Programmierung beschleunigen, gestützt auf Handbücher und Beispiele."]], "Agentes de trading": [["7 sous-agents (données, chercheur, backtesteur, sceptique, MQL5, risque, surveillant) avec un panneau d’état.", "Séparer celui qui propose de celui qui attaque le résultat, pour ne pas se tromper soi-même avec des backtests."], ["7 Sub-Agenten (Daten, Forscher, Backtester, Skeptiker, MQL5, Risiko, Wächter) mit Statuspanel.", "Trennen, wer vorschlägt und wer das Ergebnis angreift, um sich nicht selbst mit Backtests zu täuschen."]], "Primitiva · Análisis temporal": [["Analyse de l’historique de La Primitiva (4 187 tirages, 1985–2026). Conclusion : aucun signal prédictif.", "Répondre par la statistique et le ML s’il y avait quelque chose à exploiter. Il n’y avait rien, et c’est aussi un résultat."], ["Analyse der Ziehungshistorie von La Primitiva (4.187 Ziehungen, 1985–2026). Ergebnis: kein Vorhersagesignal.", "Mit Statistik und ML beantworten, ob sich etwas ausnutzen ließ. Es gab nichts, und auch das ist ein Ergebnis."]], "MonitorConsumo": [["Gadget qui mesure ou estime la consommation électrique de l’ordinateur et la convertit en kWh et en €.", "Ne pas savoir ce que coûte réellement un PC allumé."], ["Gadget, das den Stromverbrauch des Computers misst oder schätzt und in kWh und € umrechnet.", "Nicht wissen, was ein laufender PC tatsächlich kostet."]], "AlquilerPisos": [["Agrégateur d’annonces de logements de plusieurs portails, avec dédoublonnage et filtre animaux.", "Chercher un logement sur de nombreux portails à la fois sans voir deux fois la même annonce."], ["Wohnungsaggregator über mehrere Portale mit Duplikaterkennung und Haustierfilter.", "Auf vielen Portalen gleichzeitig suchen, ohne dieselbe Anzeige doppelt zu sehen."]], "CONFIG IP MANAGER": [["Outil de bureau pour changer d’IP à la volée entre automates, robots et réseaux.", "Temps perdu à reconfigurer la carte réseau de chaque équipement pendant une mise en service."], ["Desktop-Werkzeug zum schnellen Wechseln der IP zwischen SPS, Robotern und Netzen.", "Zeitverlust durch das Neukonfigurieren der Netzwerkkarte für jedes Gerät bei der Inbetriebnahme."]], "Chatbot Local IA": [["Chatbot RAG industriel de type NotebookLM, 100 % local.", "Interroger la documentation sans l’envoyer dans le cloud."], ["Industrieller RAG-Chatbot im Stil von NotebookLM, vollständig lokal.", "Dokumentation abfragen, ohne sie in die Cloud zu senden."]], "Gemelo digital · CMAPSS": [["Cours IA et optimisation des processus : jumeau numérique sur le jeu de données CMAPSS.", "Estimer la durée de vie restante d’un moteur à partir de ses capteurs."], ["Kurs KI und Prozessoptimierung: digitaler Zwilling auf dem CMAPSS-Datensatz.", "Die Restlebensdauer eines Triebwerks aus seinen Sensordaten schätzen."]], "Jarvis": [["Assistant personnel local qui détecte vos réunions et prépare votre journée.", "Arriver aux réunions sans contexte."], ["Lokaler persönlicher Assistent, der Ihre Meetings erkennt und den Tag vorbereitet.", "Ohne Kontext in Meetings gehen."]], "Bases de conocimiento (Alex Ruiz · Hobbiecode)": [["Méthodes de trading synthétisées en lisant intégralement 100 et 292 vidéos respectivement.", "Transformer des heures de vidéo en une checklist consultable et vérifiable."], ["Trading-Methoden, destilliert aus dem vollständigen Anschauen von 100 bzw. 292 Videos.", "Stunden an Video in eine durchsuchbare, prüfbare Checkliste verwandeln."]], "Cuadernos": [["Carnets partagés d’idées et de tâches, avec un résumé par e-mail à 7 h 00 et des rappels anticipés.", "Tâches qui se perdent : ce qui n’est pas terminé passe au lendemain et les rappels commencent 3 jours avant."], ["Gemeinsame Notizbücher für Ideen und Aufgaben, mit E-Mail-Zusammenfassung um 7:00 Uhr und frühzeitigen Erinnerungen.", "Verlorene Aufgaben: Unerledigtes rutscht auf den nächsten Tag, Erinnerungen beginnen 3 Tage vorher."]], "AEAT Project": [["Assistant fiscal IRPF (impôt sur le revenu espagnol) avec déductions nationales et régionales.", "La complexité de savoir quelles déductions s’appliquent dans chaque communauté."], ["Steuerassistent für die spanische Einkommensteuer (IRPF) mit staatlichen und regionalen Abzügen.", "Die Schwierigkeit zu wissen, welche Abzüge in welcher Region gelten."]], "Gamificación": [["SaaS de suivi de l’utilisation de l’ordinateur avec ludification.", "Maîtriser son temps d’écran de façon motivante."], ["SaaS zur Erfassung der Computernutzung mit Gamification.", "Die Bildschirmzeit auf motivierende Weise selbst steuern."]], "Portfolio": [["Ce site : portfolio statique en 4 langues avec mode sombre.", "Présenter parcours et projets sans dépendre de frameworks."], ["Diese Website: statisches Portfolio in 4 Sprachen mit Dunkelmodus.", "Werdegang und Projekte ohne Frameworks präsentieren."]], "Dispensadores Cerveza": [["Distribution automatique de bière (AUTOMIX) avec CODESYS et OMRON.", "Automatiser le service de façon reproductible."], ["Automatische Bierausschank (AUTOMIX) mit CODESYS und OMRON.", "Das Zapfen reproduzierbar automatisieren."]], "TIA Openness Export": [["Exports de TIA Portal (AML, GSDML) et extracteur en Python.", "Extraire la topologie et la configuration d’un projet sans l’ouvrir à la main."], ["TIA-Portal-Exporte (AML, GSDML) und ein Python-Extraktor.", "Topologie und Konfiguration aus einem Projekt ziehen, ohne es von Hand zu öffnen."]], "Mantenimiento inteligente": [["Cours : notebooks de maintenance prédictive.", "Anticiper les pannes au lieu de les réparer une fois la ligne arrêtée."], ["Kurs: Notebooks zur vorausschauenden Wartung.", "Ausfälle vorhersehen, statt sie erst zu beheben, wenn die Linie steht."]], "Modelos IA local": [["Guide des modèles d’IA locaux et harnais commun pour Claude Code / OpenCode.", "Travailler avec l’IA sans dépendre toujours du cloud."], ["Leitfaden zu lokalen KI-Modellen und gemeinsames Harness für Claude Code / OpenCode.", "Mit KI arbeiten, ohne immer von der Cloud abhängig zu sein."]]};
  const HX = {"Veta": ["Votre patrimoine, sans quitter votre ordinateur.", "Ihr Vermögen, ohne Ihren Rechner zu verlassen.", [["Version", "2.21.3"], ["Données", "Uniquement sur votre machine"], ["Couvre", "Banques · fonds · or · locations"], ["Format", "Application de bureau"]], [["Version", "2.21.3"], ["Daten", "Nur auf Ihrem Rechner"], ["Umfang", "Banken · Fonds · Gold · Vermietung"], ["Format", "Desktop-App"]]], "MetGone APS (TFM)": ["Une usine à forte variété, planifiée avec des données.", "Eine Fabrik mit hoher Variantenvielfalt, mit Daten geplant.", [["Modèles de prévision", "6"], ["Nœuds du flux APS", "4"], ["Historique réel", "1 595 commandes"], ["Horizon", "M+3"]], [["Prognosemodelle", "6"], ["Knoten im APS-Fluss", "4"], ["Echte Historie", "1.595 Aufträge"], ["Horizont", "M+3"]]], "Bot Oro MT5": ["Tester avant de risquer.", "Erst testen, dann riskieren.", [["Ticks analysés", "109 Go"], ["EA construits", "2"], ["Validation", "Période réservée · contrôle aléatoire"], ["Verdict", "Aucun avantage confirmé"]], [["Analysierte Ticks", "109 GB"], ["Gebaute EAs", "2"], ["Validierung", "Hold-out-Zeitraum · Zufallskontrolle"], ["Urteil", "Kein bestätigter Vorteil"]]], "SiemensRAG": ["20 000 manuels, une seule question.", "20.000 Handbücher, eine Frage.", [["PDF indexés", "20 492"], ["Taille", "50 Go"], ["Exécution", "En local"], ["Statut", "En pause (avr. 2026)"]], [["Indexierte PDFs", "20.492"], ["Größe", "50 GB"], ["Ausführung", "Lokal"], ["Status", "Pausiert (Apr. 2026)"]]]};
  // Nombres traducidos (los nombres propios —Veta, OptimizaPC…— se quedan igual)
  const NM = {"MetGone APS (TFM)": {"en": "MetGone APS (master’s thesis)", "fr": "MetGone APS (mémoire de master)", "de": "MetGone APS (Masterarbeit)"}, "IA Program Assistant": {"en": "AI Program Assistant", "fr": "Assistant de programmation IA", "de": "KI-Programmierassistent"}, "Chatbot Local IA": {"en": "Local AI chatbot", "fr": "Chatbot IA local", "de": "Lokaler KI-Chatbot"}, "Agentes de trading": {"en": "Trading agents", "fr": "Agents de trading", "de": "Trading-Agenten"}, "Primitiva · Análisis temporal": {"en": "Primitiva · Time-series analysis", "fr": "Primitiva · Analyse temporelle", "de": "Primitiva · Zeitreihenanalyse"}, "Gemelo digital · CMAPSS": {"en": "Digital twin · CMAPSS", "fr": "Jumeau numérique · CMAPSS", "de": "Digitaler Zwilling · CMAPSS"}, "Bases de conocimiento (Alex Ruiz · Hobbiecode)": {"en": "Knowledge bases (Alex Ruiz · Hobbiecode)", "fr": "Bases de connaissances (Alex Ruiz · Hobbiecode)", "de": "Wissensdatenbanken (Alex Ruiz · Hobbiecode)"}, "Cuadernos": {"en": "Notebooks", "fr": "Carnets", "de": "Notizbücher"}, "Gamificación": {"en": "Gamification", "fr": "Ludification", "de": "Gamification"}, "Dispensadores Cerveza": {"en": "Beer dispensers", "fr": "Distributeurs de bière", "de": "Bierzapfanlagen"}, "Mantenimiento inteligente": {"en": "Smart maintenance", "fr": "Maintenance intelligente", "de": "Intelligente Instandhaltung"}, "Modelos IA local": {"en": "Local AI models", "fr": "Modèles d’IA locaux", "de": "Lokale KI-Modelle"}};
  const nm = (p, lang) => (NM[p.name] && NM[p.name][lang]) || p.name;
  P.forEach(p => {
    const t = TR[p.name]; if (t) { p.fr = t[0]; p.de = t[1]; }
    const x = HX[p.name]; if (x && p.h && p.sp) { p.h.push(x[0], x[1]); p.sp.fr = x[2]; p.sp.de = x[3]; }
  });
  // solo se muestra portada si la captura existe de verdad (sin letras de relleno)
  const HAS = new Set(['veta', 'metgone-aps', 'alquilerpisos', 'chatbot-local-ia', 'config-ip-manager', 'ia-program-asistant', 'optimizapc', 'monitorconsumo', 'agentes', 'primitiva', 'bot-oro-mt5', 'gemelo-digital-cmapss', 'aeat-project', 'portfolio', 'extractor-aml-gsdml', 'modelos-ia-local']);
  P.forEach(p => { if (HAS.has(p.img)) p.src = `assets/img/projects/${p.img}.webp`; });
  // dentro de cada nivel, primero los que tienen captura o vídeo: las filas de tarjetas quedan parejas
  const sortP = () => P.sort((a, b) => a.t - b.t || (a.o ?? 99) - (b.o ?? 99) || !!(b.src || b.video) - !!(a.src || a.video) || b.s - a.s);
  sortP();
  const BASE = P.map(p => ({ ...p })); // catálogo original, para restaurar al borrar un override
  let PUB = [];

  const T = {
    es: { tier: ['Destacados', 'Avanzados', 'Menores'], desc: ['Sistemas completos con varios módulos, datos reales o ML.', 'Proyectos sólidos de alcance medio.', 'Utilidades, ejercicios y material de apoyo.'], lvl: 'Complejidad', det: ['Ver detalles', 'Ocultar detalles'], more: n => `Ver todos (${n} más)`, less: 'Ver menos' },
    en: { tier: ['Flagship', 'Advanced', 'Minor'], desc: ['Complete systems with several modules, real data or ML.', 'Solid mid-scope projects.', 'Utilities, exercises and supporting material.'], lvl: 'Complexity', det: ['Show details', 'Hide details'], more: n => `Show all (${n} more)`, less: 'Show less' },
    fr: { tier: ['Phares', 'Avancés', 'Mineurs'], desc: ['Systèmes complets : plusieurs modules, données réelles ou ML.', 'Projets solides de portée moyenne.', 'Utilitaires, exercices et matériel de soutien.'], lvl: 'Complexité', det: ['Voir les détails', 'Masquer les détails'], more: n => `Tout voir (${n} de plus)`, less: 'Voir moins' },
    de: { tier: ['Flaggschiff', 'Fortgeschritten', 'Klein'], desc: ['Vollständige Systeme mit mehreren Modulen, echten Daten oder ML.', 'Solide Projekte mittleren Umfangs.', 'Werkzeuge, Übungen und Begleitmaterial.'], lvl: 'Komplexität', det: ['Details anzeigen', 'Details ausblenden'], more: n => `Alle anzeigen (${n} weitere)`, less: 'Weniger' }
  };

  // etiquetas en español que no deben colarse en en/fr/de
  const TAG = { 'Transcripciones': 'Transcripts', 'Estadística': 'Statistics', 'Subagentes': 'Sub-agents' };

  const base = v => String(v).split(/[\\/]/).pop();
  // JSON -> proyectos válidos. media {nombre: url}: archivos subidos, tienen prioridad sobre la ruta escrita
  function normalize(list, media = {}, up = false) {
    const url = v => v ? media[base(v)] || v : undefined;
    return (Array.isArray(list) ? list : []).filter(j => j && j.name && !j.section && Array.isArray(j.es)).map(j => {
      const p = { cat: 'apps', st: 'active', tags: [], t: 2, s: 2, ...j, en: Array.isArray(j.en) ? j.en : j.es, src: url(j.img), video: url(j.video), up,
        imgs: Array.isArray(j.imgs) ? j.imgs.map(x => typeof x === 'string' ? { src: url(x) } : { ...x, src: url(x.src) }) : undefined };
      delete p.img;
      if (!['active', 'paused', 'done', 'doc', 'proto'].includes(p.st)) p.st = 'active';
      p.t = Math.min(3, Math.max(1, p.t | 0 || 2)); p.s = Math.min(5, Math.max(1, p.s | 0 || 2));
      return p;
    });
  }
  function merge(items) {
    items.forEach(p => { const i = P.findIndex(x => x.name === p.name); if (i >= 0) P[i] = p; else P.push(p); });
    sortP();
  }
  window.AIP = { normalize, merge, P, base: new Set(BASE.map(p => p.name)) };

  const root = document.getElementById('ai-projects');
  if (!root) return;
  // shortcut: un proyecto base sustituido y luego borrado vuelve solo al recargar
  document.addEventListener('aip:change', () => {
    P.length = 0; BASE.forEach(p => P.push({ ...p })); merge(PUB.map(p => ({ ...p })));
    idb('readonly', s => s.get('data')).then(d => { if (d) apply(d); render(); document.dispatchEvent(new Event('aip:rendered')); }).catch(() => {});
  });
  // Modo propietario: ?admin=1 lo activa en este navegador, ?admin=0 lo quita. Los visitantes no ven los controles.
  // shortcut: es ocultar botones, no seguridad; no hace falta porque lo subido nunca sale de este navegador.
  let admin = false;
  try {
    const a = new URLSearchParams(location.search).get('admin');
    if (a === '1') localStorage.setItem('portfolio.admin', '1'); else if (a === '0') localStorage.removeItem('portfolio.admin');
    admin = localStorage.getItem('portfolio.admin') === '1';
  } catch (e) {}
  const delBtn = (p, es) => admin && p.up ? `<button type="button" class="ai-del" data-name="${esc(p.name)}">${es ? 'Eliminar' : 'Delete'}</button>` : '';
  const OPEN = new Set(); // tarjetas grandes con los detalles desplegados
  let cat = 'all';
  const abierto = { 2: false, 3: false }; // niveles 2 y 3 plegados: solo se ven los fijados

  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const ini = n => n.replace(/[^A-Za-zÀ-ÿ ]/g, '').split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase();

  // vídeo (con la imagen como póster) o imagen; '' si no hay ninguno
  const media = (p, cls, g, alt = p.name) => p.video
    ? `<video class="${cls}" src="${esc(p.video)}"${p.src ? ` poster="${esc(p.src)}"` : ''} controls muted playsinline preload="none"></video>`
    : p.src ? `<img class="${cls}" src="${esc(p.src)}" alt="${esc(alt)}" width="1440" height="900" loading="lazy" decoding="async" data-zoom${g ? ` data-gallery="${esc(p.name)}"` : ''} tabindex="0" role="button" onerror="this.remove()">` : '';

  const lvlBar = (p, tt) => `<span class="ai-lvl" role="img" aria-label="${tt.lvl} ${p.s}/5">${[1, 2, 3, 4, 5].map(i => `<i${i <= p.s ? ' class="on"' : ''}></i>`).join('')}</span>`;
  const tagList = (p, lang) => `<span class="project__tags">${p.tags.map(x => `<span>${esc(lang === 'es' ? x : TAG[x] || x)}</span>`).join('')}</span>`;

  function stage(p, lang, t, tt) {
    const L = ['es', 'en', 'fr', 'de'].includes(lang) ? lang : 'en', txt = p[L] || p.en, [what] = txt;
    const es = L === 'es', sp = p.sp ? p.sp[L] || p.sp.en : [[es ? 'Tecnología principal' : 'Main stack', p.tags[0] || '—'], [es ? 'Estado' : 'Status', t.st[p.st]]];
    const hasMedia = p.src || p.video, det = (p.d && (p.d[L] || p.d.en)) || [];
    const gal = p.imgs && p.imgs.length ? `<div class="stage__gal">${p.imgs.map(x => `<img src="${esc(x.src)}" alt="${esc(x[L] || x.en || nm(p, lang))}" loading="lazy" decoding="async" data-zoom data-gallery="${esc(p.name)}" tabindex="0" role="button" onerror="this.remove()">`).join('')}</div>` : '';
    const vis = hasMedia
      ? media(p, 'stage__img', !!gal, nm(p, lang))
      : `<div class="stage__big"><b>${esc(sp[0][1])}</b><span>${esc(sp[0][0])}</span></div>`;
    const rest = hasMedia ? sp : sp.slice(1);
    return `<article class="stage spot"><div class="stage__txt"><p class="stage__name">${p.h ? esc(nm(p, lang)) : ''}<span class="ai-st ai-st--${p.st}">${t.st[p.st]}</span>${lvlBar(p, tt)}${delBtn(p, es)}</p>` +
      `<h4>${esc(p.h ? p.h[['es', 'en', 'fr', 'de'].indexOf(L)] || p.h[1] : nm(p, lang))}</h4><p>${esc(what)}</p>` +
      ((txt[1] || det.length) ? `<details class="stage__more" data-name="${esc(p.name)}"${OPEN.has(p.name) ? ' open' : ''}><summary><span>${tt.det[0]}</span><span>${tt.det[1]}</span></summary>` +
        (txt[1] ? `<p class="ai-solves"><strong>${t.solves}</strong> ${esc(txt[1])}</p>` : '') +
        (det.length ? `<ul class="stage__list">${det.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : '') + `</details>` : '') +
      tagList(p, lang) + `</div><div class="stage__vis">${vis}${gal}</div>` +
      `<dl class="stage__spec">${rest.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></article>`;
  }

  function card(p, lang, t, tt) {
    const [what, solves] = p[lang] || p.en;
    const k = p.k ? p.k[lang === 'es' ? 0 : 1] : '';
    const cover = p.src || p.video ? `<div class="ai-cover ai-cover--${p.cat}"><span>${esc(ini(nm(p, lang)))}</span>${media(p, '', false, nm(p, lang))}</div>` : '';
    const bar = lvlBar(p, tt);
    return `<article class="ai-card ai-card--t${p.t}">${cover}<div class="ai-body"><header><h4>${esc(nm(p, lang))}</h4>${bar}</header>${delBtn(p, lang === 'es')}` +
      `<p>${esc(what)}</p>${p.t < 3 ? `<p class="ai-solves"><strong>${t.solves}</strong> ${esc(solves)}</p>` : ''}` +
      (k ? `<p class="ai-key">${esc(k)}</p>` : '') +
      `<footer><span class="ai-st ai-st--${p.st}">${t.st[p.st]}</span><span class="project__tags">${p.tags.map(x => `<span>${esc(lang === 'es' ? x : TAG[x] || x)}</span>`).join('')}</span></footer></div></article>`;
  }

  const SOLO_DESTACADOS = true; // de momento se ocultan «Avanzados» y «Menores»: pon false para recuperarlos
  function render() {
    const lang = document.documentElement.lang || 'es';
    const t = (window.I18N[lang] || window.I18N.es).ai, tt = T[lang] || T.en;
    const ver = SOLO_DESTACADOS ? P.filter(p => p.t === 1) : P;
    const cats = ['all', ...new Set(ver.map(p => p.cat))];
    const list = ver.filter(p => cat === 'all' || p.cat === cat);
    root.innerHTML =
            (SOLO_DESTACADOS ? '' : `<div class="ai-filters" role="group" aria-label="${t.filter}">${cats.map(c =>
        `<button type="button" class="ai-chip${c === cat ? ' is-active' : ''}" data-cat="${c}" aria-pressed="${c === cat}">${t.cat[c] || c} <small>${c === 'all' ? P.length : P.filter(p => p.cat === c).length}</small></button>`).join('')}</div>`) +
      [1, 2, 3].map(n => {
        const g = list.filter(p => p.t === n);
        const vis = n > 1 && !abierto[n] ? g.filter(p => p.pin) : g, more = n > 1 && g.length > g.filter(p => p.pin).length;
        return g.length ? `<section class="ai-tier"><h3 class="ai-tier__h"><span>${tt.tier[n - 1]}</span><small>${tt.desc[n - 1]}</small></h3>` +
          (vis.length ? `<div class="ai-grid ai-grid--t${n}">${vis.map(p => n === 1 ? stage(p, lang, t, tt) : card(p, lang, t, tt)).join('')}</div>` : '') +
          (more ? `<p class="ai-morewrap"><button type="button" class="btn btn--ghost ai-more" data-n="${n}" aria-expanded="${abierto[n]}">${abierto[n] ? tt.less : tt.more(g.length - g.filter(p => p.pin).length)}</button></p>` : '') + `</section>` : '';
      }).join('');
    if (window.__reveal) window.__reveal(root);
  }

  root.addEventListener('toggle', e => { const d = e.target; if (d.matches && d.matches('.stage__more')) d.open ? OPEN.add(d.dataset.name) : OPEN.delete(d.dataset.name); }, true);
  root.addEventListener('click', e => {
    const mas = e.target.closest('.ai-more');
    if (mas) { const n = mas.dataset.n; abierto[n] = !abierto[n]; render(); root.querySelector(`.ai-more[data-n="${n}"]`)?.focus(); return; }
    const b = e.target.closest('.ai-chip');
    if (b) { cat = b.dataset.cat; render(); root.querySelector('.ai-chip.is-active').focus(); } // el render destruye el botón: devolver el foco
  });
  // script.js cambia <html lang> al traducir: re-render con el idioma nuevo
  new MutationObserver(render).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  render();

  // Proyectos futuros: assets/data/projects.json (formato en el README). Falla en silencio si no existe
  // o si se abre con file:// (fetch bloqueado).
  fetch('assets/data/projects.json').then(r => r.ok ? r.json() : []).then(l => { PUB = normalize(l); merge(PUB.map(p => ({ ...p }))); render(); }).catch(() => {});

  // Subida desde la propia página: .json + imágenes/vídeos. Se guarda en IndexedDB de ESTE navegador
  // (shortcut: no es público; para publicar, copiar a assets/data y assets/ — ver README).
  const idb = (mode, fn) => new Promise((ok, no) => {
    const r = indexedDB.open('portfolio-ai', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('s');
    r.onerror = () => no(r.error);
    r.onsuccess = () => { const o = fn(r.result.transaction('s', mode).objectStore('s')); o.transaction.oncomplete = () => ok(o.result); o.transaction.onerror = () => no(o.transaction.error); };
  });
  Object.assign(window.AIP, { idb, admin }); // lo usa extras.js
  const apply = saved => {
    const media = Object.fromEntries(Object.entries(saved.files).map(([n, b]) => [n, URL.createObjectURL(b)]));
    merge(normalize(saved.json, media, true));
    // {name, hidden:true} oculta un proyecto del catálogo
    saved.json.filter(j => j && j.hidden).forEach(j => { const i = P.findIndex(x => x.name === j.name); if (i >= 0) P.splice(i, 1); });
  };
  idb('readonly', s => s.get('data')).then(d => { if (d) { apply(d); render(); } }).catch(() => {});

  root.addEventListener('click', async e => {
    const del = e.target.closest('.ai-del');
    if (!del) return;
    if (!confirm((document.documentElement.lang || 'es') === 'es' ? `¿Eliminar «${del.dataset.name}»?` : `Delete "${del.dataset.name}"?`)) return;
    const d = await idb('readonly', s => s.get('data')).catch(() => null);
    if (d) await idb('readwrite', s => s.put({ ...d, json: d.json.filter(j => j.name !== del.dataset.name) }, 'data')).catch(() => {});
    location.reload(); // reload también refresca extras.js
  });
})();
