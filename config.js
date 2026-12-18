/* ===== CONFIGURACIÓN DEL PORTAFOLIO ===== */
const CONFIG = {
  EMAIL: 'tu-correo@ejemplo.com',
  CLAVE_EDITOR: 'david2026',
  CV_URL: 'cv.pdf'
};
const RAW = 'https://dm3986012.github.io/portafolio-_final-/actividades';
const LOCAL = 'https://dm3986012.github.io/NUEVO/evidencias';
const BD2 = 'https://raw.githack.com/dm3986012/bd2-semanas-13-14/main';
const SEM15 = 'https://raw.githack.com/dm3986012/semana-15/main/SEMANA%2015';
const EVIDENCIAS = {
  1: [
    { act: 0, name: 'actividad-1.html', url: RAW + '/semana-01/actividad-1.html' },
    { act: 1, name: 'actividad-2.html', url: RAW + '/semana-01/actividad-2.html' }
  ],
  2: [
    { act: 0, name: 'actividad-1.html', url: RAW + '/semana-02/actividad-1.html' },
    { act: 1, name: 'actividad-2.html', url: RAW + '/semana-02/actividad-2.html' }
  ],
  3: [
    { act: 0, name: 'actividad-1.html', url: RAW + '/semana-03/actividad-1.html' },
    { act: 0, name: '1_GradosTitulos.pdf', url: RAW + '/semana-03/1_GradosTitulos.pdf' },
    { act: 0, name: 'infografia_1_GradosTitulos.png', url: RAW + '/semana-03/infografia_1_GradosTitulos.png' },
    { act: 1, name: 'actividad-2.html', url: RAW + '/semana-03/actividad-2.html' },
    { act: 1, name: '2_Actividad2_CadenaEditorial_EmpresaInformatica.pdf', url: RAW + '/semana-03/2_Actividad2_CadenaEditorial_EmpresaInformatica.pdf' },
    { act: 1, name: 'infografia_2_Actividad2.png', url: RAW + '/semana-03/infografia_2_Actividad2.png' }
  ],
  4: [
    { act: 0, name: 'actividad-1.html', url: RAW + '/semana-04/actividad-1.html' },
    { act: 0, name: 'CadenaEditorial_10_datos.sql', url: RAW + '/semana-04/CadenaEditorial_10_datos%20(1).sql' },
    { act: 0, name: 'Datos_Prueba_Grados_Titulos.sql', url: RAW + '/semana-04/Datos%20de%20Prueba%20-%20Grados%20y%20Titulos%20(1).sql' },
    { act: 0, name: 'EmpresaMaterialInformatico_10_datos.sql', url: RAW + '/semana-04/EmpresaMaterialInformatico_10_datos%20(1).sql' },
    { act: 0, name: 'cadena_editorial_cuestionario_v2.pdf', url: RAW + '/semana-04/cadena_editorial_cuestionario_v2.pdf' },
    { act: 1, name: 'actividad-2.html', url: RAW + '/semana-04/actividad-2.html' }
  ],
  5: [
    { act: 0, name: 'actividad-1.html', url: RAW + '/semana-05/actividad-1.html' },
    { act: 0, name: 'Manual_Azure_SQL_Semana05.pdf', url: RAW + '/semana-05/Manual_Azure_SQL_Semana05.pdf' },
    { act: 0, name: 'Grados_y_Titulos.sql', url: RAW + '/semana-05/Grados_y_Titulos.sql' },
    { act: 0, name: 'Infografia_Azure_SQL_Semana05.pdf', url: RAW + '/semana-05/Infografia_Azure_SQL_Semana05.pdf' },
    { act: 1, name: 'actividad-2.html', url: RAW + '/semana-05/actividad-2.html' }
  ],
  6: [
    { act: 0, name: 'actividad-1.html', url: RAW + '/semana-06/actividad-1.html' },
    { act: 0, name: 'README-actividad-1.md', url: RAW + '/semana-06/README-actividad-1.md' },
    { act: 0, name: 'Informe_sem6.pdf', url: RAW + '/semana-06/Informe_sem6.pdf' },
    { act: 0, name: 'Infografias_Semana_6_Unidas.pdf', url: RAW + '/semana-06/Infografias_Semana_6_Unidas.pdf' },
    { act: 1, name: 'actividad-2.html', url: RAW + '/semana-06/actividad-2.html' }
  ],
  7: [
    { act: 0, name: 'actividad-1.html', url: RAW + '/semana-07/actividad-1.html' },
    { act: 0, name: 'Guia laboratorio.pdf', url: RAW + '/semana-07/Guia%20laboratorio.pdf' },
    { act: 1, name: 'actividad-2.html', url: RAW + '/semana-07/actividad-2.html' },
    { act: 1, name: 'Actividad_2_Guias_Semana_5_MEJORADO_CON_CAPTURAS.pdf', url: RAW + '/semana-07/Actividad_2_Guias_Semana_5_MEJORADO_CON_CAPTURAS.pdf' }
  ],
  8: [
    { act: 0, name: 'actividad-1.html', url: RAW + '/semana-08/actividad-1.html' },
    { act: 0, name: 'Actividad_3_Infografias_Semana_5_REDISENO.pdf', url: RAW + '/semana-08/Actividad_3_Infografias_Semana_5_REDISENO.pdf' },
    { act: 0, name: 'infografias.pdf', url: RAW + '/semana-08/infografias.pdf' },
    { act: 1, name: 'actividad-2.html', url: RAW + '/semana-08/actividad-2.html' },
    { act: 1, name: 'Guia laboratorio-3.pdf', url: RAW + '/semana-08/Guia%20laboratorio-3.pdf' }
  ],
  9: [
    { act: 0, name: 'Modulo_1_Red_Gaming.html', url: LOCAL + '/semana-09/Modulo_1_Red_Gaming.html' },
    { act: 0, name: 'Modulo_2_Auth_Gaming.html', url: LOCAL + '/semana-09/Modulo_2_Auth_Gaming.html' },
    { act: 0, name: 'Modulo_3_Validacion_Gaming.html', url: LOCAL + '/semana-09/Modulo_3_Validacion_Gaming.html' },
    { act: 1, name: 'infografia_sql_server_semana09.jpg', url: LOCAL + '/semana-09/infografia_sql_server_semana09.jpg' }
  ],
  10: [
    { act: 0, name: 'Unidad_1_y_2.pdf', url: LOCAL + '/semana-10/Unidad_1_y_2.pdf' },
    { act: 0, name: 'Unidad_3_y_4.pdf', url: LOCAL + '/semana-10/Unidad_3_y_4.pdf' },
    { act: 1, name: 'sem10.png', url: LOCAL + '/semana-10/sem10.png' }
  ],
  11: [
    { act: 0, name: 'Mundo1_Leccion1.pdf', url: LOCAL + '/semana-11/Mundo1_Leccion1.pdf' },
    { act: 0, name: 'Mundo2_Leccion2.pdf', url: LOCAL + '/semana-11/Mundo2_Leccion2.pdf' },
    { act: 0, name: 'Mundo3_leccion3.pdf', url: LOCAL + '/semana-11/Mundo3_leccion3.pdf' },
    { act: 0, name: 'Mundo4_Leccion4.pdf', url: LOCAL + '/semana-11/Mundo4_Leccion4.pdf' }
  ],
  13: [
    { act: 0, name: 'semana13.html', url: BD2 + '/semana13.html' }
  ],
  14: [
    { act: 0, name: 'semana14.html', url: BD2 + '/semana14.html' }
  ],
  15: [
    { act: 0, name: 'Informe_Mision1_Alfa.html', url: SEM15 + '/Informe_Mision1_Alfa.html' },
    { act: 0, name: 'Informe_Mision2_Bravo.html', url: SEM15 + '/Informe_Mision2_Bravo.html' },
    { act: 0, name: 'Informe_Mision3_Charlie.html', url: SEM15 + '/Informe_Mision3_Charlie.html' },
    { act: 0, name: 'Informe_Mision4_Delta.html', url: SEM15 + '/Informe_Mision4_Delta.html' },
    { act: 0, name: 'Informe_Mision5_Echo.html', url: SEM15 + '/Informe_Mision5_Echo.html' },
    { act: 0, name: 'Informe_Mision6_Foxtrot.html', url: SEM15 + '/Informe_Mision6_Foxtrot.html' },
    { act: 0, name: 'Informe_Mision7_Omega.html', url: SEM15 + '/Informe_Mision7_Omega.html' },
    { act: 1, name: 'INFO_1.html', url: SEM15 + '/INFO_1.html' },
    { act: 1, name: 'INFO_2.html', url: SEM15 + '/INFO_2.html' },
    { act: 1, name: 'INFO_3.html', url: SEM15 + '/INFO_3.html' },
    { act: 1, name: 'INFO_4.html', url: SEM15 + '/INFO_4.html' },
    { act: 1, name: 'INFO_5.html', url: SEM15 + '/INFO_5.html' },
    { act: 1, name: 'INFO_6.html', url: SEM15 + '/INFO_6.html' },
    { act: 1, name: 'INFO_7.html', url: SEM15 + '/INFO_7.html' }
  ]
};

