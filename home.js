// home.js - JavaScript para página de inicio - CORREGIDO Y MEJORADO

let homeData = {
    stats: {},
    todaysCourses: [],
    upcomingCourses: [],
    endingSoonCourses: [],
    categoryStats: {}
};

// Función principal para inicializar la página de inicio
async function initHomePage() {
    console.log('🏠 Inicializando página de inicio...');
    
    // ESPERAR a que los cursos estén cargados
    if (!courses || courses.length === 0) {
        await loadCourses();
    }
    
    // Mostrar fecha de hoy
    updateTodayDate();
    
    // Actualizar todas las secciones
    updateHomeStats();
    updateCategoryStats();
    updateTodaysCourses();
    updateUpcomingCourses();
    updateEndingSoonCourses();
}

// Mostrar fecha de hoy
function updateTodayDate() {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateStr = today.toLocaleDateString('es-GT', options);
    const todayDateEl = document.getElementById('todayDateDisplay');
    if (todayDateEl) {
        todayDateEl.textContent = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
    }
}

// Actualizar estadísticas principales con animación
function updateHomeStats() {
    try {
        const stats = getCourseStats();
        homeData.stats = stats;
        
        const totalCoursesEl = document.getElementById('totalCourses');
        const activeCoursesEl = document.getElementById('activeCourses');
        const totalParticipantsEl = document.getElementById('totalParticipants');
        const totalLocationsEl = document.getElementById('totalLocations');
        
        if (totalCoursesEl) animateCounter(totalCoursesEl, stats.total);
        if (activeCoursesEl) animateCounter(activeCoursesEl, stats.active);
        if (totalParticipantsEl) animateCounter(totalParticipantsEl, stats.totalParticipants);
        if (totalLocationsEl) animateCounter(totalLocationsEl, stats.locations);
        
    } catch (error) {
        console.error('Error updating home stats:', error);
    }
}

// Actualizar estadísticas por categorías
function updateCategoryStats() {
    try {
        const stats = getCourseStats();
        homeData.categoryStats = stats.categories;
        
        const categories = ['Culinaria', 'Idiomas', 'Confección', 'Marketing', 'Tecnología', 'Otros'];
        
        categories.forEach(category => {
            const countEl = document.getElementById(`${category.toLowerCase()}Count`);
            const count = stats.categories[category] || 0;
            
            if (countEl) {
                countEl.textContent = `${count} curso${count !== 1 ? 's' : ''}`;
            }
        });
        
    } catch (error) {
        console.error('Error updating category stats:', error);
    }
}

