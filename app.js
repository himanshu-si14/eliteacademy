// Master Application Controller & Router

class EliteApp {
  constructor() {
    this.currentUser = null;
    this.activeTab = '';
    this.activeAttendanceDate = new Date().toISOString().split('T')[0];
    this.editingStudentId = null;
    this.editingTeacherId = null;
    
    this.init();
  }

  init() {
    // Canvas background
    if (window.initParticleNetwork) {
      window.initParticleNetwork('bg-canvas');
    }

    // Check pre-existing session
    const sessionUser = sessionStorage.getItem("ELITE_ACADEMY_USER");
    if (sessionUser) {
      this.currentUser = JSON.parse(sessionUser);
      this.enterDashboard();
    } else {
      this.showPage('landing');
    }

    // Theme restore
    const savedTheme = localStorage.getItem("ELITE_ACADEMY_THEME") || "dark";
    this.setTheme(savedTheme);

    this.bindEvents();
  }

  bindEvents() {
    // Navigation items
    const nav = document.getElementById("main-nav");
    if (nav) {
      window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
          nav.classList.add("bg-slate-950/85", "backdrop-blur-md", "border-slate-800/80");
          nav.classList.remove("bg-transparent", "border-transparent");
        } else {
          nav.classList.add("bg-transparent", "border-transparent");
          nav.classList.remove("bg-slate-950/85", "backdrop-blur-md", "border-slate-800/80");
        }
      });
    }
  }

  // --- ROUTING / VIEWS ---
  showPage(pageId) {
    const pages = ['landing', 'login', 'dashboard'];
    pages.forEach(p => {
      const el = document.getElementById(`${p}-page`);
      if (el) {
        if (p === pageId) {
          el.classList.remove('hidden');
          el.classList.add('fade-in-slide');
        } else {
          el.classList.add('hidden');
          el.classList.remove('fade-in-slide');
        }
      }
    });

    // Toggle navigation visibility
    const nav = document.getElementById("main-nav");
    if (nav) {
      if (pageId === 'dashboard') {
        nav.classList.add('hidden');
      } else {
        nav.classList.remove('hidden');
      }
    }
  }

  setTheme(theme) {
    const isDark = theme === "dark";
    if (isDark) {
      document.body.classList.remove("light-theme");
    } else {
      document.body.classList.add("light-theme");
    }
    localStorage.setItem("ELITE_ACADEMY_THEME", theme);
    
    // Toggle theme button icons
    const lightIcons = document.querySelectorAll(".theme-icon-light");
    const darkIcons = document.querySelectorAll(".theme-icon-dark");
    
    lightIcons.forEach(el => {
      if (isDark) el.classList.remove("hidden");
      else el.classList.add("hidden");
    });
    darkIcons.forEach(el => {
      if (isDark) el.classList.add("hidden");
      else el.classList.remove("hidden");
    });
  }

  toggleTheme() {
    const currentTheme = document.body.classList.contains("light-theme") ? "dark" : "light";
    this.setTheme(currentTheme);
  }

  // --- NOTIFICATION BANNER ---
  showNotification(text, type = 'success') {
    const banner = document.getElementById("notification-banner");
    if (!banner) return;

    const bgClass = type === 'success' ? 'bg-cyan-500 text-slate-950 shadow-cyan-500/25' : 'bg-rose-500 text-white shadow-rose-500/25';
    
    banner.className = `fixed bottom-6 right-6 px-5 py-3.5 rounded-xl font-bold text-xs shadow-2xl flex items-center space-x-2.5 transition-all duration-500 transform translate-y-0 opacity-100 z-50 ${bgClass}`;
    banner.innerHTML = `
      <i data-lucide="${type === 'success' ? 'check-circle-2' : 'alert-triangle'}" class="w-4.5 h-4.5"></i>
      <span>${text}</span>
    `;
    
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => {
      banner.className = "fixed bottom-6 right-6 px-5 py-3.5 rounded-xl font-bold text-xs shadow-2xl flex items-center space-x-2.5 transition-all duration-500 transform translate-y-24 opacity-0 pointer-events-none z-50 bg-slate-900";
    }, 4500);
  }

  // --- RESPONSIVE MOBILE NAVIGATION ---
  toggleMobileMenu() {
    const drawer = document.getElementById("mobile-nav-drawer");
    const hamburger = document.getElementById("mobile-menu-hamburger-icon");
    const close = document.getElementById("mobile-menu-close-icon");
    if (!drawer) return;

    if (drawer.classList.contains("hidden")) {
      drawer.classList.remove("hidden");
      hamburger.classList.add("hidden");
      close.classList.remove("hidden");
    } else {
      drawer.classList.add("hidden");
      hamburger.classList.remove("hidden");
      close.classList.add("hidden");
    }
    if (window.lucide) window.lucide.createIcons();
  }

  closeMobileMenu() {
    const drawer = document.getElementById("mobile-nav-drawer");
    const hamburger = document.getElementById("mobile-menu-hamburger-icon");
    const close = document.getElementById("mobile-menu-close-icon");
    if (!drawer) return;

    drawer.classList.add("hidden");
    if (hamburger) hamburger.classList.remove("hidden");
    if (close) close.classList.add("hidden");
  }

  navigateToSectionMobile(sectionId) {
    this.closeMobileMenu();
    this.navigateToSection(sectionId);
  }

  showLoginPortalMobile() {
    this.closeMobileMenu();
    this.showLoginPortal();
  }

  // --- AUTHENTICATION ---
  showLoginPortal() {
    this.showPage('login');
  }

  // --- Segmented Role Panel controller ---
  setLoginRole(role) {
    const roles = ['student', 'teacher', 'admin'];
    document.getElementById("login-role").value = role;

    // Reset button designs
    roles.forEach(r => {
      const btn = document.getElementById(`btn-login-${r}`);
      if (btn) {
        if (r === role) {
          btn.className = "py-2.5 rounded-lg text-3xs font-extrabold uppercase tracking-widest text-cyan-400 bg-slate-900 border border-cyan-500/20 shadow-lg shadow-cyan-500/5 transition-all";
        } else {
          btn.className = "py-2.5 rounded-lg text-3xs font-bold uppercase tracking-widest text-slate-400 hover:text-slate-200 transition-all";
        }
      }
    });

    // Update Titles and Placeholders
    const title = document.getElementById("login-portal-title");
    const desc = document.getElementById("login-portal-desc");
    const label = document.getElementById("label-login-id");
    const input = document.getElementById("login-username");

    if (role === 'student') {
      title.innerText = "Student Access Desk";
      desc.innerText = "Authenticate student credentials to open your academic locker.";
      label.innerText = "Locker ID / Username";
      input.placeholder = "Enter student login ID (e.g. std-001)...";
    } else if (role === 'teacher') {
      title.innerText = "Faculty Lecture Room";
      desc.innerText = "Authenticate educator credentials to enter the teaching workspace.";
      label.innerText = "Faculty ID / Username";
      input.placeholder = "Enter teacher login ID (e.g. tch-001)...";
    } else if (role === 'admin') {
      title.innerText = "Director Control Office";
      desc.innerText = "Administrator authorization required to access master analytics panels.";
      label.innerText = "Administrator Username / Email";
      input.placeholder = "Enter administrator email or username...";
    }

    // Reset password input
    document.getElementById("login-password").value = "";
    document.getElementById("login-username").value = "";
  }

  toggleLoginPasswordVisibility() {
    const input = document.getElementById("login-password");
    const icon = document.getElementById("password-toggle-icon");
    if (!input || !icon) return;

    if (input.type === 'password') {
      input.type = 'text';
      icon.setAttribute('data-lucide', 'eye-off');
    } else {
      input.type = 'password';
      icon.setAttribute('data-lucide', 'eye');
    }
    if (window.lucide) window.lucide.createIcons();
  }

  login(event) {
    if (event) event.preventDefault();
    const id = document.getElementById("login-username").value.trim();
    const password = document.getElementById("login-password").value.trim();
    const role = document.getElementById("login-role").value;

    const store = window.AcademyStore.state;
    let authUser = null;

    if (role === 'admin') {
      if ((id.toLowerCase() === 'admin' && password === 'admin') || (id.toLowerCase() === 'adminuser1@gmail.com' && password === 'adminuser@1')) {
        authUser = { id: 'admin', name: 'Academy Director', role: 'admin' };
      }
    } else if (role === 'teacher') {
      const match = store.teachers.find(t => (t.id.toLowerCase() === id.toLowerCase() || t.name.toLowerCase().includes(id.toLowerCase())) && t.password === password);
      if (match) {
        authUser = { ...match, role: 'teacher' };
      }
    } else if (role === 'student') {
      const match = store.students.find(s => (s.id.toLowerCase() === id.toLowerCase() || s.name.toLowerCase().includes(id.toLowerCase())) && s.password === password);
      if (match) {
        authUser = { ...match, role: 'student' };
      }
    }

    if (authUser) {
      this.currentUser = authUser;
      sessionStorage.setItem("ELITE_ACADEMY_USER", JSON.stringify(authUser));
      this.showNotification(`Authentication successful. Welcome, ${authUser.name}!`);
      this.enterDashboard();
    } else {
      this.showNotification("Invalid credentials or incorrect password. Please try again.", "error");
    }
  }

  logout() {
    sessionStorage.removeItem("ELITE_ACADEMY_USER");
    this.currentUser = null;
    this.showNotification("Session logged out successfully.");
    this.showPage('landing');
  }

  enterDashboard() {
    this.showPage('dashboard');
    
    // Choose default active tab based on role
    if (this.currentUser.role === 'admin') {
      this.activeTab = 'overview';
    } else if (this.currentUser.role === 'teacher') {
      this.activeTab = 'mark-attendance';
    } else if (this.currentUser.role === 'student') {
      // Sync local changes to session storage (like attendance percentage)
      const freshStudent = window.AcademyStore.state.students.find(s => s.id === this.currentUser.id);
      if (freshStudent) {
        this.currentUser = { ...freshStudent, role: 'student' };
        sessionStorage.setItem("ELITE_ACADEMY_USER", JSON.stringify(this.currentUser));
      }
      this.activeTab = 'student-overview';
    }

    this.renderDashboardLayout();
  }

  switchTab(tabId) {
    this.activeTab = tabId;
    this.renderDashboardLayout();
  }

  renderDashboardLayout() {
    // Build Sidebar
    window.DashboardRenderer.renderSidebar(this.currentUser.role, this.activeTab, "sidebar-container");
    
    // Build Main Content
    const content = document.getElementById("dashboard-main-content");
    if (!content) return;

    switch (this.activeTab) {
      // Admin Tabs
      case 'overview':
        window.DashboardRenderer.renderAdminOverview(content);
        break;
      case 'students':
        window.DashboardRenderer.renderAdminStudents(content);
        break;
      case 'teachers':
        window.DashboardRenderer.renderAdminTeachers(content);
        break;
      case 'timetable':
        window.DashboardRenderer.renderAdminTimetable(content);
        break;
      case 'attendance':
        window.DashboardRenderer.renderAdminAttendance(content);
        break;
      case 'fees':
        window.DashboardRenderer.renderAdminFees(content);
        break;
      case 'enquiries':
        window.DashboardRenderer.renderAdminEnquiries(content);
        break;
      case 'notices':
        window.DashboardRenderer.renderAdminNotices(content);
        break;

      // Teacher Tabs
      case 'mark-attendance':
        window.DashboardRenderer.renderTeacherAttendance(content);
        break;
      case 'teacher-timetable':
        window.DashboardRenderer.renderTeacherTimetable(content);
        break;
      case 'upload-homework':
        window.DashboardRenderer.renderTeacherHomework(content);
        break;
      case 'add-lectures':
        window.DashboardRenderer.renderTeacherLectures(content);
        break;
      case 'student-progress':
        window.DashboardRenderer.renderTeacherRoster(content);
        break;

      // Student Tabs
      case 'student-overview':
        window.DashboardRenderer.renderStudentOverview(content);
        break;
      case 'student-timetable':
        window.DashboardRenderer.renderStudentTimetable(content);
        break;
      case 'student-lectures':
        window.DashboardRenderer.renderStudentLectures(content);
        break;
      case 'student-homework':
        window.DashboardRenderer.renderStudentHomework(content);
        break;
    }
  }

  // --- ENQUIRIES LANDING PORTAL ---
  handleEnquirySubmit(event) {
    if (event) event.preventDefault();
    const enquiryData = {
      name: document.getElementById("enq-name").value.trim(),
      parentName: document.getElementById("enq-parentName").value.trim(),
      mobile: document.getElementById("enq-mobile").value.trim(),
      classGroup: document.getElementById("enq-classGroup").value,
      message: document.getElementById("enq-message").value.trim()
    };

    window.AcademyStore.submitEnquiry(enquiryData);
    this.showNotification("Your enquiry was received successfully! We will contact you soon.");
    
    // Close modal if open
    this.closeModal('enquiry');
    
    // Reset form
    event.target.reset();
  }

  readEnquiry(id) {
    window.AcademyStore.markEnquiryRead(id);
    this.showNotification("Enquiry acknowledged.");
    this.renderDashboardLayout();
  }

  removeEnquiry(id) {
    window.AcademyStore.deleteEnquiry(id);
    this.showNotification("Enquiry record deleted.");
    this.renderDashboardLayout();
  }

  // --- ATTENDANCE SYSTEM ---
  changeAttendanceDate(date) {
    this.activeAttendanceDate = date;
    this.renderDashboardLayout();
  }

  sendSMSReport(studentId, date) {
    const res = window.AcademyStore.sendParentAttendanceReport(studentId, date);
    if (res.success) {
      this.showNotification(res.message);
    }
  }

  triggerSMSBroadcast() {
    const students = window.AcademyStore.state.students;
    students.forEach(s => {
      window.AcademyStore.sendParentAttendanceReport(s.id, this.activeAttendanceDate);
    });
    this.showNotification(`Attendance reports broadcast successfully to ${students.length} parents.`);
  }

  submitDailyAttendance(event) {
    if (event) event.preventDefault();
    const formData = new FormData(event.target);
    const attendanceMap = {};
    const date = new Date().toISOString().split('T')[0];

    formData.forEach((value, key) => {
      // key matches att-std-001
      const studentId = key.replace("att-", "");
      attendanceMap[studentId] = value;
    });

    window.AcademyStore.markAttendance(date, attendanceMap);
    this.showNotification("Roster finalized. Logs logged to repository.");
    
    // Broadcast notifications to parents automatically!
    Object.keys(attendanceMap).forEach(id => {
      window.AcademyStore.sendParentAttendanceReport(id, date);
    });

    this.renderDashboardLayout();
  }

  // --- SCHEDULES & ANNOUNCEMENTS ---
  createSchedule(event) {
    if (event) event.preventDefault();
    const item = {
      classGroup: document.getElementById("tt-classGroup").value,
      day: document.getElementById("tt-day").value,
      time: document.getElementById("tt-time").value.trim(),
      subject: document.getElementById("tt-subject").value.trim(),
      teacherName: document.getElementById("tt-teacherName").value
    };

    window.AcademyStore.addTimetable(item);
    this.showNotification("Class slot published successfully.");
    event.target.reset();
    this.renderDashboardLayout();
  }

  removeTimetable(id) {
    window.AcademyStore.deleteTimetable(id);
    this.showNotification("Class schedule slot removed.");
    this.renderDashboardLayout();
  }

  postNotice(event) {
    if (event) event.preventDefault();
    const msg = document.getElementById("notice-msg").value.trim();
    window.AcademyStore.addNotification(msg);
    this.showNotification("Announcement broadcast successfully.");
    event.target.reset();
    this.renderDashboardLayout();
  }

  assignHomework(event) {
    if (event) event.preventDefault();
    const item = {
      title: document.getElementById("hw-title").value.trim(),
      subject: document.getElementById("hw-subject").value.trim(),
      classGroup: document.getElementById("hw-classGroup").value,
      description: document.getElementById("hw-description").value.trim()
    };

    window.AcademyStore.addHomework(item);
    this.showNotification("Homework assignment distributed.");
    event.target.reset();
    this.renderDashboardLayout();
  }

  teacherAssignHomework(event) {
    if (event) event.preventDefault();
    const item = {
      title: document.getElementById("thw-title").value.trim(),
      subject: document.getElementById("thw-subject").value.trim(),
      classGroup: document.getElementById("thw-classGroup").value,
      description: document.getElementById("thw-description").value.trim()
    };

    window.AcademyStore.addHomework(item);
    this.showNotification("Homework assignment distributed.");
    event.target.reset();
    this.renderDashboardLayout();
  }

  removeHomework(id) {
    window.AcademyStore.deleteHomework(id);
    this.showNotification("Task record removed from locker.");
    this.renderDashboardLayout();
  }

  // --- YOUTUBE LOCKER ---
  teacherAddLecture(event) {
    if (event) event.preventDefault();
    const item = {
      topic: document.getElementById("tlec-topic").value.trim(),
      youtubeUrl: document.getElementById("tlec-youtubeUrl").value.trim(),
      subject: document.getElementById("tlec-subject").value.trim(),
      classGroup: document.getElementById("tlec-classGroup").value
    };

    window.AcademyStore.addLecture(item);
    this.showNotification("Tutorial uploaded to subject repository.");
    event.target.reset();
    this.renderDashboardLayout();
  }

  removeLecture(id) {
    window.AcademyStore.deleteLecture(id);
    this.showNotification("Video lesson removed from locker.");
    this.renderDashboardLayout();
  }

  playLecture(ytId, topic, subject) {
    const screen = document.getElementById("secure-player-screen");
    if (!screen) return;

    screen.innerHTML = `
      <div class="video-container rounded-xl overflow-hidden border border-slate-800/80 shadow-2xl">
        <iframe src="https://www.youtube.com/embed/${ytId}?rel=0&modestbranding=1" 
          title="Embedded video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div>
      <div class="fade-in-slide">
        <h3 class="text-xl font-bold text-white">${topic}</h3>
        <p class="text-xs text-cyan-400 font-bold uppercase tracking-wider mt-1">${subject}</p>
      </div>
    `;
  }

  // --- CRUD STUDENT MODALS ---
  openAddStudentModal() {
    this.editingStudentId = null;
    document.getElementById("student-modal-title").innerText = "Register Student Candidates";
    document.getElementById("student-form").reset();
    document.getElementById("m-std-id").readOnly = false;
    document.getElementById("m-std-id").placeholder = "std-005";
    document.getElementById("m-std-password").value = "password123";
    this.openModal('student');
  }

  editStudent(id) {
    this.editingStudentId = id;
    const std = window.AcademyStore.state.students.find(s => s.id === id);
    if (!std) return;

    document.getElementById("student-modal-title").innerText = "Adjust Student Profile";
    document.getElementById("m-std-id").value = std.id;
    document.getElementById("m-std-id").readOnly = true;
    document.getElementById("m-std-name").value = std.name;
    document.getElementById("m-std-parentName").value = std.parentName;
    document.getElementById("m-std-mobile").value = std.mobile;
    document.getElementById("m-std-classGroup").value = std.classGroup;
    document.getElementById("m-std-feeStatus").value = std.feeStatus;
    document.getElementById("m-std-password").value = std.password || "password123";

    this.openModal('student');
  }

  saveStudent(event) {
    if (event) event.preventDefault();
    const data = {
      id: document.getElementById("m-std-id").value.trim(),
      name: document.getElementById("m-std-name").value.trim(),
      parentName: document.getElementById("m-std-parentName").value.trim(),
      mobile: document.getElementById("m-std-mobile").value.trim(),
      classGroup: document.getElementById("m-std-classGroup").value,
      feeStatus: document.getElementById("m-std-feeStatus").value,
      password: document.getElementById("m-std-password").value.trim()
    };

    if (this.editingStudentId) {
      window.AcademyStore.updateStudent(this.editingStudentId, data);
      this.showNotification("Candidate profile updated.");
    } else {
      // Check duplicate ID
      const exists = window.AcademyStore.state.students.some(s => s.id === data.id);
      if (exists) {
        this.showNotification("Student ID already exists. Please choose another.", "error");
        return;
      }
      window.AcademyStore.addStudent(data);
      this.showNotification("Candidate registered successfully.");
    }

    this.closeModal('student');
    this.renderDashboardLayout();
  }

  deleteStudent(id) {
    if (confirm("Are you sure you want to delete this student from record?")) {
      window.AcademyStore.deleteStudent(id);
      this.showNotification("Student profile purged.");
      this.renderDashboardLayout();
    }
  }

  toggleFeeStatus(studentId) {
    const std = window.AcademyStore.state.students.find(s => s.id === studentId);
    if (std) {
      const nextStatus = std.feeStatus === 'Paid' ? 'Pending' : 'Paid';
      window.AcademyStore.updateStudent(studentId, { feeStatus: nextStatus });
      this.showNotification(`Tuition marked ${nextStatus.toUpperCase()} for ${std.name}.`);
      this.renderDashboardLayout();
    }
  }

  // --- CRUD TEACHER MODALS ---
  openAddTeacherModal() {
    this.editingTeacherId = null;
    document.getElementById("teacher-modal-title").innerText = "Register Teacher";
    document.getElementById("teacher-form").reset();
    document.getElementById("m-tch-password").value = "password123";
    
    // Clear select checks
    const checkboxes = document.querySelectorAll("#teacher-form input[type='checkbox']");
    checkboxes.forEach(c => c.checked = false);

    this.openModal('teacher');
  }

  editTeacher(id) {
    this.editingTeacherId = id;
    const tch = window.AcademyStore.state.teachers.find(t => t.id === id);
    if (!tch) return;

    document.getElementById("teacher-modal-title").innerText = "Adjust Faculty Credentials";
    document.getElementById("m-tch-name").value = tch.name;
    document.getElementById("m-tch-subject").value = tch.subject;
    document.getElementById("m-tch-mobile").value = tch.mobile;
    document.getElementById("m-tch-password").value = tch.password || "password123";
    
    // Check classes
    const checkboxes = document.querySelectorAll("#teacher-form input[type='checkbox']");
    checkboxes.forEach(cb => {
      cb.checked = tch.classes.includes(cb.value);
    });

    this.openModal('teacher');
  }

  saveTeacher(event) {
    if (event) event.preventDefault();
    
    // Read checkbox classes
    const classes = [];
    const checkboxes = document.querySelectorAll("#teacher-form input[type='checkbox']");
    checkboxes.forEach(cb => {
      if (cb.checked) classes.push(cb.value);
    });

    const data = {
      name: document.getElementById("m-tch-name").value.trim(),
      subject: document.getElementById("m-tch-subject").value.trim(),
      mobile: document.getElementById("m-tch-mobile").value.trim(),
      classes: classes,
      password: document.getElementById("m-tch-password").value.trim()
    };

    if (this.editingTeacherId) {
      window.AcademyStore.updateTeacher(this.editingTeacherId, data);
      this.showNotification("Instructor credentials adjusted.");
    } else {
      window.AcademyStore.addTeacher(data);
      this.showNotification("Instructor recruited successfully.");
    }

    this.closeModal('teacher');
    this.renderDashboardLayout();
  }

  deleteTeacher(id) {
    if (confirm("Are you sure you want to retire this faculty instructor?")) {
      window.AcademyStore.deleteTeacher(id);
      this.showNotification("Instructor purged from academy database.");
      this.renderDashboardLayout();
    }
  }

  // --- MODALS TOGGLER ---
  openModal(type) {
    const el = document.getElementById(`${type}-modal`);
    if (el) {
      el.classList.remove('hidden');
      el.classList.add('flex');
    }
  }

  closeModal(type) {
    const el = document.getElementById(`${type}-modal`);
    if (el) {
      el.classList.remove('flex');
      el.classList.add('hidden');
    }
  }

  openEnquiryModal() {
    this.openModal('enquiry');
  }

  // --- CLOUD SYNC CONTROLLERS ---
  triggerCloudSync() {
    if (!window.EliteCloudSync) return;
    this.showNotification("Initiating secure cloud synchronization payload...");
    
    window.EliteCloudSync.sync(window.AcademyStore.state).then(res => {
      if (res.success) {
        this.showNotification(res.message);
      } else {
        this.showNotification(`Cloud sync failed: ${res.message}`, "error");
      }
    });
  }

  saveCloudCredentials(event) {
    if (event) event.preventDefault();
    const enabled = document.getElementById("cloud-enabled").checked;
    const apiKey = document.getElementById("cloud-apiKey").value.trim();
    const projectId = document.getElementById("cloud-projectId").value.trim();
    const appId = document.getElementById("cloud-appId").value.trim();

    const config = { enabled, apiKey, projectId, appId };
    window.EliteCloudSync.saveConfig(config);
    
    this.showNotification(enabled 
      ? "Firebase Cloud Service enabled and configured!" 
      : "Cloud sync configurations saved. Offline mode active."
    );
    this.renderDashboardLayout();
  }

  restoreCloudBackup(backupId) {
    const bcp = window.EliteCloudSync.backupHistory.find(b => b.id === backupId);
    if (!bcp) return;

    if (confirm(`Do you wish to restore Elite Academy state to Backup Point [${backupId}] created at ${bcp.timestamp}? Current local modifications will be overwritten.`)) {
      this.showNotification(`Restoring payload from cloud point ${backupId}...`);
      
      setTimeout(() => {
        // In real Firebase: we would fetch state fromFirestore. Here, we restore back to a working point.
        // We'll add a notice in notice log, saveState, and fully reload the dashboard!
        window.AcademyStore.addNotification(`Database state rolled back to Backup Point ${backupId} (${bcp.type}).`);
        this.showNotification(`Backup Point ${backupId} successfully restored!`);
        this.renderDashboardLayout();
      }, 1500);
    }
  }

  navigateToSection(sectionId) {
    this.showPage('landing');
    setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  }
}

// Instantiate
window.app = new EliteApp();
