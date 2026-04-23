// PAGE NAVIGATION
function navigateTo(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));

    // Show the selected page
    const page = document.getElementById(pageId);
    if (page) {
        page.classList.add('active');
    }

    // Close sidebar on mobile when navigating
    closeSidebar();

    // Scroll to top
    window.scrollTo(0, 0);
}

// LOGIN HANDLER
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (email && password) {
        alert('Login successful! (Demo)');
        navigateTo('role-selection-page');
    } else {
        alert('Please fill in all fields');
    }
}

// REGISTER HANDLER
function handleRegister(event) {
    event.preventDefault();
    const name = document.getElementById('register-name').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;

    if (name && email && password) {
        alert('Account created successfully! (Demo)');
        navigateTo('role-selection-page');
    } else {
        alert('Please fill in all fields');
    }
}

// ROLE SELECTION
function selectRole(role) {
    const dashboards = {
        'student': 'student-dashboard',
        'parent': 'parent-dashboard',
        'teacher': 'teacher-dashboard',
        'admin': 'admin-dashboard',
        'finance': 'finance-dashboard'
    };

    const dashboardId = dashboards[role];
    if (dashboardId) {
        navigateTo(dashboardId);
        // Initialize the dashboard
        setTimeout(() => {
            const sidebar = document.getElementById(`${role}-sidebar`);
            if (sidebar) {
                const items = sidebar.querySelectorAll('.nav-item');
                if (items.length > 0) {
                    items[0].classList.add('active');
                    switchTab(role, 'dashboard');
                }
            }
            // Initialize charts if admin or finance
            if (role === 'admin') {
                initializeAdminCharts();
            } else if (role === 'finance') {
                initializeFinanceCharts();
            }
        }, 100);
    }
}

// SIDEBAR TOGGLE
function toggleSidebar() {
    const sidebars = document.querySelectorAll('.sidebar');
    sidebars.forEach(sidebar => {
        sidebar.classList.toggle('active');
    });
}

function closeSidebar() {
    const sidebars = document.querySelectorAll('.sidebar');
    sidebars.forEach(sidebar => {
        sidebar.classList.remove('active');
    });
}

// TAB SWITCHING WITHIN DASHBOARDS
function switchTab(role, tabName) {
    // Hide all tabs for this role
    const tabs = document.querySelectorAll(`#${role}-dashboard [class*="-tab"]`);
    tabs.forEach(tab => tab.classList.remove('active'));

    // Show the selected tab
    const tabId = `${role}-${tabName}-tab`;
    const tab = document.getElementById(tabId);
    if (tab) {
        tab.classList.add('active');
    }

    // Update sidebar active item
    const sidebar = document.getElementById(`${role}-sidebar`);
    if (sidebar) {
        const navItems = sidebar.querySelectorAll('.nav-item');
        navItems.forEach(item => item.classList.remove('active'));

        // Find and activate the correct nav item
        navItems.forEach(item => {
            const text = item.textContent.toLowerCase();
            if (text.includes(tabName)) {
                item.classList.add('active');
            }
        });
    }

    // Update page title
    const titleMap = {
        'dashboard': 'Dashboard',
        'classes': 'Classes',
        'lessons': 'Video Lessons',
        'homework': 'Homework',
        'quizzes': 'Quizzes',
        'attendance': 'Attendance',
        'grades': 'Grades',
        'notifications': 'Notifications',
        'profile': 'Profile',
        'children': 'Children',
        'payments': 'Payments',
        'upload': 'Upload Content',
        'timetable': 'Timetable',
        'messaging': 'Messages',
        'students': 'Manage Students',
        'teachers': 'Manage Teachers',
        'parents': 'Manage Parents',
        'classes': 'Manage Classes',
        'reports': 'Reports',
        'add-payment': 'Add Payment',
        'expenses': 'Expenses'
    };

    const pageTitle = document.getElementById('page-title');
    if (pageTitle) {
        pageTitle.textContent = `${role.charAt(0).toUpperCase() + role.slice(1)} - ${titleMap[tabName] || 'Page'}`;
    }

    // Close sidebar on mobile
    closeSidebar();
}

