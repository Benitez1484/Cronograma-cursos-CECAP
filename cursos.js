// cursos.js - JavaScript específico para la gestión de cursos - COMPLETO

// Variables globales para la página de cursos
let currentViewMode = 'grid';
let filteredCourses = []; // Se llenará después de cargar
let currentEditingId = null;
let searchTimeout = null;

// Estado de filtros - VACÍOS POR DEFECTO
let filters = {
    search: '',
    category: '',
    status: '',
    type: ''
};

// Inicialización de la página de cursos
document.addEventListener('DOMContentLoaded', async function() {
    await initCoursesPage();
});

async function initCoursesPage() {
    // Primero establecer la vista guardada
    const savedViewMode = localStorage.getItem('coursesViewMode');
    if (savedViewMode && ['grid', 'list'].includes(savedViewMode)) {
        currentViewMode = savedViewMode;
    }
    
    // Actualizar botones de vista
    document.getElementById('gridViewBtn').classList.toggle('active', currentViewMode === 'grid');
    document.getElementById('listViewBtn').classList.toggle('active', currentViewMode === 'list');
    
    // ESPERAR a que los cursos se carguen
    await loadCourses();
    
    // Ahora sí inicializar con todos los cursos
    filteredCourses = [...courses];
    updateCourseStats();
    updateCoursesCount();
    displayCourses();
    setupEventListeners();
    setupFilterListeners();
    handleUrlParameters();
}

// Configurar event listeners
function setupEventListeners() {
    // Actualizar total de participantes en tiempo real
    const womenInput = document.getElementById('womenParticipants');
    const menInput = document.getElementById('menParticipants');
    
    if (womenInput && menInput) {
        womenInput.addEventListener('input', updateTotalParticipants);
        menInput.addEventListener('input', updateTotalParticipants);
    }
    
    // Cerrar modales con Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeCourseModal();
            closeCourseDetailModal();
        }
    });
    
    // Cerrar modales al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('modal')) {
            if (e.target.id === 'courseModal') {
                closeCourseModal();
            } else if (e.target.id === 'courseDetailModal') {
                closeCourseDetailModal();
            }
        }
    });
}

// Event listeners para filtros
function setupFilterListeners() {
    document.getElementById('categoryFilter').addEventListener('change', function() {
        filters.category = this.value;
        applyFilters();
    });
    
    document.getElementById('statusFilter').addEventListener('change', function() {
        filters.status = this.value;
        applyFilters();
    });
    
    document.getElementById('typeFilter').addEventListener('change', function() {
        filters.type = this.value;
        applyFilters();
    });
}

// Manejar parámetros de URL
function handleUrlParameters() {
    const urlParams = new URLSearchParams(window.location.search);
    const action = urlParams.get('action');
    const category = urlParams.get('category');
    const courseId = urlParams.get('id');
    
    if (action === 'add') {
        openAddCourseModal();
    }
    
    if (category) {
        document.getElementById('categoryFilter').value = category;
        filters.category = category;
        applyFilters();
    }
    
    if (courseId) {
        showCourseDetail(courseId);
    }
}

// Actualizar estadísticas de cursos
function updateCourseStats() {
    const stats = getCourseStats();
    
    document.getElementById('activeCoursesCount').textContent = stats.active;
    document.getElementById('upcomingCoursesCount').textContent = stats.upcoming;
    document.getElementById('completedCoursesCount').textContent = stats.completed;
    document.getElementById('totalParticipantsCount').textContent = stats.totalParticipants;
}

// Aplicar filtros y búsqueda
function applyFilters() {
    showLoadingSpinner(true);
    
    setTimeout(() => {
        filteredCourses = courses.filter(course => {
            const matchesSearch = !filters.search || 
                course.name.toLowerCase().includes(filters.search.toLowerCase()) ||
                course.instructor.toLowerCase().includes(filters.search.toLowerCase()) ||
                course.location.toLowerCase().includes(filters.search.toLowerCase()) ||
                (course.description && course.description.toLowerCase().includes(filters.search.toLowerCase()));
            
            const matchesCategory = !filters.category || course.category === filters.category;
            const matchesStatus = !filters.status || getCourseStatus(course) === filters.status;
            const matchesType = !filters.type || course.type === filters.type;
            
            return matchesSearch && matchesCategory && matchesStatus && matchesType;
        });
        
        console.log('Filtros aplicados:', filters);
        console.log('Cursos encontrados:', filteredCourses.length);
        
        updateCoursesCount();
        displayCourses();
        showLoadingSpinner(false);
    }, 300);
}

