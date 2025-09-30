// culinaria.js - JavaScript específico para el programa Culinaria Profesional

// Datos específicos de los módulos de Culinaria basados en el PDF
const culinariaProgram = {
    modules: {
        1: {
            id: 1,
            name: "Fundamentos Culinarios",
            period: "17 Febrero - 25 Abril 2025",
            description: "Establece las bases sólidas de la cocina profesional con conocimientos en tecnología culinaria, nutrición, cocina guatemalteca y gestión de negocios.",
            status: "active",
            progress: 75,
            subjects: [
                {
                    id: "cul-1-1",
                    name: "Tecnología Culinaria",
                    instructor: "Chef Santos",
                    schedule: "Lunes 8:00am - 12:30pm",
                    location: "Tecnología Culinaria",
                    status: "active",
                    description: "Fundamentos de tecnología culinaria, equipos de cocina, y técnicas básicas de preparación.",
                    progress: 85
                },
                {
                    id: "cul-1-2",
                    name: "Nutrición",
                    instructor: "Christian Chacon",
                    schedule: "Martes 11:00am - 1:00pm",
                    location: "Salón",
                    status: "active",
                    description: "Principios de nutrición aplicados a la cocina profesional.",
                    progress: 80
                },
                {
                    id: "cul-1-3",
                    name: "Cocina Guatemalteca",
                    instructor: "Chef Santos",
                    schedule: "Miércoles 8:00am - 1:00pm",
                    location: "Cocina Culinaria",
                    status: "active",
                    description: "Técnicas y recetas tradicionales de la cocina guatemalteca.",
                    progress: 75
                },
                {
                    id: "cul-1-4",
                    name: "Gestión de Negocios",
                    instructor: "Vanessa",
                    schedule: "Jueves 8:00am - 11:00am",
                    location: "Salón",
                    status: "active",
                    description: "Fundamentos de gestión empresarial aplicados al sector gastronómico.",
                    progress: 70
                },
                {
                    id: "cul-1-5",
                    name: "Inglés Culinario",
                    instructor: "Edin",
                    schedule: "Jueves 11:00am - 1:00pm",
                    location: "Salón",
                    status: "active",
                    description: "Vocabulario técnico culinario en inglés.",
                    progress: 65
                },
                {
                    id: "cul-1-6",
                    name: "Computación Básica",
                    instructor: "Benitez Simón",
                    schedule: "Viernes 9:30am - 11:00am",
                    location: "Laboratorio",
                    status: "active",
                    description: "Fundamentos de computación aplicados a la gastronomía.",
                    progress: 80
                },
                {
                    id: "cul-1-7",
                    name: "Matemáticas Aplicadas",
                    instructor: "Seño Rebeca",
                    schedule: "Viernes 8:00am - 9:30am",
                    location: "Salón",
                    status: "active",
                    description: "Matemáticas aplicadas a costos y porciones gastronómicas.",
                    progress: 75
                },
                {
                    id: "cul-1-8",
                    name: "Desarrollo Profesional",
                    instructor: "Estela Simaj",
                    schedule: "Viernes 11:00am - 1:00pm",
                    location: "Salón",
                    status: "active",
                    description: "Desarrollo de habilidades profesionales y liderazgo.",
                    progress: 70
                }
            ]
        },
        2: {
            id: 2,
            name: "Especialización Gastronómica",
            period: "5 Mayo - 25 Julio 2025",
            description: "Profundiza en técnicas especializadas con cocina internacional, panadería, pastelería y desarrollo de habilidades computacionales y de marketing.",
            status: "upcoming",
            progress: 0,
            subjects: [
                {
                    id: "cul-2-1",
                    name: "Cocina Internacional",
                    instructor: "Chef Santos",
                    schedule: "Lunes 8:00am - 1:00pm",
                    location: "Cocina Culinaria",
                    status: "upcoming",
                    description: "Técnicas y recetas de cocinas internacionales.",
                    progress: 0
                },
                {
                    id: "cul-2-2",
                    name: "Cocina de Desayuno",
                    instructor: "Chef Jorge",
                    schedule: "Martes 8:00am - 1:00pm",
                    location: "Cocina Culinaria",
                    status: "upcoming",
                    description: "Especialización en preparación de desayunos y brunchs.",
                    progress: 0
                },
                {
                    id: "cul-2-3",
                    name: "Panadería y Pastelería",
                    instructor: "Chef Santiago",
                    schedule: "Miércoles 8:00am - 1:00pm",
                    location: "Cocina Culinaria",
                    status: "upcoming",
                    description: "Técnicas avanzadas de panadería y pastelería.",
                    progress: 0
                },
                {
                    id: "cul-2-4",
                    name: "Matemáticas Culinarias",
                    instructor: "Seño Rebeca",
                    schedule: "Viernes 8:00am - 9:30am",
                    location: "Salón",
                    status: "upcoming",
                    description: "Cálculos avanzados aplicados a la gastronomía.",
                    progress: 0
                },
                {
                    id: "cul-2-5",
                    name: "Computación Gastronómica",
                    instructor: "Benitez Simón",
                    schedule: "Viernes 9:30am - 11:00am",
                    location: "Laboratorio",
                    status: "upcoming",
                    description: "Herramientas digitales para la gestión gastronómica.",
                    progress: 0
                },
                {
                    id: "cul-2-6",
                    name: "Inglés Gastronómico",
                    instructor: "Profe Edin",
                    schedule: "Jueves 11:00am - 1:00pm",
                    location: "Salón",
                    status: "upcoming",
                    description: "Inglés técnico especializado en gastronomía.",
                    progress: 0
                },
                {
                    id: "cul-2-7",
                    name: "Salud Nutricional Comunitaria",
                    instructor: "Christian Chacon",
                    schedule: "Viernes 11:00am - 1:00pm",
                    location: "Salón",
                    status: "upcoming",
                    description: "Nutrición comunitaria y salud pública.",
                    progress: 0
                },
                {
                    id: "cul-2-8",
                    name: "Marketing Digital Gastronómico",
                    instructor: "Essato Markettin",
                    schedule: "Jueves 8:00am - 11:00am",
                    location: "Salón",
                    status: "upcoming",
                    description: "Marketing digital especializado para negocios gastronómicos.",
                    progress: 0
                }
            ]
        },
        3: {
            id: 3,
            name: "Profesionalización Culinaria",
            period: "4 Agosto - 24 Octubre 2025",
            description: "Culmina tu formación con cocina creativa, técnicas dietéticas y ecológicas, repostería profesional y preparación integral para la industria gastronómica.",
            status: "pending",
            progress: 0,
            subjects: [
                {
                    id: "cul-3-1",
                    name: "Inglés-Culinaria Avanzado",
                    instructor: "Profe Edin",
                    schedule: "Viernes 9:00am - 1:00pm",
                    location: "Salón",
                    status: "pending",
                    description: "Inglés avanzado aplicado a la industria culinaria internacional.",
                    progress: 0
                },
                {
                    id: "cul-3-2",
                    name: "Computación Culinaria Avanzada",
                    instructor: "Benitez Simón",
                    schedule: "Jueves 11:00am - 1:00pm",
                    location: "Laboratorio",
                    status: "pending",
                    description: "Software especializado para gestión de restaurantes.",
                    progress: 0
                },
                {
                    id: "cul-3-3",
                    name: "Cocina Dietética",
                    instructor: "Chef Santos",
                    schedule: "Lunes 8:00am - 12:00pm",
                    location: "Cocina Culinaria",
                    status: "pending",
                    description: "Preparación de alimentos para dietas especializadas.",
                    progress: 0
                },
                {
                    id: "cul-3-4",
                    name: "Cocina Ecológica",
                    instructor: "Chef Santos",
                    schedule: "Lunes 1:00pm - 5:00pm",
                    location: "Cocina Culinaria",
                    status: "pending",
                    description: "Cocina sustentable y uso de ingredientes orgánicos.",
                    progress: 0
                },
                {
                    id: "cul-3-5",
                    name: "Cocina Creativa",
                    instructor: "Chef Ramos",
                    schedule: "Martes 8:00am - 1:00pm",
                    location: "Cocina Culinaria",
                    status: "pending",
                    description: "Técnicas avanzadas de creatividad culinaria y presentación.",
                    progress: 0
                },
                {
                    id: "cul-3-6",
                    name: "Repostería Profesional",
                    instructor: "Chef Santiago",
                    schedule: "Miércoles 8:00am - 1:00pm",
                    location: "Cocina Culinaria",
                    status: "pending",
                    description: "Repostería profesional y técnicas de decoración avanzada.",
                    progress: 0
                },
                {
                    id: "cul-3-7",
                    name: "Contabilidad Culinaria",
                    instructor: "Enrique Sacalxot y Karla Roversi",
                    schedule: "Jueves 8:00am - 11:00am",
                    location: "Salón",
                    status: "pending",
                    description: "Contabilidad especializada para negocios gastronómicos.",
                    progress: 0
                },
                {
                    id: "cul-3-8",
                    name: "Matemáticas Culinarias Avanzadas",
                    instructor: "Seño Rebeca",
                    schedule: "Viernes 8:00am - 9:00am",
                    location: "Salón",
                    status: "pending",
                    description: "Cálculos complejos para producción industrial gastronómica.",
                    progress: 0
                }
            ]
        }
    }
};

