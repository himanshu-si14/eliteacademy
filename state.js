const DEFAULT_STATE = {
  students: [
    {
      id: "std-001",
      name: "Aarav Sharma",
      parentName: "Vijay Sharma",
      mobile: "+91 98765 43210",
      classGroup: "Classes 11-12 + JEE/NEET",
      feeStatus: "Paid",
      password: "password123",
      attendance: {
        "2026-05-18": "present",
        "2026-05-19": "present",
        "2026-05-20": "absent",
        "2026-05-21": "present",
        "2026-05-22": "present",
        "2026-05-25": "present"
      }
    },
    {
      id: "std-002",
      name: "Diya Patel",
      parentName: "Rajesh Patel",
      mobile: "+91 91234 56789",
      classGroup: "Classes 9-10",
      feeStatus: "Pending",
      password: "password123",
      attendance: {
        "2026-05-18": "present",
        "2026-05-19": "present",
        "2026-05-20": "present",
        "2026-05-21": "present",
        "2026-05-22": "absent",
        "2026-05-25": "present"
      }
    },
    {
      id: "std-003",
      name: "Kabir Sen",
      parentName: "Amit Sen",
      mobile: "+91 93456 78901",
      classGroup: "Classes 11-12 + JEE/NEET",
      feeStatus: "Paid",
      password: "password123",
      attendance: {
        "2026-05-18": "absent",
        "2026-05-19": "present",
        "2026-05-20": "absent",
        "2026-05-21": "present",
        "2026-05-22": "present",
        "2026-05-25": "absent"
      }
    },
    {
      id: "std-004",
      name: "Maya Roy",
      parentName: "Sanjay Roy",
      mobile: "+91 99887 76655",
      classGroup: "Classes 6-8",
      feeStatus: "Paid",
      password: "password123",
      attendance: {
        "2026-05-18": "present",
        "2026-05-19": "present",
        "2026-05-20": "present",
        "2026-05-21": "present",
        "2026-05-22": "present",
        "2026-05-25": "present"
      }
    }
  ],
  teachers: [
    {
      id: "tch-001",
      name: "Mr. Rohan Verma",
      subject: "Mathematics",
      mobile: "+91 94444 33333",
      classes: ["Classes 9-10", "Classes 11-12 + JEE/NEET"],
      password: "password123"
    },
    {
      id: "tch-002",
      name: "Ms. Priya Das",
      subject: "Science & Physics",
      mobile: "+91 95555 44444",
      classes: ["Classes 6-8", "Classes 9-10", "Classes 11-12 + JEE/NEET"],
      password: "password123"
    },
    {
      id: "tch-003",
      name: "Dr. Anil Mehta",
      subject: "Chemistry",
      mobile: "+91 96666 55555",
      classes: ["Classes 11-12 + JEE/NEET"],
      password: "password123"
    }
  ],
  timetables: [
    {
      id: "tt-001",
      classGroup: "Classes 11-12 + JEE/NEET",
      day: "Monday",
      time: "04:00 PM - 05:30 PM",
      subject: "Mathematics",
      teacherName: "Mr. Rohan Verma"
    },
    {
      id: "tt-002",
      classGroup: "Classes 11-12 + JEE/NEET",
      day: "Monday",
      time: "05:45 PM - 07:15 PM",
      subject: "Physics",
      teacherName: "Ms. Priya Das"
    },
    {
      id: "tt-003",
      classGroup: "Classes 9-10",
      day: "Monday",
      time: "04:30 PM - 05:30 PM",
      subject: "Science",
      teacherName: "Ms. Priya Das"
    },
    {
      id: "tt-004",
      classGroup: "Classes 11-12 + JEE/NEET",
      day: "Tuesday",
      time: "04:00 PM - 05:30 PM",
      subject: "Chemistry",
      teacherName: "Dr. Anil Mehta"
    },
    {
      id: "tt-005",
      classGroup: "Classes 6-8",
      day: "Tuesday",
      time: "04:00 PM - 05:00 PM",
      subject: "Maths & SST",
      teacherName: "Mr. Rohan Verma"
    }
  ],
  lectures: [
    {
      id: "lec-001",
      topic: "Trigonometry Basics & Identities",
      subject: "Mathematics",
      classGroup: "Classes 11-12 + JEE/NEET",
      youtubeUrl: "https://www.youtube.com/watch?v=F21S9Wpi0y8",
      youtubeId: "F21S9Wpi0y8"
    },
    {
      id: "lec-002",
      topic: "Laws of Motion & Newton's Principles",
      subject: "Physics",
      classGroup: "Classes 9-10",
      youtubeUrl: "https://www.youtube.com/watch?v=kKKM8Y-u7ds",
      youtubeId: "kKKM8Y-u7ds"
    },
    {
      id: "lec-003",
      topic: "Periodic Classification of Elements",
      subject: "Chemistry",
      classGroup: "Classes 11-12 + JEE/NEET",
      youtubeUrl: "https://www.youtube.com/watch?v=fP88yS61v_8",
      youtubeId: "fP88yS61v_8"
    }
  ],
  homework: [
    {
      id: "hw-001",
      title: "Trigonometry Exercise 3.1 & 3.2",
      subject: "Mathematics",
      classGroup: "Classes 11-12 + JEE/NEET",
      description: "Solve all problems from Exercise 3.1. Submit solutions in PDF on or before Thursday.",
      date: "2026-05-25"
    },
    {
      id: "hw-002",
      title: "Newtonian Physics Problems",
      subject: "Physics",
      classGroup: "Classes 9-10",
      description: "Complete chapter review questions 1 to 10 in your notebooks.",
      date: "2026-05-24"
    }
  ],
  enquiries: [
    {
      id: "enq-001",
      name: "Rohit Kumar",
      parentName: "Meghna Kumar",
      mobile: "+91 97777 66666",
      classGroup: "Classes 11-12 + JEE/NEET",
      message: "Looking to enroll my son in the upcoming JEE crash course. Please share batch timings.",
      date: "2026-05-24",
      status: "unread"
    },
    {
      id: "enq-002",
      name: "Sneha Sen",
      parentName: "Arun Sen",
      mobile: "+91 98888 77777",
      classGroup: "Classes 9-10",
      message: "Please let us know if evening batches are available for Class 10 Science & Maths.",
      date: "2026-05-25",
      status: "unread"
    }
  ],
  notifications: [
    {
      id: "nt-001",
      message: "Welcome to Elite Academy Portal! Access your schedules and attendance sheets.",
      date: "2026-05-25T10:00:00Z"
    }
  ]
};

