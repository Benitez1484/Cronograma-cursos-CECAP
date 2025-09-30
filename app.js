// app.js - JavaScript Principal
// Sistema de Gestión de Cronograma de Cursos

// Configuración de Firebase - ¡TU PROYECTO REAL!
const firebaseConfig = {
    apiKey: "AIzaSyAdIBj3hWe31bmElX9itmrIHTtzUA6Gy6c",
    authDomain: "cronograma-cursos.firebaseapp.com",
    projectId: "cronograma-cursos",
    storageBucket: "cronograma-cursos.firebasestorage.app",
    messagingSenderId: "94091064801",
    appId: "1:94091064801:web:9da2e6f2c318270d494ea0",
    measurementId: "G-BHSB740RJ4"
};

// Variables globales
let courses = [];
let db = null;

// Inicializar Firebase
// Inicializar Firebase
try {
    firebase.initializeApp(firebaseConfig);
    db = firebase.firestore();
    console.log('✅ Firebase conectado exitosamente!');
    console.log('📊 Base de datos lista para usar');
    
    // Verificar conexión real con Firestore
    testFirebaseConnection();
} catch (error) {
    console.error('❌ Error al conectar con Firebase:', error);
    console.log('⚠️ Usando localStorage como respaldo');
    showFirebaseStatus(false, error.message);
}

// Función para verificar la conexión a Firebase
async function testFirebaseConnection() {
    if (!db) {
        console.warn('⚠️ Firebase no está inicializado');
        showFirebaseStatus(false, 'Firebase no inicializado');
        return;
    }
    
    try {
        // Intentar leer la colección de cursos
        console.log('🔍 Probando conexión a Firestore...');
        const testQuery = await db.collection('courses').limit(1).get();
        
        console.log('✅ CONEXIÓN EXITOSA A FIRESTORE');
        console.log(`📚 Documentos encontrados: ${testQuery.size}`);
        console.log('🔗 Proyecto ID:', firebaseConfig.projectId);
        console.log('🌐 Auth Domain:', firebaseConfig.authDomain);
        
        showFirebaseStatus(true, `Conectado a ${firebaseConfig.projectId}`);
        
    } catch (error) {
        console.error('❌ ERROR DE CONEXIÓN A FIRESTORE:', error);
        console.error('Código de error:', error.code);
        console.error('Mensaje:', error.message);
        
        // Mostrar detalles específicos del error
        if (error.code === 'permission-denied') {
            console.warn('⚠️ Permisos denegados - Verifica las reglas de seguridad');
        } else if (error.code === 'unavailable') {
            console.warn('⚠️ Firestore no disponible - Verifica tu conexión a internet');
        }
        
        showFirebaseStatus(false, error.message);
    }
}

// Función para mostrar el estado de Firebase en la UI
function showFirebaseStatus(isConnected, message) {
    // Crear elemento de notificación si no existe
    let statusElement = document.getElementById('firebaseStatus');
    
    if (!statusElement) {
        statusElement = document.createElement('div');
        statusElement.id = 'firebaseStatus';
        statusElement.style.cssText = `
            position: fixed;
            bottom: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 8px;
            font-size: 14px;
            font-weight: 600;
            z-index: 10000;
            display: flex;
            align-items: center;
            gap: 10px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            animation: slideIn 0.3s ease;
        `;
        document.body.appendChild(statusElement);
    }
    
    if (isConnected) {
        statusElement.style.backgroundColor = '#10b981';
        statusElement.style.color = 'white';
        statusElement.innerHTML = `
            <i class="fas fa-check-circle"></i>
            Firebase conectado: ${message}
        `;
    } else {
        statusElement.style.backgroundColor = '#ef4444';
        statusElement.style.color = 'white';
        statusElement.innerHTML = `
            <i class="fas fa-exclamation-circle"></i>
            Firebase error: ${message}
        `;
    }
    
    // Ocultar después de 5 segundos
    setTimeout(() => {
        statusElement.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            statusElement.remove();
        }, 300);
    }, 5000);
}

