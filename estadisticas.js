// estadisticas.js - JavaScript para página de estadísticas - CORREGIDO CON FILTRO DE AÑO

let statsData = {
    totalCourses: 0,
    activeCourses: 0,
    completedCourses: 0,
    upcomingCourses: 0,
    totalParticipants: 0,
    womenParticipants: 0,
    menParticipants: 0,
    completionRate: 0,
    categories: {},
    locations: {},
    instructors: {},
    types: {},
    monthly: {},
    schedules: {}
};

// FILTROS VACÍOS POR DEFECTO - NO PREDEFINIDOS
let statsFilters = {
    year: '',      // NUEVO: Filtro de año
    month: '',
    category: '',
    status: ''
};

let allCourses = [];

// Inicialización
document.addEventListener('DOMContentLoaded', function() {
    initStatistics();
});

async function initStatistics() {
    console.log('📊 Iniciando análisis estadístico...');
    await loadCourses();
    allCourses = [...courses];
    
    // MOSTRAR TODOS LOS CURSOS AL INICIO (sin filtros predefinidos)
    calculateStatistics();
    renderAllStatistics();
    
    // Animar después de un pequeño delay
    setTimeout(() => {
        animateNumbers();
        animateBars();
    }, 300);
}

// Aplicar filtros de estadísticas - CORREGIDO CON AÑO
function applyStatsFilters() {
    statsFilters.year = document.getElementById('statsYearFilter').value;
    statsFilters.month = document.getElementById('statsMonthFilter').value;
    statsFilters.category = document.getElementById('statsCategoryFilter').value;
    statsFilters.status = document.getElementById('statsStatusFilter').value;
    
    // Filtrar cursos según los criterios
    const filteredCourses = allCourses.filter(course => {
        const courseDate = new Date(course.startDate);
        
        // NUEVO: Filtro de año
        const matchesYear = !statsFilters.year || courseDate.getFullYear() == statsFilters.year;
        
        const matchesMonth = !statsFilters.month || (courseDate.getMonth() + 1) == statsFilters.month;
        const matchesCategory = !statsFilters.category || course.category === statsFilters.category;
        const matchesStatus = !statsFilters.status || getCourseStatus(course) === statsFilters.status;
        
        return matchesYear && matchesMonth && matchesCategory && matchesStatus;
    });
    
    console.log('Cursos filtrados:', filteredCourses.length, 'de', allCourses.length);
    
    // Temporalmente usar los cursos filtrados
    const originalCourses = courses;
    courses = filteredCourses;
    
    // Recalcular estadísticas con cursos filtrados
    calculateStatistics();
    renderAllStatistics();
    animateBars();
    
    // Restaurar cursos originales
    courses = originalCourses;
    
    // Mostrar mensaje informativo
    const filterActive = statsFilters.year || statsFilters.month || statsFilters.category || statsFilters.status;
    if (filterActive) {
        showNotification(`Mostrando ${filteredCourses.length} cursos filtrados`, 'info');
    }
}

// Limpiar filtros - ACTUALIZADO
function clearStatsFilters() {
    statsFilters = { year: '', month: '', category: '', status: '' };
    
    document.getElementById('statsYearFilter').value = '';
    document.getElementById('statsMonthFilter').value = '';
    document.getElementById('statsCategoryFilter').value = '';
    document.getElementById('statsStatusFilter').value = '';
    
    // Recalcular con todos los cursos
    calculateStatistics();
    renderAllStatistics();
    animateBars();
    
    showNotification('Filtros eliminados - Mostrando todos los cursos', 'success');
}