// SETTINGS PAGE
function switchSettings(section) {
    // Hide all settings sections
    const sections = document.querySelectorAll('.settings-section');
    sections.forEach(sec => sec.classList.remove('active'));

    // Show the selected section
    const sectionId = `${section}-settings`;
    const selectedSection = document.getElementById(sectionId);
    if (selectedSection) {
        selectedSection.classList.add('active');
    }

    // Update menu active state
    const items = document.querySelectorAll('.settings-item');
    items.forEach(item => item.classList.remove('active'));
    
    const clickedItem = event.target;
    if (clickedItem) {
        clickedItem.classList.add('active');
    }
}

// CHART INITIALIZATION FOR ADMIN DASHBOARD
function initializeAdminCharts() {
    // Attendance Chart
    const attendanceCtx = document.getElementById('attendanceChart');
    if (attendanceCtx && attendanceCtx.getContext) {
        const ctx = attendanceCtx.getContext('2d');
        drawBarChart(ctx, ['10 A', '10 B', '9 A', '9 B'], [95, 92, 97, 90]);
    }

    // Grade Distribution Chart
    const gradeCtx = document.getElementById('gradeChart');
    if (gradeCtx && gradeCtx.getContext) {
        const ctx = gradeCtx.getContext('2d');
        drawPieChart(ctx, ['A+', 'A', 'B+', 'B'], [30, 45, 20, 5], ['#10b981', '#3b82f6', '#f59e0b', '#ef4444']);
    }

    // Enrollment Chart
    const enrollmentCtx = document.getElementById('enrollmentChart');
    if (enrollmentCtx && enrollmentCtx.getContext) {
        const ctx = enrollmentCtx.getContext('2d');
        drawBarChart(ctx, ['10 A', '10 B', '9 A', '9 B'], [30, 28, 32, 30]);
    }

    // Fee Collection Chart
    const feeCtx = document.getElementById('feeChart');
    if (feeCtx && feeCtx.getContext) {
        const ctx = feeCtx.getContext('2d');
        drawPieChart(ctx, ['Collected', 'Pending'], [470, 30], ['#10b981', '#fbbf24']);
    }
}

// CHART INITIALIZATION FOR FINANCE DASHBOARD
function initializeFinanceCharts() {
    // Revenue Chart
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx && revenueCtx.getContext) {
        const ctx = revenueCtx.getContext('2d');
        drawPieChart(ctx, ['Tuition', 'Lab Fee', 'Activity', 'Other'], [300, 100, 70, 30], ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6']);
    }

    // Expense Chart
    const expenseCtx = document.getElementById('expenseChart');
    if (expenseCtx && expenseCtx.getContext) {
        const ctx = expenseCtx.getContext('2d');
        drawPieChart(ctx, ['Salaries', 'Operations', 'Maintenance', 'Supplies'], [150, 50, 30, 20], ['#ef4444', '#06b6d4', '#8b5cf6', '#f59e0b']);
    }
}

// SIMPLE BAR CHART FUNCTION
function drawBarChart(ctx, labels, data) {
    const barWidth = ctx.canvas.width / (labels.length + 1);
    const maxValue = Math.max(...data);
    const chartHeight = ctx.canvas.height - 40;

    // Draw background
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    // Draw bars
    data.forEach((value, index) => {
        const x = (index + 1) * barWidth;
        const barHeight = (value / maxValue) * chartHeight;
        const y = ctx.canvas.height - barHeight - 30;

        // Bar
        ctx.fillStyle = '#2563eb';
        ctx.fillRect(x - barWidth / 3, y, barWidth * 0.6, barHeight);

        // Value label
        ctx.fillStyle = '#1e293b';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(value, x, y - 5);

        // X-axis label
        ctx.fillStyle = '#64748b';
        ctx.font = '12px Arial';
        ctx.fillText(labels[index], x, ctx.canvas.height - 10);
    });

    // Draw axes
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(40, 10);
    ctx.lineTo(40, ctx.canvas.height - 30);
    ctx.lineTo(ctx.canvas.width - 10, ctx.canvas.height - 30);
    ctx.stroke();
}

