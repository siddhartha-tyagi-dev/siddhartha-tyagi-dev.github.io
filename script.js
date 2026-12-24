
/* Google Font */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

/* Global */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

body {
    font-family: 'Inter', sans-serif;
    background: #0b1120;
    color: #e5e7eb;
    line-height: 1.7;
}

/* Navigation */
header {
    background: #111827;
    padding: 20px 8%;
    position: sticky;
    top: 0;
    z-index: 100;
    border-bottom: 1px solid #263247;
}

nav {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
}

nav h2 {
    color: #60a5fa;
}

nav ul {
    display: flex;
    list-style: none;
    gap: 25px;
}

a {
    color: #60a5fa;
    text-decoration: none;
}

a:hover {
    color: #a78bfa;
}

/* Sections */
section {
    padding: 85px 10%;
}

section h2 {
    font-size: 30px;
    margin-bottom: 25px;
    color: #93c5fd;
}

/* Home */
#home {
    min-height: 75vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
}

#home h1 {
    font-size: clamp(36px, 5vw, 58px);
    color: white;
}

#home h2 {
    margin-top: 12px;
    color: #a78bfa;
}

#home p {
    max-width: 750px;
    margin: 15px 0 25px;
    color: #9ca3af;
}

#home a {
    display: inline-block;
    width: fit-content;
    padding: 10px 22px;
    margin: 5px;
    border-radius: 7px;
    background: #2563eb;
    color: white;
}

/* Skills */
#skills ul {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 15px;
    list-style: none;
}

#skills li {
    background: #172033;
    padding: 15px;
    border-radius: 8px;
    border: 1px solid #263247;
}

/* Experience and Projects */
#experience div,
#projects div {
    background: #172033;
    padding: 25px;
    margin: 18px 0;
    border-radius: 10px;
    border: 1px solid #263247;
}

#experience h3,
#projects h3 {
    color: #60a5fa;
    margin-bottom: 8px;
}

/* About and Contact */
#about p,
#contact p {
    color: #9ca3af;
    max-width: 850px;
}

/* Footer */
footer {
    background: #111827;
    text-align: center;
    padding: 25px;
    color: #9ca3af;
    border-top: 1px solid #263247;
}

/* Mobile Responsive */
@media (max-width: 768px) {
    nav {
        flex-direction: column;
        gap: 15px;
    }

    nav ul {
        flex-wrap: wrap;
        justify-content: center;
        gap: 12px;
    }

    section {
        padding: 55px 7%;
    }
}