const FRASES = ['Datos con estructura. Ideas con evidencia.', 'SELECT curiosidad FROM ingenieria_de_sistemas;', 'Primero entender el modelo. Después, escribir la consulta.', 'Modelar · Consultar · Documentar'];
const PROYECTOS = [
  { n: 'SQL QUEST', sem: [8], sub: 'Esquemas e Indexación', d: 'Un recorrido por la estructura de una base de datos.', obj: 'Comprender esquemas e indexación.', tec: ['SQL', 'Esquemas', 'Indexación'], repo: '', demo: '#laboratorio', doc: '' },
  { n: 'Manual Azure SQL', sem: [5], sub: 'Grados y Títulos', d: 'Guía práctica de Azure SQL.', obj: 'Documentar el uso de Azure SQL.', tec: ['Azure SQL', 'Manual'], repo: '', demo: '', doc: RAW + '/semana-05/Manual_Azure_SQL_Semana05.pdf' },
  { n: 'Arquitectura Física', sem: [6], sub: 'Almacenamiento', d: 'Cómo se organiza físicamente la información.', obj: 'Entender el almacenamiento.', tec: ['Arquitectura', 'Datos'], repo: '', demo: '', doc: RAW + '/semana-06/Informe_sem6.pdf' },
  { n: 'Cadena Editorial', sem: [3, 4], sub: 'Empresa Informática', d: 'Modelado de una empresa editorial.', obj: 'Modelar entidades y relaciones.', tec: ['Modelado', 'Relaciones'], repo: '', demo: '', doc: RAW + '/semana-03/2_Actividad2_CadenaEditorial_EmpresaInformatica.pdf' },
  { n: 'Lab Gaming · SQL Server', sem: [9], sub: 'Seguridad y Conectividad', d: 'Configuración de red y autenticación SQL Server.', obj: 'SQL Server seguro y estable.', tec: ['SQL Server', 'TCP/IP', 'Auth'], repo: '', demo: '', doc: LOCAL + '/semana-09/Modulo_1_Red_Gaming.html' },
  { n: 'Cyber Lab · Unidades 1-4', sem: [10], sub: 'Admin, Seguridad, Backups', d: 'Laboratorio de administración y monitoreo.', obj: 'Operación segura de SQL Server.', tec: ['SQL Server', 'Backups'], repo: '', demo: '', doc: LOCAL + '/semana-10/Unidad_1_y_2.pdf' },
  { n: 'DB Quest · Mundos 1-4', sem: [11], sub: 'Roles y Permisos', d: 'Autenticación, logins, roles y permisos.', obj: 'Dominar identidades en SQL Server.', tec: ['SQL Server', 'Roles'], repo: '', demo: '', doc: LOCAL + '/semana-11/Mundo1_Leccion1.pdf' },
  { n: 'Auditoría & Monitoreo', sem: [13], sub: 'Profiler, XE, Resource Governor', d: 'Trabajos interactivos de auditoría y monitoreo con Profiler, Extended Events, índices, ACID y Resource Governor.', obj: 'Dominar el monitoreo de SQL Server.', tec: ['SQL Server', 'Profiler', 'XE', 'Resource Governor'], repo: 'https://github.com/dm3986012/bd2-semanas-13-14', demo: BD2 + '/semana13.html', doc: BD2 + '/semana13.html' },
  { n: 'Tuning & Optimización', sem: [14], sub: 'Rendimiento de consultas', d: 'Afinamiento y optimización de consultas SQL: Tuning, planes de ejecución, índices y reestructuración.', obj: 'Optimizar consultas SQL.', tec: ['SQL Server', 'Tuning', 'Índices'], repo: 'https://github.com/dm3986012/bd2-semanas-13-14', demo: BD2 + '/semana14.html', doc: BD2 + '/semana14.html' },
  { n: 'Misiones de Rendimiento SQL', sem: [15], sub: 'Fundamentos y optimización', d: '7 misiones interactivas + 7 infografías sobre rendimiento de consultas SQL.', obj: 'Dominar fundamentos y optimización de consultas.', tec: ['SQL Server', 'Rendimiento', 'Tuning'], repo: 'https://github.com/dm3986012/semana-15', demo: SEM15 + '/Informe_Mision1_Alfa.html', doc: SEM15 + '/INFO_1.html' }
];
const SKILLS = [
  { n: 'Java', cat: 'Lenguajes', lvl: 0, use: [] },
  { n: 'JavaScript', cat: 'Lenguajes', lvl: 0, use: ['Este portafolio'] },
  { n: 'HTML', cat: 'Web', lvl: 0, use: ['Este portafolio'] },
  { n: 'CSS', cat: 'Web', lvl: 0, use: ['Este portafolio'] },
  { n: 'SQL', cat: 'Datos', lvl: 0, use: ['SQL QUEST', 'Laboratorio SQL'] },
  { n: 'MySQL', cat: 'Datos', lvl: 0, use: [] },
  { n: 'Bases de datos', cat: 'Datos', lvl: 0, use: ['Cadena Editorial'] },
  { n: 'GitHub', cat: 'Herramientas', lvl: 0, use: [] },
  { n: 'Visual Studio Code', cat: 'Herramientas', lvl: 0, use: [] }
];
const EXTRA = [];