// Datos iniciales basados en el PDF
const initialCourses = [
    {
        id: '1',
        name: 'Marketing Digital',
        category: 'Marketing',
        startDate: '2025-05-22',
        endDate: '2025-08-07',
        startTime: '08:00',
        endTime: '11:00',
        days: ['Jueves'],
        location: 'Salón',
        instructor: 'Essato Markettin',
        type: 'Curso Vocacional',
        womenParticipants: 15,
        menParticipants: 8,
        description: 'Curso completo de marketing digital que incluye estrategias de redes sociales, publicidad online, SEO, email marketing y análisis de métricas digitales.',
        notes: 'Curso finalizado con excelentes resultados',
        status: 'completed',
        isActive: false
    },
    {
        id: '2',
        name: 'Formulación de Proyectos',
        category: 'Otros',
        startDate: '2025-05-16',
        endDate: '2025-05-23',
        startTime: '11:00',
        endTime: '13:00',
        days: ['Viernes'],
        location: 'Salón',
        instructor: 'Christina Chacon',
        type: 'Taller Especializado',
        womenParticipants: 12,
        menParticipants: 10,
        description: 'Taller intensivo para aprender metodologías de formulación y estructuración de proyectos sociales y productivos.',
        notes: 'Curso con seguimiento personalizado',
        status: 'completed'
    },
    {
        id: '3',
        name: 'Manipulación de Alimentos',
        category: 'Culinaria',
        startDate: '2025-04-28',
        endDate: '2025-04-28',
        startTime: '08:00',
        endTime: '13:00',
        days: ['Lunes'],
        location: 'Salón',
        instructor: 'Chef Santos Canel',
        type: 'Taller Especializado',
        womenParticipants: 20,
        menParticipants: 5,
        description: 'Capacitación integral en normas de higiene, manipulación segura de alimentos y buenas prácticas en la cocina.',
        notes: 'Certificación oficial incluida',
        status: 'completed'
    },
    {
        id: '4',
        name: 'Hongos Ostras',
        category: 'Culinaria',
        startDate: '2025-08-20',
        endDate: '2025-09-24',
        startTime: '08:00',
        endTime: '11:00',
        days: ['Miércoles'],
        location: 'Salón y Carpintería',
        instructor: 'Consultoria Atitlán',
        type: 'Curso Vocacional',
        womenParticipants: 8,
        menParticipants: 12,
        description: 'Curso especializado en cultivo y producción de hongos ostras, incluyendo técnicas de siembra, cuidado y comercialización.',
        notes: '',
        status: 'upcoming'
    },
    {
        id: '5',
        name: 'Prevocacional INEB',
        category: 'Otros',
        startDate: '2025-03-21',
        endDate: '2025-11-14',
        startTime: '15:30',
        endTime: '17:30',
        days: ['Viernes'],
        location: 'Cocina y Carpintería',
        instructor: 'Jessica y Francisco',
        type: 'Taller Prevocacional',
        womenParticipants: 18,
        menParticipants: 15,
        description: 'Programa prevocacional que combina actividades de cocina y carpintería para estudiantes del nivel básico.',
        notes: '',
        status: 'active'
    },
    {
        id: '6',
        name: 'Prevocacional Tzununá',
        category: 'Otros',
        startDate: '2025-03-20',
        endDate: '2025-11-13',
        startTime: '15:30',
        endTime: '17:30',
        days: ['Jueves'],
        location: 'Cocina Y Carpintería',
        instructor: 'Equipo Tzununá',
        type: 'Taller Prevocacional',
        womenParticipants: 16,
        menParticipants: 14,
        description: 'Taller prevocacional específico para la comunidad de Tzununá con enfoque en habilidades prácticas.',
        notes: '',
        status: 'active'
    },
    {
        id: '7',
        name: 'Español Inicial',
        category: 'Idiomas',
        startDate: '2025-08-14',
        endDate: '2025-11-27',
        startTime: '08:30',
        endTime: '10:30',
        days: ['Jueves'],
        location: 'Laboratorio',
        instructor: 'Seño Rebeca',
        type: 'Curso Vocacional',
        womenParticipants: 14,
        menParticipants: 8,
        description: 'Curso de español como segunda lengua para nivel principiante, enfocado en comunicación básica.',
        notes: '',
        status: 'upcoming'
    },
    {
        id: '8',
        name: 'Español Intermedio',
        category: 'Idiomas',
        startDate: '2025-08-14',
        endDate: '2025-11-27',
        startTime: '08:30',
        endTime: '10:30',
        days: ['Martes'],
        location: 'Laboratorio',
        instructor: 'Seño Rebeca',
        type: 'Curso Vocacional',
        womenParticipants: 12,
        menParticipants: 10,
        description: 'Curso de español intermedio con énfasis en gramática avanzada y expresión oral.',
        notes: '',
        status: 'upcoming'
    },
    {
        id: '9',
        name: 'Panadería y Repostería Básica',
        category: 'Culinaria',
        startDate: '2025-05-28',
        endDate: '2025-08-02',
        startTime: '08:00',
        endTime: '12:00',
        days: ['Miércoles'],
        location: 'Cocina de Culinaria',
        instructor: 'Chef Santiago',
        type: 'Curso Vocacional',
        womenParticipants: 16,
        menParticipants: 6,
        description: 'Curso básico de panadería y repostería incluyendo técnicas fundamentales de horneado y decoración.',
        notes: '',
        status: 'active'
    },
    {
        id: '10',
        name: 'Inglés Tzununá',
        category: 'Idiomas',
        startDate: '2025-03-15',
        endDate: '2025-11-29',
        startTime: '14:00',
        endTime: '17:00',
        days: ['Sábado'],
        location: 'Tzununa',
        instructor: 'Antonio Simaj',
        type: 'Curso Vocacional',
        womenParticipants: 12,
        menParticipants: 8,
        description: 'Curso de inglés básico para la comunidad de Tzununá con enfoque en conversación práctica.',
        notes: '',
        status: 'active'
    },
    {
        id: '11',
        name: 'Inglés Chuitzanchaj',
        category: 'Idiomas',
        startDate: '2025-04-30',
        endDate: '2025-10-22',
        startTime: '12:00',
        endTime: '16:00',
        days: ['Miércoles'],
        location: 'Chuitzanchaj',
        instructor: 'Miguel Alvarez',
        type: 'Curso Prevocacional',
        womenParticipants: 14,
        menParticipants: 12,
        description: 'Curso prevocacional de inglés para jóvenes de la comunidad Chuitzanchaj.',
        notes: '',
        status: 'active'
    },
    {
        id: '12',
        name: 'Bordado a mano en Crucetas',
        category: 'Confección',
        startDate: '2025-05-05',
        endDate: '2025-11-30',
        startTime: '08:00',
        endTime: '12:00',
        days: ['Martes'],
        location: 'Salón',
        instructor: 'Josefa Pablo',
        type: 'Curso Vocacional',
        womenParticipants: 22,
        menParticipants: 2,
        description: 'Curso especializado en técnicas tradicionales de bordado a mano usando puntos de cruceta.',
        notes: '',
        status: 'active'
    },
    {
        id: '13',
        name: 'Corte y Confección Intermedio',
        category: 'Confección',
        startDate: '2025-02-04',
        endDate: '2025-11-11',
        startTime: '08:00',
        endTime: '13:00',
        days: ['Martes'],
        location: 'Sala de Confección',
        instructor: 'Felix Ajcalon',
        type: 'Curso Vocacional',
        womenParticipants: 18,
        menParticipants: 4,
        description: 'Curso intermedio de corte y confección con técnicas avanzadas de patronaje y costura.',
        notes: '',
        status: 'active'
    },
    {
        id: '14',
        name: 'Bordado a mano Básico',
        category: 'Confección',
        startDate: '2025-05-14',
        endDate: '2025-08-13',
        startTime: '08:00',
        endTime: '12:00',
        days: ['Miércoles', 'Jueves'],
        location: 'Salón',
        instructor: 'Josefa Pablo',
        type: 'Curso Vocacional',
        womenParticipants: 20,
        menParticipants: 3,
        description: 'Curso básico de bordado a mano con técnicas fundamentales y patrones tradicionales.',
        notes: '',
        status: 'active'
    },
    {
        id: '15',
        name: 'Culinaria Profesional',
        category: 'Culinaria',
        startDate: '2025-02-17',
        endDate: '2025-11-28',
        startTime: '08:00',
        endTime: '13:00',
        days: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'],
        location: 'Cocina de Culinaria',
        instructor: 'Chef Santos, Chef Ramos, Chef Santiago',
        type: 'Curso Vocacional',
        womenParticipants: 25,
        menParticipants: 15,
        description: 'Programa integral de formación culinaria profesional dividido en 3 módulos progresivos que incluye técnicas culinarias, nutrición, gestión de negocios y especialización en diferentes áreas gastronómicas.',
        notes: 'Programa principal con certificación profesional',
        status: 'active',
        isCulinariaModule: true,
        moduleNumber: 0 // Programa principal
    },
    {
        id: '16',
        name: 'Inglés Básico',
        category: 'Idiomas',
        startDate: '2025-05-03',
        endDate: '2025-11-29',
        startTime: '18:00',
        endTime: '20:00',
        days: ['Sábado'],
        location: 'Salón',
        instructor: 'Miguel Alvarez',
        type: 'Curso Vocacional',
        womenParticipants: 16,
        menParticipants: 12,
        description: 'Curso básico de inglés para principiantes con enfoque en conversación práctica y gramática fundamental.',
        notes: '',
        status: 'active'
    },
    {
        id: '17',
        name: 'Inglés Intermedio',
        category: 'Idiomas',
        startDate: '2025-05-04',
        endDate: '2025-11-30',
        startTime: '18:00',
        endTime: '20:00',
        days: ['Domingo'],
        location: 'Salón',
        instructor: 'Miguel Alvarez',
        type: 'Curso Vocacional',
        womenParticipants: 14,
        menParticipants: 10,
        description: 'Curso intermedio de inglés con énfasis en gramática avanzada, vocabulario técnico y conversación fluida.',
        notes: '',
        status: 'active'
    },
    {
        id: '18',
        name: 'Corte y Confección Básica',
        category: 'Confección',
        startDate: '2025-03-31',
        endDate: '2025-11-10',
        startTime: '08:30',
        endTime: '13:00',
        days: ['Lunes'],
        location: 'Sala de Confección',
        instructor: 'Felix Ajcalon',
        type: 'Curso Vocacional',
        womenParticipants: 20,
        menParticipants: 5,
        description: 'Curso introductorio de corte y confección con técnicas básicas de costura, patronaje y confección de prendas simples.',
        notes: '',
        status: 'active'
    },
    {
        id: '19',
        name: 'Contabilidad',
        category: 'Otros',
        startDate: '2025-08-28',
        endDate: '2025-10-30',
        startTime: '08:00',
        endTime: '11:00',
        days: ['Jueves'],
        location: 'Salón',
        instructor: 'Enrique Sacalxot Mejia y Karla Roversi Sacalxot Ochoa',
        type: 'Curso Vocacional',
        womenParticipants: 18,
        menParticipants: 12,
        description: 'Curso de contabilidad básica y intermedia orientado a pequeñas empresas y emprendimientos.',
        notes: '',
        status: 'upcoming'
    }
];