// Manejar búsqueda con debounce
function handleSearch() {
    const searchInput = document.getElementById('searchInput');
    filters.search = searchInput.value.trim();
    
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
        applyFilters();
    }, 300);
}

// Limpiar filtros
function clearFilters() {
    filters = {
        search: '',
        category: '',
        status: '',
        type: ''
    };
    
    document.getElementById('searchInput').value = '';
    document.getElementById('categoryFilter').value = '';
    document.getElementById('statusFilter').value = '';
    document.getElementById('typeFilter').value = '';
    
    applyFilters();
}

// Mostrar/ocultar spinner de carga
function showLoadingSpinner(show) {
    const spinner = document.getElementById('loadingSpinner');
    const container = document.getElementById('coursesContainer');
    
    if (show) {
        spinner.style.display = 'flex';
        container.style.opacity = '0.5';
    } else {
        spinner.style.display = 'none';
        container.style.opacity = '1';
    }
}

// Actualizar contador de cursos
function updateCoursesCount() {
    document.getElementById('coursesCount').textContent = filteredCourses.length;
}

// Mostrar cursos
function displayCourses() {
    const container = document.getElementById('coursesContainer');
    const noCoursesMessage = document.getElementById('noCoursesMessage');
    
    if (filteredCourses.length === 0) {
        container.innerHTML = '';
        noCoursesMessage.style.display = 'flex';
        return;
    }
    
    noCoursesMessage.style.display = 'none';
    
    if (currentViewMode === 'grid') {
        displayCoursesGrid();
    } else {
        displayCoursesList();
    }
}

