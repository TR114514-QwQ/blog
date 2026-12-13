function createTOC() {
    const contentContainer = document.getElementById('content');
    if (!contentContainer) return;

    const headings = contentContainer.querySelectorAll('h1, h2, h3, h4, h5, h6');
    if (!headings.length) return;

    const tocElement = document.createElement('nav');
    tocElement.className = 'toc';
    tocElement.setAttribute('aria-label', '文章目录');

    const header = document.createElement('div');
    header.className = 'toc-header';

    const title = document.createElement('div');
    title.className = 'toc-title';
    title.textContent = '文章目录';

    const toggle = document.createElement('button');
    toggle.className = 'toc-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-label', '收起文章目录');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.innerHTML = '<span aria-hidden="true">⌄</span>';

    header.append(title, toggle);
    tocElement.appendChild(header);

    const tocContent = document.createElement('div');
    tocContent.className = 'toc-content';

    const usedIds = new Set();

    headings.forEach(function (heading) {
        if (!heading.id) {
            const baseId = heading.textContent
                .trim()
                .replace(/\s+/g, '-')
                .toLowerCase() || 'heading';

            let headingId = baseId;
            let count = 1;

            while (usedIds.has(headingId) || document.getElementById(headingId)) {
                headingId = baseId + '-' + count++;
            }

            heading.id = headingId;
        }

        usedIds.add(heading.id);

        const link = document.createElement('a');
        link.href = '#' + encodeURIComponent(heading.id);
        link.textContent = heading.textContent.trim();
        link.className = 'toc-link';
        link.style.setProperty(
            '--toc-level',
            String(Number(heading.tagName.slice(1)) - 1)
        );

        tocContent.appendChild(link);
    });

    const topLink = document.createElement('a');
    topLink.className = 'toc-end';
    topLink.href = '#';
    topLink.textContent = '返回顶部';
    tocContent.appendChild(topLink);

    tocElement.appendChild(tocContent);
    document.documentElement.appendChild(tocElement);

    let isCollapsed = false;

    try {
        isCollapsed = localStorage.getItem('gmeek-toc-collapsed') === 'true';
    } catch (error) {
        isCollapsed = false;
    }

    function setCollapsed(collapsed) {
        tocElement.classList.toggle('is-collapsed', collapsed);
        toggle.setAttribute('aria-expanded', String(!collapsed));
        toggle.setAttribute(
            'aria-label',
            collapsed ? '展开文章目录' : '收起文章目录'
        );
    }

    setCollapsed(isCollapsed);

    toggle.addEventListener('click', function () {
        isCollapsed = !tocElement.classList.contains('is-collapsed');
        setCollapsed(isCollapsed);

        try {
            localStorage.setItem('gmeek-toc-collapsed', String(isCollapsed));
        } catch (error) {
            // 浏览器禁用本地存储时仍可正常折叠。
        }
    });

    topLink.addEventListener('click', function (event) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    if ('IntersectionObserver' in window) {
        const headingObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;

                tocContent.querySelectorAll('.toc-link').forEach(function (link) {
                    const linkId = decodeURIComponent(link.hash.slice(1));
                    link.classList.toggle('is-active', linkId === entry.target.id);
                });
            });
        }, {
            rootMargin: '-15% 0px -70% 0px'
        });

        headings.forEach(function (heading) {
            headingObserver.observe(heading);
        });
    }

    function updateTopLink() {
        topLink.classList.toggle('is-visible', window.scrollY > 160);
    }

    window.addEventListener('scroll', updateTopLink, { passive: true });
    updateTopLink();
}

