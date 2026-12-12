document.addEventListener('DOMContentLoaded', () => {

    // =========================================
    // 1. Light Primary / Dark Switch Theme Toggle
    // =========================================
    const htmlEl = document.documentElement;
    const themeBtns = [
        document.getElementById('theme-toggle'),
        document.getElementById('theme-toggle-mobile')
    ].filter(Boolean);
    const themeIcons = [
        document.getElementById('theme-icon'),
        document.getElementById('theme-icon-mobile')
    ].filter(Boolean);

    function syncThemeIcons() {
        const isDark = htmlEl.classList.contains('dark');
        themeIcons.forEach(icon => {
            icon.className = isDark
                ? 'bi bi-sun-fill text-amber-400 text-lg'
                : 'bi bi-moon-stars-fill text-slate-700 text-lg';
        });
    }

    syncThemeIcons();

    themeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            htmlEl.classList.toggle('dark');
            const isDark = htmlEl.classList.contains('dark');
            localStorage.setItem('padhteraho-theme', isDark ? 'dark' : 'light');
            syncThemeIcons();
        });
    });

    // =========================================
    // 2. Subtle Animated Particle Network Canvas
    // =========================================
    const canvas = document.getElementById('bg-particles');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let particles = [];
        const count = window.innerWidth < 768 ? 22 : 42;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                vx: (Math.random() - 0.5) * 0.45,
                vy: (Math.random() - 0.5) * 0.45,
                r: Math.random() * 2 + 1.2
            });
        }

        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            const isDark = htmlEl.classList.contains('dark');
            const dotColor = isDark ? 'rgba(96, 165, 250, 0.45)' : 'rgba(37, 99, 235, 0.25)';
            const lineColor = isDark ? 'rgba(96, 165, 250, 0.12)' : 'rgba(37, 99, 235, 0.08)';

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
                if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = dotColor;
                ctx.fill();

                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dist = Math.hypot(p.x - p2.x, p.y - p2.y);
                    if (dist < 140) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.strokeStyle = lineColor;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(draw);
        };
        draw();
    }

    // =========================================
    // 3. Mobile Navigation Toggle
    // =========================================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileMenuIcon = document.getElementById('mobile-menu-icon');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    mobileMenuBtn.addEventListener('click', () => {
        const isHidden = mobileMenu.classList.toggle('hidden');
        mobileMenuIcon.className = isHidden ? 'bi bi-list text-2xl' : 'bi bi-x-lg text-2xl';
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            mobileMenuIcon.className = 'bi bi-list text-2xl';
        });
    });

    // =========================================
    // 4. Navbar Scroll Effect & Progress Bar
    // =========================================
    const navbar = document.getElementById('navbar');
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('back-to-top');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;

        scrollProgress.style.width = `${progress}%`;

        if (scrollY > 30) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }

        if (scrollY > 500) {
            backToTopBtn.classList.remove('opacity-0', 'invisible');
            backToTopBtn.classList.add('opacity-100', 'visible');
        } else {
            backToTopBtn.classList.add('opacity-0', 'invisible');
            backToTopBtn.classList.remove('opacity-100', 'visible');
        }
    });

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // =========================================
    // 5. Dynamic Footer Year
    // =========================================
    document.getElementById('year').textContent = new Date().getFullYear();

    // =========================================
    // 6. Scroll Reveal + Animated Counters
    // =========================================
    const revealElements = document.querySelectorAll('.reveal');
    const counters = document.querySelectorAll('.counter');
    let countersStarted = false;

    const animateCounters = () => {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 1100;
            const startTime = performance.now();

            const update = (now) => {
                const ratio = Math.min((now - startTime) / duration, 1);
                counter.textContent = Math.floor(ratio * target);
                if (ratio < 1) requestAnimationFrame(update);
                else counter.textContent = target;
            };
            requestAnimationFrame(update);
        });
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                if (!countersStarted && entry.target.querySelector('.counter')) {
                    countersStarted = true;
                    animateCounters();
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    // =========================================
    // 7. Subtle 3D Tilt on Hero Phone (Desktop)
    // =========================================
    const heroPhone = document.getElementById('hero-phone');
    if (heroPhone && window.matchMedia('(pointer: fine)').matches) {
        heroPhone.addEventListener('mousemove', (e) => {
            const rect = heroPhone.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            heroPhone.style.transform = `perspective(900px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;
        });
        heroPhone.addEventListener('mouseleave', () => {
            heroPhone.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg)';
        });
    }

    // =========================================
    // 8. Interactive Learning Tracks
    // =========================================
    const tracksData = {
        web: {
            badge: 'Most Popular Track',
            title: 'Full-Stack Web Development',
            desc: 'Go from HTML & CSS fundamentals to building modern responsive web apps with JavaScript, React, and Backend APIs.',
            topics: ['HTML5 & Modern CSS', 'Tailwind & Bootstrap', 'JavaScript ES6+', 'React & State Management', 'Node.js & Databases'],
            icon: 'bi-code-slash',
            color: 'text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border-cyan-500/20'
        },
        android: {
            badge: 'Mobile Engineering',
            title: 'Android App Development',
            desc: 'Learn how to design, build, and publish native Android apps using Kotlin, Jetpack Compose, and clean architecture.',
            topics: ['Java & Kotlin Basics', 'XML & Jetpack Compose', 'Activities & Navigation', 'REST APIs & Retrofit', 'Publishing Your APK'],
            icon: 'bi-android2',
            color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20'
        },
        dsa: {
            badge: 'Interview Ready',
            title: 'DSA & Placement Preparation',
            desc: 'Master Data Structures & Algorithms step by step with curated video explanations and quick-revision PDF cheatsheets.',
            topics: ['Arrays & Strings', 'Recursion & Backtracking', 'Linked Lists, Stacks & Queues', 'Trees & Graphs', 'Dynamic Programming'],
            icon: 'bi-cpu-fill',
            color: 'text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20'
        },
        data: {
            badge: 'High Growth Field',
            title: 'Data Analytics & Python',
            desc: 'Analyze real-world datasets using Python, SQL, Excel, and Power BI with structured beginner-to-pro roadmaps.',
            topics: ['Python Fundamentals', 'SQL Queries & Joins', 'NumPy & Pandas', 'Data Visualization', 'Portfolio Projects'],
            icon: 'bi-bar-chart-line-fill',
            color: 'text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/20'
        }
    };

    const trackTabs = document.querySelectorAll('.track-tab');
    const trackDisplay = document.getElementById('track-display');

    function renderTrack(key) {
        const t = tracksData[key];
        trackDisplay.innerHTML = `
            <div class="grid md:grid-cols-12 gap-8 items-center">
                <div class="md:col-span-7">
                    <span class="inline-block text-xs font-mono uppercase tracking-wider px-3 py-1 rounded-full border ${t.color} mb-4">${t.badge}</span>
                    <h3 class="font-display text-2xl md:text-3xl font-bold text-slate-900 dark:text-white mb-3">${t.title}</h3>
                    <p class="text-slate-600 dark:text-slate-400 leading-relaxed mb-6">${t.desc}</p>
                    <a href="#download" class="inline-flex items-center gap-2 text-sm font-semibold text-brand-blue dark:text-brand-cyan hover:underline">
                        Start this track in the app <i class="bi bi-arrow-right"></i>
                    </a>
                </div>
                <div class="md:col-span-5 bg-slate-100/80 dark:bg-slate-900/70 border border-slate-200 dark:border-white/10 rounded-2xl p-6">
                    <div class="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4 flex items-center gap-2">
                        <i class="bi ${t.icon} text-brand-blue dark:text-brand-cyan"></i> Included Modules
                    </div>
                    <ul class="space-y-3">
                        ${t.topics.map(topic => `
                            <li class="flex items-center gap-3 text-sm text-slate-800 dark:text-slate-200">
                                <i class="bi bi-check-circle-fill text-brand-green text-xs"></i>
                                <span>${topic}</span>
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        `;
    }

    trackTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            trackTabs.forEach(b => b.classList.remove('active'));
            tab.classList.add('active');
            renderTrack(tab.getAttribute('data-track'));
        });
    });

    renderTrack('web');

    // =========================================
    // 9. Interactive App Preview Switcher
    // =========================================
    const previewBtns = document.querySelectorAll('.preview-btn');
    const previewImg = document.getElementById('preview-phone-img');
    const previewCaption = document.getElementById('preview-caption');

    previewBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            previewBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const newSrc = btn.getAttribute('data-screen');
            const newTitle = btn.getAttribute('data-title');

            previewImg.style.opacity = '0.2';
            setTimeout(() => {
                previewImg.src = newSrc;
                previewCaption.textContent = newTitle;
                previewImg.style.opacity = '1';
            }, 150);
        });
    });

    // =========================================
    // 10. FAQ Accordion
    // =========================================
    document.querySelectorAll('.faq-trigger').forEach(trigger => {
        trigger.addEventListener('click', () => {
            const content = trigger.nextElementSibling;
            const icon = trigger.querySelector('i');
            const isOpen = !content.classList.contains('hidden');

            document.querySelectorAll('.faq-content').forEach(c => c.classList.add('hidden'));
            document.querySelectorAll('.faq-trigger i').forEach(i => i.classList.remove('rotate-180'));

            if (!isOpen) {
                content.classList.remove('hidden');
                icon.classList.add('rotate-180');
            }
        });
    });

    // =========================================
    // 11. Share Button + Toast Notification
    // =========================================
    const copyShareBtn = document.getElementById('copy-share-btn');
    const toast = document.getElementById('toast');

    if (copyShareBtn && toast) {
        copyShareBtn.addEventListener('click', async () => {
            try {
                if (navigator.share) {
                    await navigator.share({
                        title: 'PadhteRaho — Android Learning App',
                        text: 'Check out PadhteRaho for curated video lectures, roadmaps, and PDF notes!',
                        url: window.location.href
                    });
                } else {
                    await navigator.clipboard.writeText(window.location.href);
                    toast.classList.remove('opacity-0', 'pointer-events-none');
                    setTimeout(() => {
                        toast.classList.add('opacity-0', 'pointer-events-none');
                    }, 2600);
                }
            } catch (err) {
                console.log('Share cancelled or clipboard unavailable');
            }
        });
    }

    // =========================================
    // 12. GitHub API: ONLY Total Downloads + Latest APK Info
    // =========================================
    const allReleasesUrl = 'https://api.github.com/repos/adityasaini404/PadhteRaho-Apk/releases?per_page=100';

    const loadingState = document.getElementById('download-loading');
    const successState = document.getElementById('download-success');
    const errorState = document.getElementById('download-error');
    const heroVersionInfo = document.getElementById('hero-version-info');

    const heroTotalDownloads = document.getElementById('hero-total-downloads');
    const totalDownloadsEl = document.getElementById('total-downloads');

    const downloadBtn = document.getElementById('apk-download-btn');
    const releaseBtn = document.getElementById('github-release-btn');
    const versionSpan = document.getElementById('apk-version');
    const sizeSpan = document.getElementById('apk-size');
    const dateSpan = document.getElementById('apk-date');
    const releaseNotesBox = document.getElementById('release-notes-box');
    const releaseNotesText = document.getElementById('release-notes-text');

    function formatBytes(bytes, decimals = 2) {
        if (!+bytes) return '0 MB';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`;
    }

    function formatDate(dateString) {
        return new Date(dateString).toLocaleDateString(undefined, {
            year: 'numeric', month: 'short', day: 'numeric'
        });
    }

    async function fetchReleases() {
        try {
            const response = await fetch(allReleasesUrl);
            if (!response.ok) throw new Error(`GitHub API error: ${response.status}`);

            const releases = await response.json();
            if (!Array.isArray(releases) || releases.length === 0) {
                throw new Error('No releases found.');
            }

            // Sum downloads across all releases (v1 to latest) — only total is displayed
            let totalDownloads = 0;
            releases.forEach(rel => {
                const apkAssets = (rel.assets || []).filter(a => a.name.endsWith('.apk'));
                apkAssets.forEach(a => {
                    totalDownloads += (a.download_count || 0);
                });
            });

            const formattedTotal = totalDownloads.toLocaleString();
            heroTotalDownloads.textContent = `${formattedTotal}+`;
            totalDownloadsEl.textContent = `${formattedTotal}+`;

            const latest = releases[0];
            const latestApk = (latest.assets || []).find(asset => asset.name.endsWith('.apk'));

            heroVersionInfo.innerHTML = `Available for Android &bull; Latest <strong class="font-semibold">${latest.tag_name}</strong>`;

            if (latestApk) {
                downloadBtn.href = latestApk.browser_download_url;
                releaseBtn.href = latest.html_url;
                versionSpan.textContent = latest.tag_name;
                sizeSpan.textContent = formatBytes(latestApk.size);
                dateSpan.textContent = formatDate(latest.published_at);

                if (latest.body && latest.body.trim().length > 0) {
                    releaseNotesText.textContent = latest.body.trim();
                    releaseNotesBox.classList.remove('hidden');
                }

                loadingState.classList.add('hidden');
                loadingState.classList.remove('flex');
                successState.classList.remove('hidden');
                successState.classList.add('flex');
            } else {
                throw new Error('No .apk asset found in latest release.');
            }
        } catch (error) {
            console.error('Error fetching releases:', error);
            loadingState.classList.add('hidden');
            loadingState.classList.remove('flex');
            errorState.classList.remove('hidden');
            errorState.classList.add('flex');
            heroVersionInfo.textContent = 'Available for Android (APK)';
            heroTotalDownloads.textContent = 'Live';
            totalDownloadsEl.textContent = 'GitHub';
        }
    }

    fetchReleases();
});