// Cursos del programa Culinaria Profesional por módulos (basado en el PDF)
const culinariaModules = {
    1: [ // Módulo 1 - Fundamentos (17/02/2025 al 25/04/2025)
        {
            id: 'cul-1-1',
            name: 'Tecnología Culinaria',
            startDate: '2025-02-17',
            endDate: '2025-04-21',
            startTime: '08:00',
            endTime: '12:30',
            days: ['Lunes'],
            location: 'Tecnología Culinaria',
            instructor: 'Chef Santos',
            type: 'Curso Vocacional',
            moduleNumber: 1,
            description: 'Fundamentos de tecnología culinaria, equipos de cocina, y técnicas básicas de preparación.'
        },
        {
            id: 'cul-1-2',
            name: 'Nutrición',
            startDate: '2025-02-18',
            endDate: '2025-04-22',
            startTime: '11:00',
            endTime: '13:00',
            days: ['Martes'],
            location: 'Salón',
            instructor: 'Christian Chacon',
            type: 'Curso Vocacional',
            moduleNumber: 1,
            description: 'Principios de nutrición aplicados a la cocina profesional.'
        },
        {
            id: 'cul-1-3',
            name: 'Cocina Guatemalteca',
            startDate: '2025-02-19',
            endDate: '2025-04-23',
            startTime: '08:00',
            endTime: '13:00',
            days: ['Miércoles'],
            location: 'Cocina Culinaria',
            instructor: 'Chef Santos',
            type: 'Curso Vocacional',
            moduleNumber: 1,
            description: 'Técnicas y recetas tradicionales de la cocina guatemalteca.'
        },
        {
            id: 'cul-1-4',
            name: 'Gestión de Negocios',
            startDate: '2025-02-20',
            endDate: '2025-04-24',
            startTime: '08:00',
            endTime: '11:00',
            days: ['Jueves'],
            location: 'Salón',
            instructor: 'Vanessa',
            type: 'Curso Vocacional',
            moduleNumber: 1,
            description: 'Fundamentos de gestión empresarial aplicados al sector gastronómico.'
        },
        {
            id: 'cul-1-5',
            name: 'Inglés Culinario',
            startDate: '2025-02-20',
            endDate: '2025-04-24',
            startTime: '11:00',
            endTime: '13:00',
            days: ['Jueves'],
            location: 'Salón',
            instructor: 'Edin',
            type: 'Curso Vocacional',
            moduleNumber: 1,
            description: 'Vocabulario técnico culinario en inglés.'
        },
        {
            id: 'cul-1-6',
            name: 'Computación Básica',
            startDate: '2025-02-21',
            endDate: '2025-04-25',
            startTime: '09:30',
            endTime: '11:00',
            days: ['Viernes'],
            location: 'Laboratorio',
            instructor: 'Benitez Simón',
            type: 'Curso Vocacional',
            moduleNumber: 1,
            description: 'Fundamentos de computación aplicados a la gastronomía.'
        },
        {
            id: 'cul-1-7',
            name: 'Matemáticas Aplicadas',
            startDate: '2025-02-21',
            endDate: '2025-04-25',
            startTime: '08:00',
            endTime: '09:30',
            days: ['Viernes'],
            location: 'Salón',
            instructor: 'Seño Rebeca',
            type: 'Curso Vocacional',
            moduleNumber: 1,
            description: 'Matemáticas aplicadas a costos y porciones gastronómicas.'
        },
        {
            id: 'cul-1-8',
            name: 'Desarrollo Profesional',
            startDate: '2025-02-21',
            endDate: '2025-04-25',
            startTime: '11:00',
            endTime: '13:00',
            days: ['Viernes'],
            location: 'Salón',
            instructor: 'Estela Simaj',
            type: 'Curso Vocacional',
            moduleNumber: 1,
            description: 'Desarrollo de habilidades profesionales y liderazgo.'
        }
    ],
    2: [ // Módulo 2 - Especialización (05/05/2025 al 25/07/2025)
        {
            id: 'cul-2-1',
            name: 'Cocina Internacional',
            startDate: '2025-05-05',
            endDate: '2025-07-21',
            startTime: '08:00',
            endTime: '13:00',
            days: ['Lunes'],
            location: 'Cocina Culinaria',
            instructor: 'Chef Santos',
            type: 'Curso Vocacional',
            moduleNumber: 2,
            description: 'Técnicas y recetas de cocinas internacionales.'
        },
        {
            id: 'cul-2-2',
            name: 'Cocina de Desayuno',
            startDate: '2025-05-06',
            endDate: '2025-07-22',
            startTime: '08:00',
            endTime: '13:00',
            days: ['Martes'],
            location: 'Cocina Culinaria',
            instructor: 'Chef Jorge',
            type: 'Curso Vocacional',
            moduleNumber: 2,
            description: 'Especialización en preparación de desayunos y brunchs.'
        },
        {
            id: 'cul-2-3',
            name: 'Panadería y Pastelería',
            startDate: '2025-05-07',
            endDate: '2025-07-23',
            startTime: '08:00',
            endTime: '13:00',
            days: ['Miércoles'],
            location: 'Cocina Culinaria',
            instructor: 'Chef Santiago',
            type: 'Curso Vocacional',
            moduleNumber: 2,
            description: 'Técnicas avanzadas de panadería y pastelería.'
        },
        {
            id: 'cul-2-4',
            name: 'Matemáticas Culinarias',
            startDate: '2025-05-09',
            endDate: '2025-07-25',
            startTime: '08:00',
            endTime: '09:30',
            days: ['Viernes'],
            location: 'Salón',
            instructor: 'Seño Rebeca',
            type: 'Curso Vocacional',
            moduleNumber: 2,
            description: 'Cálculos avanzados aplicados a la gastronomía.'
        },
        {
            id: 'cul-2-5',
            name: 'Computación Gastronómica',
            startDate: '2025-05-09',
            endDate: '2025-07-25',
            startTime: '09:30',
            endTime: '11:00',
            days: ['Viernes'],
            location: 'Laboratorio',
            instructor: 'Benitez Simón',
            type: 'Curso Vocacional',
            moduleNumber: 2,
            description: 'Herramientas digitales para la gestión gastronómica.'
        },
        {
            id: 'cul-2-6',
            name: 'Inglés Gastronómico',
            startDate: '2025-05-08',
            endDate: '2025-07-24',
            startTime: '11:00',
            endTime: '13:00',
            days: ['Jueves'],
            location: 'Salón',
            instructor: 'Profe Edin',
            type: 'Curso Vocacional',
            moduleNumber: 2,
            description: 'Inglés técnico especializado en gastronomía.'
        },
        {
            id: 'cul-2-7',
            name: 'Salud Nutricional Comunitaria',
            startDate: '2025-05-09',
            endDate: '2025-07-25',
            startTime: '11:00',
            endTime: '13:00',
            days: ['Viernes'],
            location: 'Salón',
            instructor: 'Christian Chacon',
            type: 'Taller Especializado',
            moduleNumber: 2,
            description: 'Nutrición comunitaria y salud pública.'
        },
        {
            id: 'cul-2-8',
            name: 'Marketing Digital Gastronómico',
            startDate: '2025-05-08',
            endDate: '2025-07-24',
            startTime: '08:00',
            endTime: '11:00',
            days: ['Jueves'],
            location: 'Salón',
            instructor: 'Essato Markettin',
            type: 'Curso Vocacional',
            moduleNumber: 2,
            description: 'Marketing digital especializado para negocios gastronómicos.'
        }
    ],
    3: [ // Módulo 3 - Profesionalización (04/08/2025 al 24/10/2025)
        {
            id: 'cul-3-1',
            name: 'Inglés-Culinaria Avanzado',
            startDate: '2025-08-08',
            endDate: '2025-10-24',
            startTime: '09:00',
            endTime: '13:00',
            days: ['Viernes'],
            location: 'Salón',
            instructor: 'Profe Edin',
            type: 'Curso Vocacional',
            moduleNumber: 3,
            description: 'Inglés avanzado aplicado a la industria culinaria internacional.'
        },
        {
            id: 'cul-3-2',
            name: 'Computación Culinaria Avanzada',
            startDate: '2025-08-07',
            endDate: '2025-10-23',
            startTime: '11:00',
            endTime: '13:00',
            days: ['Jueves'],
            location: 'Laboratorio',
            instructor: 'Benitez Simón',
            type: 'Curso Vocacional',
            moduleNumber: 3,
            description: 'Software especializado para gestión de restaurantes.'
        },
        {
            id: 'cul-3-3',
            name: 'Cocina Dietética',
            startDate: '2025-08-04',
            endDate: '2025-10-20',
            startTime: '08:00',
            endTime: '12:00',
            days: ['Lunes'],
            location: 'Cocina Culinaria',
            instructor: 'Chef Santos',
            type: 'Curso Vocacional',
            moduleNumber: 3,
            description: 'Preparación de alimentos para dietas especializadas.'
        },
        {
            id: 'cul-3-4',
            name: 'Cocina Ecológica',
            startDate: '2025-08-04',
            endDate: '2025-10-20',
            startTime: '13:00',
            endTime: '17:00',
            days: ['Lunes'],
            location: 'Cocina Culinaria',
            instructor: 'Chef Santos',
            type: 'Curso Vocacional',
            moduleNumber: 3,
            description: 'Cocina sustentable y uso de ingredientes orgánicos.'
        },
        {
            id: 'cul-3-5',
            name: 'Cocina Creativa',
            startDate: '2025-08-05',
            endDate: '2025-10-21',
            startTime: '08:00',
            endTime: '13:00',
            days: ['Martes'],
            location: 'Cocina Culinaria',
            instructor: 'Chef Ramos',
            type: 'Curso Vocacional',
            moduleNumber: 3,
            description: 'Técnicas avanzadas de creatividad culinaria y presentación.'
        },
        {
            id: 'cul-3-6',
            name: 'Repostería Profesional',
            startDate: '2025-08-06',
            endDate: '2025-10-22',
            startTime: '08:00',
            endTime: '13:00',
            days: ['Miércoles'],
            location: 'Cocina Culinaria',
            instructor: 'Chef Santiago',
            type: 'Curso Vocacional',
            moduleNumber: 3,
            description: 'Repostería profesional y técnicas de decoración avanzada.'
        },
        {
            id: 'cul-3-7',
            name: 'Contabilidad Culinaria',
            startDate: '2025-08-28',
            endDate: '2025-10-30',
            startTime: '08:00',
            endTime: '11:00',
            days: ['Jueves'],
            location: 'Salón',
            instructor: 'Enrique Sacalxot y Karla Roversi',
            type: 'Curso Vocacional',
            moduleNumber: 3,
            description: 'Contabilidad especializada para negocios gastronómicos.'
        },
        {
            id: 'cul-3-8',
            name: 'Matemáticas Culinarias Avanzadas',
            startDate: '2025-08-08',
            endDate: '2025-10-24',
            startTime: '08:00',
            endTime: '09:00',
            days: ['Viernes'],
            location: 'Salón',
            instructor: 'Seño Rebeca',
            type: 'Curso Vocacional',
            moduleNumber: 3,
            description: 'Cálculos complejos para producción industrial gastronómica.'
        }
    ]
};

