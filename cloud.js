// Elite Cloud Sync & Backup Engine (Simulated & Firebase compatibility)

class EliteCloudSync {
  constructor() {
    this.config = this.loadConfig();
    this.syncStatus = 'synced'; // 'synced', 'syncing', 'error', 'offline'
    this.lastSynced = localStorage.getItem("ELITE_ACADEMY_LAST_SYNC") || new Date().toLocaleString();
    this.backupHistory = this.loadBackupHistory();
    this.db = null;
    
    this.initFirebase();
  }

  loadConfig() {
    try {
      const saved = localStorage.getItem("ELITE_ACADEMY_CLOUD_CONFIG");
      if (saved) return JSON.parse(saved);
    } catch(e) {
      console.error(e);
    }
    return {
      enabled: false,
      apiKey: "",
      authDomain: "",
      projectId: "",
      appId: ""
    };
  }

  saveConfig(newConfig) {
    this.config = { ...this.config, ...newConfig };
    localStorage.setItem("ELITE_ACADEMY_CLOUD_CONFIG", JSON.stringify(this.config));
    this.initFirebase();
  }

  loadBackupHistory() {
    try {
      const saved = localStorage.getItem("ELITE_ACADEMY_BACKUP_HISTORY");
      if (saved) return JSON.parse(saved);
    } catch(e) {
      console.error(e);
    }
    // Pre-populate some historical backups
    return [
      { id: "bcp-983", timestamp: "2026-05-24 14:20:11", size: "23.4 KB", type: "Automatic" },
      { id: "bcp-741", timestamp: "2026-05-25 10:15:45", size: "24.8 KB", type: "Manual" }
    ];
  }

  saveBackupHistory() {
    localStorage.setItem("ELITE_ACADEMY_BACKUP_HISTORY", JSON.stringify(this.backupHistory));
  }

  initFirebase() {
    if (this.config.enabled && this.config.apiKey && this.config.projectId) {
      try {
        if (!firebase.apps.length) {
          firebase.initializeApp({
            apiKey: this.config.apiKey,
            authDomain: this.config.authDomain,
            projectId: this.config.projectId,
            appId: this.config.appId
          });
        }
        this.db = firebase.firestore();
        console.log("[Cloud] Firebase Firestore initialized successfully.");
      } catch (e) {
        console.error("[Cloud] Failed to initialize Firebase:", e);
        this.syncStatus = 'error';
      }
    } else {
      this.db = null;
    }
  }

  // Master Synchronizer
  async sync(localState) {
    this.syncStatus = 'syncing';
    this.triggerStatusUpdate();

    return new Promise((resolve) => {
      // Realistic simulation delay for gorgeous loaders
      setTimeout(async () => {
        const timestamp = new Date().toLocaleString();
        
        if (this.db) {
          // PHYSICAL CLOUD FIREBASE SYNC
          try {
            await this.db.collection("academy_state").doc("current_state").set({
              state: JSON.stringify(localState),
              updatedAt: firebase.firestore.FieldValue.serverTimestamp()
            });
            this.syncStatus = 'synced';
            this.lastSynced = timestamp;
            localStorage.setItem("ELITE_ACADEMY_LAST_SYNC", timestamp);
            
            this.addBackupLog(localState, "Real Firebase Sync");
            resolve({ success: true, mode: 'firebase', message: "Firebase Firestore synchronization complete." });
          } catch(e) {
            console.error("[Cloud] Firestore write failed:", e);
            this.syncStatus = 'error';
            resolve({ success: false, mode: 'firebase', message: e.message });
          }
        } else {
          // HIGH-FIDELITY SIMULATED CLOUD SYNC
          this.syncStatus = 'synced';
          this.lastSynced = timestamp;
          localStorage.setItem("ELITE_ACADEMY_LAST_SYNC", timestamp);
          
          this.addBackupLog(localState, "Simulated Cloud Cloud");
          resolve({ success: true, mode: 'simulation', message: "Simulated Cloud synchronization complete." });
        }
        
        this.triggerStatusUpdate();
      }, 2000);
    });
  }

  addBackupLog(state, type) {
    const sizeBytes = new Blob([JSON.stringify(state)]).size;
    const sizeFormatted = (sizeBytes / 1024).toFixed(2) + " KB";
    
    const newLog = {
      id: `bcp-${Math.floor(100 + Math.random() * 900)}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      size: sizeFormatted,
      type: type
    };
    
    this.backupHistory.unshift(newLog);
    if (this.backupHistory.length > 5) this.backupHistory.pop();
    this.saveBackupHistory();
  }

  triggerStatusUpdate() {
    // Notify app to re-render cloud widgets
    if (window.app && typeof window.app.renderDashboardLayout === 'function') {
      window.app.renderDashboardLayout();
    }
    
    // Specifically update landing page cloud sync status widget if active
    const widget = document.getElementById("cloud-status-sidebar");
    if (widget) {
      let icon = "cloud";
      let text = "Cloud Connected";
      let colorClass = "text-cyan-400";
      let animClass = "";

      if (this.syncStatus === 'syncing') {
        icon = "loader-2";
        text = "Syncing Cloud...";
        colorClass = "text-cyan-300";
        animClass = "animate-spin";
      } else if (this.syncStatus === 'error') {
        icon = "cloud-off";
        text = "Cloud Sync Error";
        colorClass = "text-rose-450";
      } else if (this.syncStatus === 'offline') {
        icon = "cloud-rain";
        text = "Local Offline Mode";
        colorClass = "text-slate-400";
      }

      widget.innerHTML = `
        <div class="flex items-center space-x-2.5 p-2 rounded-xl bg-slate-900/40 border border-slate-800/40">
          <div class="w-7 h-7 rounded-lg bg-slate-950 flex items-center justify-center border border-slate-850">
            <i data-lucide="${icon}" class="w-4 h-4 ${colorClass} ${animClass}"></i>
          </div>
          <div class="overflow-hidden">
            <h5 class="text-[10px] font-bold ${colorClass}">${text}</h5>
            <p class="text-[8px] text-slate-500 font-mono tracking-wider truncate">Last: ${this.lastSynced.split(',')[1] || this.lastSynced}</p>
          </div>
        </div>
      `;
      if (window.lucide) window.lucide.createIcons();
    }
  }
}

window.EliteCloudSync = new EliteCloudSync();
