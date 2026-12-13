@import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&family=Syne:wght@600;700;800&display=swap');

:root {
    --bg-dark: #050505;
    --bg-card: rgba(18, 18, 22, 0.72);
    --primary: #fbbf24;
    --secondary: #10b981;
    --accent: #f59e0b;
    --text-main: #fafafa;
    --text-muted: #a1a1aa;
    --border-glass: rgba(251, 191, 36, 0.18);
    --glow-cyan: 0 10px 35px rgba(251, 191, 36, 0.22);
    --glow-purple: 0 10px 35px rgba(16, 185, 129, 0.2);
    --font-heading: 'Syne', sans-serif;
    --font-body: 'Plus Jakarta Sans', sans-serif;
    --transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    background-color: var(--bg-dark);
    background-image:
        radial-gradient(circle at 80% 15%, rgba(251, 191, 36, 0.09), transparent 42%),
        radial-gradient(circle at 15% 85%, rgba(16, 185, 129, 0.08), transparent 45%);
    color: var(--text-main);
    font-family: var(--font-body);
    overflow-x: hidden;
    line-height: 1.7;
}

#bg-canvas {
    position: fixed;
    top: 0;
    left: 0;
    width: 100vw;
    height: 100vh;
    z-index: -2;
    pointer-events: none;
}

.cursor-spotlight {
    position: fixed;
    top: 0;
    left: 0;
    width: 520px;
    height: 520px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(251, 191, 36, 0.1) 0%, rgba(16, 185, 129, 0.04) 45%, transparent 70%);
    pointer-events: none;
    transform: translate(-50%, -50%);
    z-index: -1;
}

a {
    text-decoration: none;
    color: inherit;
}

ul {
    list-style: none;
}

.container {
    width: 90%;
    max-width: 1180px;
    margin: 0 auto;
    padding: 0 15px;
}

.section {
    padding: 120px 0 85px;
    position: relative;
    z-index: 2;
}

.section-title {
    font-family: var(--font-heading);
    font-size: 2.8rem;
    font-weight: 800;
    text-align: center;
    margin-bottom: 14px;
    background: linear-gradient(120deg, #ffffff 20%, #fbbf24 65%, #10b981 100%);
    -webkit-background-clip: text;
    background-clip: text;
    -webkit-text-fill-color: transparent;
    letter-spacing: -0.5px;
}

.section-subtitle {
    text-align: center;
    color: var(--text-muted);
    max-width: 630px;
    margin: 0 auto 55px;
    font-size: 1rem;
}

/* Luxury Obsidian Glass Card */
.glass-card {
    background: linear-gradient(145deg, rgba(24, 24, 28, 0.8), rgba(10, 10, 12, 0.65));
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
    border: 1px solid rgba(255, 255, 255, 0.08);
    border-radius: 20px;
    padding: 30px;
    position: relative;
    overflow: hidden;
    transition: var(--transition);
    transform-style: preserve-3d;
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.55);
}

.glass-card::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 60%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(251, 191, 36, 0.08), transparent);
    transition: left 0.7s ease;
    pointer-events: none;
}

.glass-card:hover::before {
    left: 140%;
}

.glass-card:hover {
    border-color: rgba(251, 191, 36, 0.5);
    box-shadow: 0 20px 45px rgba(0, 0, 0, 0.7), var(--glow-cyan);
}

/* Gold Luxury Buttons */
.btn {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 13px 28px;
    border-radius: 10px;
    font-weight: 700;
    font-size: 0.92rem;
    cursor: pointer;
    transition: var(--transition);
    border: none;
    letter-spacing: 0.3px;
}

.btn-primary {
    background: linear-gradient(135deg, #fbbf24, #d97706);
    color: #050505;
    box-shadow: 0 6px 24px rgba(251, 191, 36, 0.3);
}

.btn-primary:hover {
    transform: translateY(-3px) scale(1.02);
    box-shadow: 0 12px 32px rgba(251, 191, 36, 0.5);
}

.btn-outline {
    background: rgba(24, 24, 28, 0.65);
    color: var(--text-main);
    border: 1px solid rgba(251, 191, 36, 0.35);
}

.btn-outline:hover {
    background: rgba(251, 191, 36, 0.12);
    color: var(--primary);
    transform: translateY(-3px);
}

/* Skill Level Badges */
.badge {
    display: inline-block;
    padding: 5px 14px;
    border-radius: 999px;
    font-size: 0.72rem;
    font-weight: 700;
    letter-spacing: 0.6px;
    text-transform: uppercase;
}

.badge-learning {
    background: rgba(251, 191, 36, 0.14);
    color: #fbbf24;
    border: 1px solid rgba(251, 191, 36, 0.38);
}

.badge-basic {
    background: rgba(16, 185, 129, 0.14);
    color: #34d399;
    border: 1px solid rgba(16, 185, 129, 0.38);
}

.badge-beginner {
    background: rgba(255, 255, 255, 0.08);
    color: #e4e4e7;
    border: 1px solid rgba(255, 255, 255, 0.22);
}

/* Scrollbar */
::-webkit-scrollbar {
    width: 8px;
}
::-webkit-scrollbar-track {
    background: #050505;
}
::-webkit-scrollbar-thumb {
    background: #27272a;
    border-radius: 10px;
}
::-webkit-scrollbar-thumb:hover {
    background: #fbbf24;
}
