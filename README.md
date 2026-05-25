# San India

[San India](https://san-india.com) is a high-performance, single-page web application for an overnight bookkeeping and back-office outsourcing company based in Ujjain, India, targeting U.S. businesses. 

By leveraging timezone arbitrage, San India delivers completed tasks overnight—U.S. clients send their work by 5:00 PM and receive completed results by 9:00 AM the following morning.

---

## Tech Stack & Architecture

- **Core:** Semantic HTML5, Vanilla CSS3, and Vanilla JavaScript (ES6+) structured as a single-page application ([index.html](file:///Users/samirhusain/Personal/code_projects/San-India/index.html)).
- **Animations:** High-performance, responsive vector graphics powered by the [Lottie Web Player](https://github.com/airbnb/lottie-web).
- **Design:** Modern, clean, and responsive design with dark mode support, glassmorphism, dynamic lighting effects, and interactive sliders for transaction volume-based plan recommendations.

---

## Project Structure

```
├── docs/
│   └── san-india-business-structure.md  # Detailed business audit, roadmap, and pricing
├── index.html                           # The main high-performance website (SPA)
├── Isometric working day scene.lottie   # Lottie animation asset used in the site UI
├── CLAUDE.md                            # Internal developer commands and guidelines
├── README.md                            # This documentation file
└── .gitignore                           # Git ignore rules for clean repository state
```

---

## Getting Started

To preview and develop the website locally, run a local HTTP server in the root of the project.

### Using Python 3
```bash
python3 -m http.server 8000
```
Open [http://localhost:8000](http://localhost:8000) in your web browser.

---

## Business Strategy & Documentation

For a detailed analysis of the business structure, marketing plans, competitive audits, and pricing plans, refer to:
* [san-india-business-structure.md](file:///Users/samirhusain/Personal/code_projects/San-India/docs/san-india-business-structure.md)