// Variables globales para la página de culinaria
let culinariaStats = {
    totalSubjects: 0,
    totalStudents: 40,
    femaleStudents: 25,
    maleStudents: 15,
    graduatedStudents: 0
};

// Inicialización de la página de culinaria
document.addEventListener('DOMContentLoaded', function() {
    initCulinariaPage();
});

function initCulinariaPage() {
    loadCulinariaData();
    updateCulinariaStats();
    displayModules();
    setupModuleInteractions();
    updateProgressCharts();
}

// Cargar datos de culinaria
function loadCulinariaData() {
    // Contar total de materias
    culinariaStats.totalSubjects = Object.values(culinariaProgram.modules)
        .reduce((total, module) => total + module.subjects.length, 0);
    
    // Obtener estudiantes del curso principal de Culinaria Profesional
    const mainCourse = courses.find(c => c.name === 'Culinaria Profesional' && !c.isCulinariaModule);
    if (mainCourse) {
        culinariaStats.totalStudents = (mainCourse.womenParticipants || 0) + (mainCourse.menParticipants || 0);
        culinariaStats.femaleStudents = mainCourse.womenParticipants || 0;
        culinariaStats.maleStudents = mainCourse.menParticipants || 0;
    }
}

// Actualizar estadísticas
function updateCulinariaStats() {
    document.getElementById('totalCulinariaSubjects').textContent = culinariaStats.totalSubjects;
    document.getElementById('culinariaParticipants').textContent = culinariaStats.totalStudents;
    document.getElementById('currentStudents').textContent = culinariaStats.totalStudents;
    document.getElementById('femaleStudents').textContent = culinariaStats.femaleStudents;
    document.getElementById('maleStudents').textContent = culinariaStats.maleStudents;
    document.getElementById('graduatedStudents').textContent = culinariaStats.graduatedStudents;
}