// Calcular todas las estadísticas
function calculateStatistics() {
    statsData.totalCourses = courses.length;
    statsData.activeCourses = courses.filter(c => getCourseStatus(c) === 'active').length;
    statsData.completedCourses = courses.filter(c => getCourseStatus(c) === 'completed').length;
    statsData.upcomingCourses = courses.filter(c => getCourseStatus(c) === 'upcoming').length;
    
    // Participantes
    statsData.womenParticipants = courses.reduce((sum, c) => sum + (c.womenParticipants || 0), 0);
    statsData.menParticipants = courses.reduce((sum, c) => sum + (c.menParticipants || 0), 0);
    statsData.totalParticipants = statsData.womenParticipants + statsData.menParticipants;
    
    // Tasa de finalización
    if (statsData.totalCourses > 0) {
        statsData.completionRate = Math.round((statsData.completedCourses / statsData.totalCourses) * 100);
    }
    
    // Agrupar por categorías
    statsData.categories = {};
    courses.forEach(course => {
        const category = course.category;
        if (!statsData.categories[category]) {
            statsData.categories[category] = {
                count: 0,
                participants: 0,
                women: 0,
                men: 0
            };
        }
        statsData.categories[category].count++;
        statsData.categories[category].participants += (course.womenParticipants || 0) + (course.menParticipants || 0);
        statsData.categories[category].women += course.womenParticipants || 0;
        statsData.categories[category].men += course.menParticipants || 0;
    });
    
    // Agrupar por ubicaciones
    statsData.locations = {};
    courses.forEach(course => {
        const location = course.location;
        if (!statsData.locations[location]) {
            statsData.locations[location] = 0;
        }
        statsData.locations[location]++;
    });
    
    // Agrupar por instructores
    statsData.instructors = {};
    courses.forEach(course => {
        const instructor = course.instructor;
        if (!statsData.instructors[instructor]) {
            statsData.instructors[instructor] = {
                count: 0,
                participants: 0
            };
        }
        statsData.instructors[instructor].count++;
        statsData.instructors[instructor].participants += (course.womenParticipants || 0) + (course.menParticipants || 0);
    });
    
    // Agrupar por tipos
    statsData.types = {
        'Curso Vocacional': { count: 0, participants: 0 },
        'Taller Especializado': { count: 0, participants: 0 },
        'Taller Prevocacional': { count: 0, participants: 0 }
    };
    
    courses.forEach(course => {
        const type = course.type;
        if (statsData.types[type]) {
            statsData.types[type].count++;
            statsData.types[type].participants += (course.womenParticipants || 0) + (course.menParticipants || 0);
        }
    });
    
    // Agrupar por mes
    statsData.monthly = {};
    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    
    monthNames.forEach(month => {
        statsData.monthly[month] = 0;
    });
    
    courses.forEach(course => {
        const startDate = new Date(course.startDate);
        const monthName = monthNames[startDate.getMonth()];
        statsData.monthly[monthName]++;
    });
    
    // Agrupar por horarios
    statsData.schedules = {
        'Mañana (6-12)': 0,
        'Tarde (12-18)': 0,
        'Noche (18-24)': 0
    };
    
    courses.forEach(course => {
        const hour = parseInt(course.startTime.split(':')[0]);
        if (hour >= 6 && hour < 12) {
            statsData.schedules['Mañana (6-12)']++;
        } else if (hour >= 12 && hour < 18) {
            statsData.schedules['Tarde (12-18)']++;
        } else {
            statsData.schedules['Noche (18-24)']++;
        }
    });
    
    console.log('📈 Estadísticas calculadas:', statsData);
}

// Renderizar todas las estadísticas
function renderAllStatistics() {
    renderOverviewStats();
    renderGenderStats();
    renderCategoryChart();
    renderLocationStats();
    renderScheduleStats();
    renderMonthlyTrend();
    renderTypeDistribution();
    renderInstructorStats();
}

// Renderizar estadísticas generales
function renderOverviewStats() {
    document.getElementById('statTotalCourses').textContent = statsData.totalCourses;
    document.getElementById('statActiveCourses').textContent = statsData.activeCourses;
    document.getElementById('statTotalParticipants').textContent = statsData.totalParticipants;
    document.getElementById('statCompletionRate').textContent = statsData.completionRate + '%';
}