// Actualizar cursos de hoy - CORREGIDO Y MEJORADO
function updateTodaysCourses() {
    try {
        const today = new Date();
        const dayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
        const todayName = dayNames[today.getDay()];
        
        // Normalizar fecha a medianoche
        today.setHours(0, 0, 0, 0);
        
        console.log('=== CURSOS DE HOY ===');
        console.log('Fecha:', today.toDateString());
        console.log('Día:', todayName);
        
        const todaysCourses = courses.filter(course => {
            const startDate = new Date(course.startDate);
            const endDate = new Date(course.endDate);
            const status = getCourseStatus(course);
            
            // Normalizar fechas
            startDate.setHours(0, 0, 0, 0);
            endDate.setHours(0, 0, 0, 0);
            
            const isInDateRange = startDate <= today && endDate >= today;
            const hasDay = course.days && course.days.includes(todayName);
            const isActive = status === 'active';
            
            return isInDateRange && hasDay && isActive;
        }).sort((a, b) => a.startTime.localeCompare(b.startTime));
        
        console.log(`Cursos encontrados: ${todaysCourses.length}`);
        
        homeData.todaysCourses = todaysCourses;
        
        const todayCoursesContainer = document.getElementById('todayCourses');
        if (!todayCoursesContainer) {
            console.error('Contenedor todayCourses no encontrado');
            return;
        }
        
        if (todaysCourses.length === 0) {
            todayCoursesContainer.innerHTML = `
                <div class="no-courses-today">
                    <div class="no-courses-icon">
                        <i class="fas fa-calendar-times"></i>
                    </div>
                    <h3>No hay cursos programados para hoy</h3>
                    <p>${todayName}</p>
                    <button class="btn btn-primary" onclick="window.location.href='calendario.html'">
                        <i class="fas fa-calendar"></i>
                        Ver Calendario Completo
                    </button>
                </div>
            `;
            return;
        }
        
        const coursesHTML = todaysCourses.map(course => {
            const totalParticipants = (course.womenParticipants || 0) + (course.menParticipants || 0);
            const categoryColor = getCategoryColorClass(course.category);
            
            return `
                <div class="today-course-card ${categoryColor}" onclick="window.location.href='cursos.html?id=${course.id}'">
                    <div class="today-course-time">
                        <div class="time-badge">
                            <i class="fas fa-clock"></i>
                            <span>${course.startTime}</span>
                        </div>
                        <div class="time-range">${course.startTime} - ${course.endTime}</div>
                    </div>
                    
                    <div class="today-course-content">
                        <div class="course-header-info">
                            <h4 class="today-course-name">${course.name}</h4>
                            <span class="course-category-badge">${course.category}</span>
                        </div>
                        
                        <div class="today-course-details">
                            <div class="detail-item">
                                <i class="fas fa-map-marker-alt"></i>
                                <span>${course.location}</span>
                            </div>
                            <div class="detail-item">
                                <i class="fas fa-user"></i>
                                <span>${course.instructor}</span>
                            </div>
                            ${totalParticipants > 0 ? `
                            <div class="detail-item">
                                <i class="fas fa-users"></i>
                                <span>${totalParticipants} participantes</span>
                            </div>` : ''}
                        </div>
                    </div>
                    
                    <div class="today-course-action">
                        <i class="fas fa-chevron-right"></i>
                    </div>
                </div>
            `;
        }).join('');
        
        todayCoursesContainer.innerHTML = coursesHTML;
        
    } catch (error) {
        console.error('Error updating today\'s courses:', error);
        const todayCoursesContainer = document.getElementById('todayCourses');
        if (todayCoursesContainer) {
            todayCoursesContainer.innerHTML = `
                <div class="no-courses-today">
                    <i class="fas fa-exclamation-triangle"></i>
                    <p>Error al cargar los cursos de hoy</p>
                    <small>${error.message}</small>
                </div>
            `;
        }
    }
}

// Obtener clase de color por categoría
function getCategoryColorClass(category) {
    const colors = {
        'Culinaria': 'category-culinaria',
        'Idiomas': 'category-idiomas',
        'Confección': 'category-confeccion',
        'Marketing': 'category-marketing',
        'Tecnología': 'category-tecnologia',
        'Otros': 'category-otros'
    };
    return colors[category] || 'category-otros';
}

// Actualizar próximos cursos
function updateUpcomingCourses() {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        const upcomingCourses = courses
            .filter(course => {
                const startDate = new Date(course.startDate);
                startDate.setHours(0, 0, 0, 0);
                return startDate > today;
            })
            .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
            .slice(0, 5);
        
        homeData.upcomingCourses = upcomingCourses;
        
        const upcomingCoursesContainer = document.getElementById('upcomingCourses');
        if (!upcomingCoursesContainer) return;
        
        if (upcomingCourses.length === 0) {
            upcomingCoursesContainer.innerHTML = `
                <div class="activity-empty">
                    <i class="fas fa-calendar-times"></i>
                    <p>No hay cursos próximos a iniciar</p>
                </div>
            `;
            return;
        }
        
        const coursesHTML = upcomingCourses.map(course => {
            const startDate = new Date(course.startDate);
            const daysUntilStart = Math.ceil((startDate - today) / (1000 * 60 * 60 * 24));
            
            return `
                <div class="activity-item" onclick="window.location.href='cursos.html?id=${course.id}'">
                    <div class="activity-icon upcoming">
                        <i class="fas fa-calendar-plus"></i>
                    </div>
                    <div class="activity-content">
                        <div class="activity-course-name">${course.name}</div>
                        <div class="activity-course-details">
                            <span><i class="fas fa-user"></i> ${course.instructor}</span>
                            <span><i class="fas fa-map-marker-alt"></i> ${course.location}</span>
                        </div>
                    </div>
                    <div class="activity-date">
                        <div class="date-badge upcoming">
                            ${daysUntilStart <= 0 ? 'Hoy' : daysUntilStart === 1 ? 'Mañana' : `${daysUntilStart} días`}
                        </div>
                        <small>${formatDate(course.startDate)}</small>
                    </div>
                </div>
            `;
        }).join('');
        
        upcomingCoursesContainer.innerHTML = coursesHTML;
        
    } catch (error) {
        console.error('Error updating upcoming courses:', error);
    }
}