function installTOCStyles() {
    if (document.getElementById('gmeek-toc-style')) return;

    const style = document.createElement('style');
    style.id = 'gmeek-toc-style';
    style.textContent = `
        .toc {
            position: fixed !important;
            z-index: 1000 !important;
            top: 112px !important;
            right: max(24px, calc((100vw - 1080px) / 2 - 244px)) !important;
            left: auto !important;
            transform: none !important;

            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            width: 220px;
            max-height: calc(100vh - 144px);
            padding: 8px;
            overflow: hidden;

            border: 1px solid var(--md-outline-variant, #cac4d0);
            border-radius: 16px;
            background: var(--md-surface, #fffbfe);
            color: var(--md-on-surface, #1c1b1f);
            box-shadow: var(--md-shadow-2, 0 3px 8px rgba(0, 0, 0, .14));
        }

        .toc-header {
            position: relative;
            z-index: 1;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px;
            flex: 0 0 auto;
            padding: 4px 4px 8px 12px;
            border-bottom: 1px solid var(--md-outline-variant, #cac4d0);
            background: var(--md-surface, #fffbfe);
        }

        .toc-title {
            min-width: 0;
            color: var(--md-on-surface, #1c1b1f);
            font-size: 15px;
            font-weight: 700;
            line-height: 1.4;
        }

        .toc-toggle {
            display: inline-flex;
            flex: 0 0 36px;
            align-items: center;
            justify-content: center;
            width: 36px;
            height: 36px;
            padding: 0;
            border: 0;
            border-radius: 50%;
            background: transparent;
            color: var(--md-on-surface-variant, #49454f);
            font: 22px/1 sans-serif;
            cursor: pointer;
        }

        .toc-toggle:hover {
            background: var(--md-surface-container, #f3edf7);
            color: var(--md-primary, #6750a4);
        }

        .toc-toggle span {
            display: block;
            transition: transform .18s ease;
        }

        .toc-content {
            min-height: 0;
            padding-top: 4px;
            overflow-y: auto;
            scrollbar-width: thin;
        }

        .toc-link,
        .toc-end {
            display: block;
            box-sizing: border-box;
            padding: 8px 10px 8px calc(10px + var(--toc-level, 0) * 12px);
            border-radius: 10px;
            color: var(--md-on-surface-variant, #49454f) !important;
            font-size: 13px;
            line-height: 1.45;
            text-decoration: none !important;
            overflow-wrap: anywhere;
            transition: background-color .15s ease, color .15s ease;
        }

        .toc-link:hover,
        .toc-end:hover {
            background: var(--md-surface-container, #f3edf7);
            color: var(--md-primary, #6750a4) !important;
        }

        .toc-link.is-active {
            background: var(--md-secondary-container, #e8def8);
            color: var(--md-on-secondary-container, #1d192b) !important;
            font-weight: 600;
        }

        .toc-end {
            display: none;
            margin-top: 6px;
            padding: 9px 12px;
            border-top: 1px solid var(--md-outline-variant, #cac4d0);
            color: var(--md-primary, #6750a4) !important;
            font-weight: 600;
            text-align: center;
        }

        .toc-end.is-visible {
            display: block;
        }

        .toc.is-collapsed {
            width: 164px;
            max-height: none;
        }

        .toc.is-collapsed .toc-header {
            padding-bottom: 4px;
            border-bottom: 0;
        }

        .toc.is-collapsed .toc-toggle span {
            transform: rotate(-90deg);
        }

        .toc.is-collapsed .toc-content {
            display: none;
        }

        @media (max-width: 1500px) {
            .toc {
                right: 20px !important;
            }
        }

        @media (max-width: 900px) {
            .toc {
                top: auto !important;
                right: 16px !important;
                bottom: 16px !important;
                width: min(280px, calc(100vw - 32px));
                max-height: 42vh;
            }

            .toc.is-collapsed {
                width: min(200px, calc(100vw - 32px));
            }
        }

        @media (max-width: 480px) {
            .toc {
                right: 10px !important;
                bottom: 10px !important;
                width: calc(100vw - 20px);
                max-height: 38vh;
            }

            .toc.is-collapsed {
                width: min(190px, calc(100vw - 20px));
            }
        }
    `;

    document.head.appendChild(style);
}

function initTOC() {
    installTOCStyles();
    createTOC();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTOC, { once: true });
} else {
    initTOC();
}
