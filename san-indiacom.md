# San India HTML Code

This file contains the full HTML code of the website as retrieved from [san-indiacom.html](file:///Users/samirhusain/Personal/code_projects/San-India/san-indiacom.html).

```html
<!DOCTYPE html>
<html lang="en-US">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>San India - Overnight Bookkeeping & Back-Office Outsourcing</title>
    <meta name="description" content="San India provides high-quality overnight bookkeeping, payroll, HR, financial reporting, and back-office outsourcing services for U.S. businesses. Leverage the India-U.S. time zone difference for 24-hour efficiency.">
    
    <!-- Google Fonts: Plus Jakarta Sans (Headings) & Inter (Body) -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
    
    <!-- Favicon -->
    <link rel="icon" href="https://san-india.com/wp-content/uploads/2020/09/san-150x150.png" sizes="32x32">
    
    <style>
        /* Modern Minimalist Light Design System */
        :root {
            --bg-base: #FFFFFF;
            --bg-offset: #F8FAFC; /* Slate 50 */
            --bg-panel: #F1F5F9; /* Slate 100 */
            --color-primary: #0F172A; /* Slate 900 */
            --color-primary-hover: #1E293B; /* Slate 800 */
            --color-accent: #4F46E5; /* Indigo 600 */
            --color-accent-hover: #4338CA; /* Indigo 700 */
            --color-accent-light: #EEF2F6; /* Light indigo/gray blend */
            --color-emerald: #10B981; /* Emerald 500 */
            --text-dark: #0F172A;
            --text-muted: #475569; /* Slate 600 */
            --text-gray: #64748B; /* Slate 500 */
            --border-color: #E2E8F0; /* Slate 200 */
            --border-hover: #CBD5E1; /* Slate 300 */
            
            --font-head: 'Plus Jakarta Sans', sans-serif;
            --font-body: 'Inter', sans-serif;
            
            --shadow-subtle: 0 4px 6px -1px rgba(15, 23, 42, 0.02), 0 10px 15px -3px rgba(15, 23, 42, 0.03);
            --shadow-card: 0 10px 30px -10px rgba(15, 23, 42, 0.04), 0 1px 3px rgba(15, 23, 42, 0.02);
            --shadow-hover: 0 20px 40px -15px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(15, 23, 42, 0.03);
            
            --transition-smooth: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            scroll-behavior: smooth;
        }

        body {
            background-color: var(--bg-base);
            color: var(--text-muted);
            font-family: var(--font-body);
            line-height: 1.6;
            overflow-x: hidden;
            -webkit-font-smoothing: antialiased;
        }

        /* Typography */
        h1, h2, h3, h4 {
            font-family: var(--font-head);
            font-weight: 700;
            color: var(--color-primary);
            line-height: 1.25;
        }

        p {
            font-size: 15px;
            color: var(--text-muted);
        }

        /* Utility classes */
        .container {
            max-width: 1140px;
            margin: 0 auto;
            padding: 0 24px;
        }

        .section-padding {
            padding: 120px 0;
        }

        .section-bg {
            background-color: var(--bg-offset);
            border-top: 1px solid var(--border-color);
            border-bottom: 1px solid var(--border-color);
        }

        .text-gradient {
            background: linear-gradient(135deg, var(--color-primary) 0%, var(--color-accent) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }

        .badge-accent {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 6px 12px;
            background: rgba(79, 70, 229, 0.08);
            border: 1px solid rgba(79, 70, 229, 0.15);
            border-radius: 50px;
            font-size: 12px;
            color: var(--color-accent);
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        /* Buttons */
        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 14px 28px;
            font-family: var(--font-head);
            font-weight: 600;
            font-size: 14px;
            text-decoration: none;
            cursor: pointer;
            transition: var(--transition-smooth);
            border-radius: 8px;
            border: none;
        }

        .btn-primary {
            background-color: var(--color-accent);
            color: #FFFFFF;
            box-shadow: 0 4px 14px rgba(79, 70, 229, 0.2);
        }

        .btn-primary:hover {
            background-color: var(--color-accent-hover);
            transform: translateY(-1px);
            box-shadow: 0 6px 20px rgba(79, 70, 229, 0.3);
        }

        .btn-secondary {
            background-color: var(--bg-base);
            color: var(--color-primary);
            border: 1px solid var(--border-color);
        }

        .btn-secondary:hover {
            border-color: var(--color-primary);
            background-color: var(--bg-offset);
            transform: translateY(-1px);
        }

        /* Header / Navigation */
        header {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            z-index: 100;
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(12px);
            border-bottom: 1px solid var(--border-color);
            transition: var(--transition-smooth);
        }

        header.scrolled {
            box-shadow: 0 4px 20px rgba(15, 23, 42, 0.03);
        }

        .nav-wrapper {
            display: flex;
            align-items: center;
            justify-content: space-between;
            height: 80px;
        }

        .header-container {
            max-width: 1240px;
        }

        .logo {
            display: flex;
            align-items: center;
            text-decoration: none;
            color: var(--color-primary);
            font-family: var(--font-head);
            font-weight: 800;
            font-size: 20px;
            gap: 10px;
        }

        .logo img {
            height: 36px;
            width: auto;
        }

        nav {
            display: flex;
            align-items: center;
            gap: 22px;
        }

        nav a {
            color: var(--text-muted);
            text-decoration: none;
            font-family: var(--font-head);
            font-size: 14px;
            font-weight: 600;
            transition: var(--transition-smooth);
            position: relative;
        }

        nav a:hover, nav a.active {
            color: var(--color-accent);
        }

        nav a::after {
            content: '';
            position: absolute;
            bottom: -6px;
            left: 0;
            width: 0;
            height: 2px;
            background: var(--color-accent);
            transition: var(--transition-smooth);
        }

        nav a:hover::after, nav a.active::after {
            width: 100%;
        }

        .nav-cta {
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .nav-cta .btn {
            padding: 8px 18px;
            font-size: 13.5px;
            border-radius: 6px;
        }

        @media (max-width: 1100px) {
            nav {
                gap: 14px;
            }
        }



        .menu-toggle {
            display: none;
            flex-direction: column;
            gap: 5px;
            cursor: pointer;
            background: none;
            border: none;
        }

        .menu-toggle span {
            width: 22px;
            height: 2px;
            background-color: var(--color-primary);
            transition: var(--transition-smooth);
        }

        /* Hero Section */
        .hero {
            position: relative;
            padding-top: 180px;
            padding-bottom: 120px;
            background: radial-gradient(circle at 80% 20%, rgba(79, 70, 229, 0.04) 0%, transparent 40%),
                        radial-gradient(circle at 20% 80%, rgba(16, 185, 129, 0.02) 0%, transparent 40%);
        }

        .hero::before {
            content: '';
            position: absolute;
            width: 100%;
            height: 100%;
            top: 0;
            left: 0;
            background-image: radial-gradient(var(--border-color) 0.8px, transparent 0.8px);
            background-size: 20px 20px;
            pointer-events: none;
            mask-image: radial-gradient(ellipse at 50% 50%, black 50%, transparent 95%);
            -webkit-mask-image: radial-gradient(ellipse at 50% 50%, black 50%, transparent 95%);
        }

        .hero-content {
            display: grid;
            grid-template-columns: 1.15fr 0.85fr;
            gap: 60px;
            align-items: center;
        }

        .hero-text h1 {
            font-size: 54px;
            line-height: 1.15;
            margin-bottom: 20px;
            letter-spacing: -1.5px;
        }

        .hero-text p {
            font-size: 16px;
            margin-bottom: 36px;
            max-width: 560px;
        }

        .hero-actions {
            display: flex;
            gap: 16px;
        }

        /* Interactive Time Zone Visualizer styling */
        .hero-visual {
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .timezone-clocks {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin-bottom: 28px;
        }

        .clock-card {
            background: var(--bg-offset);
            border-radius: 8px;
            padding: 20px 16px;
            text-align: center;
            border: 1px solid var(--border-color);
            transition: var(--transition-smooth);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
        }

        .clock-card h4 {
            font-family: var(--font-head);
            font-size: 13px;
            color: var(--text-gray);
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 8px;
        }

        .clock-time {
            font-family: var(--font-head);
            font-size: 26px;
            font-weight: 700;
            color: var(--color-primary);
            margin-bottom: 4px;
        }

        .clock-status-pill {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 4px 10px;
            border-radius: 50px;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin: 6px auto 10px auto;
            border: 1px solid transparent;
            transition: var(--transition-smooth);
            width: fit-content;
        }

        .clock-status-pill .dot {
            width: 6px;
            height: 6px;
            border-radius: 50%;
            display: inline-block;
        }

        /* Active State Card (Green) */
        .clock-card.state-active {
            border-color: rgba(16, 185, 129, 0.3);
            background: rgba(16, 185, 129, 0.02);
            box-shadow: 0 10px 25px -10px rgba(16, 185, 129, 0.1);
        }
        .clock-card.state-active .clock-status-pill {
            background: rgba(16, 185, 129, 0.08);
            color: var(--color-emerald);
            border-color: rgba(16, 185, 129, 0.15);
        }
        .clock-card.state-active .clock-status-pill .dot {
            background-color: var(--color-emerald);
            animation: pulse-emerald 1.5s infinite;
        }
        .clock-card.state-active .clock-label {
            color: var(--color-emerald);
        }

        /* Standby State Card (Indigo) */
        .clock-card.state-standby {
            border-color: rgba(79, 70, 229, 0.2);
            background: rgba(79, 70, 229, 0.01);
            box-shadow: 0 10px 25px -10px rgba(79, 70, 229, 0.05);
        }
        .clock-card.state-standby .clock-status-pill {
            background: rgba(79, 70, 229, 0.08);
            color: var(--color-accent);
            border-color: rgba(79, 70, 229, 0.15);
        }
        .clock-card.state-standby .clock-status-pill .dot {
            background-color: var(--color-accent);
        }
        .clock-card.state-standby .clock-label {
            color: var(--color-accent);
        }

        /* Closed State Card (Muted Gray) */
        .clock-card.state-closed {
            border-color: var(--border-color);
            background: var(--bg-base);
            opacity: 0.7;
        }
        .clock-card.state-closed .clock-status-pill {
            background: rgba(100, 116, 139, 0.08);
            color: var(--text-gray);
            border-color: rgba(100, 116, 139, 0.15);
        }
        .clock-card.state-closed .clock-status-pill .dot {
            background-color: var(--text-gray);
        }
        .clock-card.state-closed .clock-label {
            color: var(--text-gray);
        }

        .clock-label {
            font-size: 11px;
            color: var(--color-accent);
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            transition: var(--transition-smooth);
        }

        .arbitrage-status {
            text-align: center;
            border-top: 1px solid var(--border-color);
            padding-top: 20px;
        }

        .status-badge {
            display: inline-flex;
            align-items: center;
            gap: 8px;
            padding: 6px 14px;
            border-radius: 50px;
            font-size: 12px;
            font-weight: 600;
            transition: var(--transition-smooth);
        }

        .status-badge span {
            width: 6px;
            height: 6px;
            border-radius: 50%;
            transition: var(--transition-smooth);
        }

        /* Status Badge States */
        .status-badge.badge-active {
            background: rgba(16, 185, 129, 0.08);
            border: 1px solid rgba(16, 185, 129, 0.15);
            color: var(--color-emerald);
        }
        .status-badge.badge-active span {
            background-color: var(--color-emerald);
            animation: pulse-emerald 1.5s infinite;
        }

        .status-badge.badge-standby {
            background: rgba(79, 70, 229, 0.08);
            border: 1px solid rgba(79, 70, 229, 0.15);
            color: var(--color-accent);
        }
        .status-badge.badge-standby span {
            background-color: var(--color-accent);
        }

        .status-badge.badge-closed {
            background: rgba(100, 116, 139, 0.08);
            border: 1px solid rgba(100, 116, 139, 0.15);
            color: var(--text-gray);
        }
        .status-badge.badge-closed span {
            background-color: var(--text-gray);
        }

        @keyframes pulse-emerald {
            0% { transform: scale(0.95); opacity: 0.5; }
            50% { transform: scale(1.15); opacity: 1; }
            100% { transform: scale(0.95); opacity: 0.5; }
        }

        /* About Section (Minimalist, structured) */
        .about-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 80px;
            align-items: center;
        }

        .about-info h2 {
            font-size: 40px;
            margin-bottom: 20px;
            letter-spacing: -1px;
        }

        .about-info p {
            margin-bottom: 20px;
        }

        .about-experience {
            background: var(--bg-offset);
            border: 1px solid var(--border-color);
            border-radius: 8px;
            padding: 20px 24px;
            display: inline-flex;
            align-items: center;
            gap: 16px;
            margin-bottom: 32px;
        }

        .exp-number {
            font-family: var(--font-head);
            font-size: 44px;
            font-weight: 800;
            color: var(--color-accent);
            line-height: 1;
        }

        .exp-text {
            font-size: 12px;
            font-weight: 700;
            color: var(--text-dark);
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .leadership {
            display: flex;
            flex-direction: column;
            gap: 20px;
            margin-top: 40px;
        }

        .leader-card {
            background: var(--bg-base);
            border: 1px solid var(--border-color);
            border-radius: 8px;
            padding: 24px;
            box-shadow: var(--shadow-subtle);
            transition: var(--transition-smooth);
        }

        .leader-card:hover {
            box-shadow: var(--shadow-card);
            border-color: var(--border-hover);
        }

        .leader-card h4 {
            font-size: 20px;
            margin-bottom: 4px;
            letter-spacing: -0.5px;
        }

        .leader-role {
            font-size: 12px;
            color: var(--color-accent);
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 12px;
        }

        .leader-desc {
            font-size: 14px;
            color: var(--text-muted);
            margin-bottom: 16px;
        }

        .leader-contact {
            font-size: 13px;
            display: flex;
            gap: 20px;
            border-top: 1px solid var(--border-color);
            padding-top: 12px;
        }

        .leader-contact a {
            color: var(--text-dark);
            text-decoration: none;
            font-weight: 600;
            transition: var(--transition-smooth);
        }

        .leader-contact a:hover {
            color: var(--color-accent);
        }

        /* Services Section (Clean Modern 3-Column CSS Grid) */
        .services-grid {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 24px;
            margin-top: 48px;
        }

        .service-card {
            background: var(--bg-base);
            border: 1px solid var(--border-color);
            border-radius: 8px;
            padding: 28px 24px;
            display: flex;
            flex-direction: column;
            transition: var(--transition-smooth);
        }

        .service-card:hover {
            background: var(--bg-offset);
            border-color: var(--color-accent);
            box-shadow: var(--shadow-card);
            transform: translateY(-4px);
        }

        .service-card-header {
            display: flex;
            flex-direction: column;
            gap: 16px;
            margin-bottom: 16px;
        }

        .service-icon-box {
            width: 48px;
            height: 48px;
            border-radius: 6px;
            background: rgba(79, 70, 229, 0.06);
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--color-accent);
            flex-shrink: 0;
            transition: var(--transition-smooth);
        }

        .service-card:hover .service-icon-box {
            background: var(--color-accent);
            color: #FFFFFF;
        }

        .service-card h3 {
            font-size: 20px;
            font-weight: 700;
            margin: 0;
        }

        .service-desc {
            font-size: 14px;
            color: var(--text-muted);
            line-height: 1.6;
            margin-bottom: 24px;
            flex-grow: 1;
        }

        .service-tasks-box {
            display: flex;
            flex-direction: column;
            gap: 10px;
            border-top: 1px solid var(--border-color);
            padding-top: 20px;
        }

        .service-card:hover .service-tasks-box {
            border-top-color: var(--color-accent);
        }

        .service-task-item {
            font-size: 13.5px;
            font-weight: 600;
            color: var(--color-primary);
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .service-task-item svg {
            width: 14px;
            height: 14px;
            fill: var(--color-accent);
            flex-shrink: 0;
        }



        /* How We Work Section */
        .steps-timeline {
            position: relative;
            max-width: 800px;
            margin: 60px auto 0 auto;
        }

        .steps-timeline::before {
            content: '';
            position: absolute;
            left: 27px;
            top: 30px;
            bottom: 30px;
            width: 2px;
            background-color: var(--border-color);
        }

        .step-item {
            position: relative;
            padding-left: 80px;
            margin-bottom: 56px;
        }

        .step-item:last-child {
            margin-bottom: 0;
        }

        .step-number {
            position: absolute;
            left: 0;
            top: 0;
            width: 56px;
            height: 56px;
            border-radius: 50%;
            background: var(--bg-base);
            border: 2px solid var(--border-color);
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: var(--font-head);
            font-weight: 800;
            font-size: 18px;
            color: var(--color-primary);
            z-index: 2;
            transition: var(--transition-smooth);
        }

        .step-item:hover .step-number {
            border-color: var(--color-accent);
            color: var(--color-accent);
            background: var(--color-accent-light);
        }

        .step-card {
            background: var(--bg-base);
            border: 1px solid var(--border-color);
            border-radius: 8px;
            padding: 28px;
            box-shadow: var(--shadow-subtle);
            transition: var(--transition-smooth);
        }

        .step-card:hover {
            box-shadow: var(--shadow-card);
            border-color: var(--border-hover);
            transform: translateX(4px);
        }

        .step-card h3 {
            font-size: 18px;
            margin-bottom: 8px;
            letter-spacing: -0.5px;
        }

        .step-card p {
            font-size: 14px;
        }

        /* Pricing Section & Slider */
        .pricing-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 30px;
            margin-bottom: 60px;
        }

        .pricing-card {
            background: var(--bg-base);
            border: 1px solid var(--border-color);
            border-radius: 12px;
            padding: 32px 24px;
            position: relative;
            display: flex;
            flex-direction: column;
            box-shadow: var(--shadow-card);
            transition: var(--transition-smooth);
        }

        .pricing-card:hover {
            transform: translateY(-4px);
            border-color: var(--color-accent);
            box-shadow: var(--shadow-hover);
        }

        .pricing-card.popular {
            border: 2px solid var(--color-accent);
            background: var(--bg-base);
            transform: translateY(-8px);
            box-shadow: 0 20px 40px -10px rgba(79, 70, 229, 0.22), 0 1px 10px rgba(79, 70, 229, 0.08);
            z-index: 1;
        }

        .pricing-card.popular:hover {
            transform: translateY(-12px);
            box-shadow: 0 25px 50px -12px rgba(79, 70, 229, 0.3), 0 1px 12px rgba(79, 70, 229, 0.12);
        }

        .popular-badge {
            position: absolute;
            top: -14px;
            right: 24px;
            background: var(--color-accent);
            color: #FFFFFF;
            font-family: var(--font-head);
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            padding: 5px 12px;
            border-radius: 30px;
            letter-spacing: 0.5px;
        }

        .pricing-card h3 {
            font-size: 26px;
            margin-bottom: 6px;
            letter-spacing: -0.5px;
        }

        .pricing-volume {
            font-size: 11px;
            color: var(--color-accent);
            font-weight: 700;
            margin-bottom: 24px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        .price {
            font-family: var(--font-head);
            font-size: 32px;
            font-weight: 800;
            color: var(--color-primary);
            margin-bottom: 12px;
            display: flex;
            align-items: baseline;
        }

        .price span {
            font-size: 13px;
            font-weight: 500;
            color: var(--text-gray);
            margin-left: 6px;
        }

        .price-desc {
            font-size: 13.5px;
            color: var(--text-muted);
            margin-bottom: 28px;
        }

        .pricing-features {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 14px;
            margin-bottom: 36px;
            flex-grow: 1;
            border-top: 1px solid var(--border-color);
            padding-top: 20px;
        }

        .pricing-features li {
            font-size: 13px;
            color: var(--text-dark);
            display: flex;
            align-items: center;
            gap: 10px;
        }

        .pricing-features li svg {
            width: 14px;
            height: 14px;
            fill: var(--color-accent);
            flex-shrink: 0;
        }

        /* Unified Pricing Calculator Unit */
        .pricing-calculator-unit {
            background: var(--bg-base);
            border: 1px solid var(--border-color);
            border-radius: 16px;
            padding: 40px 24px;
            box-shadow: var(--shadow-card);
            margin-top: 40px;
        }

        .pricing-slider-container {
            max-width: 800px;
            margin: 0 auto 40px auto;
            text-align: center;
        }

        .pricing-slider-container h3 {
            font-size: 28px;
            margin-bottom: 8px;
            letter-spacing: -0.5px;
        }

        .pricing-slider-container p {
            font-size: 14px;
            color: var(--text-muted);
            margin-bottom: 32px;
        }

        .pricing-calculator-unit .pricing-grid {
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 24px;
            margin-bottom: 0;
        }

        .slider-wrapper {
            margin-bottom: 24px;
            position: relative;
        }

        .range-slider {
            -webkit-appearance: none;
            width: 100%;
            height: 6px;
            border-radius: 3px;
            background: var(--border-color);
            outline: none;
            margin-bottom: 16px;
        }

        .range-slider::-webkit-slider-thumb {
            -webkit-appearance: none;
            appearance: none;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: var(--color-accent);
            cursor: pointer;
            box-shadow: 0 0 10px rgba(79, 70, 229, 0.2);
            transition: transform 0.15s ease;
        }

        .range-slider::-webkit-slider-thumb:hover {
            transform: scale(1.15);
        }

        .range-labels {
            display: flex;
            justify-content: space-between;
            color: var(--text-gray);
            font-size: 11px;
            font-weight: 600;
        }

        .calc-result {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 24px;
            margin-top: 28px;
            border-top: 1px solid var(--border-color);
            padding-top: 28px;
            flex-wrap: wrap;
        }

        .result-tier {
            font-family: var(--font-head);
            font-size: 20px;
            font-weight: 700;
            color: var(--color-primary);
        }

        .result-plan-name {
            color: var(--color-accent);
            background: rgba(79, 70, 229, 0.08);
            border: 1px solid rgba(79, 70, 229, 0.15);
            padding: 4px 12px;
            border-radius: 4px;
            font-size: 14px;
            font-weight: 700;
            margin-left: 6px;
            text-transform: uppercase;
            letter-spacing: 0.5px;
        }

        /* Testimonials */
        .testimonials-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 30px;
            margin-top: 48px;
        }

        .testimonial-card {
            background: var(--bg-base);
            border: 1px solid var(--border-color);
            border-radius: 8px;
            padding: 36px;
            box-shadow: var(--shadow-card);
            transition: var(--transition-smooth);
        }

        .testimonial-card:hover {
            border-color: var(--color-accent);
            transform: translateY(-2px);
        }

        .testimonial-content {
            font-size: 14.5px;
            color: var(--text-muted);
            margin-bottom: 24px;
            line-height: 1.6;
        }

        .testimonial-client {
            border-top: 1px solid var(--border-color);
            padding-top: 16px;
        }

        .client-name {
            font-family: var(--font-head);
            font-weight: 700;
            font-size: 14px;
            color: var(--color-primary);
        }

        .client-industry {
            font-size: 12px;
            color: var(--text-gray);
            margin-top: 2px;
        }

        /* Contact & Scheduler Section */
        .contact-grid {
            display: grid;
            grid-template-columns: 0.9fr 1.1fr;
            gap: 60px;
            align-items: flex-start;
        }

        .contact-info h2 {
            font-size: 40px;
            margin-bottom: 16px;
            letter-spacing: -1px;
        }

        .contact-info p {
            font-size: 15px;
            margin-bottom: 40px;
        }

        .info-list {
            display: flex;
            flex-direction: column;
            gap: 28px;
        }

        .info-item {
            display: flex;
            gap: 20px;
        }

        .info-icon {
            width: 44px;
            height: 44px;
            border-radius: 8px;
            background: var(--bg-offset);
            border: 1px solid var(--border-color);
            display: flex;
            align-items: center;
            justify-content: center;
            color: var(--color-accent);
            flex-shrink: 0;
            transition: var(--transition-smooth);
        }

        .info-item:hover .info-icon {
            border-color: var(--color-accent);
            background: var(--color-accent-light);
        }

        .info-icon svg {
            width: 18px;
            height: 18px;
            fill: currentColor;
        }

        .info-details h4 {
            font-size: 14px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 4px;
        }

        .info-details p, .info-details a {
            font-size: 14.5px;
            color: var(--text-muted);
            text-decoration: none;
            transition: var(--transition-smooth);
        }

        .info-details a:hover {
            color: var(--color-accent);
        }

        .us-placeholder {
            margin-top: 6px;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            font-size: 11px;
            color: var(--text-gray);
            border: 1px dashed var(--border-color);
            padding: 4px 10px;
            border-radius: 4px;
            font-weight: 500;
        }

        /* Booking Widget Calendar */
        .scheduler-card {
            background: var(--bg-base);
            border: 1px solid var(--border-color);
            border-radius: 12px;
            padding: 32px;
            box-shadow: var(--shadow-card);
            width: 100%;
        }

        .scheduler-header {
            display: flex;
            align-items: center;
            gap: 16px;
            border-bottom: 1px solid var(--border-color);
            padding-bottom: 20px;
            margin-bottom: 24px;
        }

        .scheduler-avatar {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: var(--color-accent-light);
            border: 1px solid rgba(79, 70, 229, 0.15);
            display: flex;
            align-items: center;
            justify-content: center;
            font-family: var(--font-head);
            font-weight: 700;
            font-size: 14px;
            color: var(--color-accent);
        }

        .scheduler-title h4 {
            font-size: 16px;
            font-weight: 700;
        }

        .scheduler-title p {
            font-size: 12px;
            color: var(--text-gray);
        }

        .scheduler-calendar {
            margin-bottom: 24px;
        }

        .calendar-months {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 16px;
            font-family: var(--font-head);
            font-weight: 700;
            font-size: 15px;
            color: var(--color-primary);
        }

        .calendar-grid {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 6px;
            text-align: center;
        }

        .day-header {
            font-size: 11px;
            font-weight: 600;
            color: var(--text-gray);
            text-transform: uppercase;
            padding-bottom: 8px;
        }

        .calendar-day {
            width: 100%;
            aspect-ratio: 1;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 6px;
            font-size: 13px;
            color: var(--text-gray);
            border: none;
            background: transparent;
            cursor: pointer;
            transition: var(--transition-smooth);
        }

        .calendar-day.active-day {
            background: var(--bg-offset);
            color: var(--color-primary);
            border: 1px solid var(--border-color);
            font-weight: 600;
        }

        .calendar-day.active-day:hover {
            border-color: var(--color-accent);
            background: var(--color-accent-light);
            color: var(--color-accent);
        }

        .calendar-day.selected {
            background: var(--color-accent) !important;
            color: #FFFFFF !important;
            font-weight: 700;
            border-color: var(--color-accent) !important;
        }

        .time-slots {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 10px;
            margin-bottom: 24px;
            opacity: 0;
            max-height: 0;
            overflow: hidden;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .time-slots.show {
            opacity: 1;
            max-height: 100px;
        }

        .time-slot {
            padding: 10px;
            border-radius: 6px;
            background: var(--bg-offset);
            border: 1px solid var(--border-color);
            color: var(--color-primary);
            font-size: 12px;
            font-weight: 500;
            cursor: pointer;
            text-align: center;
            transition: var(--transition-smooth);
        }

        .time-slot:hover {
            border-color: var(--color-accent);
            color: var(--color-accent);
            background: var(--color-accent-light);
        }

        .time-slot.selected {
            background: var(--color-accent);
            color: #FFFFFF;
            border-color: var(--color-accent);
            font-weight: 600;
        }

        .scheduler-confirm {
            width: 100%;
        }

        /* Footer */
        footer {
            border-top: 1px solid var(--border-color);
            background: var(--color-primary);
            padding: 80px 0 40px 0;
            color: #FFFFFF;
        }

        .footer-grid {
            display: grid;
            grid-template-columns: 1.5fr 1fr 1.5fr;
            gap: 60px;
            margin-bottom: 60px;
        }

        .footer-brand .logo {
            color: #FFFFFF;
        }

        .footer-brand p {
            color: var(--text-gray);
            font-size: 14px;
            margin-top: 16px;
            max-width: 320px;
        }

        .footer-links h4 {
            font-size: 14px;
            font-weight: 700;
            margin-bottom: 20px;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            color: #FFFFFF;
        }

        .footer-links ul {
            list-style: none;
            display: flex;
            flex-direction: column;
            gap: 12px;
        }

        .footer-links a {
            color: var(--text-gray);
            text-decoration: none;
            font-size: 14px;
            transition: var(--transition-smooth);
        }

        .footer-links a:hover {
            color: #FFFFFF;
        }

        .footer-security h4 {
            font-size: 14px;
            font-weight: 700;
            margin-bottom: 20px;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            color: #FFFFFF;
        }

        .footer-security p {
            color: var(--text-gray);
            font-size: 13.5px;
            margin-bottom: 20px;
        }

        .security-row {
            display: flex;
            align-items: center;
            gap: 12px;
        }

        .security-badge {
            display: flex;
            align-items: center;
            gap: 8px;
            background: rgba(255, 255, 255, 0.03);
            border: 1px solid rgba(255, 255, 255, 0.08);
            padding: 8px 16px;
            border-radius: 6px;
            font-size: 11px;
            color: #FFFFFF;
            font-weight: 600;
        }

        .security-badge svg {
            width: 14px;
            height: 14px;
            fill: var(--color-accent);
        }

        .footer-bottom {
            border-top: 1px solid rgba(255, 255, 255, 0.05);
            padding-top: 40px;
            display: flex;
            justify-content: space-between;
            align-items: center;
            flex-wrap: wrap;
            gap: 20px;
        }

        .footer-bottom p {
            font-size: 13px;
            color: var(--text-gray);
        }

        .footer-bottom-links {
            display: flex;
            gap: 24px;
        }

        .footer-bottom-links a {
            font-size: 13px;
            color: var(--text-gray);
            text-decoration: none;
            transition: var(--transition-smooth);
        }

        .footer-bottom-links a:hover {
            color: #FFFFFF;
        }

        /* Responsive Breakpoints */
        @media (max-width: 1024px) {
            .hero-content {
                grid-template-columns: 1fr;
                gap: 50px;
                text-align: center;
            }
            .hero-text p {
                margin: 0 auto 36px auto;
            }
            .hero-actions {
                justify-content: center;
            }
            .about-grid {
                grid-template-columns: 1fr;
                gap: 50px;
            }
            .services-grid {
                grid-template-columns: repeat(2, 1fr);
                gap: 24px;
            }
            .contact-grid {
                grid-template-columns: 1fr;
                gap: 50px;
            }
            .footer-grid {
                grid-template-columns: 1fr;
                gap: 40px;
            }
        }

        @media (max-width: 768px) {
            .nav-cta {
                display: none;
            }
            nav {
                display: none;
                position: absolute;
                top: 80px;
                left: 0;
                width: 100%;
                background: var(--bg-base);
                border-bottom: 1px solid var(--border-color);
                flex-direction: column;
                padding: 24px;
                gap: 20px;
                align-items: flex-start;
            }
            nav.open {
                display: flex;
            }
            .menu-toggle {
                display: flex;
            }
            .hero-text h1 {
                font-size: 38px;
            }
            .section-padding {
                padding: 80px 0;
            }
            .steps-timeline::before {
                left: 20px;
            }
            .step-item {
                padding-left: 56px;
            }
            .step-number {
                width: 40px;
                height: 40px;
                font-size: 15px;
            }
            .services-grid {
                grid-template-columns: 1fr;
            }
        }

        /* Lottie Animations Styling */
        .hero-visual dotlottie-player {
            width: 100%;
            max-width: 480px;
            height: auto;
            aspect-ratio: 1;
            margin: 0 auto;
            display: block;
        }

        .service-lottie-container {
            width: 100%;
            height: 140px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin-bottom: 20px;
            border-radius: 8px;
            background: rgba(79, 70, 229, 0.02);
            padding: 8px;
            border: 1px dashed rgba(79, 70, 229, 0.1);
            overflow: hidden;
            transition: var(--transition-smooth);
        }

        .service-card:hover .service-lottie-container {
            border-color: rgba(79, 70, 229, 0.3);
            background: rgba(79, 70, 229, 0.04);
            transform: scale(1.02);
        }

        .service-lottie-container dotlottie-player {
            width: 100%;
            height: 100%;
            max-width: 140px;
        }
    </style>
    <script src="https://unpkg.com/@dotlottie/player-component@latest/dist/dotlottie-player.mjs" type="module"></script>
</head>
<body>

    <!-- Header Navigation -->
    <header id="main-header">
        <div class="header-container">
            <div class="nav-wrapper">
                <a href="#home" class="logo">
                    <img src="https://san-india.com/wp-content/uploads/2020/09/san.png" alt="San India Logo">
                    <span>SAN INDIA</span>
                </a>
                
                <button class="menu-toggle" id="menu-btn" aria-label="Toggle Menu">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                
                <nav id="navbar">
                    <a href="#home" class="active">Home</a>
                    <a href="#about">About</a>
                    <a href="#services">Services</a>
                    <a href="#industries">Industries</a>
                    <a href="#cpa-firms">CPA Partners</a>
                    <a href="#security">Security</a>
                    <a href="#pricing">Pricing</a>
                </nav>
                
                <div class="nav-cta">
                    <a href="#contact" class="btn btn-primary">Schedule Call</a>
                </div>
            </div>
        </div>
    </header>

    <!-- Main Home Page View -->
    <main>
        <!-- Hero Section -->
        <section class="hero" id="home">
        <div class="container">
            <div class="hero-content">
                <div class="hero-text">
                    <h1>Your books balanced <br><span class="text-gradient">overnight</span>.</h1>
                    <p>While you rest, our team in India works through the night. Rest easy knowing your daily bookkeeping, reconciliations, and payroll are taken care of by the morning.</p>
                    <div class="hero-actions">
                        <a href="#contact" class="btn btn-primary">Schedule Discovery Call</a>
                        <a href="#services" class="btn btn-secondary">Explore Services</a>
                    </div>
                    
                    <div style="margin-top: 24px; font-size: 14.5px; color: var(--text-gray); display: flex; gap: 10px; align-items: center;">
                        <span style="font-weight: 500;">Are you a U.S. CPA Firm?</span>
                        <a href="#cpa-firms" style="color: var(--color-accent); font-weight: 700; text-decoration: none; border-bottom: 1px solid var(--color-accent); transition: var(--transition-smooth); padding-bottom: 2px;">View White-Label Solutions &rarr;</a>
                    </div>
                </div>
                
                <!-- Timezone Arbitrage Clock Widget replaced by Lottie Animation -->
                <div class="hero-visual">
                    <dotlottie-player src="Isometric working day scene.lottie" background="transparent" speed="1" loop autoplay></dotlottie-player>
                </div>
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section class="about-section section-padding" id="about">
        <div class="container">
            <div class="about-grid">
                <div class="about-info">
                    <h2>25+ Years of Dedicated Service & Trust</h2>
                    <div class="about-experience">
                        <div class="exp-number">25+</div>
                        <div class="exp-text">Years of Back-Office<br>Support Experience</div>
                    </div>
                    <p>Founded to offer U.S. businesses a seamless way to handle operations during their non-business hours, San India leverages geographical advantages to provide continuous 24-hour business productivity.</p>
                    <p>We work in secure environments with seasoned professionals trained in U.S. accounting policies, bookkeeping technologies, and data protection practices.</p>
                    
                    <a href="#contact" class="btn btn-secondary" style="margin-top: 10px;">Book a Call with Us</a>
                </div>
                
                <div class="about-leadership">
                    <h3 style="font-family: var(--font-head); margin-bottom: 24px; font-size: 28px; letter-spacing: -0.5px;">Leadership & Operations</h3>
                    <div class="leadership">
                        <div class="leader-card">
                            <h4>Sanjay Sharma</h4>
                            <div class="leader-role">Founder & Client Relations Director</div>
                            <p class="leader-desc">Sanjay coordinates directly with U.S. clients to customize service agreements, ensure smooth transitions, and align back-office operations with client growth goals.</p>
                            <div class="leader-contact">
                                <a href="mailto:sanjay@san-india.com">sanjay@san-india.com</a>
                                <span>+91-9425093237</span>
                            </div>
                        </div>
                        <div class="leader-card">
                            <h4>Aijaz</h4>
                            <div class="leader-role">Head of Back-Office & Delivery Operations</div>
                            <p class="leader-desc">Aijaz directly oversees our analyst team in Ujjain, coordinating task distributions, managing quality assurance reviews, and guaranteeing overnight delivery.</p>
                            <div class="leader-contact">
                                <a href="mailto:aijaz@san-india.com">aijaz@san-india.com</a>
                                <span>+91-9425093238</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Services Section (Row Based Layout) -->
    <section class="services-section section-padding section-bg" id="services">
        <div class="container">
            <div class="section-header">
                <h2>Our Back-Office Services</h2>
                <p>Tailored operations optimized for overnight execution. We offload the labor-intensive tasks so you can focus on scale and strategy.</p>
            </div>
            
            <div class="services-grid">
                <!-- Bookkeeping -->
                <div class="service-card">
                    <div class="service-card-header">
                        <div class="service-icon-box">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"/>
                                <line x1="9" y1="3" x2="9" y2="21"/>
                                <line x1="15" y1="3" x2="15" y2="21"/>
                                <line x1="3" y1="9" x2="21" y2="9"/>
                                <line x1="3" y1="15" x2="21" y2="15"/>
                            </svg>
                        </div>
                        <h3>Bookkeeping</h3>
                    </div>
                    <p class="service-desc">Daily reconciliations, accounts payable/receivable matching, monthly ledger adjustments, and closing configurations to keep your financials secure and structured.</p>
                    <div class="service-tasks-box">
                        <div class="service-task-item">
                            <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                            Daily Bank Reconciliations
                        </div>
                        <div class="service-task-item">
                            <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                            Invoice & AP Matching
                        </div>
                        <div class="service-task-item">
                            <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                            Month-End Closings
                        </div>
                    </div>
                </div>
                
                <!-- Payroll Processing -->
                <div class="service-card">
                    <div class="service-card-header">
                        <div class="service-icon-box">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                                <circle cx="9" cy="7" r="4"/>
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                            </svg>
                        </div>
                        <h3>Payroll</h3>
                    </div>
                    <p class="service-desc">Accurate employee payroll calculations, benefit tracking configurations, and compliance tracking that align with U.S. tax parameters.</p>
                    <div class="service-tasks-box">
                        <div class="service-task-item">
                            <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                            Timesheet Calculations
                        </div>
                        <div class="service-task-item">
                            <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                            U.S. Compliance Management
                        </div>
                        <div class="service-task-item">
                            <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                            Benefits Allocations
                        </div>
                    </div>
                </div>
                
                <!-- HR & Admin -->
                <div class="service-card">
                    <div class="service-card-header">
                        <div class="service-icon-box">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                                <polyline points="14 2 14 8 20 8"/>
                                <line x1="16" y1="13" x2="8" y2="13"/>
                                <line x1="16" y1="17" x2="8" y2="17"/>
                            </svg>
                        </div>
                        <h3>HR Support</h3>
                    </div>
                    <p class="service-desc">Streamlining employee directory databases, tracking time off and attendance, organizing files, and executing operational data logs.</p>
                    <div class="service-tasks-box">
                        <div class="service-task-item">
                            <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                            Database Maintenance
                        </div>
                        <div class="service-task-item">
                            <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                            Leave & Attendance Logs
                        </div>
                        <div class="service-task-item">
                            <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                            Operational Administration
                        </div>
                    </div>
                </div>
                
                <!-- Financial Reporting -->
                <div class="service-card">
                    <div class="service-card-header">
                        <div class="service-icon-box">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                                <line x1="18" y1="20" x2="18" y2="10"/>
                                <line x1="12" y1="20" x2="12" y2="4"/>
                                <line x1="6" y1="20" x2="6" y2="14"/>
                            </svg>
                        </div>
                        <h3>Financial Reporting</h3>
                    </div>
                    <p class="service-desc">Drafting periodic P&L statements, weekly cash flow estimates, comparative budget projections, and dashboard intelligence metrics.</p>
                    <div class="service-tasks-box">
                        <div class="service-task-item">
                            <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                            P&L & Balance Sheet Audits
                        </div>
                        <div class="service-task-item">
                            <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                            Cash Flow Visualizations
                        </div>
                        <div class="service-task-item">
                            <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                            Budget Projections
                        </div>
                    </div>
                </div>
            </div>
            

        </div>
    </section>

    <!-- Industries We Serve Section -->
    <section class="industries-section section-padding section-bg" id="industries">
        <div class="container">
            <div class="section-header">
                <h2>Industries We Serve</h2>
                <p>Different businesses have different accounting workflows. Our experienced team in Ujjain supports specialized back-office rules and platforms, optimized for overnight execution.</p>
            </div>
            
            <div class="services-grid" style="margin-top: 48px;">
                <!-- E-commerce & Retail -->
                <div class="service-card">
                    <div class="service-card-header">
                        <div class="service-icon-box">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="9" cy="21" r="1"/>
                                <circle cx="20" cy="21" r="1"/>
                                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/>
                            </svg>
                        </div>
                        <h3>E-Commerce & Retail</h3>
                    </div>
                    <p class="service-desc">Daily reconciliation of Shopify, Amazon, Stripe, and PayPal payouts. Inventory tracking, cost of goods sold (COGS) adjustments, and transaction margin classification.</p>
                    <div class="service-tasks-box">
                        <div class="service-task-item"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>Shopify & Stripe Matching</div>
                        <div class="service-task-item"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>COGS & Inventory Reconciliations</div>
                        <div class="service-task-item"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>Multi-Channel Fee Calculations</div>
                    </div>
                </div>
                
                <!-- CPA & Accounting Firms -->
                <div class="service-card">
                    <div class="service-card-header">
                        <div class="service-icon-box">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                                <circle cx="9" cy="7" r="4"/>
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                            </svg>
                        </div>
                        <h3>CPA & Accounting Firms</h3>
                    </div>
                    <p class="service-desc">Seamless white-label capacity extension. We do the baseline reconciliations and bookkeeping overnight so your team can focus on client advisory reviews.</p>
                    <div class="service-tasks-box">
                        <div class="service-task-item"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>White-Label Bookkeeping</div>
                        <div class="service-task-item"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>Standard Reconciliation Support</div>
                        <div class="service-task-item"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>Tax Preparation Prep Work</div>
                    </div>
                </div>
                
                <!-- Professional Services -->
                <div class="service-card">
                    <div class="service-card-header">
                        <div class="service-icon-box">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
                                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
                            </svg>
                        </div>
                        <h3>Professional Services</h3>
                    </div>
                    <p class="service-desc">Expense classification, client invoice setups, matching bank deposits, tracking timesheets, project billing coordination, and payroll runs.</p>
                    <div class="service-tasks-box">
                        <div class="service-task-item"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>Client Invoicing & AP</div>
                        <div class="service-task-item"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>Time Log & Expense Matching</div>
                        <div class="service-task-item"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>Project Ledger Allocations</div>
                    </div>
                </div>
                
                <!-- Logistics & Trucking -->
                <div class="service-card">
                    <div class="service-card-header">
                        <div class="service-icon-box">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="1" y="3" width="15" height="13"/>
                                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/>
                                <circle cx="5.5" cy="18.5" r="2.5"/>
                                <circle cx="18.5" cy="18.5" r="2.5"/>
                            </svg>
                        </div>
                        <h3>Logistics & Trucking</h3>
                    </div>
                    <p class="service-desc">Driver payout logs, expense matching for fuel cards, invoice dispatch matching, load sheet allocations, and vendor records maintenance.</p>
                    <div class="service-tasks-box">
                        <div class="service-task-item"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>Driver Settlement Audits</div>
                        <div class="service-task-item"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>Fuel Card Reconciliations</div>
                        <div class="service-task-item"><svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>Load Bill Invoice Matching</div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- CPA Partnerships Section -->
    <section class="cpa-section section-padding" id="cpa-firms">
        <div class="container">
            <div class="section-header">
                <h2>CPA Partnerships</h2>
                <p>Scale your CPA firm, beat the U.S. accounting talent shortage, and eliminate partner burnout. We handle the labor-intensive bookkeeping overnight so you can focus on advisory.</p>
            </div>
            
            <div class="services-grid" style="margin-top: 48px;">
                <div class="service-card">
                    <div class="service-card-header">
                        <div class="service-icon-box">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                                <circle cx="9" cy="7" r="4"/>
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                                <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                            </svg>
                        </div>
                        <h3>Solve the Hiring Crisis</h3>
                    </div>
                    <p class="service-desc">Stop competing in a tight U.S. hiring market. Instantly add experienced, qualified accounting professionals who understand U.S. standards to your team.</p>
                </div>
                
                <div class="service-card">
                    <div class="service-card-header">
                        <div class="service-icon-box">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                                <line x1="16" y1="2" x2="16" y2="6"/>
                                <line x1="8" y1="2" x2="8" y2="6"/>
                                <line x1="3" y1="10" x2="21" y2="10"/>
                            </svg>
                        </div>
                        <h3>100% Overnight Turnaround</h3>
                    </div>
                    <p class="service-desc">Leverage the time zone difference. Your staff assigns client tasks at 5 PM EST, and our Ujjain team delivers fully balanced ledgers by 9 AM EST the next morning.</p>
                </div>
                
                <div class="service-card">
                    <div class="service-card-header">
                        <div class="service-icon-box">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="2" y="3" width="20" height="14" rx="2" ry="2"/>
                                <line x1="2" y1="10" x2="22" y2="10"/>
                                <path d="M6 21h12"/>
                                <path d="M10 17v4"/>
                                <path d="M14 17v4"/>
                            </svg>
                        </div>
                        <h3>White-Label Integrity</h3>
                    </div>
                    <p class="service-desc">We operate entirely in the background. Our work is delivered directly into your firm's portal or cloud drive. Your clients see only your branding.</p>
                </div>

                <div class="service-card">
                    <div class="service-card-header">
                        <div class="service-icon-box">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
                                <polyline points="17 6 23 6 23 12"/>
                            </svg>
                        </div>
                        <h3>Scale Profit Margins</h3>
                    </div>
                    <p class="service-desc">Reduce operational overhead by 60% to 75% compared to local hires. Expand your capacity and increase bottom-line profitability without adding local fixed costs.</p>
                </div>
            </div>
            
            <div style="text-align: center; margin-top: 48px;">
                <a href="#contact" class="btn btn-primary">Partner With Us</a>
            </div>
        </div>
    </section>

    <!-- Security Hub Section -->
    <section class="security-section section-padding section-bg" id="security">
        <div class="container">
            <div class="section-header">
                <h2>Data Security Hub</h2>
                <p>Your financial data is protected by industry-leading security practices. We enforce strict data policies, local file containment, and secure cloud access controls to ensure safety and confidentiality.</p>
            </div>
            
            <div class="services-grid" style="margin-top: 48px; margin-bottom: 56px;">
                <div class="service-card">
                    <div class="service-card-header">
                        <div class="service-icon-box">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/>
                                <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                            </svg>
                        </div>
                        <h3>Zero Local Data Storage</h3>
                    </div>
                    <p class="service-desc">We log in securely to cloud platforms like QuickBooks or Xero. Our analysts do not store financial reports, PDF statements, or tax documents locally on physical devices in India.</p>
                </div>
                
                <div class="service-card">
                    <div class="service-card-header">
                        <div class="service-icon-box">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                                <polygon points="12 2 2 7 12 12 22 7 12 2"/>
                                <polyline points="2 17 12 22 22 17"/>
                                <polyline points="2 12 12 17 22 12"/>
                            </svg>
                        </div>
                        <h3>Encrypted Data Transmission</h3>
                    </div>
                    <p class="service-desc">All logins, operations, and file share transfers are conducted via TLS 1.2/1.3 and encrypted at rest with AES-256 standard protocols to keep your information secure.</p>
                </div>
                
                <div class="service-card">
                    <div class="service-card-header">
                        <div class="service-icon-box">
                            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2">
                                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                            </svg>
                        </div>
                        <h3>NDA & Staff Vetting</h3>
                    </div>
                    <p class="service-desc">Our finance experts undergo background screening and are required to sign strict, legally binding non-disclosure agreements before joining any client projects.</p>
                </div>
            </div>
            
            <div style="max-width: 800px; margin: 0 auto; display: flex; flex-direction: column; gap: 20px;">
                <div style="background: var(--bg-base); border: 1px solid var(--border-color); padding: 24px; border-radius: 8px;">
                    <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 8px; color: var(--color-primary);">Do you save our system passwords?</h4>
                    <p style="font-size: 14px; color: var(--text-muted);">No. We never collect or store master passwords. We access QuickBooks, Xero, or online platforms via standard multi-user client invites, or via password management systems like LastPass or 1Password where your team retains master administrative controls.</p>
                </div>
                <div style="background: var(--bg-base); border: 1px solid var(--border-color); padding: 24px; border-radius: 8px;">
                    <h4 style="font-size: 16px; font-weight: 700; margin-bottom: 8px; color: var(--color-primary);">Is our data stored in India?</h4>
                    <p style="font-size: 14px; color: var(--text-muted);">No. All client files are stored on secure cloud servers (usually hosted by Intuit, Xero, or secure U.S. data services). Our accountants simply query and edit these records on the cloud in real-time, leaving no local copies on Indian devices.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- How It Works Section -->
    <section class="how-we-work-section section-padding" id="how-it-works">
        <div class="container">
            <div class="section-header">
                <h2>Our 4-Step Overnight Delivery Model</h2>
                <p>Designed to leverage India-US time zones so your business runs efficiently 24/7 without delays.</p>
            </div>
            
            <div class="steps-timeline">
                <!-- Step 1 -->
                <div class="step-item">
                    <div class="step-number">01</div>
                    <div class="step-card">
                        <h3>Secure Onboarding</h3>
                        <p>We work with you to establish secure system access. We connect securely to your QuickBooks or Xero accounts without saving data locally. Complete configurations and assign protocols.</p>
                    </div>
                </div>
                
                <!-- Step 2 -->
                <div class="step-item">
                    <div class="step-number">02</div>
                    <div class="step-card">
                        <h3>Task Assignment (5:00 PM US time)</h3>
                        <p>Before closing your office for the evening, upload the day's receipts, invoices, timesheets, or assign specific back-office tasks through our secure document portal.</p>
                    </div>
                </div>
                
                <!-- Step 3 -->
                <div class="step-item">
                    <div class="step-number">03</div>
                    <div class="step-card">
                        <h3>Overnight Execution</h3>
                        <p>While you rest, our team of qualified accountants and data professionals in Ujjain, India works through the night reconciling feeds, balancing ledgers, and processing data.</p>
                    </div>
                </div>
                
                <!-- Step 4 -->
                <div class="step-item">
                    <div class="step-number">04</div>
                    <div class="step-card">
                        <h3>Morning Delivery (9:00 AM US time)</h3>
                        <p>Wake up to perfectly reconciled accounts, updated dashboard reports, and zero backlogs. Access feedback updates and enjoy balanced business operations.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Bookkeeping Pricing Section -->
    <section class="pricing-section section-padding section-bg" id="pricing">
        <div class="container">
            <div class="section-header">
                <h2>Bookkeeping Service Options & Plans</h2>
                <p>Select your monthly transaction volume to find the right service tier. Exact pricing is tailored to your business needs and discussed in detail during our call.</p>
            </div>
            <!-- Unified Pricing Calculator Unit -->
            <div class="pricing-calculator-unit">
                <!-- Interactive Transaction Slider (Top Control Panel) -->
                <div class="pricing-slider-container">
                    <h3>Find Your Matching Plan</h3>
                    <p>Drag the slider below to select your business's monthly transaction volume and see our recommended plan highlight:</p>
                    <div class="slider-wrapper">
                        <input type="range" min="100" max="2000" value="650" class="range-slider" id="transaction-slider">
                        <div class="range-labels">
                            <span>100 Transactions</span>
                            <span>500 Transactions</span>
                            <span>1,000 Transactions</span>
                            <span>1,500 Transactions</span>
                            <span>2,000+ Transactions</span>
                        </div>
                    </div>
                    
                    <div class="calc-result">
                        <div class="result-tier">
                            Selected Volume: <strong id="slider-val" class="text-gradient">650</strong> / month
                        </div>
                        <div class="result-tier">
                            Recommended: <span id="recommended-plan" class="result-plan-name">Standard Plan</span>
                        </div>
                    </div>
                </div>

                <div class="pricing-grid">
                    <!-- Basic Plan -->
                    <div class="pricing-card" id="plan-basic">
                        <h3>Basic</h3>
                        <div class="pricing-volume">Up to 300 transactions/month</div>

                        <p class="price-desc">Perfect for small growing startups requiring basic reconciliation support.</p>
                        <ul class="pricing-features">
                            <li>
                                <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                                Up to 300 transactions
                            </li>
                            <li>
                                <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                                Bank & Credit Card Reconciliation
                            </li>
                            <li>
                                <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                                Standard Balance Sheet & P&L
                            </li>
                            <li>
                                <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                                Email Support
                            </li>
                        </ul>
                        <a href="#contact" class="btn btn-secondary">Request Custom Quote</a>
                    </div>
                    
                    <!-- Standard Plan -->
                    <div class="pricing-card popular" id="plan-standard">
                        <div class="popular-badge">Recommended</div>
                        <h3>Standard</h3>
                        <div class="pricing-volume">Up to 1,000 transactions/month</div>

                        <p class="price-desc">Best for established small businesses requiring structured reporting & accounts management.</p>
                        <ul class="pricing-features">
                            <li>
                                <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                                Up to 1,000 transactions
                            </li>
                            <li>
                                <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                                Extended reconciliations (AP/AR Matching)
                            </li>
                            <li>
                                <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                                Weekly Cash Flow Reports
                            </li>
                            <li>
                                <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                                Dedicated Accountant Lead
                            </li>
                        </ul>
                        <a href="#contact" class="btn btn-primary">Schedule Discovery Call</a>
                    </div>
                    
                    <!-- Premium Plan -->
                    <div class="pricing-card" id="plan-premium">
                        <h3>Premium</h3>
                        <div class="pricing-volume">Unlimited transactions/month</div>

                        <p class="price-desc">Designed for scaling companies with complex accounts and reporting needs.</p>
                        <ul class="pricing-features">
                            <li>
                                <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                                Unlimited Transactions
                            </li>
                            <li>
                                <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                                Dedicated Financial Analyst
                            </li>
                            <li>
                                <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                                Custom integrations (Bill.com, Gusto)
                            </li>
                            <li>
                                <svg viewBox="0 0 24 24"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                                Forecasting & Budget Insights
                            </li>
                        </ul>
                        <a href="#contact" class="btn btn-secondary">Request Custom Quote</a>
                    </div>
                </div>
            </div>
            
            <!-- Cost vs. Value ROI Calculator Section -->
            <div class="roi-section" style="margin-top: 80px; border-top: 1px solid var(--border-color); padding-top: 80px;">
                <div class="section-header" style="margin-bottom: 48px;">
                    <span class="badge-accent">Cost Comparison</span>
                    <h3 style="font-size: 32px; margin-top: 12px; margin-bottom: 16px; letter-spacing: -0.5px;">In-House U.S. Hire vs. San India Outsourcing</h3>
                    <p style="font-size: 15px; max-width: 680px; margin: 0 auto;">In the midst of a historic U.S. accountant shortage, building domestic capacity is slower and more expensive than ever. See how the numbers compare side by side.</p>
                </div>
                
                <div class="roi-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 40px; text-align: left; max-width: 960px; margin: 0 auto 40px auto;">
                    <!-- US Hire Column -->
                    <div class="roi-card" style="background: var(--bg-base); border: 1px solid var(--border-color); border-radius: 8px; padding: 40px; box-shadow: var(--shadow-subtle);">
                        <h4 style="font-size: 20px; font-weight: 700; margin-bottom: 8px; color: var(--color-primary); display: flex; align-items: center; gap: 10px;">
                            <span style="display: inline-flex; width: 8px; height: 8px; background: #EF4444; border-radius: 50%;"></span>
                            U.S. In-House Hire
                        </h4>
                        <div class="roi-cost" style="font-family: var(--font-head); font-size: 36px; font-weight: 800; color: #EF4444; margin-bottom: 24px;">
                            $4,000 - $6,000<span style="font-size: 14px; font-weight: 500; color: var(--text-gray); font-family: var(--font-body);"> / month</span>
                        </div>
                        <ul style="list-style: none; display: flex; flex-direction: column; gap: 14px; margin-bottom: 30px; border-top: 1px solid var(--border-color); padding-top: 20px;">
                            <li style="font-size: 13.5px; display: flex; align-items: flex-start; gap: 10px; color: var(--text-muted);">
                                <svg viewBox="0 0 24 24" width="16" height="16" style="fill: #EF4444; flex-shrink: 0; margin-top: 3px;"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
                                <span><strong>High Base Salary:</strong> $48,000 - $72,000 annual payroll burden.</span>
                            </li>
                            <li style="font-size: 13.5px; display: flex; align-items: flex-start; gap: 10px; color: var(--text-muted);">
                                <svg viewBox="0 0 24 24" width="16" height="16" style="fill: #EF4444; flex-shrink: 0; margin-top: 3px;"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
                                <span><strong>Employment Overhead:</strong> Additional 20-30% for benefits, payroll taxes, healthcare, and office space.</span>
                            </li>
                            <li style="font-size: 13.5px; display: flex; align-items: flex-start; gap: 10px; color: var(--text-muted);">
                                <svg viewBox="0 0 24 24" width="16" height="16" style="fill: #EF4444; flex-shrink: 0; margin-top: 3px;"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
                                <span><strong>Hiring Obstacles:</strong> The U.S. accounting shortage makes finding qualified local professionals slow and highly competitive.</span>
                            </li>
                            <li style="font-size: 13.5px; display: flex; align-items: flex-start; gap: 10px; color: var(--text-muted);">
                                <svg viewBox="0 0 24 24" width="16" height="16" style="fill: #EF4444; flex-shrink: 0; margin-top: 3px;"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>
                                <span><strong>Single Point of Failure:</strong> Operational disruption if your sole bookkeeper falls ill, takes leave, or resigns.</span>
                            </li>
                        </ul>
                    </div>
                    
                    <!-- San India Column -->
                    <div class="roi-card" style="background: var(--bg-base); border: 1px solid var(--color-accent); border-radius: 8px; padding: 40px; box-shadow: var(--shadow-card); position: relative;">
                        <div style="position: absolute; top: -14px; right: 24px; background: var(--color-accent); color: #FFFFFF; font-family: var(--font-head); font-size: 11px; font-weight: 700; text-transform: uppercase; padding: 5px 12px; border-radius: 30px; letter-spacing: 0.5px;">60% - 75% Savings</div>
                        <h4 style="font-size: 20px; font-weight: 700; margin-bottom: 8px; color: var(--color-primary); display: flex; align-items: center; gap: 10px;">
                            <span style="display: inline-flex; width: 8px; height: 8px; background: var(--color-emerald); border-radius: 50%;"></span>
                            San India Outsourcing
                        </h4>
                        <div class="roi-cost" style="font-family: var(--font-head); font-size: 36px; font-weight: 800; color: var(--color-accent); margin-bottom: 24px;">
                            Custom Pricing<span style="font-size: 14px; font-weight: 500; color: var(--text-gray); font-family: var(--font-body);"> / based on volume</span>
                        </div>
                        <ul style="list-style: none; display: flex; flex-direction: column; gap: 14px; margin-bottom: 30px; border-top: 1px solid var(--border-color); padding-top: 20px;">
                            <li style="font-size: 13.5px; display: flex; align-items: flex-start; gap: 10px; color: var(--text-muted);">
                                <svg viewBox="0 0 24 24" width="16" height="16" style="fill: var(--color-emerald); flex-shrink: 0; margin-top: 3px;"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                                <span><strong>Transaction-Based Tiers:</strong> Pay only for your actual volume (Basic, Standard, or Premium).</span>
                            </li>
                            <li style="font-size: 13.5px; display: flex; align-items: flex-start; gap: 10px; color: var(--text-muted);">
                                <svg viewBox="0 0 24 24" width="16" height="16" style="fill: var(--color-emerald); flex-shrink: 0; margin-top: 3px;"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                                <span><strong>Zero Employment Overhead:</strong> No local benefits, office space lease, payroll taxes, or software licenses to fund.</span>
                            </li>
                            <li style="font-size: 13.5px; display: flex; align-items: flex-start; gap: 10px; color: var(--text-muted);">
                                <svg viewBox="0 0 24 24" width="16" height="16" style="fill: var(--color-emerald); flex-shrink: 0; margin-top: 3px;"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                                <span><strong>Continuous Team Availability:</strong> Backed by a full analyst team in Ujjain under Sanjay & Aijaz, avoiding single-point-of-failure issues.</span>
                            </li>
                            <li style="font-size: 13.5px; display: flex; align-items: flex-start; gap: 10px; color: var(--text-muted);">
                                <svg viewBox="0 0 24 24" width="16" height="16" style="fill: var(--color-emerald); flex-shrink: 0; margin-top: 3px;"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/></svg>
                                <span><strong>Time Zone Arbitrage:</strong> While your local operations close, our team runs your reconciliations through the night.</span>
                            </li>
                        </ul>
                    </div>
                </div>
                
                <div class="roi-summary-block" style="background: var(--bg-offset); border: 1px solid var(--border-color); border-radius: 8px; padding: 24px; max-width: 960px; margin: 0 auto; text-align: center;">
                    <p style="font-family: var(--font-head); font-size: 18px; font-weight: 700; color: var(--color-primary);">
                        🚀 <span class="text-gradient">Get a full bookkeeping team for less than the cost of one part-time U.S. hire.</span>
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- Client Testimonials Section -->
    <section class="testimonials-section section-padding">
        <div class="container">
            <div class="section-header">
                <h2>Client Testimonials</h2>
                <p>Read experiences from actual businesses outsourcing back-office workloads to San India.</p>
            </div>
            
            <div class="testimonials-grid">
                <div class="testimonial-card">
                    <p class="testimonial-content">“San India handles all our daily reconciliations overnight. We wake up to perfectly balanced books every single morning. It has allowed us to accelerate our month-end closings dramatically.”</p>
                    <div class="testimonial-client">
                        <div class="client-name">Sarah M.</div>
                        <div class="client-industry">E-commerce Retailer</div>
                    </div>
                </div>
                <div class="testimonial-card">
                    <p class="testimonial-content">“Working with Sanjay and Aijaz has resolved our accounting talent shortage. They do high-quality payroll processing and standard bookkeeping support. Highly recommended partners.”</p>
                    <div class="testimonial-client">
                        <div class="client-name">Michael K.</div>
                        <div class="client-industry">CPA Firm Partner</div>
                    </div>
                </div>
                <div class="testimonial-card">
                    <p class="testimonial-content">“Reliable, secure, and cost-effective. Their overnight back-office processing keeps our overhead low while ensuring our CRM entries and databases are accurate before morning.”</p>
                    <div class="testimonial-client">
                        <div class="client-name">David L.</div>
                        <div class="client-industry">Logistics Group Owner</div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Contact & Booking Section -->
    <section class="contact-section section-padding" id="contact">
        <div class="container">
            <div class="contact-grid">
                <div class="contact-info">
                    <h2>Get in Touch</h2>
                    <p>Ready to balance your books overnight? Contact our team or use the interactive schedule widget to book your discovery call.</p>
                    
                    <div class="info-list">
                        <!-- Address -->
                        <div class="info-item">
                            <div class="info-icon">
                                <svg viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                            </div>
                            <div class="info-details">
                                <h4>Headquarters</h4>
                                <p>55 Varruchi Marg, Freeganj<br>Ujjain, Madhya Pradesh 456010<br>India</p>
                            </div>
                        </div>
                        
                        <!-- Emails -->
                        <div class="info-item">
                            <div class="info-icon">
                                <svg viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
                            </div>
                            <div class="info-details">
                                <h4>Email Contacts</h4>
                                <p><a href="mailto:sanjay@san-india.com">sanjay@san-india.com</a></p>
                                <p><a href="mailto:aijaz@san-india.com">aijaz@san-india.com</a></p>
                            </div>
                        </div>
                        
                        <!-- Phones -->
                        <div class="info-item">
                            <div class="info-icon">
                                <svg viewBox="0 0 24 24"><path d="M6.62 10.79a15.149 15.149 0 0 0 6.59 6.59l2.2-2.2c.28-.28.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                            </div>
                            <div class="info-details">
                                <h4>Phone Support</h4>
                                <p>+91-9425093237</p>
                                <p>+91-9425093238</p>
                                <div class="us-placeholder">
                                    <svg viewBox="0 0 24 24" width="12" height="12" style="fill: currentColor;"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
                                    U.S. Virtual Phone Line: [TBD - Coming Soon]
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <!-- Interactive Scheduling Mock Widget -->
                <div class="scheduler-card" id="home-scheduler-card">
                    <div class="scheduler-header">
                        <div class="scheduler-avatar">SS</div>
                        <div class="scheduler-title">
                            <h4>Schedule Discovery Meeting</h4>
                            <p>Sanjay Sharma / Owner</p>
                        </div>
                    </div>
                    
                    <div class="scheduler-calendar">
                        <div class="calendar-months">
                            <span>June 2026</span>
                            <span style="color: var(--text-gray); cursor: not-allowed;">Next &gt;</span>
                        </div>
                        <div class="calendar-grid" id="calendar-days">
                            <span class="day-header">Su</span>
                            <span class="day-header">Mo</span>
                            <span class="day-header">Tu</span>
                            <span class="day-header">We</span>
                            <span class="day-header">Th</span>
                            <span class="day-header">Fr</span>
                            <span class="day-header">Sa</span>
                            
                            <!-- Calendar Days Mock -->
                            <button class="calendar-day" disabled>31</button>
                            <button class="calendar-day active-day" data-day="1">1</button>
                            <button class="calendar-day active-day" data-day="2">2</button>
                            <button class="calendar-day active-day" data-day="3">3</button>
                            <button class="calendar-day active-day" data-day="4">4</button>
                            <button class="calendar-day active-day" data-day="5">5</button>
                            <button class="calendar-day" disabled>6</button>
                            <button class="calendar-day" disabled>7</button>
                            <button class="calendar-day active-day" data-day="8">8</button>
                            <button class="calendar-day active-day" data-day="9">9</button>
                            <button class="calendar-day active-day" data-day="10">10</button>
                            <button class="calendar-day active-day" data-day="11">11</button>
                            <button class="calendar-day active-day" data-day="12">12</button>
                            <button class="calendar-day" disabled>13</button>
                            <button class="calendar-day" disabled>14</button>
                            <button class="calendar-day active-day" data-day="15">15</button>
                            <button class="calendar-day active-day" data-day="16">16</button>
                            <button class="calendar-day active-day" data-day="17">17</button>
                            <button class="calendar-day active-day" data-day="18">18</button>
                            <button class="calendar-day active-day" data-day="19">19</button>
                            <button class="calendar-day" disabled>20</button>
                            <button class="calendar-day" disabled>21</button>
                            <button class="calendar-day active-day" data-day="22">22</button>
                            <button class="calendar-day active-day" data-day="23">23</button>
                            <button class="calendar-day active-day" data-day="24">24</button>
                            <button class="calendar-day active-day" data-day="25">25</button>
                            <button class="calendar-day active-day" data-day="26">26</button>
                            <button class="calendar-day" disabled>27</button>
                            <button class="calendar-day" disabled>28</button>
                            <button class="calendar-day active-day" data-day="29">29</button>
                            <button class="calendar-day active-day" data-day="30">30</button>
                            <button class="calendar-day" disabled>1</button>
                        </div>
                    </div>
                    
                    <div class="time-slots" id="slots-container">
                        <div class="time-slot" data-time="09:00 AM EST">09:00 AM EST</div>
                        <div class="time-slot" data-time="11:30 AM EST">11:30 AM EST</div>
                        <div class="time-slot" data-time="03:00 PM EST">03:00 PM EST</div>
                    </div>
                    
                    <button class="btn btn-primary scheduler-confirm" id="confirm-booking-btn" disabled>Select a Date & Time</button>
                </div>
            </div>
        </div>
    </section>
    </main>

    <!-- Footer -->
    <footer>
        <div class="container">
            <div class="footer-grid">
                <div class="footer-brand">
                    <a href="#home" class="logo">
                        <img src="https://san-india.com/wp-content/uploads/2020/09/san.png" alt="San India Logo">
                        <span>SAN INDIA</span>
                    </a>
                    <p>Providing reliable, secure, and professional overnight bookkeeping and back-office services for U.S. businesses and CPA firms.</p>
                </div>
                <div class="footer-links">
                    <h4>Quick Links</h4>
                    <ul>
                        <li><a href="#about">About Us</a></li>
                        <li><a href="#services">Services</a></li>
                        <li><a href="#industries">Industries We Serve</a></li>
                        <li><a href="#cpa-firms">CPA Partnerships</a></li>
                        <li><a href="#security">Security Hub</a></li>
                    </ul>
                </div>
                <div class="footer-security">
                    <h4>Secure Transactions</h4>
                    <p>All data access is conducted via secure networks. We enforce strict local file containment guidelines and robust encryption standards.</p>
                    <div class="security-row">
                        <div class="security-badge">
                            <svg viewBox="0 0 24 24"><path d="M12 2L1 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-11-5zm-1 15l-4-4 1.41-1.41L9 14.17l5.59-5.59L16 10l-7 7z"/></svg>
                            256-Bit SSL
                        </div>
                        <a href="#security" class="security-badge" style="text-decoration: none;">
                            <svg viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>
                            Data Security Policy
                        </a>
                    </div>
                </div>
            </div>
            
            <div class="footer-bottom">
                <p>&copy; 2026 San India. All Rights Reserved. Ujjain, Madhya Pradesh, India.</p>
                <div class="footer-bottom-links">
                    <a href="#security">Data Security Policy</a>
                    <a href="#contact">Privacy Policy</a>
                </div>
            </div>
        </div>
    <script>
        // Sticky Header scroll styling
        window.addEventListener('scroll', function() {
            const header = document.getElementById('main-header');
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            // Only update active links based on scroll if home view is active
            const hash = window.location.hash || '#home';
            const homeHashes = ['#home', '#about', '#services', '#pricing', '#contact'];
            if (!homeHashes.includes(hash)) {
                return;
            }
            
            const sections = document.querySelectorAll('#view-home section');
            const navLinks = document.querySelectorAll('nav > a');
            
            let currentSec = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (window.scrollY >= sectionTop - 120) {
                    currentSec = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                if (href === `#${currentSec}` || (href === '#home' && currentSec === 'home')) {
                    link.classList.add('active');
                }
            });
        });

        // Client-side Router for SPA subpages
        function router() {
            const hash = window.location.hash || '#home';
            
            // Map subview IDs
            const views = {
                '#home': 'view-home',
                '#about': 'view-home',
                '#services': 'view-home',
                '#pricing': 'view-home',
                '#contact': 'view-home',
                '#cpa-firms': 'view-cpa-firms',
                '#security': 'view-security',
                '#industries': 'view-industries'
            };
            
            const activeViewId = views[hash] || 'view-home';
            
            // Toggle view visibility
            document.querySelectorAll('.spa-view').forEach(view => {
                if (view.id === activeViewId) {
                    view.style.display = 'block';
                } else {
                    view.style.display = 'none';
                }
            });
            
            // Update active state in nav links
            document.querySelectorAll('nav a').forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                if (href === hash || (hash === '#home' && href === '#home')) {
                    link.classList.add('active');
                }
            });
            
            // Scroll control
            if (activeViewId === 'view-home') {
                if (hash !== '#home') {
                    const target = document.querySelector(hash);
                    if (target) {
                        // Wait a tick for rendering display:block if switching view
                        setTimeout(() => {
                            target.scrollIntoView({ behavior: 'smooth' });
                        }, 50);
                        return;
                    }
                }
            }
            
            // For main views, reset scroll position to top
            window.scrollTo({ top: 0, behavior: 'instant' });
        }
        
        window.addEventListener('hashchange', router);
        // Run router immediately on load
        router();

        // Mobile Menu Toggle
        const menuBtn = document.getElementById('menu-btn');
        const navbar = document.getElementById('navbar');
        
        menuBtn.addEventListener('click', () => {
            navbar.classList.toggle('open');
            menuBtn.classList.toggle('active');
        });

        // Close mobile menu when clicking nav link
        document.querySelectorAll('nav a').forEach(link => {
            link.addEventListener('click', () => {
                navbar.classList.remove('open');
                menuBtn.classList.remove('active');
            });
        });

        // Bookkeeping Pricing Calculator Slider logic (Home View)
        const slider = document.getElementById('transaction-slider');
        const sliderVal = document.getElementById('slider-val');
        const recommendedPlan = document.getElementById('recommended-plan');
        
        const planBasicCard = document.getElementById('plan-basic');
        const planStandardCard = document.getElementById('plan-standard');
        const planPremiumCard = document.getElementById('plan-premium');

        function updatePricingPlan(val) {
            if (sliderVal) sliderVal.innerText = val === 2000 ? '2,000+' : val;
            
            // Remove active style from cards
            if (planBasicCard) planBasicCard.classList.remove('popular');
            if (planStandardCard) planStandardCard.classList.remove('popular');
            if (planPremiumCard) planPremiumCard.classList.remove('popular');
            
            // Remove recommended badge from DOM if present, to place it correctly
            document.querySelectorAll('.popular-badge').forEach(b => b.remove());

            // Set all buttons to secondary first
            const basicBtn = planBasicCard ? planBasicCard.querySelector('.btn') : null;
            const standardBtn = planStandardCard ? planStandardCard.querySelector('.btn') : null;
            const premiumBtn = planPremiumCard ? planPremiumCard.querySelector('.btn') : null;
            
            if (basicBtn) basicBtn.className = 'btn btn-secondary';
            if (standardBtn) standardBtn.className = 'btn btn-secondary';
            if (premiumBtn) premiumBtn.className = 'btn btn-secondary';

            if (val <= 300) {
                if (recommendedPlan) {
                    recommendedPlan.innerText = 'Basic Plan';
                    recommendedPlan.style.color = '#4F46E5';
                    recommendedPlan.style.background = 'rgba(79, 70, 229, 0.08)';
                }
                if (planBasicCard) planBasicCard.classList.add('popular');
                if (basicBtn) basicBtn.className = 'btn btn-primary';
                if (planBasicCard) addBadge(planBasicCard);
            } else if (val <= 1000) {
                if (recommendedPlan) {
                    recommendedPlan.innerText = 'Standard Plan';
                    recommendedPlan.style.color = '#4F46E5';
                    recommendedPlan.style.background = 'rgba(79, 70, 229, 0.08)';
                }
                if (planStandardCard) planStandardCard.classList.add('popular');
                if (standardBtn) standardBtn.className = 'btn btn-primary';
                if (planStandardCard) addBadge(planStandardCard);
            } else {
                if (recommendedPlan) {
                    recommendedPlan.innerText = 'Premium Plan';
                    recommendedPlan.style.color = '#4F46E5';
                    recommendedPlan.style.background = 'rgba(79, 70, 229, 0.08)';
                }
                if (planPremiumCard) planPremiumCard.classList.add('popular');
                if (premiumBtn) premiumBtn.className = 'btn btn-primary';
                if (planPremiumCard) addBadge(planPremiumCard);
            }
        }

        if (slider) {
            slider.addEventListener('input', function() {
                updatePricingPlan(parseInt(this.value));
            });
            
            // Initialize on load to sync slider state with recommendations
            updatePricingPlan(parseInt(slider.value));
        }
        
        function addBadge(card) {
            const badge = document.createElement('div');
            badge.className = 'popular-badge';
            badge.innerText = 'Recommended';
            card.insertBefore(badge, card.firstChild);
        }

        // Interactive Scheduler Mock Widget Logic (Home View)
        const calendarDays = document.getElementById('calendar-days');
        const slotsContainer = document.getElementById('slots-container');
        const confirmBtn = document.getElementById('confirm-booking-btn');
        let selectedDayElement = null;
        let selectedTimeElement = null;

        if (calendarDays) {
            calendarDays.addEventListener('click', function(e) {
                const target = e.target;
                if (target.classList.contains('active-day')) {
                    // Clear previous day selection
                    if (selectedDayElement) {
                        selectedDayElement.classList.remove('selected');
                    }
                    
                    selectedDayElement = target;
                    target.classList.add('selected');
                    
                    // Show time slots
                    slotsContainer.classList.add('show');
                    
                    // Reset button state
                    confirmBtn.disabled = true;
                    confirmBtn.innerText = 'Select a Time Slot';
                    
                    if (selectedTimeElement) {
                        selectedTimeElement.classList.remove('selected');
                        selectedTimeElement = null;
                    }
                }
            });
        }

        if (slotsContainer) {
            slotsContainer.addEventListener('click', function(e) {
                const target = e.target;
                if (target.classList.contains('time-slot')) {
                    if (selectedTimeElement) {
                        selectedTimeElement.classList.remove('selected');
                    }
                    
                    selectedTimeElement = target;
                    target.classList.add('selected');
                    
                    // Enable confirm button
                    confirmBtn.disabled = false;
                    const day = selectedDayElement.getAttribute('data-day');
                    const time = target.getAttribute('data-time');
                    confirmBtn.innerText = `Confirm: June ${day} at ${time}`;
                }
            });
        }

        if (confirmBtn) {
            confirmBtn.addEventListener('click', function() {
                if (selectedDayElement && selectedTimeElement) {
                    const day = selectedDayElement.getAttribute('data-day');
                    const time = selectedTimeElement.getAttribute('data-time');
                    
                    // Show dynamic success display
                    const card = document.getElementById('home-scheduler-card');
                    card.innerHTML = `
                        <div style="text-align: center; padding: 40px 0;">
                            <svg viewBox="0 0 24 24" width="54" height="54" style="fill: var(--color-emerald); margin-bottom: 20px;">
                                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                            </svg>
                            <h4 style="font-family: var(--font-head); font-size: 20px; font-weight: 700; margin-bottom: 8px; color: var(--color-primary);">Discovery Call Requested</h4>
                            <p style="font-size: 14px; color: var(--text-muted); margin-bottom: 20px;">Your appointment has been mock-scheduled for:<br><strong style="color: var(--color-accent);">June ${day}, 2026 at ${time}</strong></p>
                            <p style="font-size: 12px; color: var(--text-gray); line-height: 1.6; max-width: 380px; margin: 0 auto;">In a production environment, this scheduler connects directly to Calendly or Cal.com, automatically syncing with Sanjay Sharma's availability.</p>
                            <button class="btn btn-secondary" onclick="resetScheduler()" style="margin-top: 24px; border-radius: 6px; padding: 10px 20px;">Book Another Meeting</button>
                        </div>
                    `;
                }
            });
        }

        function resetScheduler() {
            window.location.reload();
        }


    </script>
</body>
</html>
```