// Mostrar cursos en vista de tarjetas
function displayCoursesGrid() {
    const container = document.getElementById('coursesContainer');
    container.className = 'courses-grid';
    
    container.innerHTML = filteredCourses.map(course => {
        const status = getCourseStatus(course);
        const totalParticipants = (course.womenParticipants || 0) + (course.menParticipants || 0);
        const statusColor = getStatusColor(status);
        
        return `
            <div class="course-card status-${status}" onclick="showCourseDetail('${course.id}')">
                <div class="course-header">
                    <div class="course-title-section">
                        <h3 class="course-title">${course.name}</h3>
                        <span class="course-category">${course.category}</span>
                    </div>
                    <div class="course-status-indicator">
                        <div class="status-dot" style="background-color: ${statusColor}"></div>
                        <span class="status-text">${getStatusText(status)}</span>
                    </div>
                </div>
                
                <div class="course-body">
                    <div class="course-info">
                        <div class="course-info-item">
                            <i class="fas fa-calendar"></i>
                            <span>${formatDate(course.startDate)} - ${formatDate(course.endDate)}</span>
                        </div>
                        <div class="course-info-item">
                            <i class="fas fa-clock"></i>
                            <span>${course.startTime} - ${course.endTime}</span>
                        </div>
                        <div class="course-info-item">
                            <i class="fas fa-calendar-days"></i>
                            <span>${course.days.join(', ')}</span>
                        </div>
                        <div class="course-info-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${course.location}</span>
                        </div>
                        <div class="course-info-item">
                            <i class="fas fa-user"></i>
                            <span>${course.instructor}</span>
                        </div>
                        ${totalParticipants > 0 ? `
                        <div class="course-info-item">
                            <i class="fas fa-users"></i>
                            <span>${totalParticipants} participantes (${course.womenParticipants || 0}♀ ${course.menParticipants || 0}♂)</span>
                        </div>` : ''}
                    </div>
                    
                    ${course.description ? `
                    <div class="course-description">
                        <p>${course.description.length > 150 ? course.description.substring(0, 150) + '...' : course.description}</p>
                    </div>` : ''}
                </div>
                
                <div class="course-footer">
                    <span class="course-type course-type-${course.type.toLowerCase().replace(/\s+/g, '-')}">${course.type}</span>
                    <div class="course-actions" onclick="event.stopPropagation()">
                        <button class="btn-action" onclick="editCourse('${course.id}')" title="Editar curso">
                            <i class="fas fa-edit"></i>
                        </button>
                        <button class="btn-action btn-action-delete" onclick="confirmDeleteCourse('${course.id}')" title="Eliminar curso">
                            <i class="fas fa-trash"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Mostrar cursos en vista de lista
function displayCoursesList() {
    const container = document.getElementById('coursesContainer');
    container.className = 'courses-list';
    
    container.innerHTML = `
        <div class="courses-table">
            <div class="table-header">
                <div class="table-column">Curso</div>
                <div class="table-column">Fechas</div>
                <div class="table-column">Horario</div>
                <div class="table-column">Ubicación</div>
                <div class="table-column">Estado</div>
                <div class="table-column">Participantes</div>
                <div class="table-column">Acciones</div>
            </div>
            <div class="table-body">
                ${filteredCourses.map(course => {
                    const status = getCourseStatus(course);
                    const totalParticipants = (course.womenParticipants || 0) + (course.menParticipants || 0);
                    
                    return `
                        <div class="table-row" onclick="showCourseDetail('${course.id}')">
                            <div class="table-cell">
                                <div class="course-name-cell">
                                    <strong>${course.name}</strong>
                                    <small>${course.category}</small>
                                    <span class="course-type-small">${course.type}</span>
                                </div>
                            </div>
                            <div class="table-cell">
                                <div class="date-range">
                                    ${formatDate(course.startDate)}<br>
                                    <small>hasta</small><br>
                                    ${formatDate(course.endDate)}
                                </div>
                            </div>
                            <div class="table-cell">
                                <div class="time-schedule">
                                    ${course.startTime} - ${course.endTime}<br>
                                    <small>${course.days.join(', ')}</small>
                                </div>
                            </div>
                            <div class="table-cell">
                                <div class="location-cell">
                                    <i class="fas fa-map-marker-alt"></i>
                                    ${course.location}<br>
                                    <small><i class="fas fa-user"></i> ${course.instructor}</small>
                                </div>
                            </div>
                            <div class="table-cell">
                                <span class="status-badge status-${status}">${getStatusText(status)}</span>
                            </div>
                            <div class="table-cell">
                                ${totalParticipants > 0 ? `
                                <div class="participants-cell">
                                    ${totalParticipants} total<br>
                                    <small>${course.womenParticipants || 0}♀ ${course.menParticipants || 0}♂</small>
                                </div>` : '<small>Sin registros</small>'}
                            </div>
                            <div class="table-cell">
                                <div class="table-actions" onclick="event.stopPropagation()">
                                    <button class="btn-action btn-sm" onclick="editCourse('${course.id}')" title="Editar">
                                        <i class="fas fa-edit"></i>
                                    </button>
                                    <button class="btn-action btn-action-delete btn-sm" onclick="confirmDeleteCourse('${course.id}')" title="Eliminar">
                                        <i class="fas fa-trash"></i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('')}
            </div>
        </div>
    `;
}

// Cambiar modo de vista
function setViewMode(mode) {
    currentViewMode = mode;
    
    document.getElementById('gridViewBtn').classList.toggle('active', mode === 'grid');
    document.getElementById('listViewBtn').classList.toggle('active', mode === 'list');
    
    displayCourses();
    localStorage.setItem('coursesViewMode', mode);
}

// Modal de agregar curso
function openAddCourseModal() {
    currentEditingId = null;
    document.getElementById('modalTitle').textContent = 'Nuevo Curso';
    document.getElementById('submitBtn').innerHTML = '<i class="fas fa-save"></i> Guardar Curso';
    
    document.getElementById('courseForm').reset();
    document.getElementById('totalParticipants').textContent = '0';
    document.getElementById('culinariaOptions').style.display = 'none';
    document.getElementById('scheduleWarning').style.display = 'none';
    document.getElementById('validationErrors').style.display = 'none';
    
    document.getElementById('courseModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Modal de editar curso
function editCourse(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    
    currentEditingId = courseId;
    document.getElementById('modalTitle').textContent = 'Editar Curso';
    document.getElementById('submitBtn').innerHTML = '<i class="fas fa-save"></i> Actualizar Curso';
    
    document.getElementById('courseName').value = course.name;
    document.getElementById('courseCategory').value = course.category;
    document.getElementById('courseType').value = course.type;
    document.getElementById('startDate').value = course.startDate;
    document.getElementById('endDate').value = course.endDate;
    document.getElementById('startTime').value = course.startTime;
    document.getElementById('endTime').value = course.endTime;
    document.getElementById('courseLocation').value = course.location;
    document.getElementById('courseInstructor').value = course.instructor;
    document.getElementById('womenParticipants').value = course.womenParticipants || 0;
    document.getElementById('menParticipants').value = course.menParticipants || 0;
    document.getElementById('courseDescription').value = course.description || '';
    document.getElementById('courseNotes').value = course.notes || '';
    
    const dayCheckboxes = document.querySelectorAll('.day-checkbox input');
    dayCheckboxes.forEach(checkbox => {
        checkbox.checked = course.days.includes(checkbox.value);
    });
    
    if (course.isCulinariaModule) {
        document.getElementById('isCulinariaModule').checked = true;
        document.getElementById('culinariaOptions').style.display = 'block';
        document.getElementById('moduleNumber').value = course.moduleNumber || 1;
    }
    
    updateTotalParticipants();
    
    document.getElementById('courseModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Cerrar modal de curso
function closeCourseModal() {
    document.getElementById('courseModal').style.display = 'none';
    document.body.style.overflow = 'auto';
    currentEditingId = null;
}

// Manejar envío del formulario
function handleSubmitCourse(event) {
    event.preventDefault();
    
    const courseData = {
        name: document.getElementById('courseName').value.trim(),
        category: document.getElementById('courseCategory').value,
        type: document.getElementById('courseType').value,
        startDate: document.getElementById('startDate').value,
        endDate: document.getElementById('endDate').value,
        startTime: document.getElementById('startTime').value,
        endTime: document.getElementById('endTime').value,
        location: document.getElementById('courseLocation').value.trim(),
        instructor: document.getElementById('courseInstructor').value.trim(),
        womenParticipants: parseInt(document.getElementById('womenParticipants').value) || 0,
        menParticipants: parseInt(document.getElementById('menParticipants').value) || 0,
        description: document.getElementById('courseDescription').value.trim(),
        notes: document.getElementById('courseNotes').value.trim(),
        isCulinariaModule: document.getElementById('isCulinariaModule').checked,
        moduleNumber: document.getElementById('isCulinariaModule').checked ? parseInt(document.getElementById('moduleNumber').value) : null,
        days: Array.from(document.querySelectorAll('.day-checkbox input:checked')).map(cb => cb.value)
    };
    
    const validationErrors = validateCourseData(courseData);
    if (validationErrors.length > 0) {
        showValidationErrors(validationErrors);
        return;
    }
    
    if (hasScheduleConflict(courseData, currentEditingId)) {
        document.getElementById('scheduleWarning').style.display = 'block';
        return;
    }
    
    if (currentEditingId) {
        updateCourse(currentEditingId, courseData);
    } else {
        addNewCourse(courseData);
    }
    
    closeCourseModal();
    applyFilters();
    updateCourseStats();
}

// Agregar nuevo curso
function addNewCourse(courseData) {
    const newCourse = {
        id: 'course_' + Date.now(),
        ...courseData,
        status: getCourseStatus(courseData),
        createdAt: new Date().toISOString()
    };
    
    courses.push(newCourse);
    saveCourses();
    
    showNotification('Curso agregado exitosamente', 'success');
}

// Actualizar curso existente
function updateCourse(courseId, courseData) {
    const courseIndex = courses.findIndex(c => c.id === courseId);
    if (courseIndex === -1) return;
    
    courses[courseIndex] = {
        ...courses[courseIndex],
        ...courseData,
        status: getCourseStatus(courseData),
        updatedAt: new Date().toISOString()
    };
    
    saveCourses();
    showNotification('Curso actualizado exitosamente', 'success');
}

// Confirmar eliminación de curso
function confirmDeleteCourse(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    
    if (confirm(`¿Estás seguro de que deseas eliminar el curso "${course.name}"?\n\nEsta acción no se puede deshacer.`)) {
        deleteCourse(courseId);
    }
}

// Eliminar curso
function deleteCourse(courseId) {
    courses = courses.filter(c => c.id !== courseId);
    saveCourses();
    applyFilters();
    updateCourseStats();
    showNotification('Curso eliminado exitosamente', 'success');
}

// Mostrar detalles del curso
function showCourseDetail(courseId) {
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    
    const status = getCourseStatus(course);
    const totalParticipants = (course.womenParticipants || 0) + (course.menParticipants || 0);
    
    document.getElementById('detailModalTitle').textContent = course.name;
    document.getElementById('courseDetailContent').innerHTML = `
        <div class="course-detail-grid">
            <div class="detail-section">
                <h4>Información General</h4>
                <div class="detail-items">
                    <div class="detail-item">
                        <strong>Categoría:</strong>
                        <span class="detail-value">${course.category}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Tipo:</strong>
                        <span class="detail-value">${course.type}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Estado:</strong>
                        <span class="status-badge status-${status}">${getStatusText(status)}</span>
                    </div>
                    ${course.isCulinariaModule ? `
                    <div class="detail-item">
                        <strong>Módulo:</strong>
                        <span class="detail-value">Módulo ${course.moduleNumber} - Culinaria Profesional</span>
                    </div>` : ''}
                </div>
            </div>
            
            <div class="detail-section">
                <h4>Fechas y Horarios</h4>
                <div class="detail-items">
                    <div class="detail-item">
                        <strong>Fecha de Inicio:</strong>
                        <span class="detail-value">${formatDate(course.startDate)}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Fecha de Finalización:</strong>
                        <span class="detail-value">${formatDate(course.endDate)}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Horario:</strong>
                        <span class="detail-value">${course.startTime} - ${course.endTime}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Días:</strong>
                        <span class="detail-value">${course.days.join(', ')}</span>
                    </div>
                </div>
            </div>
            
            <div class="detail-section">
                <h4>Ubicación e Instructor</h4>
                <div class="detail-items">
                    <div class="detail-item">
                        <strong>Ubicación:</strong>
                        <span class="detail-value">${course.location}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Instructor:</strong>
                        <span class="detail-value">${course.instructor}</span>
                    </div>
                </div>
            </div>
            
            <div class="detail-section">
                <h4>Participantes</h4>
                <div class="detail-items">
                    <div class="detail-item">
                        <strong>Total:</strong>
                        <span class="detail-value">${totalParticipants} participantes</span>
                    </div>
                    <div class="detail-item">
                        <strong>Mujeres:</strong>
                        <span class="detail-value">${course.womenParticipants || 0}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Hombres:</strong>
                        <span class="detail-value">${course.menParticipants || 0}</span>
                    </div>
                </div>
            </div>
            
            ${course.description ? `
            <div class="detail-section full-width">
                <h4>Descripción</h4>
                <p class="course-description-full">${course.description}</p>
            </div>` : ''}
            
            ${course.notes ? `
            <div class="detail-section full-width">
                <h4>Notas Adicionales</h4>
                <p class="course-notes">${course.notes}</p>
            </div>` : ''}
        </div>
    `;
    
    document.getElementById('courseDetailModal').setAttribute('data-course-id', courseId);
    document.getElementById('courseDetailModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Cerrar modal de detalles
function closeCourseDetailModal() {
    document.getElementById('courseDetailModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Editar desde modal de detalles
function editCourseFromDetail() {
    const courseId = document.getElementById('courseDetailModal').getAttribute('data-course-id');
    closeCourseDetailModal();
    editCourse(courseId);
}

// Eliminar desde modal de detalles
function deleteCourseFromDetail() {
    const courseId = document.getElementById('courseDetailModal').getAttribute('data-course-id');
    closeCourseDetailModal();
    confirmDeleteCourse(courseId);
}

// Funciones de validación
function validateDates() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    if (startDate && endDate && startDate > endDate) {
        showNotification('La fecha de finalización debe ser posterior a la fecha de inicio', 'error');
        document.getElementById('endDate').value = '';
    }
}

function validateTimes() {
    const startTime = document.getElementById('startTime').value;
    const endTime = document.getElementById('endTime').value;
    
    if (startTime && endTime && startTime >= endTime) {
        showNotification('La hora de finalización debe ser posterior a la hora de inicio', 'error');
        document.getElementById('endTime').value = '';
    }
    
    checkScheduleConflict();
}

function checkScheduleConflict() {
    const location = document.getElementById('courseLocation').value.trim();
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    const startTime = document.getElementById('startTime').value;
    const endTime = document.getElementById('endTime').value;
    const selectedDays = Array.from(document.querySelectorAll('.day-checkbox input:checked')).map(cb => cb.value);
    
    if (location && startDate && endDate && startTime && endTime && selectedDays.length > 0) {
        const courseData = {
            location, startDate, endDate, startTime, endTime, days: selectedDays
        };
        
        const hasConflict = hasScheduleConflict(courseData, currentEditingId);
        document.getElementById('scheduleWarning').style.display = hasConflict ? 'block' : 'none';
    }
}

function updateTotalParticipants() {
    const women = parseInt(document.getElementById('womenParticipants').value) || 0;
    const men = parseInt(document.getElementById('menParticipants').value) || 0;
    document.getElementById('totalParticipants').textContent = women + men;
}

function toggleCulinariaOptions() {
    const checkbox = document.getElementById('isCulinariaModule');
    const options = document.getElementById('culinariaOptions');
    options.style.display = checkbox.checked ? 'block' : 'none';
}

function showValidationErrors(errors) {
    const errorContainer = document.getElementById('validationErrors');
    errorContainer.innerHTML = `
        <div class="error-title">
            <i class="fas fa-exclamation-circle"></i>
            Errores de validación:
        </div>
        <ul>
            ${errors.map(error => `<li>${error}</li>`).join('')}
        </ul>
    `;
    errorContainer.style.display = 'block';
}

// Exportar cursos
function exportCourses() {
    const dataToExport = filteredCourses.map(course => ({
        Nombre: course.name,
        Categoría: course.category,
        Tipo: course.type,
        'Fecha Inicio': course.startDate,
        'Fecha Fin': course.endDate,
        'Hora Inicio': course.startTime,
        'Hora Fin': course.endTime,
        Días: course.days.join(', '),
        Ubicación: course.location,
        Instructor: course.instructor,
        'Participantes Mujeres': course.womenParticipants || 0,
        'Participantes Hombres': course.menParticipants || 0,
        'Total Participantes': (course.womenParticipants || 0) + (course.menParticipants || 0),
        Estado: getStatusText(getCourseStatus(course)),
        Descripción: course.description || '',
        Notas: course.notes || ''
    }));
    
    downloadAsCSV(dataToExport, 'cursos_' + new Date().toISOString().split('T')[0] + '.csv');
}

function downloadAsCSV(data, filename) {
    if (data.length === 0) {
        showNotification('No hay datos para exportar', 'warning');
        return;
    }
    
    const headers = Object.keys(data[0]);
    const csvContent = [
        headers.join(','),
        ...data.map(row => headers.map(header => `"${row[header] || ''}"`).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    
    if (link.download !== undefined) {
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        link.setAttribute('download', filename);
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        showNotification(`Archivo ${filename} descargado exitosamente`, 'success');
    }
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