// Renderizar estadísticas de género
function renderGenderStats() {
    const total = statsData.totalParticipants;
    
    if (total > 0) {
        const womenPercentage = Math.round((statsData.womenParticipants / total) * 100);
        const menPercentage = Math.round((statsData.menParticipants / total) * 100);
        
        document.getElementById('womenCount').textContent = statsData.womenParticipants;
        document.getElementById('menCount').textContent = statsData.menParticipants;
        document.getElementById('womenPercentage').textContent = womenPercentage + '%';
        document.getElementById('menPercentage').textContent = menPercentage + '%';
        
        // Resetear barras primero
        document.getElementById('womenBar').style.width = '0%';
        document.getElementById('menBar').style.width = '0%';
    }
}

// Animar barras después de renderizar
function animateBars() {
    const total = statsData.totalParticipants;
    
    if (total > 0) {
        const womenPercentage = Math.round((statsData.womenParticipants / total) * 100);
        const menPercentage = Math.round((statsData.menParticipants / total) * 100);
        
        setTimeout(() => {
            document.getElementById('womenBar').style.width = womenPercentage + '%';
            document.getElementById('menBar').style.width = menPercentage + '%';
        }, 100);
    }
}

function renderCategoryChart() {
    const container = document.getElementById('categoryChart');
    
    const sortedCategories = Object.entries(statsData.categories)
        .sort((a, b) => b[1].count - a[1].count);
    
    const maxCount = sortedCategories[0] ? sortedCategories[0][1].count : 1;
    
    container.innerHTML = sortedCategories.map(([category, data]) => {
        const percentage = (data.count / maxCount) * 100;
        const color = getCategoryColor(category);
        
        return `
            <div class="category-item">
                <div class="category-header">
                    <div class="category-name">
                        <i class="fas ${getCategoryIcon(category)}"></i>
                        <span>${category}</span>
                    </div>
                    <div class="category-count">${data.count} cursos</div>
                </div>
                <div class="category-bar-wrapper">
                    <div class="category-bar">
                        <div class="category-bar-fill" style="width: 0%; background-color: ${color}" data-width="${percentage}"></div>
                    </div>
                    <span class="category-participants">${data.participants} participantes</span>
                </div>
            </div>
        `;
    }).join('');
    
    setTimeout(() => {
        container.querySelectorAll('.category-bar-fill').forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            bar.style.width = targetWidth + '%';
        });
    }, 100);
}

function renderLocationStats() {
    const container = document.getElementById('locationStats');
    
    const sortedLocations = Object.entries(statsData.locations)
        .sort((a, b) => b[1] - a[1]);
    
    const maxCount = sortedLocations[0] ? sortedLocations[0][1] : 1;
    
    container.innerHTML = sortedLocations.map(([location, count]) => {
        const percentage = (count / maxCount) * 100;
        const occupancyLevel = getOccupancyLevel(count);
        
        return `
            <div class="location-item">
                <div class="location-header">
                    <span class="location-name">
                        <i class="fas fa-map-marker-alt"></i>
                        ${location}
                    </span>
                    <span class="location-count">${count} cursos</span>
                </div>
                <div class="location-bar-container">
                    <div class="location-bar">
                        <div class="location-bar-fill ${occupancyLevel}" style="width: 0%" data-width="${percentage}"></div>
                    </div>
                    <span class="location-level">${getOccupancyText(occupancyLevel)}</span>
                </div>
            </div>
        `;
    }).join('');
    
    setTimeout(() => {
        container.querySelectorAll('.location-bar-fill').forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            bar.style.width = targetWidth + '%';
        });
    }, 100);
}