// Funciones de gestión de datos
function loadCourses() {
    try {
        const storedCourses = localStorage.getItem('courses_data');
        if (storedCourses) {
            courses = JSON.parse(storedCourses);
        } else {
            // Combinar cursos iniciales con módulos de culinaria
            courses = [...initialCourses];
            
            // Agregar cursos de módulos de culinaria
            Object.values(culinariaModules).forEach(moduleArray => {
                moduleArray.forEach(moduleCourse => {
                    courses.push({
                        ...moduleCourse,
                        category: 'Culinaria',
                        isCulinariaModule: true,
                        womenParticipants: Math.floor(Math.random() * 15) + 5,
                        menParticipants: Math.floor(Math.random() * 10) + 2,
                        status: getCourseStatus({
                            startDate: moduleCourse.startDate,
                            endDate: moduleCourse.endDate
                        }),
                        notes: `Parte del Módulo ${moduleCourse.moduleNumber} - Culinaria Profesional`
                    });
                });
            });
            
            saveCourses();
        }
    } catch (error) {
        console.error('Error loading courses:', error);
        courses = initialCourses;
    }
}

function saveCourses() {
    try {
        localStorage.setItem('courses_data', JSON.stringify(courses));
    } catch (error) {
        console.error('Error saving courses:', error);
    }
}