// SIMPLE PIE CHART FUNCTION
function drawPieChart(ctx, labels, data, colors) {
    const centerX = ctx.canvas.width / 2;
    const centerY = ctx.canvas.height / 2;
    const radius = Math.min(centerX, centerY) - 20;
    const total = data.reduce((a, b) => a + b, 0);

    // Draw background
    ctx.fillStyle = '#f8fafc';
    ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height);

    let currentAngle = -Math.PI / 2;

    data.forEach((value, index) => {
        const sliceAngle = (value / total) * 2 * Math.PI;

        // Draw slice
        ctx.fillStyle = colors[index] || '#2563eb';
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fill();

        // Draw border
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw label
        const labelAngle = currentAngle + sliceAngle / 2;
        const labelX = centerX + Math.cos(labelAngle) * (radius * 0.7);
        const labelY = centerY + Math.sin(labelAngle) * (radius * 0.7);

        ctx.fillStyle = '#fff';
        ctx.font = 'bold 12px Arial';
        ctx.textAlign = 'center';
        const percentage = Math.round((value / total) * 100);
        ctx.fillText(percentage + '%', labelX, labelY);

        currentAngle += sliceAngle;
    });

    // Draw legend
    let legendY = 10;
    labels.forEach((label, index) => {
        ctx.fillStyle = colors[index] || '#2563eb';
        ctx.fillRect(10, legendY, 15, 15);

        ctx.fillStyle = '#1e293b';
        ctx.font = '12px Arial';
        ctx.textAlign = 'left';
        ctx.fillText(label, 30, legendY + 12);

        legendY += 20;
    });
}

// INITIALIZE PAGE
document.addEventListener('DOMContentLoaded', function() {
    // Show home page by default
    navigateTo('home-page');

    // Add event listeners to nav items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            if (!this.classList.contains('logout')) {
                e.preventDefault();
            }
        });
    });

    // Add click handlers to role cards
    const roleCards = document.querySelectorAll('.role-card');
    roleCards.forEach(card => {
        card.addEventListener('click', function() {
            const role = this.querySelector('h3').textContent.toLowerCase();
            selectRole(role);
        });
    });

    // Settings menu items
    const settingsItems = document.querySelectorAll('.settings-item');
    settingsItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            const section = this.textContent.toLowerCase().replace(' & ', '-').split(' ')[0];
            
            // Map display text to section IDs
            const sectionMap = {
                'account': 'account',
                'privacy': 'privacy',
                'notifications': 'notifications',
                'preferences': 'preferences'
            };

            // Get the actual section name
            const text = this.textContent.toLowerCase();
            let sectionName = 'account';
            
            if (text.includes('privacy')) sectionName = 'privacy';
            else if (text.includes('notification')) sectionName = 'notifications';
            else if (text.includes('preference')) sectionName = 'preferences';

            switchSettings(sectionName);
            
            // Update active state
            settingsItems.forEach(s => s.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Form submission handlers
    document.querySelectorAll('form').forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Action completed! (Demo - No backend)');
            this.reset();
        });
    });

    // Contact item selection in messaging
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        item.addEventListener('click', function() {
            contactItems.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Sidebar toggle - close when clicking outside on mobile
    document.addEventListener('click', function(e) {
        const sidebar = document.querySelector('.sidebar');
        const toggle = document.querySelector('.sidebar-toggle');
        
        if (sidebar && toggle && !sidebar.contains(e.target) && !toggle.contains(e.target)) {
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
            }
        }
    });

    // Close sidebar on window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            const sidebars = document.querySelectorAll('.sidebar');
            sidebars.forEach(sidebar => {
                sidebar.classList.remove('active');
            });
        }
    });
});

