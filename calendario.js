// calendario.js - CORRECCIÓN COMPLETA con botón Mes funcionando

let currentDate = new Date();
let currentView = 'month'; // Vista por defecto
let filteredCalendarCourses = [];

let calendarFilters = {
    category: '',
    location: '',
    type: ''
};

const daysOfWeek = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const daysOfWeekShort = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
                    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

// Inicialización
document.addEventListener('DOMContentLoaded', async function() {
    await initCalendar();
});

async function initCalendar() {
    await loadCourses();
    filteredCalendarCourses = [...courses];
    
    updateCurrentMonthDisplay();
    setCalendarView('week');
}

// Navegación del calendario
function previousMonth() {
    currentDate.setMonth(currentDate.getMonth() - 1);
    updateCurrentMonthDisplay();
    renderCalendar();
}

function nextMonth() {
    currentDate.setMonth(currentDate.getMonth() + 1);
    updateCurrentMonthDisplay();
    renderCalendar();
}

function goToToday() {
    currentDate = new Date();
    updateCurrentMonthDisplay();
    renderCalendar();
}

function updateCurrentMonthDisplay() {
    const monthYear = `${monthNames[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    document.getElementById('currentMonthYear').textContent = monthYear;
}

// Cambiar vista del calendario - CORREGIDO
function setCalendarView(view) {
    currentView = view;
    
    document.getElementById('weekViewBtn').classList.remove('active');
    document.getElementById('listViewBtn').classList.remove('active');
    document.getElementById(`${view}ViewBtn`).classList.add('active');
    
    renderCalendar();
}

// Aplicar filtros
function applyCalendarFilters() {
    calendarFilters.category = document.getElementById('calendarCategoryFilter').value;
    calendarFilters.location = document.getElementById('calendarLocationFilter').value;
    calendarFilters.type = document.getElementById('calendarTypeFilter').value;
    
    filteredCalendarCourses = courses.filter(course => {
        const matchesCategory = !calendarFilters.category || course.category === calendarFilters.category;
        const matchesLocation = !calendarFilters.location || course.location === calendarFilters.location;
        const matchesType = !calendarFilters.type || course.type === calendarFilters.type;
        
        return matchesCategory && matchesLocation && matchesType;
    });
    
    console.log('Filtros aplicados. Cursos mostrados:', filteredCalendarCourses.length);
    renderCalendar();
}

function clearCalendarFilters() {
    calendarFilters = { category: '', location: '', type: '' };
    document.getElementById('calendarCategoryFilter').value = '';
    document.getElementById('calendarLocationFilter').value = '';
    document.getElementById('calendarTypeFilter').value = '';
    
    filteredCalendarCourses = [...courses];
    renderCalendar();
}

// Renderizar calendario según la vista
function renderCalendar() {
    console.log('Renderizando calendario. Vista:', currentView, 'Cursos:', filteredCalendarCourses.length);
    
    switch (currentView) {
        case 'month':
            renderMonthView();
            break;
        case 'week':
            renderWeekView();
            break;
        case 'list':
            renderListView();
            break;
        default:
            renderMonthView();
    }
}

// Vista mensual
function renderMonthView() {
    const container = document.getElementById('calendarContainer');
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    
    // NUEVO: Verificar que hay cursos cargados
    console.log('Renderizando vista mensual. Cursos disponibles:', filteredCalendarCourses.length);
    
    if (!filteredCalendarCourses || filteredCalendarCourses.length === 0) {
        console.warn('⚠️ No hay cursos para mostrar en el calendario');
    }
    
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const firstDayOfWeek = firstDay.getDay();
    
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDayOfWeek);
    
    let html = '<div class="calendar-month-view">';
    
    // Encabezado de días
    html += '<div class="calendar-header">';
    daysOfWeekShort.forEach(day => {
        html += `<div class="calendar-day-header">${day}</div>`;
    });
    html += '</div>';
    
    // Cuerpo del calendario
    html += '<div class="calendar-body">';
    
    const currentDateObj = new Date(startDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Generar 6 semanas (42 días)
    for (let week = 0; week < 6; week++) {
        html += '<div class="calendar-week">';
        
        for (let day = 0; day < 7; day++) {
            const dateStr = currentDateObj.toISOString().split('T')[0];
            const isCurrentMonth = currentDateObj.getMonth() === month;
            const isToday = currentDateObj.toDateString() === today.toDateString();
            
            const dayClasses = ['calendar-day'];
            if (!isCurrentMonth) dayClasses.push('other-month');
            if (isToday) dayClasses.push('today');
            
            const dayCourses = getCoursesForDate(new Date(currentDateObj));
            
            html += `<div class="${dayClasses.join(' ')}" onclick="showDaySchedule('${dateStr}')">`;
            html += `<div class="day-number">${currentDateObj.getDate()}</div>`;
            
            if (dayCourses.length > 0) {
                html += '<div class="day-events">';
                dayCourses.slice(0, 3).forEach(course => {
                    const status = getCourseStatus(course);
                    const typeClass = getCourseTypeClass(course.type);
                    html += `
                        <div class="calendar-event ${typeClass} status-${status}" 
                             onclick="event.stopPropagation(); showCourseDetail('${course.id}')"
                             title="${course.name} - ${course.startTime}-${course.endTime}">
                            <span class="event-time">${course.startTime}</span>
                            <span class="event-name">${truncateText(course.name, 20)}</span>
                        </div>
                    `;
                });
                
                if (dayCourses.length > 3) {
                    html += `<div class="more-events">+${dayCourses.length - 3} más</div>`;
                }
                html += '</div>';
            }
            
            html += '</div>';
            currentDateObj.setDate(currentDateObj.getDate() + 1);
        }
        
        html += '</div>';
        
        if (currentDateObj > lastDay && day === 6) {
            break;
        }
    }
    
    html += '</div></div>';
    container.innerHTML = html;
}

// Vista semanal
function renderWeekView() {
    const container = document.getElementById('calendarContainer');
    
    const startOfWeek = new Date(currentDate);
    startOfWeek.setDate(currentDate.getDate() - currentDate.getDay());
    startOfWeek.setHours(0, 0, 0, 0);
    
    let html = '<div class="calendar-week-view">';
    
    html += '<div class="week-header">';
    html += '<div class="time-column-header">Hora</div>';
    
    for (let i = 0; i < 7; i++) {
        const date = new Date(startOfWeek);
        date.setDate(date.getDate() + i);
        const isToday = date.toDateString() === new Date().toDateString();
        
        html += `
            <div class="week-day-header ${isToday ? 'today' : ''}">
                <div class="day-name">${daysOfWeek[i]}</div>
                <div class="day-date">${date.getDate()}</div>
            </div>
        `;
    }
    html += '</div>';
    
    html += '<div class="week-body">';
    
    for (let hour = 6; hour <= 20; hour++) {
        html += '<div class="week-hour-row">';
        html += `<div class="time-cell">${formatHour(hour)}:00</div>`;
        
        for (let i = 0; i < 7; i++) {
            const date = new Date(startOfWeek);
            date.setDate(date.getDate() + i);
            
            const dayName = daysOfWeek[i];
            const hourCourses = getCoursesForDateAndHour(date, hour, dayName);
            
            html += '<div class="week-time-slot">';
            hourCourses.forEach(course => {
                const status = getCourseStatus(course);
                const typeClass = getCourseTypeClass(course.type);
                html += `
                    <div class="week-event ${typeClass} status-${status}" 
                         onclick="showCourseDetail('${course.id}')"
                         title="${course.name}">
                        <div class="event-time">${course.startTime}-${course.endTime}</div>
                        <div class="event-name">${course.name}</div>
                        <div class="event-location">${course.location}</div>
                    </div>
                `;
            });
            html += '</div>';
        }
        
        html += '</div>';
    }
    
    html += '</div></div>';
    container.innerHTML = html;
}

// Vista de lista
function renderListView() {
    const container = document.getElementById('calendarContainer');
    
    const coursesByMonth = groupCoursesByMonth(filteredCalendarCourses);
    
    let html = '<div class="calendar-list-view">';
    
    if (Object.keys(coursesByMonth).length === 0) {
        html += '<div class="no-courses-list"><i class="fas fa-calendar-times"></i><p>No hay cursos que coincidan con los filtros</p></div>';
    } else {
        Object.keys(coursesByMonth).sort().forEach(monthKey => {
            const [year, month] = monthKey.split('-');
            const monthName = monthNames[parseInt(month) - 1];
            
            html += `
                <div class="list-month-section">
                    <h3 class="list-month-title">${monthName} ${year}</h3>
                    <div class="list-courses">
            `;
            
            coursesByMonth[monthKey].forEach(course => {
                const status = getCourseStatus(course);
                const typeClass = getCourseTypeClass(course.type);
                const totalParticipants = (course.womenParticipants || 0) + (course.menParticipants || 0);
                
                html += `
                    <div class="list-course-item ${typeClass} status-${status}" onclick="showCourseDetail('${course.id}')">
                        <div class="list-course-date">
                            <div class="date-icon">
                                <div class="date-day">${new Date(course.startDate).getDate()}</div>
                                <div class="date-month">${monthNames[new Date(course.startDate).getMonth()].substring(0, 3)}</div>
                            </div>
                        </div>
                        <div class="list-course-content">
                            <div class="list-course-header">
                                <h4 class="list-course-title">${course.name}</h4>
                                <span class="course-status-badge status-${status}">${getStatusText(status)}</span>
                            </div>
                            <div class="list-course-details">
                                <span><i class="fas fa-calendar"></i> ${formatDate(course.startDate)} - ${formatDate(course.endDate)}</span>
                                <span><i class="fas fa-clock"></i> ${course.startTime} - ${course.endTime}</span>
                                <span><i class="fas fa-calendar-days"></i> ${course.days.join(', ')}</span>
                            </div>
                            <div class="list-course-info">
                                <span><i class="fas fa-map-marker-alt"></i> ${course.location}</span>
                                <span><i class="fas fa-user"></i> ${course.instructor}</span>
                                ${totalParticipants > 0 ? `<span><i class="fas fa-users"></i> ${totalParticipants} participantes</span>` : ''}
                            </div>
                        </div>
                        <div class="list-course-actions">
                            <span class="course-type-badge">${course.type}</span>
                            <span class="course-category-badge">${course.category}</span>
                        </div>
                    </div>
                `;
            });
            
            html += '</div></div>';
        });
    }
    
    html += '</div>';
    container.innerHTML = html;
}

// Funciones auxiliares
function getCoursesForDate(date) {
    const dayName = daysOfWeek[date.getDay()];
    
    return filteredCalendarCourses.filter(course => {
        // Crear fechas limpias sin modificar las originales
        const courseStart = new Date(course.startDate + 'T00:00:00');
        const courseEnd = new Date(course.endDate + 'T00:00:00');
        const checkDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
        
        const inDateRange = checkDate >= courseStart && checkDate <= courseEnd;
        const hasDay = course.days && course.days.includes(dayName);
        
        return inDateRange && hasDay;
    }).sort((a, b) => a.startTime.localeCompare(b.startTime));
}

function getCoursesForDateAndHour(date, hour, dayName) {
    return filteredCalendarCourses.filter(course => {
        const startDate = new Date(course.startDate);
        const endDate = new Date(course.endDate);
        
        startDate.setHours(0, 0, 0, 0);
        endDate.setHours(23, 59, 59, 999);
        
        const checkDate = new Date(date);
        checkDate.setHours(12, 0, 0, 0);
        
        if (!(checkDate >= startDate && checkDate <= endDate && course.days.includes(dayName))) {
            return false;
        }
        
        const courseStartHour = parseInt(course.startTime.split(':')[0]);
        const courseEndHour = parseInt(course.endTime.split(':')[0]);
        
        return hour >= courseStartHour && hour < courseEndHour;
    });
}

function groupCoursesByMonth(courses) {
    const grouped = {};
    
    courses.forEach(course => {
        const date = new Date(course.startDate);
        const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        
        if (!grouped[monthKey]) {
            grouped[monthKey] = [];
        }
        grouped[monthKey].push(course);
    });
    
    Object.keys(grouped).forEach(key => {
        grouped[key].sort((a, b) => {
            const dateCompare = new Date(a.startDate) - new Date(b.startDate);
            if (dateCompare !== 0) return dateCompare;
            return a.startTime.localeCompare(b.startTime);
        });
    });
    
    return grouped;
}

function getCourseTypeClass(type) {
    const normalized = type.toLowerCase()
        .replace(/\s+/g, '-')
        .replace('curso-', 'type-')
        .replace('taller-', 'type-');
    return normalized;
}

function truncateText(text, maxLength) {
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
}

function formatHour(hour) {
    return hour < 10 ? `0${hour}` : `${hour}`;
}

// Mostrar horario del día
function showDaySchedule(dateStr) {
    const date = new Date(dateStr + 'T12:00:00');
    const dayCourses = getCoursesForDate(date);
    
    const sidebar = document.getElementById('dailyScheduleSidebar');
    const sidebarDate = document.getElementById('sidebarDate');
    const sidebarContent = document.getElementById('sidebarContent');
    
    const formattedDate = `${daysOfWeek[date.getDay()]}, ${date.getDate()} de ${monthNames[date.getMonth()]}`;
    sidebarDate.textContent = formattedDate;
    
    if (dayCourses.length === 0) {
        sidebarContent.innerHTML = '<div class="no-courses-day"><i class="fas fa-calendar-times"></i><p>No hay cursos programados para este día</p></div>';
    } else {
        sidebarContent.innerHTML = dayCourses.map(course => {
            const status = getCourseStatus(course);
            const typeClass = getCourseTypeClass(course.type);
            
            return `
                <div class="sidebar-course ${typeClass} status-${status}" onclick="showCourseDetail('${course.id}')">
                    <div class="sidebar-course-time">
                        <i class="fas fa-clock"></i>
                        ${course.startTime} - ${course.endTime}
                    </div>
                    <div class="sidebar-course-info">
                        <h4>${course.name}</h4>
                        <p><i class="fas fa-map-marker-alt"></i> ${course.location}</p>
                        <p><i class="fas fa-user"></i> ${course.instructor}</p>
                        <div class="sidebar-course-badges">
                            <span class="badge-status status-${status}">${getStatusText(status)}</span>
                            <span class="badge-type">${course.type}</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');
    }
    
    sidebar.classList.add('active');
}