// Guardar cursos en Firebase
async function saveCourses() {
    if (db) {
        try {
            const batch = db.batch();
            courses.forEach(course => {
                const courseRef = db.collection('courses').doc(course.id);
                batch.set(courseRef, course);
            });
            await batch.commit();
            console.log('💾 Cursos guardados en Firebase');
        } catch (error) {
            console.error('Error guardando en Firebase:', error);
            // Fallback a localStorage
            localStorage.setItem('courses_data', JSON.stringify(courses));
            console.log('💾 Cursos guardados en localStorage (respaldo)');
        }
    } else {
        localStorage.setItem('courses_data', JSON.stringify(courses));
        console.log('💾 Cursos guardados en localStorage');
    }
}

// Cargar cursos desde Firebase
async function loadCourses() {
    if (db) {
        try {
            const snapshot = await db.collection('courses').get();
            if (!snapshot.empty) {
                courses = snapshot.docs.map(doc => doc.data());
                console.log(`📚 ${courses.length} cursos cargados desde Firebase`);
                return;
            } else {
                console.log('📝 No hay cursos en Firebase, cargando datos iniciales...');
            }
        } catch (error) {
            console.error('Error cargando desde Firebase:', error);
        }
    }
    
    // Fallback a localStorage o datos iniciales
    const storedCourses = localStorage.getItem('courses_data');
    if (storedCourses) {
        courses = JSON.parse(storedCourses);
        console.log(`📚 ${courses.length} cursos cargados desde localStorage`);
    } else {
        // Combinar cursos iniciales con módulos de culinaria
        courses = [...initialCourses];
        
        // Agregar cursos de módulos de culinaria
        Object.values(culinariaModules).forEach(moduleArray => {
            moduleArray.forEach(moduleCourse => {
                courses.push({
                    ...moduleCourse,
                    category: 'Culinaria',
                    isCulinariaModule: true,
                    womenParticipants: Math.floor(Math.random() * 15) + 5,
                    menParticipants: Math.floor(Math.random() * 10) + 2,
                    status: getCourseStatus({
                        startDate: moduleCourse.startDate,
                        endDate: moduleCourse.endDate
                    }),
                    notes: `Parte del Módulo ${moduleCourse.moduleNumber} - Culinaria Profesional`
                });
            });
        });
        
        console.log('📚 Datos iniciales cargados');
        await saveCourses();
    }
}

