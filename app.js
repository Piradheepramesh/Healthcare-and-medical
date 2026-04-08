/* ======================================================
   SMART PATIENT MONITORING SYSTEM — Application Logic
   ====================================================== */

// ==================== DATA ====================
const MEDICATIONS = [
    { time: '7:00 AM', name: 'Metformin', dose: '500mg — Oral', status: 'taken' },
    { time: '7:00 AM', name: 'Lisinopril', dose: '10mg — Oral', status: 'taken' },
    { time: '8:30 AM', name: 'Atorvastatin', dose: '20mg — Oral', status: 'taken' },
    { time: '1:00 PM', name: 'Metformin', dose: '500mg — Oral', status: 'missed' },
    { time: '6:00 PM', name: 'Amlodipine', dose: '5mg — Oral', status: 'upcoming' },
    { time: '9:00 PM', name: 'Insulin Glargine', dose: '20 units — Injection', status: 'upcoming' },
];

const MEDICATIONS_FULL = {
    morning: [
        { time: '7:00 AM', name: 'Metformin', dose: '500mg — Oral (Before breakfast)', status: 'taken' },
        { time: '7:00 AM', name: 'Lisinopril', dose: '10mg — Oral (With water)', status: 'taken' },
        { time: '8:30 AM', name: 'Atorvastatin', dose: '20mg — Oral (After breakfast)', status: 'taken' },
    ],
    afternoon: [
        { time: '1:00 PM', name: 'Metformin', dose: '500mg — Oral (After lunch)', status: 'missed' },
        { time: '2:30 PM', name: 'Vitamin D3', dose: '2000 IU — Oral', status: 'missed' },
    ],
    evening: [
        { time: '6:00 PM', name: 'Amlodipine', dose: '5mg — Oral (Before dinner)', status: 'upcoming' },
        { time: '7:00 PM', name: 'Metformin', dose: '500mg — Oral (After dinner)', status: 'upcoming' },
        { time: '9:00 PM', name: 'Insulin Glargine', dose: '20 units — Injection', status: 'upcoming' },
        { time: '9:30 PM', name: 'Melatonin', dose: '3mg — Oral (Before bed)', status: 'upcoming' },
    ],
};

const ALERTS = [
    {
        type: 'critical',
        icon: '🚨',
        title: 'Missed Medication: Metformin 1:00 PM',
        desc: 'You missed your afternoon dose of Metformin. Please take it as soon as possible.',
        time: '2 hours ago',
    },
    {
        type: 'warning',
        icon: '⚠️',
        title: 'Appointment Tomorrow at 10:00 AM',
        desc: 'Cardiology follow-up with Dr. Sharma at Apollo Clinic.',
        time: '12 hours from now',
    },
    {
        type: 'info',
        icon: '🤖',
        title: 'AI Recommendation',
        desc: 'Your sleep quality improved 18% this week. Keep maintaining your current bedtime routine.',
        time: 'Just now',
    },
];

const APPOINTMENTS = [
    {
        day: '09', month: 'APR', label: 'Cardiology Follow-Up', time: 'Tomorrow — 10:00 AM',
        doctor: 'Dr. Priya Sharma', spec: 'Cardiologist', color: 'linear-gradient(135deg,#3B82F6,#06B6D4)',
        initials: 'PS', status: 'upcoming',
    },
    {
        day: '15', month: 'APR', label: 'Lab Work — HbA1c', time: 'April 15 — 8:30 AM',
        doctor: 'PathLab Diagnostics', spec: 'Blood Test', color: 'linear-gradient(135deg,#8B5CF6,#EC4899)',
        initials: 'PD', status: 'upcoming',
    },
    {
        day: '22', month: 'APR', label: 'Endocrinology Visit', time: 'April 22 — 2:00 PM',
        doctor: 'Dr. Arjun Nair', spec: 'Endocrinologist', color: 'linear-gradient(135deg,#10B981,#34D399)',
        initials: 'AN', status: 'upcoming',
    },
    {
        day: '01', month: 'APR', label: 'General Checkup', time: 'April 1 — 11:00 AM',
        doctor: 'Dr. Meera Kapoor', spec: 'General Physician', color: 'linear-gradient(135deg,#F59E0B,#F97316)',
        initials: 'MK', status: 'completed',
    },
    {
        day: '25', month: 'MAR', label: 'Eye Examination', time: 'March 25 — 3:30 PM',
        doctor: 'Dr. Sunil Verma', spec: 'Ophthalmologist', color: 'linear-gradient(135deg,#6366F1,#8B5CF6)',
        initials: 'SV', status: 'completed',
    },
    {
        day: '18', month: 'MAR', label: 'Dental Cleaning', time: 'March 18 — 9:00 AM',
        doctor: 'Dr. Ritu Jain', spec: 'Dentist', color: 'linear-gradient(135deg,#EC4899,#F43F5E)',
        initials: 'RJ', status: 'cancelled',
    },
];

