// Courses Page JavaScript
let allCourses = [];
let currentCourseId = null;

document.addEventListener('DOMContentLoaded', () => {
    updateNavBar();
    loadAllCourses();
    setupFilterListeners();
    setupModal();
});

// Update navigation bar based on login status
function updateNavBar() {
    const isLoggedIn = isAuthenticated();
    const loginLink = document.getElementById('loginLink');
    const registerLink = document.getElementById('registerLink');
    const dashboardLink = document.getElementById('dashboardLink');
    const logoutLink = document.getElementById('logoutLink');

    if (isLoggedIn) {
        loginLink.classList.add('hidden');
        registerLink.classList.add('hidden');
        dashboardLink.classList.remove('hidden');
        logoutLink.classList.remove('hidden');

        logoutLink.addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
}

// Load all courses
async function loadAllCourses() {
    try {
        const response = await getAllCourses();
        allCourses = response.data;
        displayCourses(allCourses);
    } catch (error) {
        console.error('Error loading courses:', error);
        document.getElementById('coursesList').innerHTML = '<p>Error loading courses. Please try again later.</p>';
    }
}

// Display courses in grid
function displayCourses(courses) {
    const container = document.getElementById('coursesList');

    if (courses.length === 0) {
        container.innerHTML = '<p>No courses found.</p>';
        return;
    }

    container.innerHTML = courses.map(course => `
        <div class="course-card">
            <div class="course-card-header">
                <strong>${course.category}</strong>
            </div>
            <div class="course-card-body">
                <h3 class="course-card-title">${course.title}</h3>
                <p class="course-card-desc">${course.description}</p>
                <div class="course-card-meta">
                    <span>${course.level}</span>
                    <span>${course.enrolledStudents} students</span>
                </div>
                <div class="course-card-price">
                    ${course.price === 0 ? 'Free' : '$' + course.price}
                </div>
                <div class="course-card-rating">
                    ${'★'.repeat(Math.round(course.rating))}
                    (${course.rating}/5)
                </div>
                <button class="btn btn-primary course-card-btn" onclick="openCourseModal('${course._id}')">
                    View Details
                </button>
            </div>
        </div>
    `).join('');
}

// Setup filter listeners
function setupFilterListeners() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const levelFilter = document.getElementById('levelFilter');

    [searchInput, categoryFilter, levelFilter].forEach(element => {
        element.addEventListener('change', applyFilters);
        element.addEventListener('input', applyFilters);
    });
}

// Apply filters to courses
function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const category = document.getElementById('categoryFilter').value;
    const level = document.getElementById('levelFilter').value;

    let filteredCourses = allCourses.filter(course => {
        const matchesSearch = course.title.toLowerCase().includes(searchTerm) ||
                            course.description.toLowerCase().includes(searchTerm);
        const matchesCategory = !category || course.category === category;
        const matchesLevel = !level || course.level === level;

        return matchesSearch && matchesCategory && matchesLevel;
    });

    displayCourses(filteredCourses);
}

// Open course details modal
function openCourseModal(courseId) {
    currentCourseId = courseId;
    const course = allCourses.find(c => c._id === courseId);

    if (course) {
        document.getElementById('modalTitle').textContent = course.title;
        document.getElementById('modalDescription').textContent = course.description;
        document.getElementById('modalCategory').textContent = course.category;
        document.getElementById('modalLevel').textContent = course.level;
        document.getElementById('modalPrice').textContent = course.price === 0 ? 'Free' : '$' + course.price;
        document.getElementById('modalDuration').textContent = course.duration + ' minutes';
        document.getElementById('modalRating').textContent = course.rating + '/5';
        document.getElementById('modalEnrolled').textContent = course.enrolledStudents;

        document.getElementById('courseModal').classList.remove('hidden');
    }
}

// Setup modal close button
function setupModal() {
    const modal = document.getElementById('courseModal');
    const closeBtn = document.getElementById('closeModal');

    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    // Enroll button
    document.getElementById('enrollBtn').addEventListener('click', enrollInCourse);
}

// Enroll in course
async function enrollInCourse() {
    if (!isAuthenticated()) {
        alert('Please login to enroll in a course');
        window.location.href = 'login.html';
        return;
    }

    try {
        await enrollCourse(currentCourseId);
        alert('Successfully enrolled in course!');
        document.getElementById('courseModal').classList.add('hidden');
    } catch (error) {
        alert('Error enrolling in course: ' + error.message);
    }
}