// Función para determinar el estado de un curso
function getCourseStatus(course) {
    const now = new Date();
    const startDate = new Date(course.startDate);
    const endDate = new Date(course.endDate);
    
    if (course.status) return course.status;
    if (course.isActive === false) return 'completed';
    if (now < startDate) return 'upcoming';
    if (now > endDate) return 'completed';
    return 'active';
}

// Funciones de utilidad
function formatDate(dateString) {
    const options = { 
        year: 'numeric', 
        month: '2-digit', 
        day: '2-digit' 
    };
    return new Date(dateString).toLocaleDateString('es-GT', options);
}

function formatTime(timeString) {
    return timeString;
}

function getDayName(dayNumber) {
    const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    return days[dayNumber];
}

function getStatusText(status) {
    switch (status) {
        case 'active': return 'En Progreso';
        case 'completed': return 'Finalizado';
        case 'upcoming': return 'Próximo';
        case 'cancelled': return 'Cancelado';
        default: return 'Desconocido';
    }
}

function getStatusColor(status) {
    switch (status) {
        case 'active': return 'var(--success-color)';
        case 'completed': return 'var(--gray-500)';
        case 'upcoming': return 'var(--warning-color)';
        case 'cancelled': return 'var(--error-color)';
        default: return 'var(--gray-400)';
    }
}