class AcademyStore {
  constructor() {
    this.storageKey = "ELITE_ACADEMY_STATE_V1";
    this.state = this.loadState();
  }

  loadState() {
    try {
      const serialized = localStorage.getItem(this.storageKey);
      if (serialized) {
        return JSON.parse(serialized);
      }
    } catch (e) {
      console.error("Failed to load local storage state", e);
    }
    this.saveState(DEFAULT_STATE);
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  saveState(stateToSave = this.state) {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(stateToSave));
      
      // Auto-Sync to Cloud in background
      if (window.EliteCloudSync) {
        window.EliteCloudSync.sync(stateToSave).then(res => {
          console.log("[Cloud AutoSync]", res.message);
        });
      }
    } catch (e) {
      console.error("Failed to save state to localStorage", e);
    }
  }

  // --- CRUD STUDENTS ---
  addStudent(studentData) {
    const newStudent = {
      id: studentData.id || `std-${Math.floor(100 + Math.random() * 900)}`,
      name: studentData.name,
      parentName: studentData.parentName,
      mobile: studentData.mobile,
      classGroup: studentData.classGroup,
      feeStatus: studentData.feeStatus || "Pending",
      password: studentData.password || "password123",
      attendance: studentData.attendance || {}
    };
    this.state.students.push(newStudent);
    this.saveState();
    this.addNotification(`New student ${newStudent.name} registered successfully.`);
    return newStudent;
  }

  updateStudent(id, updatedData) {
    const index = this.state.students.findIndex(s => s.id === id);
    if (index !== -1) {
      this.state.students[index] = { ...this.state.students[index], ...updatedData };
      this.saveState();
      return true;
    }
    return false;
  }

  deleteStudent(id) {
    this.state.students = this.state.students.filter(s => s.id !== id);
    this.saveState();
    return true;
  }

  // --- CRUD TEACHERS ---
  addTeacher(teacherData) {
    const newTeacher = {
      id: `tch-${Math.floor(100 + Math.random() * 900)}`,
      name: teacherData.name,
      subject: teacherData.subject,
      mobile: teacherData.mobile,
      classes: teacherData.classes || [],
      password: teacherData.password || "password123"
    };
    this.state.teachers.push(newTeacher);
    this.saveState();
    this.addNotification(`New instructor ${newTeacher.name} welcomed to the Academy.`);
    return newTeacher;
  }

  updateTeacher(id, updatedData) {
    const index = this.state.teachers.findIndex(t => t.id === id);
    if (index !== -1) {
      this.state.teachers[index] = { ...this.state.teachers[index], ...updatedData };
      this.saveState();
      return true;
    }
    return false;
  }

  deleteTeacher(id) {
    this.state.teachers = this.state.teachers.filter(t => t.id !== id);
    this.saveState();
    return true;
  }

  // --- ENQUIRIES ---
  submitEnquiry(enquiryData) {
    const newEnquiry = {
      id: `enq-${Math.floor(100 + Math.random() * 900)}`,
      name: enquiryData.name,
      parentName: enquiryData.parentName,
      mobile: enquiryData.mobile,
      classGroup: enquiryData.classGroup,
      message: enquiryData.message,
      date: new Date().toISOString().split('T')[0],
      status: "unread"
    };
    this.state.enquiries.unshift(newEnquiry);
    this.saveState();
    this.addNotification(`New admission enquiry received from ${newEnquiry.name}.`);
    return newEnquiry;
  }

  markEnquiryRead(id) {
    const enq = this.state.enquiries.find(e => e.id === id);
    if (enq) {
      enq.status = "read";
      this.saveState();
    }
  }

  deleteEnquiry(id) {
    this.state.enquiries = this.state.enquiries.filter(e => e.id !== id);
    this.saveState();
  }

  // --- ATTENDANCE SYSTEM ---
  markAttendance(date, attendanceMap) {
    // attendanceMap = { "std-001": "present", "std-002": "absent" }
    for (const [studentId, status] of Object.entries(attendanceMap)) {
      const student = this.state.students.find(s => s.id === studentId);
      if (student) {
        student.attendance[date] = status;
      }
    }
    this.saveState();
    this.addNotification(`Attendance successfully finalized for ${date}.`);
  }

  // Send simulated SMS/WhatsApp reporting
  sendParentAttendanceReport(studentId, date) {
    const student = this.state.students.find(s => s.id === studentId);
    if (student) {
      const status = student.attendance[date] || "Not Marked";
      const message = `Elite Academy Notification:\nDear Parent, your ward ${student.name} was marked ${status.toUpperCase()} today (${date}). Thank you!`;
      
      console.log(`[SMS/WhatsApp Triggered Gateway] TO: ${student.mobile}\nTEXT: "${message}"`);
      this.addNotification(`SMS report pushed successfully to parent of ${student.name}.`);
      return { success: true, message: `Report dispatched to ${student.mobile}` };
    }
    return { success: false, message: "Student not found" };
  }

  // --- SCHEDULE / TIMETABLE BUILDER ---
  addTimetable(item) {
    const newSchedule = {
      id: `tt-${Math.floor(100 + Math.random() * 900)}`,
      classGroup: item.classGroup,
      day: item.day,
      time: item.time,
      subject: item.subject,
      teacherName: item.teacherName
    };
    this.state.timetables.push(newSchedule);
    this.saveState();
    return newSchedule;
  }

  deleteTimetable(id) {
    this.state.timetables = this.state.timetables.filter(t => t.id !== id);
    this.saveState();
  }

  // --- YOUTUBE INTEGRATION ---
  addLecture(item) {
    let ytId = "";
    try {
      const url = new URL(item.youtubeUrl);
      if (url.hostname === "youtu.be") {
        ytId = url.pathname.slice(1);
      } else if (url.searchParams.has("v")) {
        ytId = url.searchParams.get("v");
      } else {
        // Fallback for embed or other formats
        const paths = url.pathname.split('/');
        ytId = paths[paths.length - 1];
      }
    } catch(e) {
      ytId = item.youtubeUrl; // Assume user entered direct ID
    }

    const newLec = {
      id: `lec-${Math.floor(100 + Math.random() * 900)}`,
      topic: item.topic,
      subject: item.subject,
      classGroup: item.classGroup,
      youtubeUrl: item.youtubeUrl,
      youtubeId: ytId
    };

    this.state.lectures.unshift(newLec);
    this.saveState();
    this.addNotification(`New YouTube lecture added: "${newLec.topic}"`);
    return newLec;
  }

  deleteLecture(id) {
    this.state.lectures = this.state.lectures.filter(l => l.id !== id);
    this.saveState();
  }

  // --- NOTES / HOMEWORK ---
  addHomework(item) {
    const newHw = {
      id: `hw-${Math.floor(100 + Math.random() * 900)}`,
      title: item.title,
      subject: item.subject,
      classGroup: item.classGroup,
      description: item.description,
      date: new Date().toISOString().split('T')[0]
    };
    this.state.homework.unshift(newHw);
    this.saveState();
    this.addNotification(`Homework assigned for ${newHw.classGroup}: "${newHw.title}"`);
    return newHw;
  }

  deleteHomework(id) {
    this.state.homework = this.state.homework.filter(h => h.id !== id);
    this.saveState();
  }

  // --- NOTIFICATIONS SYSTEM ---
  addNotification(message) {
    const newNotif = {
      id: `nt-${Math.floor(100 + Math.random() * 900)}`,
      message: message,
      date: new Date().toISOString()
    };
    this.state.notifications.unshift(newNotif);
    if (this.state.notifications.length > 30) {
      this.state.notifications.pop();
    }
    this.saveState();
  }

  clearNotifications() {
    this.state.notifications = [];
    this.saveState();
  }
}

// Global initialization
window.AcademyStore = new AcademyStore();
