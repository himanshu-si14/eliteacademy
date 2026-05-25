// Dashboard Views & UI Renderers for Admin, Teacher, and Student panels

const DashboardRenderer = {
  // Utility: Render Sidebar Navigation links
  renderSidebar(role, activeTab, containerId) {
    const sidebar = document.getElementById(containerId);
    if (!sidebar) return;

    let links = [];
    if (role === 'admin') {
      links = [
        { id: 'overview', label: 'Overview', icon: 'layout-dashboard' },
        { id: 'students', label: 'Manage Students', icon: 'users' },
        { id: 'teachers', label: 'Manage Teachers', icon: 'graduation-cap' },
        { id: 'timetable', label: 'Schedules', icon: 'calendar-clock' },
        { id: 'attendance', label: 'Attendance logs', icon: 'check-square' },
        { id: 'fees', label: 'Fee Management', icon: 'credit-card' },
        { id: 'enquiries', label: 'Enquiries inbox', icon: 'mail', badge: () => window.AcademyStore.state.enquiries.filter(e => e.status === 'unread').length },
        { id: 'notices', label: 'Send Notice & HW', icon: 'megaphone' }
      ];
    } else if (role === 'teacher') {
      links = [
        { id: 'mark-attendance', label: 'Mark Attendance', icon: 'check-square' },
        { id: 'teacher-timetable', label: 'My Timetable', icon: 'calendar-clock' },
        { id: 'upload-homework', label: 'Homework & Notes', icon: 'file-text' },
        { id: 'add-lectures', label: 'YouTube Lectures', icon: 'youtube' },
        { id: 'student-progress', label: 'Student Roster', icon: 'users' }
      ];
    } else if (role === 'student') {
      links = [
        { id: 'student-overview', label: 'My Dashboard', icon: 'user' },
        { id: 'student-timetable', label: 'Timetable', icon: 'calendar-days' },
        { id: 'student-lectures', label: 'Lecture Locker', icon: 'youtube' },
        { id: 'student-homework', label: 'Homework & Notes', icon: 'file-text' }
      ];
    }

    let html = `
      <div class="px-6 py-8 flex flex-col justify-between h-full">
        <div>
          <div class="flex items-center space-x-3 mb-8">
            <img src="logo.jpg" alt="Logo" class="w-10 h-10 rounded-xl border border-slate-750 object-cover shadow-lg shadow-cyan-500/10 flex-shrink-0" />
            <div>
              <h2 class="text-xl font-bold bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">Elite Academy</h2>
              <p class="text-xs text-cyan-400 font-medium tracking-widest uppercase">${role} workspace</p>
            </div>
          </div>

          <nav class="space-y-1.5">
    `;

    links.forEach(link => {
      const active = link.id === activeTab ? 'active' : '';
      const badgeCount = link.badge ? link.badge() : 0;
      const badgeHtml = badgeCount > 0 
        ? `<span class="ml-auto px-2 py-0.5 text-2xs font-extrabold bg-cyan-500 text-slate-950 rounded-full animate-pulse">${badgeCount}</span>` 
        : '';
      
      html += `
        <button onclick="window.app.switchTab('${link.id}')" 
          class="sidebar-link ${active} w-full flex items-center space-x-3.5 px-4 py-3 rounded-xl text-left text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 text-sm font-medium transition-all duration-200">
          <i data-lucide="${link.icon}" class="w-4.5 h-4.5"></i>
          <span>${link.label}</span>
          ${badgeHtml}
        </button>
      `;
    });

    html += `
          </nav>
        </div>

        <div class="pt-6 border-t border-slate-800/60">
          <!-- Cloud Sync Widget -->
          <div id="cloud-status-sidebar" class="mb-4">
            <div onclick="window.app.triggerCloudSync()" class="cursor-pointer group flex items-center justify-between p-3 rounded-xl bg-slate-900/40 hover:bg-slate-900/80 border border-slate-800/40 hover:border-cyan-500/30 transition-all duration-300">
              <div class="flex items-center space-x-2.5 overflow-hidden">
                <div class="w-7.5 h-7.5 rounded-lg bg-slate-950 flex items-center justify-center border border-slate-850 group-hover:border-cyan-500/20 transition-all">
                  <i id="cloud-sidebar-icon" data-lucide="${window.EliteCloudSync.syncStatus === 'syncing' ? 'loader-2' : (window.EliteCloudSync.syncStatus === 'error' ? 'cloud-off' : 'cloud')}" 
                    class="w-4 h-4 ${window.EliteCloudSync.syncStatus === 'syncing' ? 'animate-spin text-cyan-300' : (window.EliteCloudSync.syncStatus === 'error' ? 'text-rose-450' : 'text-cyan-400')}"></i>
                </div>
                <div class="overflow-hidden">
                  <h5 class="text-[10px] font-bold text-slate-200 group-hover:text-cyan-400 transition-colors">
                    ${window.EliteCloudSync.syncStatus === 'syncing' ? 'Syncing...' : (window.EliteCloudSync.syncStatus === 'error' ? 'Sync Error' : 'Cloud Synced')}
                  </h5>
                  <p class="text-[8px] text-slate-500 font-mono tracking-wider truncate">${window.EliteCloudSync.lastSynced.split(',')[1] || window.EliteCloudSync.lastSynced}</p>
                </div>
              </div>
              <i data-lucide="refresh-cw" class="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400 transition-colors ${window.EliteCloudSync.syncStatus === 'syncing' ? 'animate-spin' : ''}"></i>
            </div>
          </div>

          <div class="bg-slate-900/40 rounded-xl p-3.5 border border-slate-800/40 mb-4 flex items-center space-x-3">
            <div class="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center border border-slate-700/50">
              <i data-lucide="user-check" class="w-4 h-4 text-cyan-400"></i>
            </div>
            <div class="overflow-hidden">
              <h4 class="text-xs font-semibold text-slate-200 truncate">${window.app.currentUser ? window.app.currentUser.name : 'Authorized User'}</h4>
              <p class="text-3xs text-slate-500 font-mono tracking-wider truncate">${window.app.currentUser ? window.app.currentUser.role.toUpperCase() : ''}</p>
            </div>
          </div>

          <button onclick="window.app.logout()" 
            class="w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left text-rose-400/90 hover:text-rose-400 hover:bg-rose-950/20 text-sm font-semibold transition-all">
            <i data-lucide="log-out" class="w-4.5 h-4.5"></i>
            <span>Log Out Portal</span>
          </button>
        </div>
      </div>
    `;

    sidebar.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
  },

  // -------------------------------------------------------------
  // ADMIN DASHBOARD PANELS
  // -------------------------------------------------------------
  renderAdminOverview(container) {
    const store = window.AcademyStore.state;
    const activeStudents = store.students.length;
    const activeTeachers = store.teachers.length;
    const pendingEnquiries = store.enquiries.filter(e => e.status === 'unread').length;
    
    // Fee Analytics calculations
    const paidFeesCount = store.students.filter(s => s.feeStatus === 'Paid').length;
    const totalRevenue = paidFeesCount * 2000; // Mock calculation
    const pendingRevenue = (activeStudents - paidFeesCount) * 2000;

    let html = `
      <div class="fade-in-slide space-y-6">
        <!-- Dashboard Header -->
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 class="text-3xl font-extrabold tracking-tight text-white">Academy Analytics Workspace</h1>
            <p class="text-sm text-slate-400">Overview of student enrollment, financial statuses, and portal messages.</p>
          </div>
          <div class="flex items-center space-x-2">
            <button onclick="window.app.triggerSMSBroadcast()" class="px-4.5 py-2.5 rounded-xl bg-cyan-950/40 border border-cyan-800/40 text-cyan-400 hover:bg-cyan-900/30 text-xs font-semibold shadow-lg shadow-cyan-950/20 flex items-center space-x-2 transition-all">
              <i data-lucide="mail-check" class="w-4 h-4"></i>
              <span>Broadcast Weekly Attendance Report</span>
            </button>
          </div>
        </div>

        <!-- Metric Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div class="glass-panel rounded-2xl p-5 relative overflow-hidden">
            <div class="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl"></div>
            <div class="flex items-center justify-between mb-4">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Total Enrolled</span>
              <div class="w-8.5 h-8.5 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 text-cyan-400">
                <i data-lucide="users" class="w-4.5 h-4.5"></i>
              </div>
            </div>
            <div class="text-3xl font-bold text-white mb-1">${activeStudents}</div>
            <p class="text-2xs text-cyan-400/80 font-medium flex items-center">
              <i data-lucide="trending-up" class="w-3.5 h-3.5 mr-1"></i> Active students in system
            </p>
          </div>

          <div class="glass-panel rounded-2xl p-5 relative overflow-hidden">
            <div class="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-full blur-2xl"></div>
            <div class="flex items-center justify-between mb-4">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Academy Faculty</span>
              <div class="w-8.5 h-8.5 rounded-lg bg-blue-500/10 flex items-center justify-center border border-blue-500/20 text-blue-400">
                <i data-lucide="graduation-cap" class="w-4.5 h-4.5"></i>
              </div>
            </div>
            <div class="text-3xl font-bold text-white mb-1">${activeTeachers}</div>
            <p class="text-2xs text-blue-400/80 font-medium flex items-center">
              <i data-lucide="award" class="w-3.5 h-3.5 mr-1"></i> Expert educators active
            </p>
          </div>

          <div class="glass-panel rounded-2xl p-5 relative overflow-hidden">
            <div class="absolute top-0 right-0 w-24 h-24 bg-amber-500/5 rounded-full blur-2xl"></div>
            <div class="flex items-center justify-between mb-4">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Pending Enquiries</span>
              <div class="w-8.5 h-8.5 rounded-lg bg-amber-500/10 flex items-center justify-center border border-amber-500/20 text-amber-400">
                <i data-lucide="mail" class="w-4.5 h-4.5"></i>
              </div>
            </div>
            <div class="text-3xl font-bold text-white mb-1">${pendingEnquiries}</div>
            <p class="text-2xs text-amber-400/80 font-medium flex items-center">
              <i data-lucide="activity" class="w-3.5 h-3.5 mr-1"></i> Awaiting follow-up response
            </p>
          </div>

          <div class="glass-panel rounded-2xl p-5 relative overflow-hidden">
            <div class="absolute top-0 right-0 w-24 h-24 bg-emerald-500/5 rounded-full blur-2xl"></div>
            <div class="flex items-center justify-between mb-4">
              <span class="text-xs font-bold uppercase tracking-wider text-slate-400">Estimated Collection</span>
              <div class="w-8.5 h-8.5 rounded-lg bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 text-emerald-400">
                <i data-lucide="banknote" class="w-4.5 h-4.5"></i>
              </div>
            </div>
            <div class="text-3xl font-bold text-white mb-1">₹${totalRevenue}</div>
            <p class="text-2xs text-emerald-400/80 font-medium flex items-center">
              <i data-lucide="check-circle" class="w-3.5 h-3.5 mr-1"></i> Persisted paid fee records
            </p>
          </div>
        </div>

        <!-- Content Area: Analytics Graphs & Notice Panel -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- SVG Fee Collection Bar Chart -->
          <div class="lg:col-span-2 glass-panel rounded-2xl p-6">
            <h3 class="text-lg font-bold text-white mb-4">Academy Fee Analytics (Simulated Revenue)</h3>
            <div class="w-full h-64 flex flex-col justify-end">
              <div class="flex items-end justify-between h-48 px-4 border-b border-slate-800/80 pb-2">
                <!-- Bar Paid -->
                <div class="flex flex-col items-center w-1/3">
                  <div class="text-xs font-bold text-emerald-400 mb-2">₹${totalRevenue}</div>
                  <div class="w-16 bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-xl" style="height: ${Math.max(20, Math.min(100, (totalRevenue / (totalRevenue + pendingRevenue || 1)) * 100))}%"></div>
                  <div class="text-2xs text-slate-400 mt-2">Collected</div>
                </div>
                <!-- Bar Pending -->
                <div class="flex flex-col items-center w-1/3">
                  <div class="text-xs font-bold text-amber-400 mb-2">₹${pendingRevenue}</div>
                  <div class="w-16 bg-gradient-to-t from-amber-600 to-amber-400 rounded-t-xl" style="height: ${Math.max(20, Math.min(100, (pendingRevenue / (totalRevenue + pendingRevenue || 1)) * 100))}%"></div>
                  <div class="text-2xs text-slate-400 mt-2">Outstanding</div>
                </div>
                <!-- Bar Total Projected -->
                <div class="flex flex-col items-center w-1/3">
                  <div class="text-xs font-bold text-cyan-400 mb-2">₹${totalRevenue + pendingRevenue}</div>
                  <div class="w-16 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-t-xl" style="height: 100%"></div>
                  <div class="text-2xs text-slate-400 mt-2">Projected</div>
                </div>
              </div>
            </div>
            <div class="mt-4 flex items-center justify-between text-2xs text-slate-500">
              <span>* Analytics dynamically update upon marking Student accounts as "Paid" or "Pending"</span>
              <span>Workspace Live Status</span>
            </div>
          </div>

          <!-- Quick Notice Board -->
          <div class="glass-panel rounded-2xl p-6 flex flex-col">
            <h3 class="text-lg font-bold text-white mb-4">Notice Announcements</h3>
            <div class="space-y-4 flex-1 overflow-y-auto max-h-56 pr-2">
              ${store.notifications.slice(0, 5).map(notif => `
                <div class="p-3 rounded-xl bg-slate-900/60 border border-slate-800/40 flex items-start space-x-2.5">
                  <div class="w-2 h-2 mt-1.5 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50 flex-shrink-0 animate-ping"></div>
                  <div class="flex-1 overflow-hidden">
                    <p class="text-2xs text-slate-300 leading-relaxed font-medium break-words">${notif.message}</p>
                    <span class="text-3xs text-slate-500 mt-1 block">${new Date(notif.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                  </div>
                </div>
              `).join('')}
              ${store.notifications.length === 0 ? `
                <div class="text-center py-8 text-xs text-slate-500">No recent notices published.</div>
              ` : ''}
            </div>
          </div>
        </div>

        <!-- Cloud Backup & Configuration Panel -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          <!-- Backup History Log -->
          <div class="lg:col-span-2 glass-panel rounded-2xl p-6">
            <h3 class="text-lg font-bold text-white mb-4 flex items-center">
              <i data-lucide="database" class="w-5.5 h-5.5 mr-2 text-cyan-400"></i>
              <span>Cloud Backup Logs & Points</span>
            </h3>
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead class="bg-slate-900/60 border-b border-slate-800/80 text-slate-400 font-semibold">
                  <tr>
                    <th class="p-3">Restore ID</th>
                    <th class="p-3">Timestamp</th>
                    <th class="p-3">File Size</th>
                    <th class="p-3">Sync Method</th>
                    <th class="p-3 text-right">Restore Action</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-800/40 text-slate-300">
                  ${window.EliteCloudSync.backupHistory.map(b => `
                    <tr class="hover:bg-slate-900/20">
                      <td class="p-3 font-mono text-cyan-400 font-semibold">${b.id}</td>
                      <td class="p-3">${b.timestamp}</td>
                      <td class="p-3 font-mono">${b.size}</td>
                      <td class="p-3"><span class="px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800 text-3xs font-semibold">${b.type}</span></td>
                      <td class="p-3 text-right">
                        <button onclick="window.app.restoreCloudBackup('${b.id}')" class="px-2.5 py-1 rounded bg-slate-800 hover:bg-cyan-950 hover:text-cyan-400 border border-slate-700/50 hover:border-cyan-850 text-slate-300 text-3xs font-semibold transition-all">
                          Restore
                        </button>
                      </td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <!-- Firebase Cloud Setup Credentials Box -->
          <div class="glass-panel rounded-2xl p-6">
            <h3 class="text-lg font-bold text-white mb-3 flex items-center">
              <i data-lucide="cloud-cog" class="w-5.5 h-5.5 mr-2 text-cyan-400"></i>
              <span>Cloud Configuration</span>
            </h3>
            <p class="text-2xs text-slate-400 leading-relaxed mb-4">Paste your Firebase credentials below to seamlessly switch from simulated cloud backups to real-time Firebase Firestore database sync!</p>
            
            <form onsubmit="window.app.saveCloudCredentials(event)" class="space-y-3">
              <div class="flex items-center justify-between p-2 rounded-xl bg-slate-900/60 border border-slate-800 mb-3">
                <span class="text-2xs font-bold text-slate-300">Enable Cloud Services</span>
                <label class="relative inline-flex items-center cursor-pointer">
                  <input id="cloud-enabled" type="checkbox" ${window.EliteCloudSync.config.enabled ? 'checked' : ''} class="sr-only peer" />
                  <div class="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-400 after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-cyan-500 peer-checked:after:bg-slate-950"></div>
                </label>
              </div>

              <div>
                <label class="block text-3xs uppercase tracking-wider font-extrabold text-slate-400 mb-1">Firebase API Key</label>
                <input id="cloud-apiKey" type="password" placeholder="AIzaSy..." value="${window.EliteCloudSync.config.apiKey || ''}" class="w-full bg-slate-900 border border-slate-850 rounded-lg px-3 py-1.5 text-2xs text-slate-200 focus:outline-none focus:border-cyan-400" />
              </div>

              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block text-3xs uppercase tracking-wider font-extrabold text-slate-400 mb-1">Project ID</label>
                  <input id="cloud-projectId" type="text" placeholder="elite-academy" value="${window.EliteCloudSync.config.projectId || ''}" class="w-full bg-slate-900 border border-slate-850 rounded-lg px-3 py-1.5 text-2xs text-slate-200 focus:outline-none focus:border-cyan-400" />
                </div>
                <div>
                  <label class="block text-3xs uppercase tracking-wider font-extrabold text-slate-400 mb-1">App ID</label>
                  <input id="cloud-appId" type="text" placeholder="1:12345:web" value="${window.EliteCloudSync.config.appId || ''}" class="w-full bg-slate-900 border border-slate-850 rounded-lg px-3 py-1.5 text-2xs text-slate-200 focus:outline-none focus:border-cyan-400" />
                </div>
              </div>

              <button type="submit" class="w-full py-2 rounded-xl glow-btn-cyan text-slate-950 font-bold text-2xs uppercase tracking-wider mt-2">
                Apply Credentials
              </button>
            </form>
          </div>
        </div>
      </div>
    `;
    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
  },

  renderAdminStudents(container) {
    const students = window.AcademyStore.state.students;
    
    let html = `
      <div class="fade-in-slide space-y-6">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 class="text-3xl font-extrabold tracking-tight text-white">Student Directory Management</h1>
            <p class="text-sm text-slate-400">Enroll new candidates, edit profiles, and view credentials.</p>
          </div>
          <button onclick="window.app.openAddStudentModal()" 
            class="px-4.5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 flex items-center space-x-2 transition-all">
            <i data-lucide="user-plus" class="w-4 h-4"></i>
            <span>Register Student</span>
          </button>
        </div>

        <!-- Student Grid/Table -->
        <div class="glass-panel rounded-2xl overflow-hidden border border-slate-800/50">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead class="bg-slate-900/70 border-b border-slate-800/80 text-slate-400 font-bold">
                <tr>
                  <th class="p-4 text-xs uppercase tracking-wider">ID</th>
                  <th class="p-4 text-xs uppercase tracking-wider">Name</th>
                  <th class="p-4 text-xs uppercase tracking-wider">Parent Details</th>
                  <th class="p-4 text-xs uppercase tracking-wider">Class Cohort</th>
                  <th class="p-4 text-xs uppercase tracking-wider">Fees</th>
                  <th class="p-4 text-xs uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800/50 text-slate-300">
                ${students.map(std => `
                  <tr class="hover:bg-slate-900/30 transition-colors">
                    <td class="p-4 font-mono text-2xs text-cyan-400 font-semibold">${std.id}</td>
                    <td class="p-4 font-bold text-white">${std.name}</td>
                    <td class="p-4">
                      <div class="text-xs font-medium text-slate-300">${std.parentName}</div>
                      <div class="text-3xs text-slate-500 font-mono">${std.mobile}</div>
                    </td>
                    <td class="p-4">
                      <span class="px-2.5 py-1 rounded-full text-3xs font-semibold border border-cyan-900/60 bg-cyan-950/20 text-cyan-400">
                        ${std.classGroup}
                      </span>
                    </td>
                    <td class="p-4">
                      <span class="px-2 py-0.5 rounded-full text-3xs font-bold ${std.feeStatus === 'Paid' ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-800/40' : 'bg-rose-950/40 text-rose-400 border border-rose-800/40'}">
                        ${std.feeStatus}
                      </span>
                    </td>
                    <td class="p-4 text-right">
                      <div class="inline-flex space-x-1.5">
                        <button onclick="window.app.editStudent('${std.id}')" class="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 border border-slate-700/50 text-slate-300 transition-colors" title="Edit Student">
                          <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
                        </button>
                        <button onclick="window.app.deleteStudent('${std.id}')" class="p-1.5 rounded-lg bg-rose-950/30 hover:bg-rose-900 border border-rose-900/50 text-rose-400 transition-colors" title="Remove Student">
                          <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
                ${students.length === 0 ? `
                  <tr>
                    <td colspan="6" class="text-center py-12 text-slate-500">No students registered yet. Click "Register Student" to add.</td>
                  </tr>
                ` : ''}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
  },

  renderAdminTeachers(container) {
    const teachers = window.AcademyStore.state.teachers;
    
    let html = `
      <div class="fade-in-slide space-y-6">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 class="text-3xl font-extrabold tracking-tight text-white">Faculty Directory Management</h1>
            <p class="text-sm text-slate-400">Recruit instructors, allocate primary classes, and view assigned subjects.</p>
          </div>
          <button onclick="window.app.openAddTeacherModal()" 
            class="px-4.5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-500 hover:to-blue-600 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 flex items-center space-x-2 transition-all">
            <i data-lucide="user-plus" class="w-4 h-4"></i>
            <span>Recruit Teacher</span>
          </button>
        </div>

        <!-- Teacher List -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${teachers.map(tch => `
            <div class="glass-panel rounded-2xl p-5 relative overflow-hidden flex flex-col justify-between">
              <div>
                <div class="flex items-center justify-between mb-4">
                  <div class="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center border border-slate-700/50">
                    <i data-lucide="graduation-cap" class="w-5.5 h-5.5 text-cyan-400"></i>
                  </div>
                  <span class="text-3xs font-mono text-cyan-400">${tch.id}</span>
                </div>
                
                <h3 class="text-base font-bold text-white">${tch.name}</h3>
                <p class="text-xs text-cyan-400 font-semibold mb-3">${tch.subject}</p>
                <div class="space-y-1 text-2xs text-slate-400 font-medium">
                  <div class="flex items-center space-x-2">
                    <i data-lucide="phone" class="w-3.5 h-3.5 text-slate-500"></i>
                    <span>${tch.mobile}</span>
                  </div>
                </div>

                <div class="mt-4 pt-3 border-t border-slate-800/80">
                  <h4 class="text-3xs uppercase font-extrabold tracking-wider text-slate-500 mb-2">Allocated Cohorts</h4>
                  <div class="flex flex-wrap gap-1">
                    ${tch.classes.map(cl => `
                      <span class="px-2 py-0.5 rounded bg-slate-900 border border-slate-800 text-slate-400 text-3xs font-medium">${cl}</span>
                    `).join('')}
                  </div>
                </div>
              </div>

              <div class="mt-6 flex items-center justify-end space-x-2 pt-3 border-t border-slate-800/80">
                <button onclick="window.app.editTeacher('${tch.id}')" class="px-3 py-1.5 rounded-lg bg-slate-850 hover:bg-slate-800 text-slate-300 border border-slate-700/30 text-2xs font-semibold transition-all flex items-center space-x-1">
                  <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
                  <span>Edit Faculty</span>
                </button>
                <button onclick="window.app.deleteTeacher('${tch.id}')" class="px-3 py-1.5 rounded-lg bg-rose-950/20 hover:bg-rose-950/40 text-rose-400 border border-rose-900/30 text-2xs font-semibold transition-all flex items-center space-x-1">
                  <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                  <span>Retire</span>
                </button>
              </div>
            </div>
          `).join('')}
          ${teachers.length === 0 ? `
            <div class="col-span-full text-center py-12 text-slate-500">No instructors recruited yet. Click "Recruit Teacher" to populate.</div>
          ` : ''}
        </div>
      </div>
    `;
    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
  },

  renderAdminTimetable(container) {
    const store = window.AcademyStore.state;
    const classes = ["Classes 6-8", "Classes 9-10", "Classes 11-12 + JEE/NEET"];
    const teachers = store.teachers;

    let html = `
      <div class="fade-in-slide space-y-6">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 class="text-3xl font-extrabold tracking-tight text-white">Academy Schedule Planner</h1>
            <p class="text-sm text-slate-400">Construct and assign master timetables for subjects and instructors.</p>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Timetable Form Builder -->
          <div class="glass-panel rounded-2xl p-6">
            <h3 class="text-lg font-bold text-white mb-4">Schedule Class Timings</h3>
            <form id="schedule-form" onsubmit="window.app.createSchedule(event)" class="space-y-4">
              <div>
                <label class="block text-2xs uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">Class Cohort</label>
                <select id="tt-classGroup" required class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors">
                  ${classes.map(cl => `<option value="${cl}">${cl}</option>`).join('')}
                </select>
              </div>

              <div>
                <label class="block text-2xs uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">Day of Week</label>
                <select id="tt-day" required class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors">
                  <option value="Monday">Monday</option>
                  <option value="Tuesday">Tuesday</option>
                  <option value="Wednesday">Wednesday</option>
                  <option value="Thursday">Thursday</option>
                  <option value="Friday">Friday</option>
                  <option value="Saturday">Saturday</option>
                </select>
              </div>

              <div>
                <label class="block text-2xs uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">Timing Range (e.g. 04:00 PM - 05:30 PM)</label>
                <input id="tt-time" type="text" required placeholder="04:00 PM - 05:30 PM" class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors" />
              </div>

              <div>
                <label class="block text-2xs uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">Subject</label>
                <input id="tt-subject" type="text" required placeholder="Physics / Maths / English" class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors" />
              </div>

              <div>
                <label class="block text-2xs uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">Assigned Instructor</label>
                <select id="tt-teacherName" required class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors">
                  ${teachers.map(t => `<option value="${t.name}">${t.name} (${t.subject})</option>`).join('')}
                </select>
              </div>

              <button type="submit" class="w-full py-3 rounded-xl glow-btn-cyan text-slate-950 font-bold text-sm flex items-center justify-center space-x-2">
                <i data-lucide="plus-circle" class="w-4.5 h-4.5"></i>
                <span>Publish Timetable</span>
              </button>
            </form>
          </div>

          <!-- Master Timetable Board -->
          <div class="lg:col-span-2 glass-panel rounded-2xl p-6">
            <h3 class="text-lg font-bold text-white mb-4">Master Class Schedules</h3>
            <div class="space-y-4 max-h-[480px] overflow-y-auto pr-2">
              ${store.timetables.map(tt => `
                <div class="p-4 rounded-xl bg-slate-900/60 border border-slate-800/40 flex items-center justify-between hover:border-cyan-500/20 transition-all duration-200">
                  <div class="space-y-1.5">
                    <span class="px-2.5 py-0.5 rounded bg-slate-800 text-cyan-400 text-3xs font-semibold uppercase tracking-wider font-mono">${tt.classGroup}</span>
                    <h4 class="text-base font-bold text-white">${tt.subject}</h4>
                    <p class="text-xs text-slate-400 flex items-center space-x-4">
                      <span class="flex items-center"><i data-lucide="calendar" class="w-3.5 h-3.5 mr-1 text-slate-500"></i> ${tt.day}</span>
                      <span class="flex items-center"><i data-lucide="clock" class="w-3.5 h-3.5 mr-1 text-slate-500"></i> ${tt.time}</span>
                    </p>
                    <p class="text-2xs text-cyan-400/90 font-medium">Instructor: ${tt.teacherName}</p>
                  </div>
                  <button onclick="window.app.removeTimetable('${tt.id}')" class="p-2 rounded-xl bg-rose-950/20 hover:bg-rose-950/40 border border-rose-900/30 text-rose-400 transition-colors" title="Delete Schedule">
                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                  </button>
                </div>
              `).join('')}
              ${store.timetables.length === 0 ? `
                <div class="text-center py-12 text-slate-500">No schedules created yet. Add details on the left form.</div>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
  },

  renderAdminAttendance(container) {
    const store = window.AcademyStore.state;
    const students = store.students;
    const selectedDate = window.app.activeAttendanceDate || new Date().toISOString().split('T')[0];

    let html = `
      <div class="fade-in-slide space-y-6">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 class="text-3xl font-extrabold tracking-tight text-white">Daily Attendance Logs</h1>
            <p class="text-sm text-slate-400">Audit marked attendance rosters and push direct SMS reports to parents.</p>
          </div>
          <div class="flex items-center space-x-3">
            <label class="text-xs font-semibold text-slate-400 uppercase tracking-wider">Filter Date:</label>
            <input id="att-date-picker" type="date" value="${selectedDate}" onchange="window.app.changeAttendanceDate(this.value)" 
              class="bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-400" />
          </div>
        </div>

        <!-- Roster Logs -->
        <div class="glass-panel rounded-2xl overflow-hidden border border-slate-800/50">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead class="bg-slate-900/70 border-b border-slate-800/80 text-slate-400 font-bold">
                <tr>
                  <th class="p-4 text-xs uppercase tracking-wider">Student</th>
                  <th class="p-4 text-xs uppercase tracking-wider">Cohort</th>
                  <th class="p-4 text-xs uppercase tracking-wider">Attendance Status (${selectedDate})</th>
                  <th class="p-4 text-xs uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800/50 text-slate-300">
                ${students.map(std => {
                  const status = std.attendance[selectedDate] || "Not Marked";
                  const badgeClass = status === 'present' 
                    ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-800/40' 
                    : (status === 'absent' ? 'bg-rose-950/40 text-rose-400 border border-rose-800/40' : 'bg-slate-900 text-slate-400 border border-slate-800');
                  
                  return `
                    <tr class="hover:bg-slate-900/30 transition-colors">
                      <td class="p-4 font-bold text-white">
                        <div>${std.name}</div>
                        <div class="text-3xs text-slate-500 font-mono">${std.id}</div>
                      </td>
                      <td class="p-4">
                        <span class="px-2 py-0.5 rounded text-3xs font-medium bg-slate-900 border border-slate-800 text-slate-400">${std.classGroup}</span>
                      </td>
                      <td class="p-4">
                        <span class="px-2.5 py-1 rounded-full text-3xs font-semibold capitalize ${badgeClass}">
                          ${status}
                        </span>
                      </td>
                      <td class="p-4 text-right">
                        <button onclick="window.app.sendSMSReport('${std.id}', '${selectedDate}')" 
                          class="px-3 py-1.5 rounded-lg bg-cyan-950/30 hover:bg-cyan-900/30 border border-cyan-800/30 text-cyan-400 text-2xs font-semibold transition-all flex items-center space-x-1.5 ml-auto">
                          <i data-lucide="send" class="w-3.5 h-3.5"></i>
                          <span>Send Parent SMS</span>
                        </button>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
  },

  renderAdminFees(container) {
    const students = window.AcademyStore.state.students;

    let html = `
      <div class="fade-in-slide space-y-6">
        <div>
          <h1 class="text-3xl font-extrabold tracking-tight text-white">Fee Status Tracking Panel</h1>
          <p class="text-sm text-slate-400">Track and adjust pending and received tuition payments for academic cohorts.</p>
        </div>

        <div class="glass-panel rounded-2xl overflow-hidden border border-slate-800/50">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead class="bg-slate-900/70 border-b border-slate-800/80 text-slate-400 font-bold">
                <tr>
                  <th class="p-4 text-xs uppercase tracking-wider">Student Name</th>
                  <th class="p-4 text-xs uppercase tracking-wider">Course Group</th>
                  <th class="p-4 text-xs uppercase tracking-wider">Expected Fee Structure</th>
                  <th class="p-4 text-xs uppercase tracking-wider">Status</th>
                  <th class="p-4 text-xs uppercase tracking-wider text-right">Toggle Structure</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800/50 text-slate-300">
                ${students.map(std => {
                  let feeAmount = "";
                  if (std.classGroup.includes("6-8")) feeAmount = "₹1,200 / Month";
                  else if (std.classGroup.includes("9-10")) feeAmount = "₹2,000 / Month";
                  else feeAmount = "₹55,000 / Year";

                  return `
                    <tr class="hover:bg-slate-900/30 transition-colors">
                      <td class="p-4 font-bold text-white">
                        <div>${std.name}</div>
                        <div class="text-3xs text-slate-500 font-mono">${std.id}</div>
                      </td>
                      <td class="p-4 text-slate-400 text-xs">${std.classGroup}</td>
                      <td class="p-4 text-slate-200 font-semibold font-mono">${feeAmount}</td>
                      <td class="p-4">
                        <span class="px-2.5 py-1 rounded-full text-3xs font-semibold ${std.feeStatus === 'Paid' ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-800/40' : 'bg-rose-950/40 text-rose-400 border border-rose-800/40'}">
                          ${std.feeStatus}
                        </span>
                      </td>
                      <td class="p-4 text-right">
                        <button onclick="window.app.toggleFeeStatus('${std.id}')" 
                          class="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-750 text-slate-300 text-2xs font-semibold transition-all">
                          Toggle Paid
                        </button>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
  },

  renderAdminEnquiries(container) {
    const enquiries = window.AcademyStore.state.enquiries;

    let html = `
      <div class="fade-in-slide space-y-6">
        <div>
          <h1 class="text-3xl font-extrabold tracking-tight text-white">Admission Enquiries</h1>
          <p class="text-sm text-slate-400">View and respond to dynamic admission enquiries received from the landing portal.</p>
        </div>

        <div class="space-y-4">
          ${enquiries.map(enq => `
            <div class="glass-panel rounded-2xl p-5 relative overflow-hidden border border-slate-800/50 hover:border-cyan-500/30 transition-all duration-300">
              <div class="flex items-start justify-between gap-4">
                <div class="space-y-1.5">
                  <div class="flex items-center space-x-2">
                    <span class="px-2.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-400 text-3xs font-bold font-mono">${enq.classGroup}</span>
                    ${enq.status === 'unread' ? `<span class="px-2 py-0.5 rounded bg-cyan-900/60 text-slate-100 text-3xs font-extrabold tracking-wider animate-pulse">NEW</span>` : ''}
                  </div>
                  <h3 class="text-base font-bold text-white">${enq.name} <span class="text-xs text-slate-500 font-normal">(Parent: ${enq.parentName})</span></h3>
                  <p class="text-2xs text-slate-400 flex items-center space-x-4">
                    <span class="flex items-center"><i data-lucide="phone" class="w-3.5 h-3.5 mr-1 text-slate-500"></i> ${enq.mobile}</span>
                    <span class="flex items-center"><i data-lucide="calendar" class="w-3.5 h-3.5 mr-1 text-slate-500"></i> Received: ${enq.date}</span>
                  </p>
                  <p class="text-xs text-slate-300 bg-slate-900/40 border border-slate-900 rounded-xl p-3.5 leading-relaxed mt-3 break-words italic">
                    "${enq.message}"
                  </p>
                </div>

                <div class="flex flex-col space-y-1.5">
                  ${enq.status === 'unread' ? `
                    <button onclick="window.app.readEnquiry('${enq.id}')" class="px-3.5 py-1.5 rounded-lg bg-cyan-950 hover:bg-cyan-900 text-cyan-400 border border-cyan-800/30 text-2xs font-semibold transition-all">
                      Acknowledge
                    </button>
                  ` : ''}
                  <button onclick="window.app.removeEnquiry('${enq.id}')" class="px-3.5 py-1.5 rounded-lg bg-rose-950/20 hover:bg-rose-950/40 text-rose-400 border border-rose-900/30 text-2xs font-semibold transition-all">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          `).join('')}
          ${enquiries.length === 0 ? `
            <div class="text-center py-12 glass-panel rounded-2xl text-slate-500">No active enquiries received.</div>
          ` : ''}
        </div>
      </div>
    `;
    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
  },

  renderAdminNotices(container) {
    let html = `
      <div class="fade-in-slide space-y-6">
        <div>
          <h1 class="text-3xl font-extrabold tracking-tight text-white">Publish Notice & Assign Homework</h1>
          <p class="text-sm text-slate-400">Send educational broadcast announcements or homework allocations across cohorts.</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <!-- Post Notice -->
          <div class="glass-panel rounded-2xl p-6">
            <h3 class="text-lg font-bold text-white mb-4 flex items-center"><i data-lucide="megaphone" class="w-5 h-5 mr-2 text-cyan-400"></i> Broadcast Notice</h3>
            <form onsubmit="window.app.postNotice(event)" class="space-y-4">
              <div>
                <label class="block text-2xs uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">Notice message</label>
                <textarea id="notice-msg" required placeholder="Type notice detail here... (e.g. Academy will remain closed on Wednesday due to local holiday.)" rows="4" 
                  class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-400 transition-colors"></textarea>
              </div>
              <button type="submit" class="w-full py-3 rounded-xl glow-btn-cyan text-slate-950 font-bold text-sm">
                Publish Notice
              </button>
            </form>
          </div>

          <!-- Assign Homework -->
          <div class="glass-panel rounded-2xl p-6">
            <h3 class="text-lg font-bold text-white mb-4 flex items-center"><i data-lucide="file-text" class="w-5 h-5 mr-2 text-cyan-400"></i> Assign Notes & Homework</h3>
            <form onsubmit="window.app.assignHomework(event)" class="space-y-4">
              <div>
                <label class="block text-2xs uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">Title</label>
                <input id="hw-title" type="text" required placeholder="e.g. Exercises 4.2 Matrices" class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-400" />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-2xs uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">Subject</label>
                  <input id="hw-subject" type="text" required placeholder="Mathematics / Physics" class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-400" />
                </div>
                <div>
                  <label class="block text-2xs uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">Cohort</label>
                  <select id="hw-classGroup" required class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-400">
                    <option value="Classes 6-8">Classes 6-8</option>
                    <option value="Classes 9-10">Classes 9-10</option>
                    <option value="Classes 11-12 + JEE/NEET">Classes 11-12 + JEE/NEET</option>
                  </select>
                </div>
              </div>
              <div>
                <label class="block text-2xs uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">Instructions</label>
                <textarea id="hw-description" required placeholder="Define specific questions, page numbers, or notes instructions..." rows="3" 
                  class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-400"></textarea>
              </div>
              <button type="submit" class="w-full py-3 rounded-xl glow-btn-cyan text-slate-950 font-bold text-sm">
                Distribute Homework
              </button>
            </form>
          </div>
        </div>
      </div>
    `;
    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
  },

  // -------------------------------------------------------------
  // TEACHER DASHBOARD PANELS
  // -------------------------------------------------------------
  renderTeacherAttendance(container) {
    const store = window.AcademyStore.state;
    const students = store.students;
    const currentDate = new Date().toISOString().split('T')[0];

    // Filter students belonging to classes taught by this teacher
    const assignedClasses = window.app.currentUser.classes || [];
    const roster = students.filter(s => assignedClasses.includes(s.classGroup));

    let html = `
      <div class="fade-in-slide space-y-6">
        <div>
          <h1 class="text-3xl font-extrabold tracking-tight text-white">Class Daily Attendance</h1>
          <p class="text-sm text-slate-400">Select present/absent for students attending your assigned classes today (${currentDate}).</p>
        </div>

        <form onsubmit="window.app.submitDailyAttendance(event)" class="space-y-4">
          <div class="glass-panel rounded-2xl overflow-hidden border border-slate-800/50">
            <table class="w-full text-left text-sm">
              <thead class="bg-slate-900/70 border-b border-slate-800/80 text-slate-400 font-bold">
                <tr>
                  <th class="p-4 text-xs uppercase tracking-wider">Student Name</th>
                  <th class="p-4 text-xs uppercase tracking-wider">Cohort</th>
                  <th class="p-4 text-xs uppercase tracking-wider">Mark Roster</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800/50 text-slate-300">
                ${roster.map(std => {
                  const currentStatus = std.attendance[currentDate] || "";
                  return `
                    <tr class="hover:bg-slate-900/30 transition-colors">
                      <td class="p-4 font-bold text-white">
                        <div>${std.name}</div>
                        <div class="text-3xs text-slate-500 font-mono">${std.id}</div>
                      </td>
                      <td class="p-4 text-slate-400 text-xs">${std.classGroup}</td>
                      <td class="p-4">
                        <div class="flex items-center space-x-6">
                          <label class="inline-flex items-center space-x-2.5 cursor-pointer">
                            <input type="radio" name="att-${std.id}" value="present" ${currentStatus === 'present' ? 'checked' : ''} required
                              class="w-4 h-4 rounded border-slate-800 text-cyan-400 bg-slate-950 focus:ring-offset-slate-950 focus:ring-cyan-500" />
                            <span class="text-xs font-semibold text-emerald-400">Present</span>
                          </label>
                          <label class="inline-flex items-center space-x-2.5 cursor-pointer">
                            <input type="radio" name="att-${std.id}" value="absent" ${currentStatus === 'absent' ? 'checked' : ''}
                              class="w-4 h-4 rounded border-slate-800 text-cyan-400 bg-slate-950 focus:ring-offset-slate-950 focus:ring-cyan-500" />
                            <span class="text-xs font-semibold text-rose-400">Absent</span>
                          </label>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
                ${roster.length === 0 ? `
                  <tr>
                    <td colspan="3" class="text-center py-12 text-slate-500">No students are currently allocated to your classes.</td>
                  </tr>
                ` : ''}
              </tbody>
            </table>
          </div>

          ${roster.length > 0 ? `
            <div class="flex justify-end">
              <button type="submit" class="px-6 py-3 rounded-xl glow-btn-cyan text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/10">
                Finalize Attendance Logs
              </button>
            </div>
          ` : ''}
        </form>
      </div>
    `;
    container.innerHTML = html;
  },

  renderTeacherTimetable(container) {
    const store = window.AcademyStore.state;
    // Filter timetables assigned to this teacher
    const list = store.timetables.filter(tt => tt.teacherName === window.app.currentUser.name);

    let html = `
      <div class="fade-in-slide space-y-6">
        <div>
          <h1 class="text-3xl font-extrabold tracking-tight text-white">My Academic Class Schedule</h1>
          <p class="text-sm text-slate-400">Overview of your allocated lectures, timings, and class groups.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${list.map(tt => `
            <div class="glass-panel rounded-2xl p-5 border border-slate-800/50 hover:border-cyan-500/20 transition-all duration-300">
              <div class="flex items-center justify-between mb-4">
                <span class="px-2.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-400 text-3xs font-extrabold uppercase tracking-wider">${tt.classGroup}</span>
                <i data-lucide="clock" class="w-4.5 h-4.5 text-slate-500"></i>
              </div>
              <h3 class="text-base font-bold text-white mb-1.5">${tt.subject}</h3>
              <p class="text-xs text-slate-300 font-semibold mb-1">Day: ${tt.day}</p>
              <p class="text-xs text-cyan-400/90 font-mono tracking-wide">${tt.time}</p>
            </div>
          `).join('')}
          ${list.length === 0 ? `
            <div class="col-span-full text-center py-12 glass-panel rounded-2xl text-slate-500">No scheduled lectures assigned. Contact Admin to configure schedules.</div>
          ` : ''}
        </div>
      </div>
    `;
    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
  },

  renderTeacherHomework(container) {
    const store = window.AcademyStore.state;
    const myClasses = window.app.currentUser.classes || [];

    let html = `
      <div class="fade-in-slide space-y-6">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 class="text-3xl font-extrabold tracking-tight text-white">Create Notes & Assign Homework</h1>
            <p class="text-sm text-slate-400">Post educational material and track distributed assignments across your cohorts.</p>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div class="glass-panel rounded-2xl p-6 h-fit">
            <h3 class="text-lg font-bold text-white mb-4">Post Assignment</h3>
            <form onsubmit="window.app.teacherAssignHomework(event)" class="space-y-4">
              <div>
                <label class="block text-2xs uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">Assignment Title</label>
                <input id="thw-title" type="text" required placeholder="e.g. Algebra Worksheet 2" class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-400" />
              </div>
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-2xs uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">Subject</label>
                  <input id="thw-subject" type="text" required placeholder="Mathematics" class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-400" />
                </div>
                <div>
                  <label class="block text-2xs uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">Cohort Group</label>
                  <select id="thw-classGroup" required class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-400">
                    ${myClasses.map(c => `<option value="${c}">${c}</option>`).join('')}
                  </select>
                </div>
              </div>
              <div>
                <label class="block text-2xs uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">Instructions & Detail</label>
                <textarea id="thw-description" required placeholder="Define learning targets..." rows="4" 
                  class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-400"></textarea>
              </div>
              <button type="submit" class="w-full py-3 rounded-xl glow-btn-cyan text-slate-950 font-bold text-sm">
                Distribute Assignment
              </button>
            </form>
          </div>

          <div class="lg:col-span-2 glass-panel rounded-2xl p-6">
            <h3 class="text-lg font-bold text-white mb-4">Assigned Task Library</h3>
            <div class="space-y-4 max-h-[480px] overflow-y-auto pr-2">
              ${store.homework.map(hw => `
                <div class="p-4 rounded-xl bg-slate-900/60 border border-slate-800/40 hover:border-cyan-500/20 transition-all duration-200 flex justify-between items-start gap-4">
                  <div class="space-y-1.5 flex-1">
                    <div class="flex items-center space-x-2">
                      <span class="px-2 py-0.5 rounded bg-slate-800 text-cyan-400 text-3xs font-semibold uppercase tracking-wider">${hw.classGroup}</span>
                      <span class="text-3xs text-slate-500">${hw.date}</span>
                    </div>
                    <h4 class="text-base font-bold text-white">${hw.title}</h4>
                    <p class="text-2xs text-cyan-400/90 font-semibold mb-2">Subject: ${hw.subject}</p>
                    <p class="text-xs text-slate-400 leading-relaxed italic bg-slate-900/30 rounded-lg p-2.5 border border-slate-850">"${hw.description}"</p>
                  </div>
                  <button onclick="window.app.removeHomework('${hw.id}')" class="p-2 rounded-xl bg-rose-950/20 hover:bg-rose-950/40 border border-rose-900/30 text-rose-400 transition-colors">
                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                  </button>
                </div>
              `).join('')}
              ${store.homework.length === 0 ? `
                <div class="text-center py-12 text-slate-500">No active homework tasks set.</div>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
  },

  renderTeacherLectures(container) {
    const store = window.AcademyStore.state;
    const myClasses = window.app.currentUser.classes || [];

    let html = `
      <div class="fade-in-slide space-y-6">
        <div>
          <h1 class="text-3xl font-extrabold tracking-tight text-white">Topic-Wise YouTube Lectures</h1>
          <p class="text-sm text-slate-400">Lock YouTube tutorial URLs to specific subjects. Videos will play completely within the locked platform screen.</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Paste Form -->
          <div class="glass-panel rounded-2xl p-6 h-fit">
            <h3 class="text-lg font-bold text-white mb-4">Paste Lecture Video</h3>
            <form onsubmit="window.app.teacherAddLecture(event)" class="space-y-4">
              <div>
                <label class="block text-2xs uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">Topic Title</label>
                <input id="tlec-topic" type="text" required placeholder="e.g. Trigonometry Basics" class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-400" />
              </div>
              
              <div>
                <label class="block text-2xs uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">YouTube Lecture URL</label>
                <input id="tlec-youtubeUrl" type="url" required placeholder="https://www.youtube.com/watch?v=..." class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-400" />
              </div>

              <div class="grid grid-cols-2 gap-4">
                <div>
                  <label class="block text-2xs uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">Subject</label>
                  <input id="tlec-subject" type="text" required placeholder="Maths / Physics" class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-400" />
                </div>
                <div>
                  <label class="block text-2xs uppercase tracking-wider font-extrabold text-slate-400 mb-1.5">Cohort Group</label>
                  <select id="tlec-classGroup" required class="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-cyan-400">
                    ${myClasses.map(c => `<option value="${c}">${c}</option>`).join('')}
                  </select>
                </div>
              </div>

              <button type="submit" class="w-full py-3 rounded-xl glow-btn-cyan text-slate-950 font-bold text-sm">
                Integrate Video Lecture
              </button>
            </form>
          </div>

          <!-- Video Grid -->
          <div class="lg:col-span-2 glass-panel rounded-2xl p-6">
            <h3 class="text-lg font-bold text-white mb-4">Integrated Video Library</h3>
            <div class="space-y-4 max-h-[480px] overflow-y-auto pr-2">
              ${store.lectures.map(lec => `
                <div class="p-4 rounded-xl bg-slate-900/60 border border-slate-800/40 flex items-center justify-between hover:border-cyan-500/20 transition-all duration-200">
                  <div class="flex items-center space-x-4">
                    <div class="w-16 h-10 bg-slate-800 rounded-lg flex items-center justify-center border border-slate-700/50 flex-shrink-0 relative overflow-hidden">
                      <img src="https://img.youtube.com/vi/${lec.youtubeId}/hqdefault.jpg" alt="thumbnail" class="w-full h-full object-cover" />
                      <div class="absolute inset-0 bg-black/45 flex items-center justify-center">
                        <i data-lucide="play" class="w-4 h-4 text-cyan-400"></i>
                      </div>
                    </div>
                    <div>
                      <span class="px-2.5 py-0.5 rounded bg-slate-800 border border-slate-705 text-slate-400 text-3xs font-medium">${lec.classGroup}</span>
                      <h4 class="text-sm font-bold text-white mt-1">${lec.topic}</h4>
                      <p class="text-3xs text-cyan-400 font-semibold uppercase tracking-wider mt-0.5">${lec.subject}</p>
                    </div>
                  </div>
                  <button onclick="window.app.removeLecture('${lec.id}')" class="p-2 rounded-xl bg-rose-950/20 hover:bg-rose-950/40 border border-rose-900/30 text-rose-400 transition-colors">
                    <i data-lucide="trash-2" class="w-4 h-4"></i>
                  </button>
                </div>
              `).join('')}
              ${store.lectures.length === 0 ? `
                <div class="text-center py-12 text-slate-500">No active lecture videos integrated.</div>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
  },

  renderTeacherRoster(container) {
    const store = window.AcademyStore.state;
    const assignedClasses = window.app.currentUser.classes || [];
    const roster = store.students.filter(s => assignedClasses.includes(s.classGroup));

    let html = `
      <div class="fade-in-slide space-y-6">
        <div>
          <h1 class="text-3xl font-extrabold tracking-tight text-white">Student Academic Roster</h1>
          <p class="text-sm text-slate-400">Track and monitor academic performance metrics for students in your assigned cohorts.</p>
        </div>

        <div class="glass-panel rounded-2xl overflow-hidden border border-slate-800/50">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-sm">
              <thead class="bg-slate-900/70 border-b border-slate-800/80 text-slate-400 font-bold">
                <tr>
                  <th class="p-4 text-xs uppercase tracking-wider">Student Name</th>
                  <th class="p-4 text-xs uppercase tracking-wider">Class Group</th>
                  <th class="p-4 text-xs uppercase tracking-wider">Tuition Fees</th>
                  <th class="p-4 text-xs uppercase tracking-wider">Roster Attendance Rate</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-800/50 text-slate-300">
                ${roster.map(std => {
                  const logs = Object.values(std.attendance);
                  const presentCount = logs.filter(l => l === 'present').length;
                  const rate = logs.length > 0 ? Math.round((presentCount / logs.length) * 100) : 100;
                  const rateColor = rate >= 80 ? 'text-emerald-400' : (rate >= 50 ? 'text-amber-400' : 'text-rose-400');

                  return `
                    <tr class="hover:bg-slate-900/30 transition-colors">
                      <td class="p-4 font-bold text-white">
                        <div>${std.name}</div>
                        <div class="text-3xs text-slate-500 font-mono">${std.id}</div>
                      </td>
                      <td class="p-4 text-slate-400 text-xs">${std.classGroup}</td>
                      <td class="p-4">
                        <span class="px-2 py-0.5 rounded text-3xs font-bold ${std.feeStatus === 'Paid' ? 'bg-emerald-950/40 text-emerald-400 border border-emerald-800/40' : 'bg-rose-950/40 text-rose-400 border border-rose-800/40'}">
                          ${std.feeStatus}
                        </span>
                      </td>
                      <td class="p-4">
                        <div class="flex items-center space-x-2">
                          <span class="font-bold ${rateColor}">${rate}%</span>
                          <span class="text-3xs text-slate-500">(${presentCount}/${logs.length} sessions present)</span>
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
                ${roster.length === 0 ? `
                  <tr>
                    <td colspan="4" class="text-center py-12 text-slate-500">No active students on your academic roster list.</td>
                  </tr>
                ` : ''}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
    container.innerHTML = html;
  },

  // -------------------------------------------------------------
  // STUDENT DASHBOARD PANELS
  // -------------------------------------------------------------
  renderStudentOverview(container) {
    const student = window.app.currentUser;
    const store = window.AcademyStore.state;
    
    // Attendance Calculations
    const logs = Object.values(student.attendance || {});
    const presentCount = logs.filter(l => l === 'present').length;
    const attendancePercentage = logs.length > 0 ? Math.round((presentCount / logs.length) * 100) : 100;
    
    // Lectures available
    const myLectures = store.lectures.filter(l => l.classGroup === student.classGroup);
    const myHomework = store.homework.filter(h => h.classGroup === student.classGroup);

    let html = `
      <div class="fade-in-slide space-y-6">
        <!-- Welcomer -->
        <div>
          <h1 class="text-3xl font-extrabold tracking-tight text-white">Student Locker Workspace</h1>
          <p class="text-sm text-slate-400">Welcome back, ${student.name}. Monitor your attendance rate and lock video lessons.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <!-- Circular Attendance Graph -->
          <div class="glass-panel rounded-2xl p-6 flex flex-col items-center justify-center">
            <h3 class="text-sm font-bold text-white uppercase tracking-wider mb-6 text-center">My Attendance Rate</h3>
            
            <div class="relative w-36 h-36">
              <svg class="circle-chart w-full h-full" viewBox="0 0 36 36">
                <!-- Circle Back -->
                <path class="text-slate-800" stroke-width="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                <!-- Circle Progress -->
                <path class="circle-chart-circle text-cyan-400" stroke-dasharray="${attendancePercentage}, 100" stroke-width="3" stroke-linecap="round" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
              </svg>
              <!-- Absolute Text Center -->
              <div class="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span class="text-3xl font-extrabold text-white">${attendancePercentage}%</span>
                <span class="text-3xs text-slate-500 uppercase tracking-widest mt-0.5">sessions</span>
              </div>
            </div>

            <div class="mt-6 flex justify-between w-full text-2xs text-slate-400 border-t border-slate-800/60 pt-4 px-2">
              <span>Sessions: ${presentCount} Present</span>
              <span>${logs.length - presentCount} Absent</span>
            </div>
          </div>

          <!-- Fee status card -->
          <div class="glass-panel rounded-2xl p-6 relative overflow-hidden flex flex-col justify-between">
            <div class="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl"></div>
            <div>
              <h3 class="text-sm font-bold text-white uppercase tracking-wider mb-4">My Account Fee Balance</h3>
              <div class="text-3xs text-slate-500 uppercase tracking-widest font-mono mb-2">Registration cohort</div>
              <span class="px-2.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-400 text-3xs font-semibold uppercase tracking-wider">${student.classGroup}</span>
            </div>
            
            <div class="mt-6">
              <div class="text-3xs text-slate-500 uppercase tracking-widest font-mono mb-1">Status</div>
              <div class="flex items-center space-x-2">
                <span class="px-3.5 py-1 rounded-full text-xs font-bold border ${student.feeStatus === 'Paid' ? 'bg-emerald-950/40 text-emerald-400 border-emerald-800/40' : 'bg-rose-950/40 text-rose-400 border-rose-800/40'}">
                  ${student.feeStatus}
                </span>
                <span class="text-2xs text-slate-400">${student.feeStatus === 'Paid' ? 'No dues outstanding.' : 'Please pay monthly fee.'}</span>
              </div>
            </div>
          </div>

          <!-- Quick Metrics summary -->
          <div class="glass-panel rounded-2xl p-6 flex flex-col justify-between">
            <h3 class="text-sm font-bold text-white uppercase tracking-wider mb-4">Cabinet Locker summary</h3>
            <div class="space-y-4">
              <div class="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800/50">
                <div class="flex items-center space-x-2.5">
                  <i data-lucide="youtube" class="w-4.5 h-4.5 text-cyan-400"></i>
                  <span class="text-xs font-semibold text-slate-200">Video Tutorials</span>
                </div>
                <span class="text-xs font-bold font-mono text-cyan-400">${myLectures.length}</span>
              </div>

              <div class="flex items-center justify-between p-3 rounded-xl bg-slate-900/60 border border-slate-800/50">
                <div class="flex items-center space-x-2.5">
                  <i data-lucide="file-text" class="w-4.5 h-4.5 text-cyan-400"></i>
                  <span class="text-xs font-semibold text-slate-200">Active Homework</span>
                </div>
                <span class="text-xs font-bold font-mono text-cyan-400">${myHomework.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
  },

  renderStudentTimetable(container) {
    const student = window.app.currentUser;
    const store = window.AcademyStore.state;
    // Filter timetables assigned to this class group
    const list = store.timetables.filter(tt => tt.classGroup === student.classGroup);

    let html = `
      <div class="fade-in-slide space-y-6">
        <div>
          <h1 class="text-3xl font-extrabold tracking-tight text-white">Class Timetable Schedule</h1>
          <p class="text-sm text-slate-400">View weekly schedules, timings, and instructors for ${student.classGroup}.</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${list.map(tt => `
            <div class="glass-panel rounded-2xl p-5 border border-slate-800/50 hover:border-cyan-500/20 transition-all duration-300">
              <div class="flex items-center justify-between mb-4">
                <div class="w-8.5 h-8.5 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20">
                  <i data-lucide="calendar" class="w-4.5 h-4.5"></i>
                </div>
                <span class="text-3xs font-mono text-slate-500">${tt.day}</span>
              </div>
              <h3 class="text-base font-bold text-white mb-1">${tt.subject}</h3>
              <p class="text-xs text-cyan-400 font-semibold mb-2">${tt.time}</p>
              <p class="text-2xs text-slate-400">Instructor: ${tt.teacherName}</p>
            </div>
          `).join('')}
          ${list.length === 0 ? `
            <div class="col-span-full text-center py-12 glass-panel rounded-2xl text-slate-500">No scheduled lectures assigned for your group yet.</div>
          ` : ''}
        </div>
      </div>
    `;
    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
  },

  renderStudentLectures(container) {
    const student = window.app.currentUser;
    const store = window.AcademyStore.state;
    
    // Filter videos matching student class group
    const list = store.lectures.filter(l => l.classGroup === student.classGroup);

    let html = `
      <div class="fade-in-slide space-y-6">
        <div>
          <h1 class="text-3xl font-extrabold tracking-tight text-white">Video Lecture Locker</h1>
          <p class="text-sm text-slate-400">Watch topic-wise digital recordings directly in-app. Securely play embedded tutorials with no redirects.</p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- Video List Side panel -->
          <div class="lg:col-span-1 glass-panel rounded-2xl p-5 h-fit max-h-[500px] overflow-y-auto space-y-3">
            <h3 class="text-sm font-bold text-white uppercase tracking-wider mb-4">Dynamic Playlists</h3>
            ${list.map((lec, idx) => `
              <button onclick="window.app.playLecture('${lec.youtubeId}', '${lec.topic}', '${lec.subject}')" 
                class="w-full p-3 text-left rounded-xl bg-slate-900/60 border border-slate-800/40 hover:border-cyan-500/20 transition-all flex items-start space-x-3 text-slate-300">
                <div class="w-12 h-8.5 bg-slate-800 rounded flex items-center justify-center flex-shrink-0 relative overflow-hidden">
                  <img src="https://img.youtube.com/vi/${lec.youtubeId}/hqdefault.jpg" alt="preview" class="w-full h-full object-cover" />
                  <div class="absolute inset-0 bg-black/45 flex items-center justify-center">
                    <i data-lucide="play" class="w-3.5 h-3.5 text-cyan-400"></i>
                  </div>
                </div>
                <div class="overflow-hidden">
                  <h4 class="text-xs font-bold text-white truncate">${lec.topic}</h4>
                  <p class="text-3xs text-cyan-400 font-medium uppercase tracking-wider mt-0.5">${lec.subject}</p>
                </div>
              </button>
            `).join('')}
            ${list.length === 0 ? `
              <div class="text-center py-12 text-slate-500">No integrated lecture videos loaded yet.</div>
            ` : ''}
          </div>

          <!-- Secure Locked Player Screen -->
          <div class="lg:col-span-2 glass-panel rounded-2xl p-6">
            <div id="secure-player-screen" class="space-y-4">
              ${list.length > 0 ? `
                <div class="video-container rounded-xl overflow-hidden border border-slate-800/80 shadow-2xl">
                  <iframe src="https://www.youtube.com/embed/${list[0].youtubeId}?rel=0&modestbranding=1" 
                    title="Embedded video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                </div>
                <div>
                  <h3 id="player-title" class="text-xl font-bold text-white">${list[0].topic}</h3>
                  <p id="player-subject" class="text-xs text-cyan-400 font-bold uppercase tracking-wider mt-1">${list[0].subject}</p>
                </div>
              ` : `
                <div class="w-full aspect-video bg-slate-900/60 rounded-xl border border-slate-800 flex flex-col items-center justify-center text-slate-500">
                  <i data-lucide="lock-keyhole" class="w-10 h-10 mb-2.5 text-slate-600"></i>
                  <span class="text-xs font-semibold">Select a video tutorial from playlist to activate locked embedded frame.</span>
                </div>
              `}
            </div>
          </div>
        </div>
      </div>
    `;
    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
  },

  renderStudentHomework(container) {
    const student = window.app.currentUser;
    const store = window.AcademyStore.state;
    // Filter homework assigned to student's class group
    const list = store.homework.filter(h => h.classGroup === student.classGroup);

    let html = `
      <div class="fade-in-slide space-y-6">
        <div>
          <h1 class="text-3xl font-extrabold tracking-tight text-white">Distributed Homework & Lecture Notes</h1>
          <p class="text-sm text-slate-400">Review homework files and assignment guidelines provided by instructors.</p>
        </div>

        <div class="space-y-4">
          ${list.map(hw => `
            <div class="glass-panel rounded-2xl p-5 border border-slate-800/50 hover:border-cyan-500/20 transition-all duration-300">
              <div class="flex items-center justify-between mb-3.5">
                <span class="px-2.5 py-0.5 rounded bg-slate-900 border border-slate-800 text-cyan-400 text-3xs font-extrabold uppercase tracking-wider">${hw.subject}</span>
                <span class="text-3xs text-slate-500 font-semibold flex items-center"><i data-lucide="calendar" class="w-3 h-3 mr-1"></i> Assigned: ${hw.date}</span>
              </div>
              <h3 class="text-base font-bold text-white mb-2.5">${hw.title}</h3>
              <p class="text-xs text-slate-350 leading-relaxed font-medium bg-slate-900/40 p-4 border border-slate-900 rounded-xl italic">
                "${hw.description}"
              </p>
            </div>
          `).join('')}
          ${list.length === 0 ? `
            <div class="text-center py-12 glass-panel rounded-2xl text-slate-500">Excellent! You have no pending homework notices.</div>
          ` : ''}
        </div>
      </div>
    `;
    container.innerHTML = html;
    if (window.lucide) window.lucide.createIcons();
  }
};

window.DashboardRenderer = DashboardRenderer;