// Funciones de navegación móvil
function toggleMobileNav() {
    const navList = document.querySelector('.nav-list');
    if (navList) {
        navList.classList.toggle('active');
    }
}

// Funciones de validación
function validateCourseData(courseData) {
    const errors = [];
    
    if (!courseData.name || courseData.name.trim() === '') {
        errors.push('El nombre del curso es obligatorio');
    }
    
    if (!courseData.category || courseData.category.trim() === '') {
        errors.push('La categoría es obligatoria');
    }
    
    if (!courseData.startDate) {
        errors.push('La fecha de inicio es obligatoria');
    }
    
    if (!courseData.endDate) {
        errors.push('La fecha de finalización es obligatoria');
    }
    
    if (courseData.startDate && courseData.endDate && courseData.startDate > courseData.endDate) {
        errors.push('La fecha de finalización debe ser posterior a la fecha de inicio');
    }
    
    if (!courseData.startTime) {
        errors.push('La hora de inicio es obligatoria');
    }
    
    if (!courseData.endTime) {
        errors.push('La hora de finalización es obligatoria');
    }
    
    if (courseData.startTime && courseData.endTime && courseData.startTime >= courseData.endTime) {
        errors.push('La hora de finalización debe ser posterior a la hora de inicio');
    }
    
    if (!courseData.days || courseData.days.length === 0) {
        errors.push('Debe seleccionar al menos un día');
    }
    
    if (!courseData.location || courseData.location.trim() === '') {
        errors.push('La ubicación es obligatoria');
    }
    
    if (!courseData.instructor || courseData.instructor.trim() === '') {
        errors.push('El instructor es obligatorio');
    }
    
    if (!courseData.type || courseData.type.trim() === '') {
        errors.push('El tipo de curso es obligatorio');
    }
    
    return errors;
}

