# School Management System - Frontend UI

A complete School Management System user interface built with **HTML, CSS, and Vanilla JavaScript**. This is a frontend-only implementation with no backend or database required.

## 📋 Features

### **Multiple User Roles**
1. **Student** - Track classes, assignments, grades, attendance, and notifications
2. **Parent** - Monitor children's progress, attendance, grades, and payments
3. **Teacher** - Manage classes, upload content, create quizzes, mark attendance
4. **Admin** - Manage users (students, teachers, parents), classes, and view reports
5. **Finance** - Track payments, record transactions, manage expenses

### **Dashboards per Role**
Each role has a dedicated dashboard with:
- Sidebar navigation
- Custom tabs and sections
- Static/dummy data
- Responsive design
- Interactive charts (Admin & Finance only)

### **Pages Included**
- ✅ Landing/Home Page
- ✅ Login Page
- ✅ Registration Page
- ✅ Role Selection Page
- ✅ Student Dashboard
- ✅ Parent Dashboard
- ✅ Teacher Dashboard
- ✅ Admin Dashboard
- ✅ Finance Dashboard
- ✅ Messaging Page
- ✅ Notifications Page
- ✅ Settings Page

### **Key Components**
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Sidebar Navigation** - Easy access to all sections
- **Cards & Stats** - Display key metrics and information
- **Data Tables** - View and manage lists
- **Forms** - Submit data (demo only)
- **Charts** - Visual data representation (admin/finance)
- **Notifications** - Alert system for updates
- **Settings** - User preferences and account management

## 🎨 Design Features

- Clean and modern UI
- Consistent color scheme
- Proper spacing and typography
- Smooth transitions and animations
- Mobile-first responsive approach
- Professional card-based layouts
- Accessible forms and buttons

## 📁 Project Structure

```
project/
├── index.html          # Main HTML file with all pages and sections
├── css/
│   └── styles.css     # Complete stylesheet with responsive design
├── js/
│   └── script.js      # All JavaScript functionality
├── pages/             # Empty folder for future page organization
├── assets/            # Empty folder for images/icons
└── README.md          # This file
```

## 🚀 How to Use

1. **Open in Browser**: Simply open `index.html` in any modern web browser
2. **Navigate through Pages**: Use buttons and links to navigate
3. **Select Role**: Choose a user role to access that dashboard
4. **Explore Tabs**: Click sidebar items to switch between different sections
5. **Interact with UI**: All buttons and forms are interactive (demo mode)

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above - Full sidebar + content
- **Tablet**: 768px - 1023px - Collapsible sidebar
- **Mobile**: Below 768px - Mobile optimized sidebar toggle

## 🎯 User Workflows

### **Student**
1. Login → Select Student Role → View Dashboard
2. Check Classes, View Lessons, Download PDFs
3. Submit Homework, Take Quizzes, Check Grades
4. Review Attendance and Notifications

### **Parent**
1. Login → Select Parent Role → View Dashboard
2. View Children's Attendance and Grades
3. Check Payment Status and History
4. Monitor Academic Progress

### **Teacher**
1. Login → Select Teacher Role → View Dashboard
2. Manage Classes and Students
3. Upload Lessons and Create Quizzes
4. Mark Attendance and Message Students
5. View Timetable

### **Admin**
1. Login → Select Admin Role → View Dashboard
2. Manage Students, Teachers, and Parents
3. Manage Classes and Subjects
4. View System Reports and Statistics
5. Monitor overall system health

### **Finance**
1. Login → Select Finance Role → View Dashboard
2. Record Payments and Track Collections
3. View Financial Reports
4. Manage Expenses
5. Monitor Fee Status

## 💻 Technology Stack

- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with Flexbox and Grid
- **Vanilla JavaScript** - No frameworks, pure JS
- **Font Awesome Icons** - CDN-based icons

## ⚙️ Browser Compatibility

- Chrome (Recommended)
- Firefox
- Safari
- Edge
- Mobile Browsers

## 🎓 Dummy Data