function renderScheduleStats() {
    const container = document.getElementById('scheduleStats');
    
    const total = Object.values(statsData.schedules).reduce((sum, val) => sum + val, 0);
    
    container.innerHTML = Object.entries(statsData.schedules).map(([schedule, count]) => {
        const percentage = total > 0 ? (count / total) * 100 : 0;
        const color = getScheduleColor(schedule);
        
        return `
            <div class="schedule-item">
                <div class="schedule-header">
                    <span class="schedule-name">
                        <i class="fas fa-clock"></i>
                        ${schedule}
                    </span>
                    <span class="schedule-count">${count} cursos</span>
                </div>
                <div class="schedule-bar-container">
                    <div class="schedule-bar">
                        <div class="schedule-bar-fill" style="width: 0%; background-color: ${color}" data-width="${percentage}"></div>
                    </div>
                    <span class="schedule-percentage">${Math.round(percentage)}%</span>
                </div>
            </div>
        `;
    }).join('');
    
    setTimeout(() => {
        container.querySelectorAll('.schedule-bar-fill').forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            bar.style.width = targetWidth + '%';
        });
    }, 100);
}

function renderMonthlyTrend() {
    const container = document.getElementById('monthlyTrend');
    
    const months = Object.keys(statsData.monthly);
    const values = Object.values(statsData.monthly);
    const maxValue = Math.max(...values, 1);
    
    container.innerHTML = `
        <div class="trend-chart">
            ${months.map((month, index) => {
                const value = values[index];
                const height = (value / maxValue) * 100;
                
                return `
                    <div class="trend-bar-container">
                        <div class="trend-bar-wrapper">
                            <div class="trend-bar" style="height: 0%" data-height="${height}">
                                <span class="trend-value">${value}</span>
                            </div>
                        </div>
                        <span class="trend-label">${month.substring(0, 3)}</span>
                    </div>
                `;
            }).join('')}
        </div>
    `;
    
    setTimeout(() => {
        container.querySelectorAll('.trend-bar').forEach(bar => {
            const targetHeight = bar.getAttribute('data-height');
            bar.style.height = targetHeight + '%';
        });
    }, 100);
}

function renderTypeDistribution() {
    document.getElementById('vocacionalCount').textContent = statsData.types['Curso Vocacional'].count;
    document.getElementById('vocacionalParticipants').textContent = 
        statsData.types['Curso Vocacional'].participants + ' participantes';
    
    document.getElementById('especializadoCount').textContent = statsData.types['Taller Especializado'].count;
    document.getElementById('especializadoParticipants').textContent = 
        statsData.types['Taller Especializado'].participants + ' participantes';
    
    document.getElementById('prevocacionalCount').textContent = statsData.types['Taller Prevocacional'].count;
    document.getElementById('prevocacionalParticipants').textContent = 
        statsData.types['Taller Prevocacional'].participants + ' participantes';
}

function renderInstructorStats() {
    const container = document.getElementById('instructorStats');
    
    const sortedInstructors = Object.entries(statsData.instructors)
        .sort((a, b) => b[1].count - a[1].count)
        .slice(0, 10);
    
    const maxCount = sortedInstructors[0] ? sortedInstructors[0][1].count : 1;
    
    container.innerHTML = sortedInstructors.map(([instructor, data], index) => {
        const percentage = (data.count / maxCount) * 100;
        
        return `
            <div class="instructor-item">
                <div class="instructor-rank">#${index + 1}</div>
                <div class="instructor-info">
                    <div class="instructor-name">
                        <i class="fas fa-chalkboard-teacher"></i>
                        ${instructor}
                    </div>
                    <div class="instructor-stats-row">
                        <span class="instructor-courses">${data.count} cursos</span>
                        <span class="instructor-participants">${data.participants} participantes</span>
                    </div>
                </div>
                <div class="instructor-bar">
                    <div class="instructor-bar-fill" style="width: 0%" data-width="${percentage}"></div>
                </div>
            </div>
        `;
    }).join('');
    
    setTimeout(() => {
        container.querySelectorAll('.instructor-bar-fill').forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            bar.style.width = targetWidth + '%';
        });
    }, 100);
}

// Funciones auxiliares
function getCategoryColor(category) {
    const colors = {
        'Culinaria': '#f59e0b',
        'Idiomas': '#3b82f6',
        'Confección': '#ec4899',
        'Marketing': '#8b5cf6',
        'Tecnología': '#10b981',
        'Otros': '#6b7280'
    };
    return colors[category] || '#6b7280';
}