const AI_INSIGHTS = [
    {
        priority: 'high',
        icon: '🚨',
        tag: 'Critical Alert',
        title: 'Afternoon Medication Adherence Dropping',
        desc: 'Your afternoon medication compliance has decreased by 23% over the past two weeks. Missing Metformin doses can affect blood sugar control. Consider setting additional reminders or adjusting your schedule.',
        action: 'Set Reminder',
    },
    {
        priority: 'medium',
        icon: '💊',
        tag: 'Recommendation',
        title: 'Potential Drug Interaction Warning',
        desc: 'Based on your current medication profile, combining Atorvastatin with grapefruit juice may reduce drug effectiveness. We recommend avoiding grapefruit products.',
        action: 'Learn More',
    },
    {
        priority: 'low',
        icon: '🏃',
        tag: 'Positive Trend',
        title: 'Physical Activity Improved Significantly',
        desc: 'Your daily step count has increased by 34% this month, averaging 7,800 steps/day. This correlates with a 12% improvement in your blood pressure readings.',
        action: 'View Trends',
    },
    {
        priority: 'info',
        icon: '😴',
        tag: 'AI Insight',
        title: 'Sleep Pattern Optimization Detected',
        desc: 'Your consistent bedtime of 10:30 PM has improved deep sleep duration by 18%. AI recommends maintaining this routine and reducing screen time 30 minutes before bed.',
        action: 'See Analysis',
    },
    {
        priority: 'medium',
        icon: '🍎',
        tag: 'Lifestyle Tip',
        title: 'Dietary Adjustment Suggestion',
        desc: 'Based on your glucose monitoring data, consuming meals at regular intervals (every 4-5 hours) may help stabilize blood sugar levels. Your current irregular lunch timing is correlated with afternoon glucose spikes.',
        action: 'View Diet Plan',
    },
];

const LIFESTYLE_DATA = {
    sleep: { value: 7.2, unit: 'hrs', goal: 8, color: '#8B5CF6', details: [
        { label: 'Deep Sleep', value: '1.8 hrs' },
        { label: 'Light Sleep', value: '3.4 hrs' },
        { label: 'REM Sleep', value: '2.0 hrs' },
        { label: 'Bedtime', value: '10:32 PM' },
    ]},
    steps: { value: 7842, unit: 'steps', goal: 10000, color: '#10B981', details: [
        { label: 'Distance', value: '5.2 km' },
        { label: 'Calories', value: '342 kcal' },
        { label: 'Active Time', value: '68 min' },
        { label: 'Floors', value: '12' },
    ]},
    diet: { value: 1850, unit: 'kcal', goal: 2000, color: '#F59E0B', details: [
        { label: 'Protein', value: '82g' },
        { label: 'Carbs', value: '210g' },
        { label: 'Fat', value: '65g' },
        { label: 'Water', value: '2.1L' },
    ]},
};

// ==================== DOM READY ====================
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initScrollAnimations();
    initCountUpAnimation();
    populateDashboardData();
    drawCharts();
    initSidebarNav();
    initMobileSidebar();
});

