document.addEventListener('DOMContentLoaded', function () {
    const currentPath = window.location.pathname.toLowerCase();
    const currentPage = currentPath.split('/').pop();
    const currentPageName = currentPage.replace(/\.html$/, '');
    const allowedPages = ['about', 'link', 'tag'];

    const shouldApplyStyles = currentPath.includes('/post') ||
        (currentPage.startsWith('page') && currentPage.endsWith('.html')) ||
        allowedPages.includes(currentPageName) ||
        currentPage === 'index.html' ||
        currentPage === '' ||
        currentPath.endsWith('/');

    if (!shouldApplyStyles() || document.getElementById('gmeek-material-theme')) {
        return;
    }

    const style = document.createElement('style');
    style.id = 'gmeek-material-theme';
    style.textContent = `
        :root {
            color-scheme: light;

            --md-primary: #6750a4;
            --md-on-primary: #ffffff;
            --md-primary-container: #eaddff;
            --md-on-primary-container: #21005d;

            --md-secondary-container: #e8def8;
            --md-on-secondary-container: #1d192b;
            --md-tertiary-container: #ffd8e4;
            --md-on-tertiary-container: #31111d;

            --md-background: #f7f2fa;
            --md-surface: #fffbfe;
            --md-surface-container-low: #f7f2fa;
            --md-surface-container: #f2ecf4;
            --md-surface-container-high: #ece6ee;
            --md-surface-container-highest: #e5dfe7;

            --md-on-surface: #1c1b1f;
            --md-on-surface-variant: #49454f;
            --md-outline: #79747e;
            --md-outline-variant: #cac4d0;

            --md-inverse-surface: #313033;
            --md-inverse-on-surface: #f4eff4;

            --md-shadow-1: 0 1px 2px rgba(0, 0, 0, .30), 0 1px 3px 1px rgba(0, 0, 0, .10);
            --md-shadow-2: 0 1px 2px rgba(0, 0, 0, .30), 0 2px 6px 2px rgba(0, 0, 0, .12);
            --md-shadow-3: 0 4px 8px 3px rgba(0, 0, 0, .12), 0 1px 3px rgba(0, 0, 0, .28);

            --md-state-hover: rgba(28, 27, 31, .08);
            --md-state-pressed: rgba(28, 27, 31, .14);

            --md-shape-xs: 8px;
            --md-shape-s: 12px;
            --md-shape-m: 16px;
            --md-shape-l: 20px;
            --md-shape-xl: 28px;

            --md-font: Roboto, "Noto Sans SC", "PingFang SC", "Microsoft YaHei",
                "Hiragino Sans GB", system-ui, -apple-system, "Segoe UI", sans-serif;
            --md-mono: "JetBrains Mono", "Cascadia Code", Consolas, Monaco, "Courier New", monospace;
        }

        html[data-color-mode="dark"] {
            color-scheme: dark;

            --md-primary: #d0bcff;
            --md-on-primary: #381e72;
            --md-primary-container: #4f378b;
            --md-on-primary-container: #eaddff;

            --md-secondary-container: #4a4458;
            --md-on-secondary-container: #e8def8;
            --md-tertiary-container: #633b48;
            --md-on-tertiary-container: #ffd8e4;

            --md-background: #131017;
            --md-surface: #1d1b20;
            --md-surface-container-low: #1d1b20;
            --md-surface-container: #232029;
            --md-surface-container-high: #2b2830;
            --md-surface-container-highest: #35323a;

            --md-on-surface: #e6e1e9;
            --md-on-surface-variant: #cac4d0;
            --md-outline: #938f99;
            --md-outline-variant: #49454f;

            --md-inverse-surface: #e6e1e9;
            --md-inverse-on-surface: #313033;

            --md-shadow-1: 0 1px 3px rgba(0, 0, 0, .55);
            --md-shadow-2: 0 3px 8px rgba(0, 0, 0, .55);
            --md-shadow-3: 0 8px 20px rgba(0, 0, 0, .60);

            --md-state-hover: rgba(230, 225, 233, .08);
            --md-state-pressed: rgba(230, 225, 233, .14);
        }

        html {
            background: var(--md-background);
        }

           注意：body 自身不能加 backdrop-filter / transform / filter，
           否则会把页面里 position:fixed 的插件限制在卡片内部。 */
        html body {
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            width: min(calc(100% - 64px), 1080px);
            min-width: 0;
            max-width: 1080px;
            min-height: calc(100vh - 64px);
            margin: 32px auto;
            padding: 0;
            border-radius: var(--md-shape-xl);
            background: var(--md-surface-container-low);
            color: var(--md-on-surface);
            font-family: var(--md-font);
            font-size: 16px;
            line-height: 1.6;
            box-shadow: var(--md-shadow-3);
        }

        #header {
            flex: 0 0 auto;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 12px;
            min-height: 72px;
            margin: 0;
            padding: 14px clamp(20px, 4vw, 40px);
            border-bottom: 1px solid var(--md-outline-variant);
            background: var(--md-surface-container-low);
            border-radius: var(--md-shape-xl) var(--md-shape-xl) 0 0;
        }

        .title-left {
            display: flex;
            flex: 0 1 auto;
            align-items: center;
            gap: 12px;
            min-width: 0;
        }

        .avatar {
            width: 52px;
            height: 52px;
            border: 2px solid var(--md-primary-container);
            object-fit: cover;
            transition: transform .2s ease, box-shadow .2s ease;
        }
        .avatar:hover {
            transform: scale(1.06);
            box-shadow: 0 0 0 4px var(--md-primary-container);
        }

        .title-left a,
        a.blogTitle {
            margin: 0;
            color: var(--md-on-surface);
            font-family: var(--md-font);
            font-size: clamp(20px, 3.4vw, 26px);
            font-weight: 700;
            letter-spacing: 0;
            text-decoration: none;
        }

        .title-right {
            flex: 0 0 auto;
            display: flex;
            align-items: center;
            gap: 4px;
            margin: 0 0 0 auto;
        }

        #header .btn,
        #header a.btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 44px;
            height: 44px;
            margin: 0;
            padding: 0;
            border: 0;
            border-radius: 50%;
            background: transparent;
            color: var(--md-on-surface-variant);
            text-decoration: none;
            cursor: pointer;
            transition: background-color .15s ease, color .15s ease;
        }
        #header .btn:hover,
        #header a.btn:hover {
            background: var(--md-state-hover);
            color: var(--md-on-surface);
        }
        #header .btn:active,
        #header a.btn:active {
            background: var(--md-state-pressed);
        }
        #header .octicon {
            fill: currentColor;
        }

        h1.postTitle,
        .tagTitle {
            flex: 1 1 auto;
            min-width: 0;
            margin: 0;
            font-size: clamp(20px, 3.4vw, 28px);
            font-weight: 700;
            line-height: 1.3;
            letter-spacing: -.2px;
            color: var(--md-on-surface);
            font-family: var(--md-font);
        }

        #content {
            flex: 1 1 auto;
            padding: clamp(20px, 3vw, 32px) clamp(20px, 4vw, 40px) 8px;
        }

        #content > div[style*="margin-bottom"] {
            margin: 0 0 20px !important;
            padding: 14px 18px;
            border-radius: var(--md-shape-m);
            background: var(--md-secondary-container);
            color: var(--md-on-secondary-container);
            font-size: 15px;
            line-height: 1.6;
        }

        nav.SideNav {
            min-width: 0;
        }

        nav.SideNav.border {
            overflow: hidden;
            border: 1px solid var(--md-outline-variant);
            border-radius: var(--md-shape-l);
            background: var(--md-surface);
            box-shadow: var(--md-shadow-1);
        }

        a.SideNav-item {
            display: flex;
            flex-wrap: wrap;
            align-items: flex-start;
            gap: 4px 12px;
            padding: 14px 18px;
            border-bottom: 1px solid var(--md-outline-variant);
            color: var(--md-on-surface);
            text-decoration: none;
            transition: background-color .15s ease;
        }
        a.SideNav-item:last-child {
            border-bottom: 0;
        }
        a.SideNav-item:hover {
            background: var(--md-state-hover);
            text-decoration: none;
        }

        a.SideNav-item > .d-flex {
            flex: 1 1 240px;
            min-width: 0;
            flex-wrap: wrap;
            align-items: center;
        }

        .SideNav-icon {
            flex: 0 0 auto;
            margin: 0 12px 0 0;
            fill: var(--md-primary);
        }

        .listTitle {
            flex: 0 1 auto;
            min-width: 0;
            max-width: 100%;
            font-size: 15px;
            font-weight: 600;
            line-height: 1.4;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }

        .gmeek-list-preview {
            flex: 0 0 100%;
            margin-top: 2px;
            color: var(--md-on-surface-variant);
            font-size: 13px;
            font-weight: 400;
            line-height: 1.5;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
        }

        .listLabels {
            flex: 0 0 auto;
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 6px;
            margin-left: auto;
        }

        .Label {
            display: inline-flex;
            align-items: center;
            margin: 0;
            padding: 3px 10px;
            border: 0;
            border-radius: 999px;
            background-image: linear-gradient(0deg, rgba(0, 0, 0, .18), rgba(0, 0, 0, .18));
            color: #fff;
            font-family: var(--md-font);
            font-size: 12px;
            font-weight: 600;
            line-height: 18px;
            letter-spacing: .2px;
            white-space: nowrap;
        }
        .Label a {
            color: #fff !important;
            text-decoration: none;
        }
        .LabelTime {
            background-color: var(--md-surface-container-highest) !important;
            background-image: none !important;
            color: var(--md-on-surface-variant) !important;
        }

        #taglabel {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin: 0 0 18px;
        }
        #taglabel .Label {
            height: 32px;
            padding: 0 14px;
            font-size: 13px;
            font-weight: 500;
            cursor: pointer;
            transition: box-shadow .15s ease, transform .15s ease;
        }
        #taglabel .Label:hover {
            box-shadow: var(--md-shadow-1);
            transform: translateY(-1px);
        }
        #taglabel .Counter {
            margin-left: 8px;
            padding: 0 7px;
            border-radius: 999px;
            background: rgba(255, 255, 255, .30);
            color: #fff;
            font-size: 11px;
            font-weight: 700;
            line-height: 18px;
        }

        .subnav-search {
            display: flex;
            align-items: center;
            gap: 8px;
            width: auto;
            margin: 0;
        }
        .subnav-search-input {
            width: 170px !important;
            height: 40px;
            padding: 0 16px;
            border: 1px solid var(--md-outline);
            border-radius: 999px;
            background: var(--md-surface);
            color: var(--md-on-surface);
            font-family: var(--md-font);
            font-size: 14px;
            transition: border-color .15s ease, box-shadow .15s ease;
        }
        .subnav-search-input::placeholder {
            color: var(--md-on-surface-variant);
        }
        .subnav-search-input:focus {
            border-color: var(--md-primary);
            outline: none;
            box-shadow: 0 0 0 2px var(--md-primary-container);
        }
        .subnav-search button {
            height: 40px;
            padding: 0 18px;
            border: 0;
            border-radius: 999px;
            background: var(--md-secondary-container);
            color: var(--md-on-secondary-container);
            font-family: var(--md-font);
            font-size: 14px;
            font-weight: 600;
            cursor: pointer;
            transition: box-shadow .15s ease, background-color .15s ease;
        }
        .subnav-search button:hover {
            box-shadow: var(--md-shadow-1);
        }
        .subnav-search-icon {
            display: none;
        }

        div.markdown-body,
        #postBody {
            padding: 0;
            border: 0;
            background: transparent;
            color: var(--md-on-surface);
            font-size: 16px;
            line-height: 1.75;
        }

        #postBody {
            padding-bottom: 28px;
            border-bottom: 1px solid var(--md-outline-variant);
        }

        .markdown-body h1,
        .markdown-body h2,
        .markdown-body h3,
        .markdown-body h4,
        #postBody h1,
        #postBody h2,
        #postBody h3,
        #postBody h4 {
            margin: 28px 0 14px;
            font-weight: 700;
            line-height: 1.35;
            color: var(--md-on-surface);
        }
        .markdown-body h1,
        #postBody h1 {
            padding-bottom: 8px;
            border-bottom: 1px solid var(--md-outline-variant);
            font-size: 25px;
        }
        .markdown-body h2,
        #postBody h2 {
            font-size: 21px;
        }
        .markdown-body h3,
        #postBody h3 {
            font-size: 18px;
        }
        .markdown-body h4,
        #postBody h4 {
            font-size: 16px;
        }

        .markdown-body p,
        #postBody p {
            margin: 0 0 14px;
        }

        .markdown-body a,
        #postBody a {
            color: var(--md-primary);
            text-decoration: underline;
            text-underline-offset: 3px;
        }

        .markdown-body ul,
        .markdown-body ol,
        #postBody ul,
        #postBody ol {
            margin: 0 0 14px;
            padding-left: 26px;
        }
        .markdown-body li,
        #postBody li {
            margin: 4px 0;
        }

        .markdown-body blockquote,
        #postBody blockquote {
            margin: 16px 0;
            padding: 12px 18px;
            border-left: 4px solid var(--md-primary);
            border-radius: 0 var(--md-shape-s) var(--md-shape-s) 0;
            background: var(--md-secondary-container);
            color: var(--md-on-secondary-container);
        }

        .markdown-body :not(pre) > code,
        #postBody :not(pre) > code {
            padding: .18em .45em;
            border-radius: 6px;
            background: var(--md-surface-container-high);
            color: var(--md-on-surface);
            font-family: var(--md-mono);
            font-size: .88em;
            word-break: break-word;
        }

        .markdown-body pre,
        #postBody pre {
            margin: 16px 0;
            padding: 16px;
            border: 1px solid var(--md-outline-variant);
            border-radius: var(--md-shape-s);
            background: var(--md-surface-container-high);
            overflow: auto;
        }
        .markdown-body pre code,
        #postBody pre code {
            padding: 0;
            border-radius: 0;
            background: transparent;
            font-size: 13px;
            line-height: 1.6;
        }

        .markdown-body table,
        #postBody table {
            display: block;
            width: 100%;
            margin: 16px 0;
            border-collapse: collapse;
            overflow-x: auto;
            font-size: 14px;
        }
        .markdown-body th,
        .markdown-body td,
        #postBody th,
        #postBody td {
            padding: 10px 14px;
            border: 1px solid var(--md-outline-variant);
            text-align: left;
        }
        .markdown-body th,
        #postBody th {
            background: var(--md-surface-container);
            font-weight: 600;
        }
        .markdown-body tbody tr:nth-child(2n),
        #postBody tbody tr:nth-child(2n) {
            background: var(--md-surface-container-low);
        }

        .markdown-body img,
        #postBody img {
            max-width: 100%;
            height: auto;
            border-radius: var(--md-shape-s);
        }

        .markdown-body hr,
        #postBody hr {
            height: 1px;
            margin: 24px 0;
            border: 0;
            background: var(--md-outline-variant);
        }

        .markdown-alert {
            margin: 16px 0;
            padding: 12px 16px;
            border-radius: var(--md-shape-s);
            background: var(--md-surface-container);
            color: var(--md-on-surface);
            font-size: 14px;
        }

        .g-emoji {
            font-size: 20px;
        }

        #cmButton,
        .markdown-body button,
        #postBody button {
            height: 40px;
            margin: 28px 0 0;
            padding: 0 24px;
            border: 0;
            border-radius: 999px;
            background: var(--md-primary);
            color: var(--md-on-primary);
            font-family: var(--md-font);
            font-size: 15px;
            font-weight: 600;
            letter-spacing: .2px;
            cursor: pointer;
            box-shadow: var(--md-shadow-1);
            transition: box-shadow .15s ease, transform .15s ease;
        }
        #cmButton:hover,
        .markdown-body button:hover,
        #postBody button:hover {
            box-shadow: var(--md-shadow-2);
            transform: translateY(-1px);
        }

        #comments {
            margin-top: 28px;
        }

        #footer {
            flex: 0 0 auto;
            margin: 24px 0 0;
            padding: 20px clamp(20px, 4vw, 40px) 28px;
            border-top: 1px solid var(--md-outline-variant);
            color: var(--md-on-surface-variant);
            font-size: 13px;
            line-height: 1.9;
            text-align: center;
        }
        #footer a {
            color: var(--md-primary);
            text-decoration: none;
        }
        #footer a:hover {
            text-decoration: underline;
        }

        @media (max-width: 768px) {
            html body {
                width: 100%;
                min-width: 0;
                min-height: 100vh;
                margin: 0;
                border-radius: 0;
                box-shadow: none;
            }
            #header {
                min-height: 60px;
                padding: 12px 16px;
                border-radius: 0;
            }
            .avatar {
                width: 40px;
                height: 40px;
            }
            .title-left {
                gap: 8px;
            }
            .title-left a,
            a.blogTitle {
                font-size: 18px;
            }
            #header .btn,
            #header a.btn {
                width: 38px;
                height: 38px;
            }
            .subnav-search-input {
                width: 120px !important;
            }
            #content {
                padding: 16px 16px 0;
            }
            #content > div[style*="margin-bottom"] {
                padding: 12px 14px;
                font-size: 14px;
            }
            a.SideNav-item {
                padding: 12px 14px;
            }
            a.SideNav-item > .d-flex {
                flex: 1 1 100%;
            }
            .listLabels {
                margin-left: 0;
            }
            #footer {
                padding: 16px 16px 20px;
            }
        }

        @media (prefers-reduced-motion: reduce) {
            *,
            *::before,
            *::after {
                transition-duration: .01ms !important;
                animation-duration: .01ms !important;
            }
        }
    `;

    document.head.appendChild(style);

    const PREVIEW_LENGTH = 50;
    const previewCache = new Map();

    const getPreviewText = (html) => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const body = doc.querySelector('#postBody, .markdown-body');
        const fallback = doc.querySelector('meta[name="description"]');
        const raw = body ? body.textContent : (fallback ? fallback.content : '');
        const text = raw.replace(/\s+/g, '').trim();
        return Array.from(text).slice(0, PREVIEW_LENGTH).join('');
    };

    const previewId = 'gmeek-article-preview';

    const addArticlePreviews = () => {
        document.querySelectorAll('a.SideNav-item .listTitle').forEach((title) => {
            const item = title.closest('a.SideNav-item');
            const wrapper = title.parentElement;
            if (!item || !wrapper || item.dataset.previewLoaded === 'true') {
                return;
            }
            item.dataset.previewLoaded = 'true';

            const preview = document.createElement('span');
            preview.id = previewId;
            preview.className = 'gmeek-list-preview';
            preview.textContent = '...';
            wrapper.appendChild(preview);

            const href = item.getAttribute('href');
            if (!href) {
                preview.remove();
                return;
            }

            const url = new URL(href, window.location.href).href;
            const cached = previewCache.get(url);
            if (cached !== undefined) {
                preview.textContent = cached;
                return;
            }

            fetch(url, { credentials: 'same-origin' })
                .then((response) => {
                    if (!response.ok) {
                        throw new Error(String(response.status));
                    }
                    return response.text();
                })
                .then((html) => {
                    const text = getPreviewText(html);
                    previewCache.set(url, text);
                    preview.textContent = text;
                })
                .catch(() => {
                    previewCache.set(url, '');
                    preview.textContent = '';
                });
        });
    };

    addArticlePreviews();
    const sideNav = document.querySelector('nav.SideNav');
    if (sideNav && typeof MutationObserver === 'function') {
        new MutationObserver(addArticlePreviews).observe(sideNav, { childList: true, subtree: true });
    }
});