function hasScheduleConflict(courseData, excludeId = null) {
    return courses.some(course => {
        if (excludeId && course.id === excludeId) return false;
        
        // Verificar si es la misma ubicación
        if (course.location.toLowerCase().trim() !== courseData.location.toLowerCase().trim()) {
            return false;
        }
        
        // Verificar si hay días en común
        const hasOverlappingDays = course.days.some(day => 
            courseData.days.includes(day)
        );
        if (!hasOverlappingDays) return false;
        
        // Verificar si los rangos de fechas se superponen
        const courseStart = new Date(course.startDate);
        const courseEnd = new Date(course.endDate);
        const newStart = new Date(courseData.startDate);
        const newEnd = new Date(courseData.endDate);
        
        if (courseEnd < newStart || courseStart > newEnd) return false;
        
        // Verificar si los horarios se superponen
        const courseStartTime = course.startTime;
        const courseEndTime = course.endTime;
        const newStartTime = courseData.startTime;
        const newEndTime = courseData.endTime;
        
        return !(courseEndTime <= newStartTime || courseStartTime >= newEndTime);
    });
}

// Funciones de filtrado y búsqueda
function filterCoursesByCategory(category) {
    if (!category) return courses;
    return courses.filter(course => course.category === category);
}

function filterCoursesByStatus(status) {
    if (!status) return courses;
    return courses.filter(course => getCourseStatus(course) === status);
}

function searchCourses(searchTerm) {
    if (!searchTerm) return courses;
    const term = searchTerm.toLowerCase();
    return courses.filter(course => 
        course.name.toLowerCase().includes(term) ||
        course.instructor.toLowerCase().includes(term) ||
        course.location.toLowerCase().includes(term) ||
        course.description.toLowerCase().includes(term)
    );
}

// Funciones de estadísticas
function getCourseStats() {
    const stats = {
        total: courses.length,
        active: courses.filter(c => getCourseStatus(c) === 'active').length,
        completed: courses.filter(c => getCourseStatus(c) === 'completed').length,
        upcoming: courses.filter(c => getCourseStatus(c) === 'upcoming').length,
        totalParticipants: courses.reduce((sum, c) => 
            sum + (c.womenParticipants || 0) + (c.menParticipants || 0), 0),
        womenParticipants: courses.reduce((sum, c) => sum + (c.womenParticipants || 0), 0),
        menParticipants: courses.reduce((sum, c) => sum + (c.menParticipants || 0), 0),
        locations: [...new Set(courses.map(c => c.location))].length,
        categories: {}
    };
    
    // Contar cursos por categoría
    courses.forEach(course => {
        stats.categories[course.category] = (stats.categories[course.category] || 0) + 1;
    });
    
    return stats;
}

// Función para obtener cursos de hoy
function getTodaysCourses() {
    const today = new Date();
    const dayName = getDayName(today.getDay());
    
    return courses.filter(course => {
        const courseStart = new Date(course.startDate);
        const courseEnd = new Date(course.endDate);
        const courseStatus = getCourseStatus(course);
        
        return courseStart <= today && 
               courseEnd >= today && 
               course.days.includes(dayName) &&
               courseStatus === 'active';
    }).sort((a, b) => a.startTime.localeCompare(b.startTime));
}

// Función para obtener próximos inicios
function getUpcomingCourses(limit = 5) {
    const today = new Date();
    return courses
        .filter(course => new Date(course.startDate) > today)
        .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
        .slice(0, limit);
}

// Función para obtener cursos que finalizan pronto
function getEndingSoonCourses(limit = 5) {
    const today = new Date();
    const oneMonthFromNow = new Date();
    oneMonthFromNow.setMonth(today.getMonth() + 1);
    
    return courses
        .filter(course => {
            const endDate = new Date(course.endDate);
            return endDate > today && endDate <= oneMonthFromNow && getCourseStatus(course) === 'active';
        })
        .sort((a, b) => new Date(a.endDate) - new Date(b.endDate))
        .slice(0, limit);
}

// Inicialización
document.addEventListener('DOMContentLoaded', async function() {
    console.log('🚀 Iniciando aplicación...');
    await loadCourses();
    
    // Cerrar navegación móvil al hacer clic fuera
    document.addEventListener('click', function(e) {
        const nav = document.querySelector('.nav-list');
        const toggle = document.querySelector('.nav-toggle');
        
        if (nav && nav.classList.contains('active') && 
            !nav.contains(e.target) && !toggle.contains(e.target)) {
            nav.classList.remove('active');
        }
    });
});

// Exportar funciones para uso en otros archivos
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        courses,
        loadCourses,
        saveCourses,
        getCourseStatus,
        getStatusText,
        formatDate,
        formatTime,
        validateCourseData,
        hasScheduleConflict,
        getCourseStats,
        getTodaysCourses,
        getUpcomingCourses,
        getEndingSoonCourses,
        filterCoursesByCategory,
        filterCoursesByStatus,
        searchCourses
    };
}