// Mostrar módulos
function displayModules() {
    Object.values(culinariaProgram.modules).forEach(module => {
        displayModule(module);
    });
}

// Mostrar un módulo específico
function displayModule(module) {
    const subjectsContainer = document.getElementById(`module${module.id}Subjects`);
    if (!subjectsContainer) return;
    
    subjectsContainer.innerHTML = module.subjects.map(subject => {
        const statusIcon = getSubjectStatusIcon(subject.status);
        const statusColor = getSubjectStatusColor(subject.status);
        
        return `
            <div class="subject-card status-${subject.status}" onclick="showSubjectDetail('${subject.id}')">
                <div class="subject-header">
                    <div class="subject-status-indicator">
                        <i class="fas ${statusIcon}" style="color: ${statusColor}"></i>
                    </div>
                    <div class="subject-progress-circle">
                        <svg class="progress-ring" width="40" height="40">
                            <circle class="progress-ring-circle"
                                    stroke-width="3"
                                    stroke="var(--gray-300)"
                                    fill="transparent"
                                    r="16"
                                    cx="20"
                                    cy="20"/>
                            <circle class="progress-ring-progress"
                                    stroke-width="3"
                                    stroke="${statusColor}"
                                    fill="transparent"
                                    r="16"
                                    cx="20"
                                    cy="20"
                                    stroke-dasharray="${2 * Math.PI * 16}"
                                    stroke-dashoffset="${2 * Math.PI * 16 * (1 - subject.progress / 100)}"
                                    transform="rotate(-90 20 20)"/>
                        </svg>
                        <span class="progress-percentage">${subject.progress}%</span>
                    </div>
                </div>
                
                <div class="subject-content">
                    <h4 class="subject-title">${subject.name}</h4>
                    <p class="subject-instructor">
                        <i class="fas fa-user"></i>
                        ${subject.instructor}
                    </p>
                    <p class="subject-schedule">
                        <i class="fas fa-clock"></i>
                        ${subject.schedule}
                    </p>
                    <p class="subject-location">
                        <i class="fas fa-map-marker-alt"></i>
                        ${subject.location}
                    </p>
                    <p class="subject-description">${subject.description}</p>
                </div>
                
                <div class="subject-footer">
                    <span class="subject-status-text">${getSubjectStatusText(subject.status)}</span>
                    <div class="subject-actions">
                        <button class="btn-action" onclick="event.stopPropagation(); editSubject('${subject.id}')" title="Editar materia">
                            <i class="fas fa-edit"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Obtener ícono de estado de materia
function getSubjectStatusIcon(status) {
    switch (status) {
        case 'active': return 'fa-play-circle';
        case 'upcoming': return 'fa-clock';
        case 'pending': return 'fa-hourglass-half';
        case 'completed': return 'fa-check-circle';
        default: return 'fa-circle';
    }
}

// Obtener color de estado de materia
function getSubjectStatusColor(status) {
    switch (status) {
        case 'active': return 'var(--success-color)';
        case 'upcoming': return 'var(--warning-color)';
        case 'pending': return 'var(--gray-400)';
        case 'completed': return 'var(--primary-color)';
        default: return 'var(--gray-400)';
    }
}

// Obtener texto de estado de materia
function getSubjectStatusText(status) {
    switch (status) {
        case 'active': return 'En Progreso';
        case 'upcoming': return 'Próximo';
        case 'pending': return 'Pendiente';
        case 'completed': return 'Completado';
        default: return 'Sin Estado';
    }
}

// Mostrar detalles de materia
function showSubjectDetail(subjectId) {
    const subject = findSubjectById(subjectId);
    if (!subject) return;
    
    // Crear y mostrar modal de detalles
    const modal = createSubjectDetailModal(subject);
    document.body.appendChild(modal);
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Encontrar materia por ID
function findSubjectById(subjectId) {
    for (const module of Object.values(culinariaProgram.modules)) {
        const subject = module.subjects.find(s => s.id === subjectId);
        if (subject) {
            return { ...subject, moduleId: module.id, moduleName: module.name };
        }
    }
    return null;
}

// Crear modal de detalles de materia
function createSubjectDetailModal(subject) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'subjectDetailModal';
    
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>${subject.name}</h2>
                <button class="modal-close" onclick="closeSubjectDetailModal()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="modal-body">
                <div class="subject-detail-content">
                    <div class="subject-detail-header">
                        <div class="subject-module-badge">
                            Módulo ${subject.moduleId} - ${subject.moduleName}
                        </div>
                        <div class="subject-status-badge status-${subject.status}">
                            <i class="fas ${getSubjectStatusIcon(subject.status)}"></i>
                            ${getSubjectStatusText(subject.status)}
                        </div>
                    </div>
                    
                    <div class="subject-detail-grid">
                        <div class="detail-section">
                            <h4>Información General</h4>
                            <div class="detail-items">
                                <div class="detail-item">
                                    <strong>Instructor:</strong>
                                    <span>${subject.instructor}</span>
                                </div>
                                <div class="detail-item">
                                    <strong>Horario:</strong>
                                    <span>${subject.schedule}</span>
                                </div>
                                <div class="detail-item">
                                    <strong>Ubicación:</strong>
                                    <span>${subject.location}</span>
                                </div>
                                <div class="detail-item">
                                    <strong>Progreso:</strong>
                                    <span>${subject.progress}% completado</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="detail-section">
                            <h4>Descripción</h4>
                            <p>${subject.description}</p>
                        </div>
                        
                        <div class="detail-section">
                            <h4>Progreso del Curso</h4>
                            <div class="progress-detail">
                                <div class="progress-bar-large">
                                    <div class="progress-fill" style="width: ${subject.progress}%; background-color: ${getSubjectStatusColor(subject.status)}"></div>
                                </div>
                                <div class="progress-stats-row">
                                    <div class="progress-stat-item">
                                        <span class="stat-label">Clases Completadas</span>
                                        <span class="stat-value">${Math.floor(subject.progress * 0.16)} / 16</span>
                                    </div>
                                    <div class="progress-stat-item">
                                        <span class="stat-label">Evaluaciones</span>
                                        <span class="stat-value">${Math.floor(subject.progress * 0.04)} / 4</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="modal-footer">
                <button class="btn btn-secondary" onclick="closeSubjectDetailModal()">
                    Cerrar
                </button>
                <button class="btn btn-primary" onclick="editSubject('${subject.id}')">
                    <i class="fas fa-edit"></i>
                    Editar Materia
                </button>
            </div>
        </div>
    `;
    
    return modal;
}

// Cerrar modal de detalles de materia
function closeSubjectDetailModal() {
    const modal = document.getElementById('subjectDetailModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

// Editar materia - FUNCIÓN IMPLEMENTADA
function editSubject(subjectId) {
    closeSubjectDetailModal();
    
    const subject = findSubjectById(subjectId);
    if (!subject) return;
    
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.id = 'editSubjectModal';
    modal.style.display = 'block';
    
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 600px;">
            <div class="modal-header">
                <h2>Editar Materia: ${subject.name}</h2>
                <button class="modal-close" onclick="closeEditSubjectModal()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <div class="modal-body">
                <form id="editSubjectForm" onsubmit="event.preventDefault(); saveSubjectEdit('${subjectId}');">
                    <div class="form-group">
                        <label class="form-label">Progreso (%)</label>
                        <input type="number" id="subjectProgress" class="form-input" 
                               min="0" max="100" value="${subject.progress}" required>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Estado</label>
                        <select id="subjectStatus" class="form-select" required>
                            <option value="active" ${subject.status === 'active' ? 'selected' : ''}>En Progreso</option>
                            <option value="upcoming" ${subject.status === 'upcoming' ? 'selected' : ''}>Próximo</option>
                            <option value="pending" ${subject.status === 'pending' ? 'selected' : ''}>Pendiente</option>
                            <option value="completed" ${subject.status === 'completed' ? 'selected' : ''}>Completado</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Instructor</label>
                        <input type="text" id="subjectInstructor" class="form-input" 
                               value="${subject.instructor}" required>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Ubicación</label>
                        <input type="text" id="subjectLocation" class="form-input" 
                               value="${subject.location}" required>
                    </div>
                </form>
            </div>
            
            <div class="modal-footer">
                <button type="button" class="btn btn-secondary" onclick="closeEditSubjectModal()">
                    Cancelar
                </button>
                <button type="submit" form="editSubjectForm" class="btn btn-primary">
                    <i class="fas fa-save"></i>
                    Guardar Cambios
                </button>
            </div>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
}

function closeEditSubjectModal() {
    const modal = document.getElementById('editSubjectModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = 'auto';
    }
}

function saveSubjectEdit(subjectId) {
    const progress = parseInt(document.getElementById('subjectProgress').value);
    const status = document.getElementById('subjectStatus').value;
    const instructor = document.getElementById('subjectInstructor').value;
    const location = document.getElementById('subjectLocation').value;
    
    // Actualizar en el objeto de datos
    for (const module of Object.values(culinariaProgram.modules)) {
        const subjectIndex = module.subjects.findIndex(s => s.id === subjectId);
        if (subjectIndex !== -1) {
            module.subjects[subjectIndex].progress = progress;
            module.subjects[subjectIndex].status = status;
            module.subjects[subjectIndex].instructor = instructor;
            module.subjects[subjectIndex].location = location;
            
            // Recalcular progreso del módulo
            const moduleProgress = module.subjects.reduce((sum, s) => sum + s.progress, 0) / module.subjects.length;
            module.progress = Math.round(moduleProgress);
            
            break;
        }
    }
    
    // Cerrar modal y actualizar vista
    closeEditSubjectModal();
    displayModules();
    showNotification('Materia actualizada exitosamente', 'success');
}

// Configurar interacciones de módulos
function setupModuleInteractions() {
    // Animaciones de hover para las tarjetas de materias
    document.addEventListener('mouseover', function(e) {
        if (e.target.closest('.subject-card')) {
            const card = e.target.closest('.subject-card');
            card.style.transform = 'translateY(-4px)';
        }
    });
    
    document.addEventListener('mouseout', function(e) {
        if (e.target.closest('.subject-card')) {
            const card = e.target.closest('.subject-card');
            card.style.transform = 'translateY(0)';
        }
    });
}

// Actualizar gráficos de progreso
function updateProgressCharts() {
    const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const progressBars = entry.target.querySelectorAll('.progress-fill');
                progressBars.forEach(bar => {
                    const width = bar.style.width;
                    bar.style.width = '0%';
                    setTimeout(() => {
                        bar.style.transition = 'width 2s ease-out';
                        bar.style.width = width;
                    }, 200);
                });
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.module-section').forEach(section => {
        observer.observe(section);
    });
}

// Sistema de notificaciones
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
        <button onclick="this.parentElement.remove()" class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.classList.add('notification-show');
    }, 10);
    
    setTimeout(() => {
        if (document.body.contains(notification)) {
            notification.remove();
        }
    }, 5000);
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}