// Actualizar cursos que finalizan pronto
function updateEndingSoonCourses() {
    try {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const oneMonthFromNow = new Date(today);
        oneMonthFromNow.setMonth(today.getMonth() + 1);
        
        const endingSoonCourses = courses
            .filter(course => {
                const endDate = new Date(course.endDate);
                endDate.setHours(0, 0, 0, 0);
                const status = getCourseStatus(course);
                return endDate > today && endDate <= oneMonthFromNow && status === 'active';
            })
            .sort((a, b) => new Date(a.endDate) - new Date(b.endDate))
            .slice(0, 5);
        
        homeData.endingSoonCourses = endingSoonCourses;
        
        const endingCoursesContainer = document.getElementById('endingCourses');
        if (!endingCoursesContainer) return;
        
        if (endingSoonCourses.length === 0) {
            endingCoursesContainer.innerHTML = `
                <div class="activity-empty">
                    <i class="fas fa-check-circle"></i>
                    <p>No hay cursos finalizando pronto</p>
                </div>
            `;
            return;
        }
        
        const coursesHTML = endingSoonCourses.map(course => {
            const endDate = new Date(course.endDate);
            const daysUntilEnd = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24));
            
            return `
                <div class="activity-item" onclick="window.location.href='cursos.html?id=${course.id}'">
                    <div class="activity-icon ending">
                        <i class="fas fa-calendar-check"></i>
                    </div>
                    <div class="activity-content">
                        <div class="activity-course-name">${course.name}</div>
                        <div class="activity-course-details">
                            <span><i class="fas fa-user"></i> ${course.instructor}</span>
                            <span><i class="fas fa-map-marker-alt"></i> ${course.location}</span>
                        </div>
                    </div>
                    <div class="activity-date">
                        <div class="date-badge ending">
                            ${daysUntilEnd <= 0 ? 'Hoy' : daysUntilEnd === 1 ? 'Mañana' : `${daysUntilEnd} días`}
                        </div>
                        <small>${formatDate(course.endDate)}</small>
                    </div>
                </div>
            `;
        }).join('');
        
        endingCoursesContainer.innerHTML = coursesHTML;
        
    } catch (error) {
        console.error('Error updating ending soon courses:', error);
    }
}

// Función para animar contadores
function animateCounter(element, targetValue, duration = 1000) {
    if (!element) return;
    
    const startValue = 0;
    const startTime = performance.now();
    
    function updateCounter(currentTime) {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
        
        const easedProgress = easeOutQuart(progress);
        const currentValue = Math.floor(startValue + (targetValue - startValue) * easedProgress);
        
        element.textContent = currentValue.toLocaleString();
        
        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = targetValue.toLocaleString();
        }
    }
    
    requestAnimationFrame(updateCounter);
}

// Función de easing para animaciones más suaves
function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
}

// Función para actualizar toda la página de inicio
async function refreshHomePage() {
    console.log('🔄 Refrescando página de inicio...');
    await loadCourses();
    await initHomePage();
}

// Event listeners
document.addEventListener('DOMContentLoaded', async function() {
    console.log('📄 DOM cargado, iniciando home...');
    
    // Cargar e inicializar todo de forma asíncrona
    await initHomePage();
    
    // Actualizar cada 5 minutos
    setInterval(refreshHomePage, 5 * 60 * 1000);
    
    // Animaciones hover para tarjetas
    addHomeInteractions();
});

// Agregar interacciones
function addHomeInteractions() {
    // Hover effects para stat cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Hover effects para category cards
    const categoryCards = document.querySelectorAll('.category-card');
    categoryCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            const icon = this.querySelector('.category-icon');
            if (icon) {
                icon.style.transform = 'scale(1.1) rotate(5deg)';
            }
        });
        
        card.addEventListener('mouseleave', function() {
            const icon = this.querySelector('.category-icon');
            if (icon) {
                icon.style.transform = 'scale(1) rotate(0deg)';
            }
        });
    });
}

// Exportar funciones
if (typeof window !== 'undefined') {
    window.homePageFunctions = {
        initHomePage,
        updateHomeStats,
        updateCategoryStats,
        updateTodaysCourses,
        updateUpcomingCourses,
        updateEndingSoonCourses,
        refreshHomePage
    };
}