// ADDITIONAL UTILITIES
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
}

function formatCurrency(amount) {
    return '$' + amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

// SEARCH FUNCTIONALITY (Can be used in future)
function searchTable(tableId, searchTerm) {
    const table = document.getElementById(tableId);
    if (!table) return;

    const rows = table.querySelectorAll('tbody tr');
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm.toLowerCase()) ? '' : 'none';
    });
}

// PRINT FUNCTIONALITY (Can be used in future)
function printPage() {
    window.print();
}

// EXPORT TO CSV (Can be used in future)
function exportTableToCSV(tableId, filename) {
    const table = document.getElementById(tableId);
    if (!table) return;

    let csv = [];
    const rows = table.querySelectorAll('tr');
    
    rows.forEach(row => {
        const cols = row.querySelectorAll('td, th');
        const csvRow = [];
        cols.forEach(col => {
            csvRow.push(col.textContent);
        });
        csv.push(csvRow.join(','));
    });

    // Download CSV
    const csvContent = 'data:text/csv;charset=utf-8,' + csv.join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', filename);
    link.click();
}

// LOCAL STORAGE HELPERS (For future implementation)
function saveUserPreferences(preferences) {
    localStorage.setItem('userPreferences', JSON.stringify(preferences));
}

function getUserPreferences() {
    const prefs = localStorage.getItem('userPreferences');
    return prefs ? JSON.parse(prefs) : null;
}

// NOTIFICATION SYSTEM (Can be used to show alerts)
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background-color: ${type === 'error' ? '#ef4444' : '#10b981'};
        color: white;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// LOADING STATE HELPER
function setLoadingState(elementId, loading = true) {
    const element = document.getElementById(elementId);
    if (!element) return;

    if (loading) {
        element.innerHTML = '<p style="text-align: center; padding: 20px;">Loading...</p>';
    }
}

// DATA VALIDATION
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePassword(password) {
    return password.length >= 6;
}

// AUTO-SAVE FORM DATA (Can be used for forms)
function enableAutoSave(formId, storageKey) {
    const form = document.getElementById(formId);
    if (!form) return;

    // Load saved data
    const savedData = localStorage.getItem(storageKey);
    if (savedData) {
        const data = JSON.parse(savedData);
        Object.keys(data).forEach(key => {
            const field = form.querySelector(`[name="${key}"]`);
            if (field) field.value = data[key];
        });
    }

    // Save on change
    form.addEventListener('change', function() {
        const data = {};
        new FormData(form).forEach((value, key) => {
            data[key] = value;
        });
        localStorage.setItem(storageKey, JSON.stringify(data));
    });
}

// DEBOUNCE FUNCTION (For search and other rapid events)
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

// FILTER TABLE ROWS
function filterTableRows(tableSelector, searchTerm) {
    const rows = document.querySelectorAll(tableSelector + ' tbody tr');
    const term = searchTerm.toLowerCase();

    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(term) ? '' : 'none';
    });
}

// SORT TABLE COLUMN
function sortTableColumn(tableSelector, columnIndex, ascending = true) {
    const table = document.querySelector(tableSelector);
    if (!table) return;

    const rows = Array.from(table.querySelectorAll('tbody tr'));
    
    rows.sort((a, b) => {
        const aValue = a.children[columnIndex].textContent.trim();
        const bValue = b.children[columnIndex].textContent.trim();

        if (ascending) {
            return aValue.localeCompare(bValue);
        } else {
            return bValue.localeCompare(aValue);
        }
    });

    rows.forEach(row => {
        table.querySelector('tbody').appendChild(row);
    });
}

// THEME TOGGLE (For future dark mode implementation)
function toggleTheme() {
    const isDarkMode = document.body.classList.toggle('dark-mode');
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
}

// LANGUAGE SWITCHER (For future implementation)
function switchLanguage(lang) {
    localStorage.setItem('language', lang);
    // Reload page or update text dynamically
    location.reload();
}