function getCategoryIcon(category) {
    const icons = {
        'Culinaria': 'fa-utensils',
        'Idiomas': 'fa-language',
        'Confección': 'fa-cut',
        'Marketing': 'fa-bullhorn',
        'Tecnología': 'fa-laptop',
        'Otros': 'fa-briefcase'
    };
    return icons[category] || 'fa-circle';
}

function getOccupancyLevel(count) {
    if (count >= 5) return 'high';
    if (count >= 3) return 'medium';
    return 'low';
}

function getOccupancyText(level) {
    const texts = {
        'high': 'Alta ocupación',
        'medium': 'Media ocupación',
        'low': 'Baja ocupación'
    };
    return texts[level] || 'Desconocido';
}

function getScheduleColor(schedule) {
    const colors = {
        'Mañana (6-12)': '#f59e0b',
        'Tarde (12-18)': '#3b82f6',
        'Noche (18-24)': '#8b5cf6'
    };
    return colors[schedule] || '#6b7280';
}

// Animar números
function animateNumbers() {
    const animateValue = (element, start, end, duration) => {
        const range = end - start;
        const increment = range / (duration / 16);
        let current = start;
        
        const timer = setInterval(() => {
            current += increment;
            if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
                current = end;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 16);
    };
    
    const elements = [
        { id: 'statTotalCourses', value: statsData.totalCourses },
        { id: 'statActiveCourses', value: statsData.activeCourses },
        { id: 'statTotalParticipants', value: statsData.totalParticipants }
    ];
    
    elements.forEach(({ id, value }) => {
        const element = document.getElementById(id);
        if (element) {
            element.textContent = '0';
            animateValue(element, 0, value, 1000);
        }
    });
}

// Exportar estadísticas
function exportStatistics() {
    const reportData = [
        ['REPORTE DE ESTADÍSTICAS'],
        ['Generado:', new Date().toLocaleString('es-GT')],
        [''],
        ['RESUMEN GENERAL'],
        ['Total de Cursos', statsData.totalCourses],
        ['Cursos Activos', statsData.activeCourses],
        ['Cursos Finalizados', statsData.completedCourses],
        ['Cursos Próximos', statsData.upcomingCourses],
        ['Total Participantes', statsData.totalParticipants],
        ['Participantes Mujeres', statsData.womenParticipants],
        ['Participantes Hombres', statsData.menParticipants],
        ['Tasa de Finalización', statsData.completionRate + '%'],
        [''],
        ['CURSOS POR CATEGORÍA'],
        ['Categoría', 'Cursos', 'Participantes'],
        ...Object.entries(statsData.categories).map(([cat, data]) => [cat, data.count, data.participants]),
        [''],
        ['OCUPACIÓN DE ESPACIOS'],
        ['Ubicación', 'Cursos'],
        ...Object.entries(statsData.locations).map(([loc, count]) => [loc, count]),
        [''],
        ['DISTRIBUCIÓN POR TIPO'],
        ['Tipo', 'Cursos', 'Participantes'],
        ...Object.entries(statsData.types).map(([type, data]) => [type, data.count, data.participants]),
        [''],
        ['INSTRUCTORES MÁS ACTIVOS'],
        ['Instructor', 'Cursos', 'Participantes'],
        ...Object.entries(statsData.instructors)
            .sort((a, b) => b[1].count - a[1].count)
            .slice(0, 10)
            .map(([inst, data]) => [inst, data.count, data.participants])
    ];
    
    downloadCSV(reportData, 'reporte_estadisticas_' + new Date().toISOString().split('T')[0] + '.csv');
}

function downloadCSV(data, filename) {
    const csvContent = data.map(row => 
        row.map(cell => `"${cell || ''}"`).join(',')
    ).join('\n');
    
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
        
        showNotification('Reporte exportado exitosamente', 'success');
    }
}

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
    
    setTimeout(() => notification.classList.add('notification-show'), 10);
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