// ==================== NAVIGATION ====================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('mobile-toggle');
    const navLinks = document.getElementById('nav-links');
    const navActions = document.querySelector('.nav-actions');

    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 20);
    });

    toggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        if (navActions) navActions.classList.toggle('open');
    });

    // Close mobile menu on link click
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            if (navActions) navActions.classList.remove('open');
        });
    });
}

// ==================== PAGE SWITCHING ====================
function showDashboard(e) {
    if (e) e.preventDefault();
    document.getElementById('landing-page').style.display = 'none';
    document.getElementById('dashboard-page').style.display = 'flex';
    document.getElementById('navbar').style.display = 'none';
    window.scrollTo(0, 0);

    // Redraw charts on show
    setTimeout(() => drawCharts(), 100);
}

function showLanding(e) {
    if (e) e.preventDefault();
    document.getElementById('landing-page').style.display = '';
    document.getElementById('dashboard-page').style.display = 'none';
    document.getElementById('navbar').style.display = '';
    window.scrollTo(0, 0);
}

// ==================== SCROLL ANIMATIONS ====================
function initScrollAnimations() {
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        },
        { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));
}

// ==================== COUNT UP ANIMATION ====================
function initCountUpAnimation() {
    const counters = document.querySelectorAll('.stat-number[data-count]');
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const target = parseInt(entry.target.dataset.count);
                    animateCount(entry.target, target);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );
    counters.forEach(c => observer.observe(c));
}

function animateCount(el, target) {
    let current = 0;
    const inc = target / 60;
    const timer = setInterval(() => {
        current += inc;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        el.textContent = Math.floor(current);
    }, 25);
}

