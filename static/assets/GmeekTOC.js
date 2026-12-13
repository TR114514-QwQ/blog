function createTOC() {
    const contentContainer = document.getElementById('content');
    if (!contentContainer) return;

    const headings = contentContainer.querySelectorAll('h1, h2, h3, h4, h5, h6');
    if (!headings.length) return;

    const tocElement = document.createElement('nav');
    tocElement.className = 'toc';
    tocElement.setAttribute('aria-label', '文章目录');

    const title = document.createElement('div');
    title.className = 'toc-title';
    title.textContent = '文章目录';
    tocElement.appendChild(title);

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
                headingId = baseId + '-' + count;
                count++;
            }

            heading.id = headingId;
        }

        usedIds.add(heading.id);

        const link = document.createElement('a');
        link.href = '#' + encodeURIComponent(heading.id);
        link.textContent = heading.textContent.trim();
        link.className = 'toc-link';

        const level = Number(heading.tagName.slice(1));
        link.style.setProperty('--toc-level', String(level - 1));

        tocElement.appendChild(link);
    });

    const topLink = document.createElement('a');
    topLink.className = 'toc-end';
    topLink.href = '#';
    topLink.textContent = '返回顶部';
    tocElement.appendChild(topLink);

    topLink.addEventListener('click', function (event) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.documentElement.appendChild(tocElement);

    if ('IntersectionObserver' in window) {
        const headingObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;

                tocElement.querySelectorAll('.toc-link').forEach(function (link) {
                    link.classList.toggle(
                        'is-active',
                        decodeURIComponent(link.hash.slice(1)) === entry.target.id
                    );
                });
            });
        }, {
            rootMargin: '-15% 0px -70% 0px'
        });

        headings.forEach(function (heading) {
            headingObserver.observe(heading);
        });
    }

    const updateTopLink = function () {
        topLink.classList.toggle(
            'is-visible',
            window.scrollY > 160
        );
    };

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
            overflow-y: auto;

            border: 1px solid var(--md-outline-variant, #cac4d0);
            border-radius: 16px;
            background: var(--md-surface, #fffbfe);
            color: var(--md-on-surface, #1c1b1f);
            box-shadow: var(--md-shadow-2, 0 3px 8px rgba(0, 0, 0, .14));

            scrollbar-width: thin;
            scrollbar-color: var(--md-outline, #79747e) transparent;
        }

        .toc-title {
            position: sticky;
            top: -8px;
            z-index: 1;
            padding: 12px 12px 10px;
            border-bottom: 1px solid var(--md-outline-variant, #cac4d0);
            background: var(--md-surface, #fffbfe);
            color: var(--md-on-surface, #1c1b1f);
            font-size: 15px;
            font-weight: 700;
            line-height: 1.4;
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
            border-radius: 0 0 10px 10px;
            color: var(--md-primary, #6750a4) !important;
            font-weight: 600;
            text-align: center;
        }

        .toc-end.is-visible {
            display: block;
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

            .toc-title {
                top: -8px;
            }
        }

        @media (max-width: 480px) {
            .toc {
                right: 10px !important;
                bottom: 10px !important;
                width: calc(100vw - 20px);
                max-height: 38vh;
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