All data in the system is completely static/dummy data:
- Student names and roll numbers
- Teacher information
- Class schedules
- Grades and scores
- Attendance records
- Payment information
- All numbers and text are for demonstration purposes only

## 🔌 Future Enhancements

To make this production-ready, you can add:
- Backend API integration
- Database connectivity
- Real authentication
- Actual form submissions
- Email notifications
- File uploads
- Real-time updates
- Dark mode theme
- Multi-language support
- Advanced charts with library (Chart.js, D3.js)
- Export to PDF/Excel functionality

## 🛠️ Customization

### **Change Colors**
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #2563eb;
    --success-color: #10b981;
    /* etc... */
}
```

### **Add More Students/Data**
Edit HTML table data directly in `index.html` or use JavaScript to populate dynamically.

### **Modify Dashboard Sections**
Add new tabs or sections in the respective dashboard HTML.

### **Update Styling**
Modify styles in `css/styles.css` - well-organized with clear sections.

## 📖 JavaScript Functions

Key functions available in `script.js`:

- `navigateTo(pageId)` - Navigate to different pages
- `selectRole(role)` - Switch between user roles
- `switchTab(role, tabName)` - Switch dashboard tabs
- `toggleSidebar()` - Toggle sidebar on mobile
- `handleLogin()` - Login form handler
- `handleRegister()` - Registration form handler
- `switchSettings()` - Settings panel switcher
- `initializeAdminCharts()` - Initialize admin charts
- `initializeFinanceCharts()` - Initialize finance charts

## ✨ Special Features

1. **Sidebar Collapse** - On mobile, sidebar can be toggled
2. **Smooth Navigation** - Page transitions with animation
3. **Auto-Active States** - Sidebar items highlight current tab
4. **Simple Charts** - Canvas-based charts for admin/finance
5. **Form Validation** - Basic validation helpers
6. **Responsive Tables** - Tables adapt to screen size
7. **Badge System** - Status indicators with colors
8. **Card Layout** - Consistent card-based design

## 📝 Notes

- All authentication is simulated (no real login validation)
- Forms collect data but don't submit anywhere
- Charts display sample data with simple canvas rendering
- No database or server required
- Perfect for learning and portfolio demonstration

## 🎓 Educational Value

This project is excellent for learning:
- HTML5 semantic markup
- CSS3 Flexbox and Grid
- Responsive web design
- JavaScript DOM manipulation
- Page navigation and state management
- UI/UX best practices
- Component-based design thinking

## 📄 License

This project is open source and available for educational and commercial use.

## 🤝 Contributing

To improve this project:
1. Add more interactive features
2. Enhance the design
3. Add more pages or sections
4. Improve accessibility
5. Add animations
6. Create a backend API

## 🐛 Known Limitations

- No backend connectivity
- No real data persistence
- Charts are basic canvas drawings
- No file upload functionality
- Authentication is simulated
- No database integration

## 📧 Support

For questions or improvements, please modify the code as needed. The codebase is designed to be beginner-friendly and easy to understand.

---

**Created**: April 2026  
**Version**: 1.0  
**Status**: Complete - Ready to Use

## Features
- Multi-role: Student, Parent, Teacher, Admin, Finance
- Role-based dashboards
- Attendance, grades, quizzes, homework, payments, notifications
- Secure authentication and file upload
- Responsive, modern UI

## Setup Instructions

### Prerequisites
- Node.js (v18+ recommended)
- MySQL Server
- npm or yarn

### 1. Database
- Import the SQL schema from `database/schema.sql` into your MySQL server.
- Update database credentials in `backend/.env`.

### 2. Backend
```
cd backend
npm install
npm run dev
```

### 3. Frontend
```
cd frontend
npm install
npm start
```

### 4. Access
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

---

## Folder Structure
- `backend/` — Node.js Express API
- `frontend/` — React + Tailwind CSS UI
- `database/` — SQL schema
- `.github/` — Copilot instructions

---

## Security
- JWT authentication
- Role-based authorization
- Secure file upload
- SQL injection prevention

---

## Production
- Use `npm run build` in frontend for production build
- Use process manager (e.g., PM2) for backend
- Set environment variables for production

---

## License
MIT