// ==================== POPULATE DASHBOARD DATA ====================
function populateDashboardData() {
    // Medication List (Overview)
    const medList = document.getElementById('medication-list');
    if (medList) {
        medList.innerHTML = MEDICATIONS.map(m => `
            <div class="med-item">
                <span class="med-time">${m.time}</span>
                <div class="med-info">
                    <div class="med-name">${m.name}</div>
                    <div class="med-dose">${m.dose}</div>
                </div>
                <span class="med-status ${m.status}">${capitalize(m.status)}</span>
            </div>
        `).join('');
    }

    // Alerts List
    const alertsList = document.getElementById('alerts-list');
    if (alertsList) {
        alertsList.innerHTML = ALERTS.map(a => `
            <div class="alert-item ${a.type}">
                <span class="alert-icon">${a.icon}</span>
                <div class="alert-content">
                    <div class="alert-title">${a.title}</div>
                    <div class="alert-desc">${a.desc}</div>
                    <div class="alert-time">${a.time}</div>
                </div>
            </div>
        `).join('');
    }

    // Medication Timeline
    const timeline = document.getElementById('medication-timeline');
    if (timeline) {
        timeline.innerHTML = Object.entries(MEDICATIONS_FULL).map(([period, meds]) => `
            <div class="timeline-period">
                <div class="timeline-period-header">${capitalize(period)} <span></span></div>
                <div class="timeline-items">
                    ${meds.map(m => `
                        <div class="timeline-item">
                            <div class="timeline-item-icon ${m.status}">
                                ${m.status === 'taken' ? '✅' : m.status === 'missed' ? '❌' : '🕐'}
                            </div>
                            <div class="timeline-item-info">
                                <div class="timeline-item-name">${m.name} — ${m.time}</div>
                                <div class="timeline-item-detail">${m.dose}</div>
                            </div>
                            <span class="med-status ${m.status}">${capitalize(m.status)}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `).join('');
    }

    // Appointments Grid
    const apptGrid = document.getElementById('appointments-grid');
    if (apptGrid) {
        apptGrid.innerHTML = APPOINTMENTS.map(a => `
            <div class="appointment-card ${a.status}">
                <div class="appointment-date">
                    <div class="appointment-date-icon">
                        <span class="appointment-date-day">${a.day}</span>
                        <span class="appointment-date-month">${a.month}</span>
                    </div>
                    <div class="appointment-date-info">
                        <div class="appointment-date-label">${a.label}</div>
                        <div class="appointment-date-time">${a.time}</div>
                    </div>
                </div>
                <div class="appointment-doctor">
                    <div class="appointment-doctor-avatar" style="background:${a.color}">${a.initials}</div>
                    <div>
                        <div class="appointment-doctor-name">${a.doctor}</div>
                        <div class="appointment-doctor-spec">${a.spec}</div>
                    </div>
                </div>
                <span class="appointment-status ${a.status}">${capitalize(a.status)}</span>
            </div>
        `).join('');
    }

    // Lifestyle Cards
    const lifestyleCards = document.getElementById('lifestyle-cards');
    if (lifestyleCards) {
        const icons = { sleep: '😴', steps: '🏃', diet: '🍎' };
        const titles = { sleep: 'Sleep Quality', steps: 'Daily Steps', diet: 'Nutrition' };
        const subtitles = { sleep: 'Last night', steps: 'Today', diet: 'Today' };

        lifestyleCards.innerHTML = Object.entries(LIFESTYLE_DATA).map(([key, data]) => {
            const pct = Math.min((data.value / data.goal) * 100, 100);
            const circumference = 2 * Math.PI * 48;
            const offset = circumference - (pct / 100) * circumference;

            return `
                <div class="lifestyle-card">
                    <div class="lifestyle-card-header">
                        <div class="lifestyle-card-icon" style="background:${data.color}15">
                            ${icons[key]}
                        </div>
                        <div>
                            <div class="lifestyle-card-title">${titles[key]}</div>
                            <div class="lifestyle-card-subtitle">${subtitles[key]}</div>
                        </div>
                    </div>
                    <div class="lifestyle-ring">
                        <svg viewBox="0 0 120 120">
                            <circle class="ring-bg" cx="60" cy="60" r="48"/>
                            <circle class="ring-fill" cx="60" cy="60" r="48"
                                stroke="${data.color}"
                                stroke-dasharray="${circumference}"
                                stroke-dashoffset="${offset}"/>
                        </svg>
                        <div class="lifestyle-ring-value">
                            <span class="lifestyle-ring-number">${typeof data.value === 'number' && data.value > 999 ? (data.value/1000).toFixed(1) + 'K' : data.value}</span>
                            <span class="lifestyle-ring-label">${data.unit}</span>
                        </div>
                    </div>
                    <div class="lifestyle-detail-list">
                        ${data.details.map(d => `
                            <div class="lifestyle-detail-item">
                                <span>${d.label}</span>
                                <span>${d.value}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }).join('');
    }

    // AI Insights
    const insightsGrid = document.getElementById('ai-insights-grid');
    if (insightsGrid) {
        insightsGrid.innerHTML = AI_INSIGHTS.map(ins => `
            <div class="ai-insight-card ${ins.priority}">
                <div class="ai-insight-icon">${ins.icon}</div>
                <div class="ai-insight-content">
                    <span class="ai-insight-tag">${ins.tag}</span>
                    <div class="ai-insight-title">${ins.title}</div>
                    <div class="ai-insight-desc">${ins.desc}</div>
                    <a href="#" class="ai-insight-action">${ins.action} →</a>
                </div>
            </div>
        `).join('');
    }
}

// ==================== SIDEBAR NAVIGATION ====================
function initSidebarNav() {
    document.querySelectorAll('.sidebar-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const tab = link.dataset.tab;

            document.querySelectorAll('.sidebar-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
            const panel = document.getElementById(`tab-${tab}`);
            if (panel) panel.classList.add('active');

            // Update topbar text
            const titles = {
                overview: 'Good morning, Ananya 👋',
                medications: 'Medication Schedule 💊',
                appointments: 'Appointments 📅',
                lifestyle: 'Lifestyle Tracking 🏃',
                'ai-insights': 'AI Insights 🤖',
            };
            const subtitles = {
                overview: 'Here\'s your health summary for today',
                medications: 'Track and manage your daily medications',
                appointments: 'View upcoming and past appointments',
                lifestyle: 'Monitor sleep, activity, and nutrition',
                'ai-insights': 'Personalized health recommendations',
            };

            document.getElementById('topbar-title').textContent = titles[tab] || titles.overview;
            document.getElementById('topbar-subtitle').textContent = subtitles[tab] || subtitles.overview;

            // Close mobile sidebar
            document.getElementById('sidebar').classList.remove('open');
            const overlay = document.querySelector('.sidebar-overlay');
            if (overlay) overlay.classList.remove('active');

            // Redraw charts when switching tabs
            setTimeout(() => drawCharts(), 100);
        });
    });
}

// ==================== MOBILE SIDEBAR ====================
function initMobileSidebar() {
    const toggleBtn = document.getElementById('sidebar-toggle-btn');
    const sidebar = document.getElementById('sidebar');

    // Create overlay
    const overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    document.body.appendChild(overlay);

    toggleBtn.addEventListener('click', () => {
        sidebar.classList.toggle('open');
        overlay.classList.toggle('active');
    });

    overlay.addEventListener('click', () => {
        sidebar.classList.remove('open');
        overlay.classList.remove('active');
    });
}

// ==================== CANVAS CHARTS ====================
function drawCharts() {
    drawAdherenceChart();
    drawLifestyleScoreChart();
    drawMonthlyAdherenceChart();
    drawActivityChart();
}

function drawAdherenceChart() {
    const canvas = document.getElementById('adherenceChart');
    if (!canvas || !canvas.offsetParent) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = 250 * dpr;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = '250px';
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = 250;
    const padding = { top: 20, right: 20, bottom: 40, left: 45 };
    const chartW = w - padding.left - padding.right;
    const chartH = h - padding.top - padding.bottom;

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const taken = [95, 88, 92, 100, 85, 90, 92];
    const missed = [5, 12, 8, 0, 15, 10, 8];

    ctx.clearRect(0, 0, w, h);

    // Grid lines
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= 5; i++) {
        const y = padding.top + (chartH / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(w - padding.right, y);
        ctx.stroke();

        ctx.fillStyle = '#94A3B8';
        ctx.font = '11px Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText((100 - i * 20) + '%', padding.left - 8, y + 4);
    }

    const barWidth = chartW / days.length * 0.35;
    const gap = chartW / days.length;

    days.forEach((day, i) => {
        const x = padding.left + gap * i + gap / 2;

        // Taken bar
        const takenH = (taken[i] / 100) * chartH;
        const grad1 = ctx.createLinearGradient(0, h - padding.bottom - takenH, 0, h - padding.bottom);
        grad1.addColorStop(0, '#3B82F6');
        grad1.addColorStop(1, '#06B6D4');
        roundedRect(ctx, x - barWidth - 2, h - padding.bottom - takenH, barWidth, takenH, 4);
        ctx.fillStyle = grad1;
        ctx.fill();

        // Missed bar
        const missedH = (missed[i] / 100) * chartH;
        const grad2 = ctx.createLinearGradient(0, h - padding.bottom - missedH, 0, h - padding.bottom);
        grad2.addColorStop(0, '#EF4444');
        grad2.addColorStop(1, '#FCA5A5');
        roundedRect(ctx, x + 2, h - padding.bottom - missedH, barWidth, missedH, 4);
        ctx.fillStyle = grad2;
        ctx.fill();

        // Day label
        ctx.fillStyle = '#64748B';
        ctx.font = '12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(day, x, h - padding.bottom + 20);
    });
}

function drawLifestyleScoreChart() {
    const canvas = document.getElementById('lifestyleChart');
    if (!canvas || !canvas.offsetParent) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = 250 * dpr;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = '250px';
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = 250;
    const padding = { top: 20, right: 20, bottom: 40, left: 45 };
    const chartW = w - padding.left - padding.right;
    const chartH = h - padding.top - padding.bottom;

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const scores = [72, 78, 65, 82, 88, 75, 85];

    ctx.clearRect(0, 0, w, h);

    // Grid
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= 5; i++) {
        const y = padding.top + (chartH / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(w - padding.right, y);
        ctx.stroke();

        ctx.fillStyle = '#94A3B8';
        ctx.font = '11px Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText((100 - i * 20), padding.left - 8, y + 4);
    }

    // Area fill
    const points = scores.map((s, i) => ({
        x: padding.left + (chartW / (days.length - 1)) * i,
        y: padding.top + chartH - (s / 100) * chartH,
    }));

    // Smooth curve
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
        const cp1x = (points[i - 1].x + points[i].x) / 2;
        const cp1y = points[i - 1].y;
        const cp2x = (points[i - 1].x + points[i].x) / 2;
        const cp2y = points[i].y;
        ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, points[i].x, points[i].y);
    }

    // Area gradient
    const areaGrad = ctx.createLinearGradient(0, padding.top, 0, h - padding.bottom);
    areaGrad.addColorStop(0, 'rgba(16,185,129,0.2)');
    areaGrad.addColorStop(1, 'rgba(16,185,129,0)');

    ctx.lineTo(points[points.length - 1].x, h - padding.bottom);
    ctx.lineTo(points[0].x, h - padding.bottom);
    ctx.closePath();
    ctx.fillStyle = areaGrad;
    ctx.fill();

    // Line
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
        const cp1x = (points[i - 1].x + points[i].x) / 2;
        const cp1y = points[i - 1].y;
        const cp2x = (points[i - 1].x + points[i].x) / 2;
        const cp2y = points[i].y;
        ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, points[i].x, points[i].y);
    }
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Dots
    points.forEach((p, i) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 2.5;
        ctx.stroke();
    });

    // Labels
    days.forEach((day, i) => {
        ctx.fillStyle = '#64748B';
        ctx.font = '12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(day, points[i].x, h - padding.bottom + 20);
    });
}

function drawMonthlyAdherenceChart() {
    const canvas = document.getElementById('monthlyAdherenceChart');
    if (!canvas || !canvas.offsetParent) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = 280 * dpr;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = '280px';
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = 280;
    const padding = { top: 20, right: 20, bottom: 40, left: 45 };
    const chartW = w - padding.left - padding.right;
    const chartH = h - padding.top - padding.bottom;

    const labels = Array.from({ length: 30 }, (_, i) => i + 1);
    const data = [88,92,95,90,85,78,92,95,88,100,92,85,90,88,95,90,82,88,95,100,92,88,85,90,95,88,92,95,90,92];

    ctx.clearRect(0, 0, w, h);

    // Grid
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= 5; i++) {
        const y = padding.top + (chartH / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(w - padding.right, y);
        ctx.stroke();

        ctx.fillStyle = '#94A3B8';
        ctx.font = '11px Inter, sans-serif';
        ctx.textAlign = 'right';
        ctx.fillText((100 - i * 20) + '%', padding.left - 8, y + 4);
    }

    const points = data.map((val, i) => ({
        x: padding.left + (chartW / (data.length - 1)) * i,
        y: padding.top + chartH - ((val - 60) / 40) * chartH,
    }));

    // Area
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
        const cp1x = (points[i - 1].x + points[i].x) / 2;
        ctx.bezierCurveTo(cp1x, points[i - 1].y, cp1x, points[i].y, points[i].x, points[i].y);
    }
    ctx.lineTo(points[points.length - 1].x, h - padding.bottom);
    ctx.lineTo(points[0].x, h - padding.bottom);
    ctx.closePath();
    const areaGrad = ctx.createLinearGradient(0, padding.top, 0, h - padding.bottom);
    areaGrad.addColorStop(0, 'rgba(59,130,246,0.15)');
    areaGrad.addColorStop(1, 'rgba(59,130,246,0)');
    ctx.fillStyle = areaGrad;
    ctx.fill();

    // Line
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
        const cp1x = (points[i - 1].x + points[i].x) / 2;
        ctx.bezierCurveTo(cp1x, points[i - 1].y, cp1x, points[i].y, points[i].x, points[i].y);
    }
    const lineGrad = ctx.createLinearGradient(0, 0, w, 0);
    lineGrad.addColorStop(0, '#3B82F6');
    lineGrad.addColorStop(1, '#06B6D4');
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Day labels (every 5th)
    labels.forEach((label, i) => {
        if (label % 5 === 0 || label === 1) {
            ctx.fillStyle = '#64748B';
            ctx.font = '11px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(label.toString(), points[i].x, h - padding.bottom + 20);
        }
    });
}

function drawActivityChart() {
    const canvas = document.getElementById('activityChart');
    if (!canvas || !canvas.offsetParent) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = 280 * dpr;
    canvas.style.width = rect.width + 'px';
    canvas.style.height = '280px';
    ctx.scale(dpr, dpr);

    const w = rect.width;
    const h = 280;
    const padding = { top: 20, right: 20, bottom: 40, left: 45 };
    const chartW = w - padding.left - padding.right;
    const chartH = h - padding.top - padding.bottom;

    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const steps = [6200, 8400, 5800, 9200, 7842, 10200, 7500];
    const sleep = [6.5, 7.8, 6.2, 7.5, 7.2, 8.0, 7.0];

    ctx.clearRect(0, 0, w, h);

    // Grid
    for (let i = 0; i <= 5; i++) {
        const y = padding.top + (chartH / 5) * i;
        ctx.strokeStyle = '#E2E8F0';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(padding.left, y);
        ctx.lineTo(w - padding.right, y);
        ctx.stroke();

        ctx.fillStyle = '#94A3B8';
        ctx.font = '11px Inter, sans-serif';
        ctx.textAlign = 'right';
        const val = Math.round(12000 - (12000 / 5) * i);
        ctx.fillText(val >= 1000 ? (val / 1000).toFixed(0) + 'K' : val.toString(), padding.left - 8, y + 4);
    }

    const barWidth = chartW / days.length * 0.4;
    const gap = chartW / days.length;

    // Steps bars
    days.forEach((day, i) => {
        const x = padding.left + gap * i + gap / 2;
        const barH = (steps[i] / 12000) * chartH;

        const grad = ctx.createLinearGradient(0, h - padding.bottom - barH, 0, h - padding.bottom);
        grad.addColorStop(0, '#10B981');
        grad.addColorStop(1, '#34D399');

        roundedRect(ctx, x - barWidth / 2, h - padding.bottom - barH, barWidth, barH, 6);
        ctx.fillStyle = grad;
        ctx.fill();

        // Value on top
        ctx.fillStyle = '#10B981';
        ctx.font = 'bold 10px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText((steps[i] / 1000).toFixed(1) + 'K', x, h - padding.bottom - barH - 8);

        // Day label
        ctx.fillStyle = '#64748B';
        ctx.font = '12px Inter, sans-serif';
        ctx.fillText(day, x, h - padding.bottom + 20);
    });

    // Sleep line overlay
    const sleepPoints = sleep.map((s, i) => ({
        x: padding.left + gap * i + gap / 2,
        y: padding.top + chartH - (s / 12) * chartH,
    }));

    ctx.beginPath();
    ctx.moveTo(sleepPoints[0].x, sleepPoints[0].y);
    for (let i = 1; i < sleepPoints.length; i++) {
        const cpx = (sleepPoints[i - 1].x + sleepPoints[i].x) / 2;
        ctx.bezierCurveTo(cpx, sleepPoints[i - 1].y, cpx, sleepPoints[i].y, sleepPoints[i].x, sleepPoints[i].y);
    }
    ctx.strokeStyle = '#8B5CF6';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    sleepPoints.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
        ctx.strokeStyle = '#8B5CF6';
        ctx.lineWidth = 2;
        ctx.stroke();
    });
}

// ==================== HELPERS ====================
function capitalize(str) {
    return str.charAt(0).toUpperCase() + str.slice(1);
}

function roundedRect(ctx, x, y, width, height, radius) {
    if (height < 0) return;
    radius = Math.min(radius, height / 2, width / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + width - radius, y);
    ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
    ctx.lineTo(x + width, y + height - radius);
    ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
    ctx.lineTo(x + radius, y + height);
    ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
}

// Handle window resize for charts
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => drawCharts(), 200);
});
