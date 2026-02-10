// --- INITIAL DATA ---
let dataPoints = Array.from({length: 12}, () => Math.floor(Math.random() * 40) + 30);
let projPoints = Array.from({length: 12}, () => Math.floor(Math.random() * 30) + 40);

const canvas = document.getElementById('realtimeChart');
const ctx = canvas.getContext('2d');

// --- REAL-TIME LOOP ---
function updateRealtime() {
    // 1. เลื่อนข้อมูลกราฟ (Shift & Push)
    dataPoints.shift();
    dataPoints.push(Math.floor(Math.random() * 45) + 25);
    
    projPoints.shift();
    projPoints.push(Math.floor(Math.random() * 35) + 35);
    
    drawComplexChart();

    // 2. อัปเดตตัวเลข KPI แบบเนียนๆ
    const visitors = (5.8 + Math.random() * 0.4).toFixed(1);
    document.getElementById('kpi-v').innerText = visitors + "M";
    
    const bounce = (60 + Math.random() * 5).toFixed(2);
    document.getElementById('kpi-b').innerText = bounce + "%";

    const newU = Math.floor(270 + Math.random() * 15);
    document.getElementById('tab-u').innerText = newU + "K";
}

// วาดกราฟ Bezier Curve
function drawComplexChart() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const padding = 50;
    const spacing = (canvas.width - padding * 2) / (dataPoints.length - 1);

    // Draw Grid Lines (Horizontal)
    ctx.strokeStyle = 'rgba(0,0,0,0.03)';
    ctx.setLineDash([]);
    for(let i=0; i<=4; i++) {
        let y = padding + (i * (canvas.height - padding*2) / 4);
        ctx.beginPath(); ctx.moveTo(padding, y); ctx.lineTo(canvas.width - padding, y); ctx.stroke();
    }

    // Draw Projected (Dashed)
    drawBezier(projPoints, '#cbd5e1', true, false);
    // Draw Actual (Solid + Gradient)
    drawBezier(dataPoints, '#3b82f6', false, true);
}

function drawBezier(data, color, isDash, fill) {
    const padding = 50;
    const spacing = (canvas.width - padding * 2) / (data.length - 1);

    ctx.beginPath();
    ctx.setLineDash(isDash ? [6, 6] : []);
    ctx.strokeStyle = color;
    ctx.lineWidth = 4;

    for (let i = 0; i < data.length - 1; i++) {
        const x1 = padding + i * spacing;
        const y1 = canvas.height - (data[i] * (canvas.height / 100)) - padding;
        const x2 = padding + (i + 1) * spacing;
        const y2 = canvas.height - (data[i+1] * (canvas.height / 100)) - padding;

        const cp1x = x1 + (x2 - x1) / 2;
        if (i === 0) ctx.moveTo(x1, y1);
        ctx.bezierCurveTo(cp1x, y1, cp1x, y2, x2, y2);
    }
    ctx.stroke();

    if (fill) {
        ctx.lineTo(padding + (data.length - 1) * spacing, canvas.height);
        ctx.lineTo(padding, canvas.height);
        const grad = ctx.createLinearGradient(0, 0, 0, canvas.height);
        grad.addColorStop(0, 'rgba(59, 130, 246, 0.15)');
        grad.addColorStop(1, 'rgba(59, 130, 246, 0)');
        ctx.fillStyle = grad;
        ctx.fill();
    }
}

// --- SYSTEM CONTROLS ---

function resize() {
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;
    drawComplexChart();
}

function goToAuth() {
    document.getElementById('app-screen').classList.add('hidden');
    document.getElementById('auth-screen').classList.remove('hidden');
}

function showDashboard() {
    document.getElementById('auth-screen').classList.add('hidden');
    document.getElementById('app-screen').classList.remove('hidden');
    setTimeout(resize, 100);
}

function handleAuth(e) {
    e.preventDefault();
    showDashboard();
}

function toggleAuthMode() {
    const title = document.getElementById('auth-title');
    const extra = document.getElementById('signup-only-fields');
    extra.classList.toggle('hidden');
    title.innerText = extra.classList.contains('hidden') ? "Welcome Back" : "Create Account";
}

// Theme Toggle
document.getElementById('theme-toggle').onclick = () => {
    document.body.classList.toggle('dark-theme');
    const icon = document.querySelector('#theme-toggle i');
    const isDark = document.body.classList.contains('dark-theme');
    icon.setAttribute('data-lucide', isDark ? 'sun' : 'moon');
    lucide.createIcons();
};

// Start everything
window.addEventListener('resize', resize);
window.onload = () => {
    lucide.createIcons();
    resize();
    setInterval(updateRealtime, 2500); // ขยับทุก 2.5 วินาที
};
function resize() {
    const container = canvas.parentElement;
    // ตั้งค่าความกว้าง/สูงของ Canvas ให้เท่ากับ Container ที่มันอยู่จริง ๆ
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;
    drawComplexChart();
}

// เพิ่มบรรทัดนี้เพื่อให้มันคำนวณใหม่ทุกครั้งที่เปิดหน้าจอขึ้นมา
window.addEventListener('load', resize);
window.addEventListener('resize', resize);