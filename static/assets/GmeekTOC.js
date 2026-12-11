function createTOC() {
    var tocElement = document.createElement('div');
    tocElement.className = 'toc';

    var contentContainer = document.getElementById('content');

    if (!contentContainer) {
        return;
    }

    const headings = contentContainer.querySelectorAll('h1, h2, h3, h4, h5, h6');

    if (headings.length === 0) {
        return;
    }

    tocElement.insertAdjacentHTML(
        'afterbegin',
        '<div class="toc-title">文章目录</div>'
    );

    const usedIds = new Set();

    headings.forEach(function (heading, index) {
        if (!heading.id) {
            let baseId = heading.textContent
                .trim()
                .replace(/\s+/g, '-')
                .toLowerCase();

            if (!baseId) {
                baseId = 'heading';
            }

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
        link.href = '#' + heading.id;
        link.textContent = heading.textContent.trim();
        link.className = 'toc-link';

        const level = parseInt(heading.tagName.charAt(1), 10);
        link.style.paddingLeft = ((level - 1) * 10) + 'px';

        tocElement.appendChild(link);
    });

    tocElement.insertAdjacentHTML(
        'beforeend',
        '<a class="toc-end" href="javascript:void(0)">返回顶部</a>'
    );

    /*
     * 把目录放到 html 下，而不是 content/card 里面。
     * 这样它不会被中间卡片限制。
     */
    document.documentElement.appendChild(tocElement);

    const tocEnd = tocElement.querySelector('.toc-end');

    if (tocEnd) {
        tocEnd.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }
}

document.addEventListener('DOMContentLoaded', function () {
    createTOC();

    const css = `
        .toc {
            position: fixed !important;
            z-index: 999999 !important;

            top: 120px !important;
            right: max(20px, calc((100vw - 1200px) / 2 - 240px)) !important;
            left: auto !important;
            transform: none !important;

            box-sizing: border-box;
            width: 220px;
            max-height: calc(100vh - 160px);
            overflow-y: auto;

            padding: 12px;

            border: 1px solid rgba(255, 255, 255, .55);
            border-radius: 18px;

            background: rgba(255, 255, 255, .28);
            backdrop-filter: blur(18px) saturate(140%);
            -webkit-backdrop-filter: blur(18px) saturate(140%);

            box-shadow:
                0 12px 35px rgba(20, 30, 50, .18),
                inset 0 1px 0 rgba(255, 255, 255, .45);

            color: var(--color-fg-default, #24292f);
            scrollbar-width: thin;
        }

        html[data-color-mode="dark"] .toc {
            border-color: rgba(210, 230, 255, .30);
            background: rgba(25, 30, 45, .42);
            box-shadow:
                0 12px 35px rgba(0, 0, 0, .32),
                inset 0 1px 0 rgba(255, 255, 255, .18);
            color: var(--color-fg-default, #e6edf3);
        }

        .toc-title {
            padding-bottom: 8px;
            margin-bottom: 4px;

            border-bottom: 1px solid rgba(255, 255, 255, .45);

            font-size: 16px;
            font-weight: bold;
            line-height: 1.5;
            text-align: center;
        }

        html[data-color-mode="dark"] .toc-title {
            border-bottom-color: rgba(255, 255, 255, .20);
        }

        .toc-link,
        .toc-end {
            display: block;

            padding: 6px 4px;

            border-bottom: 1px solid rgba(255, 255, 255, .25);

            color: inherit !important;
            text-decoration: none !important;
            font-size: 14px;
            line-height: 1.5;

            transition:
                background-color .18s ease,
                transform .18s ease;
        }

        html[data-color-mode="dark"] .toc-link,
        html[data-color-mode="dark"] .toc-end {
            border-bottom-color: rgba(255, 255, 255, .14);
        }

        .toc-link:hover,
        .toc-end:hover {
            border-radius: 8px;
            background: rgba(255, 255, 255, .25);
            transform: translateX(2px);
        }

        html[data-color-mode="dark"] .toc-link:hover,
        html[data-color-mode="dark"] .toc-end:hover {
            background: rgba(255, 255, 255, .14);
        }

        .toc-link:last-of-type {
            border-bottom: none;
        }

        .toc-end {
            margin-top: 8px;
            border-top: 1px solid rgba(255, 255, 255, .25);
            border-bottom: none;
            cursor: pointer;
            font-weight: bold;
            text-align: center;
        }

        html[data-color-mode="dark"] .toc-end {
            border-top-color: rgba(255, 255, 255, .14);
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
                left: auto !important;

                width: min(280px, calc(100vw - 32px));
                max-height: 45vh;
            }
        }

        @media (max-width: 480px) {
            .toc {
                right: 10px !important;
                bottom: 10px !important;
                width: calc(100vw - 20px);
            }
        }
    `;

    const style = document.createElement('style');
    style.id = 'gmeek-toc-style';
    style.textContent = css;
    document.head.appendChild(style);

    window.addEventListener('scroll', function () {
        const backToTopButton = document.querySelector('.toc-end');

        if (!backToTopButton) {
            return;
        }

        if (
            document.body.scrollTop > 20 ||
            document.documentElement.scrollTop > 20
        ) {
            backToTopButton.style.visibility = 'visible';
        } else {
            backToTopButton.style.visibility = 'hidden';
        }
    });

    console.log(
        '%c GmeekTOC Plugins ',
        'padding:5px 0;background:#C333D0;color:#fff'
    );
});