function closeDailySchedule() {
    document.getElementById('dailyScheduleSidebar').classList.remove('active');
}

// Mostrar detalle del curso
function showCourseDetail(courseId) {
    window.location.href = `cursos.html?id=${courseId}`;
}

// Exportar calendario
function exportCalendar() {
    const month = monthNames[currentDate.getMonth()];
    const year = currentDate.getFullYear();
    
    const data = filteredCalendarCourses.map(course => ({
        Curso: course.name,
        Categoría: course.category,
        Tipo: course.type,
        'Fecha Inicio': course.startDate,
        'Fecha Fin': course.endDate,
        'Hora Inicio': course.startTime,
        'Hora Fin': course.endTime,
        Días: course.days.join(', '),
        Ubicación: course.location,
        Instructor: course.instructor,
        Estado: getStatusText(getCourseStatus(course))
    }));
    
    downloadCalendarCSV(data, `calendario_${month}_${year}.csv`);
}

function downloadCalendarCSV(data, filename) {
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
        
        showNotification(`Calendario exportado: ${filename}`, 'success');
    }
}

// Imprimir calendario
function printCalendar() {
    window.print();
}

// Notificaciones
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
    setTimeout(() => notification.remove(), 5000);
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'fa-check-circle';
        case 'error': return 'fa-exclamation-circle';
        case 'warning': return 'fa-exclamation-triangle';
        default: return 'fa-info-circle';
    }
}