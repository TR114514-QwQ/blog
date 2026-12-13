document.addEventListener('DOMContentLoaded', function () {
    const path = window.location.pathname.toLowerCase();
    const page = path.split('/').pop();
    const pageName = page.replace(/\.html$/, '');
    const supportedPages = ['about', 'link', 'tag'];
    const supported = path.includes('/post') ||
        (page.startsWith('page') && page.endsWith('.html')) ||
        supportedPages.includes(pageName) ||
        page === '' || page === 'index.html' || path.endsWith('/');

    if (!supported || document.getElementById('gmeek-material-design')) return;

    const style = document.createElement('style');
    style.id = 'gmeek-material-design';
    style.textContent = `
        :root {
            color-scheme: light;
            --md-primary: #6750a4;
            --md-on-primary: #fff;
            --md-primary-container: #eaddff;
            --md-on-primary-container: #21005d;
            --md-secondary-container: #e8def8;
            --md-on-secondary-container: #1d192b;
            --md-background: #f7f2fa;
            --md-surface: #fffbfe;
            --md-surface-container: #f3edf7;
            --md-surface-high: #ece6f0;
            --md-on-surface: #1c1b1f;
            --md-on-surface-variant: #49454f;
            --md-outline: #79747e;
            --md-outline-variant: #cac4d0;
            --md-shadow-1: 0 1px 2px rgba(0,0,0,.12), 0 1px 3px rgba(0,0,0,.08);
            --md-shadow-2: 0 3px 8px rgba(0,0,0,.14);
            --md-radius-s: 8px;
            --md-radius-m: 16px;
            --md-radius-l: 24px;
            --md-font: Roboto, "Noto Sans SC", "PingFang SC", "Microsoft YaHei", system-ui, sans-serif;
            --md-mono: "Cascadia Code", Consolas, Monaco, monospace;
        }

        html[data-color-mode="dark"] {
            color-scheme: dark;
            --md-primary: #d0bcff;
            --md-on-primary: #381e72;
            --md-primary-container: #4f378b;
            --md-on-primary-container: #eaddff;
            --md-secondary-container: #4a4458;
            --md-on-secondary-container: #e8def8;
            --md-background: #141218;
            --md-surface: #1d1b20;
            --md-surface-container: #25232a;
            --md-surface-high: #302d36;
            --md-on-surface: #e6e1e9;
            --md-on-surface-variant: #cac4d0;
            --md-outline: #938f99;
            --md-outline-variant: #49454f;
            --md-shadow-1: 0 1px 3px rgba(0,0,0,.35);
            --md-shadow-2: 0 5px 14px rgba(0,0,0,.35);
        }

        html {
            min-height: 100%;
            background: var(--md-background);
        }

        html body {
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            width: min(100% - 64px, 1080px);
            min-width: 0;
            max-width: 1080px;
            min-height: calc(100vh - 64px);
            margin: 32px auto;
            padding: 0;
            border-radius: var(--md-radius-l);
            background: var(--md-surface);
            color: var(--md-on-surface);
            font-family: var(--md-font);
            font-size: 16px;
            line-height: 1.65;
            box-shadow: var(--md-shadow-2);
        }

        #header {
            display: flex;
            flex: 0 0 auto;
            flex-wrap: wrap;
            align-items: center;
            gap: 12px;
            min-height: 72px;
            margin: 0;
            padding: 12px 32px;
            border-bottom: 1px solid var(--md-outline-variant);
            border-radius: var(--md-radius-l) var(--md-radius-l) 0 0;
            background: var(--md-surface);
        }

        .title-left {
            display: flex;
            flex: 0 1 auto;
            align-items: center;
            gap: 12px;
            min-width: 0;
        }

        .avatar {
            width: 48px;
            height: 48px;
            border: 2px solid var(--md-primary-container);
            object-fit: cover;
            transition: transform .18s ease;
        }
        .avatar:hover { transform: scale(1.06); }

        .title-left a,
        a.blogTitle {
            margin: 0;
            color: var(--md-on-surface);
            font-family: var(--md-font);
            font-size: 24px;
            font-weight: 700;
            text-decoration: none;
        }

        .postTitle,
        .tagTitle {
            flex: 1 1 auto;
            min-width: 0;
            max-width: none;
            margin: 0;
            color: var(--md-on-surface);
            font-family: var(--md-font);
            font-size: 26px;
            font-weight: 700;
            line-height: 1.3;
            overflow-wrap: anywhere;
        }
        .tagTitle {
            display: block !important;
            overflow: visible;
            text-overflow: clip;
            white-space: normal;
        }

        .title-right {
            display: flex;
            flex: 0 0 auto;
            align-items: center;
            gap: 4px;
            margin: 0 0 0 auto;
        }

        #header a.btn,
        #header button.btn {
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
            cursor: pointer;
            text-decoration: none;
            transition: background-color .15s ease, color .15s ease;
        }
        #header a.btn:hover,
        #header button.btn:hover {
            background: var(--md-surface-container);
            color: var(--md-primary);
        }
        #header .octicon { fill: currentColor; }

        #content {
            flex: 1 0 auto;
            padding: 28px 32px 8px;
        }

        #content > div[style*="margin-bottom"] {
            margin: 0 0 20px !important;
            padding: 14px 18px;
            border-radius: var(--md-radius-m);
            background: var(--md-secondary-container);
            color: var(--md-on-secondary-container);
        }

        .SideNav { min-width: 0; }
        .SideNav.border {
            overflow: hidden;
            border: 1px solid var(--md-outline-variant) !important;
            border-radius: var(--md-radius-m);
            background: var(--md-surface);
            box-shadow: var(--md-shadow-1);
        }

        a.SideNav-item {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 8px 14px;
            min-height: 60px;
            padding: 12px 18px;
            border-bottom: 1px solid var(--md-outline-variant);
            color: var(--md-on-surface);
            text-decoration: none;
            transition: background-color .15s ease;
        }
        a.SideNav-item:last-child { border-bottom: 0; }
        a.SideNav-item:hover {
            background: var(--md-surface-container);
            color: var(--md-on-surface);
            text-decoration: none;
        }
        a.SideNav-item > .d-flex {
            display: grid !important;
            flex: 1 1 220px;
            grid-template-columns: 16px minmax(0, 1fr);
            grid-template-rows: auto auto;
            align-items: center;
            column-gap: 10px;
            min-width: 0;
        }
        .SideNav-icon {
            grid-column: 1;
            grid-row: 1 / span 2;
            width: 16px;
            height: 16px;
            margin: 0;
            fill: var(--md-primary);
        }
        .listTitle {
            grid-column: 2;
            grid-row: 1;
            display: block;
            min-width: 0;
            max-width: 100%;
            overflow: hidden;
            color: var(--md-on-surface);
            font-size: 15px;
            font-weight: 600;
            line-height: 1.45;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        .gmeek-list-preview {
            grid-column: 2;
            grid-row: 2;
            display: block;
            width: 100%;
            min-width: 0;
            max-width: 100%;
            margin-top: 3px;
            overflow: hidden;
            color: var(--md-on-surface-variant);
            font-size: 13px;
            line-height: 1.45;
            text-overflow: ellipsis;
            white-space: nowrap;
        }
        .listLabels {
            display: flex;
            flex: 0 0 auto;
            flex-wrap: wrap;
            align-items: center;
            gap: 6px;
            margin-left: auto;
            white-space: nowrap;
        }
        .listLabels object {
            display: inline-block;
            width: auto !important;
            height: auto !important;
            max-width: none !important;
            max-height: none !important;
            overflow: visible;
            vertical-align: middle;
        }

        .Label {
            display: inline-flex;
            align-items: center;
            flex: 0 0 auto;
            width: auto;
            max-width: none;
            margin: 0;
            padding: 3px 10px;
            border: 0;
            border-radius: 999px;
            background-image: linear-gradient(rgba(0,0,0,.18), rgba(0,0,0,.18));
            color: #fff;
            font-family: var(--md-font);
            font-size: 12px;
            font-weight: 600;
            line-height: 18px;
            overflow: visible;
            white-space: nowrap;
        }
        .Label a { color: inherit !important; text-decoration: none; }
        .LabelTime {
            background: var(--md-surface-high) !important;
            color: var(--md-on-surface-variant) !important;
        }

        #taglabel {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin: 0 0 20px !important;
        }
        #taglabel .Label {
            min-height: 34px;
            padding: 0 14px;
            cursor: pointer;
            font-size: 13px;
            font-weight: 500;
            transition: box-shadow .15s ease, transform .15s ease;
        }
        #taglabel .Label:hover {
            box-shadow: var(--md-shadow-1);
            transform: translateY(-1px);
        }
        #taglabel .Counter {
            margin-left: 7px;
            padding: 0 7px;
            border-radius: 999px;
            background: rgba(255,255,255,.28);
            color: #fff;
            font-size: 11px;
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
            box-sizing: border-box;
            width: 180px !important;
            height: 40px !important;
            padding: 0 15px;
            border: 1px solid var(--md-outline);
            border-radius: 999px !important;
            background: var(--md-surface);
            color: var(--md-on-surface);
            font: 14px var(--md-font);
        }
        .subnav-search-input:focus {
            border-color: var(--md-primary);
            outline: 2px solid var(--md-primary-container);
        }
        .subnav-search button {
            height: 40px;
            padding: 0 18px;
            border: 0;
            border-radius: 999px;
            background: var(--md-secondary-container);
            color: var(--md-on-secondary-container);
            font: 600 14px var(--md-font);
            cursor: pointer;
        }
        .subnav-search button:hover { box-shadow: var(--md-shadow-1); }
        .subnav-search-icon { display: none; }

        .markdown-body,
        #postBody {
            color: var(--md-on-surface);
            font-family: var(--md-font);
            font-size: 16px;
            line-height: 1.75;
        }
        #postBody {
            padding-bottom: 28px;
            border-bottom: 1px solid var(--md-outline-variant);
        }
        .markdown-body h1, .markdown-body h2, .markdown-body h3,
        .markdown-body h4, #postBody h1, #postBody h2, #postBody h3, #postBody h4 {
            margin: 28px 0 14px;
            color: var(--md-on-surface);
            font-family: var(--md-font);
            font-weight: 700;
            line-height: 1.35;
        }
        .markdown-body h1, #postBody h1 {
            padding-bottom: 8px;
            border-bottom: 1px solid var(--md-outline-variant);
            font-size: 26px;
        }
        .markdown-body h2, #postBody h2 { font-size: 22px; }
        .markdown-body h3, #postBody h3 { font-size: 19px; }
        .markdown-body h4, #postBody h4 { font-size: 17px; }
        .markdown-body p, #postBody p { margin: 0 0 14px; }
        .markdown-body a, #postBody a {
            color: var(--md-primary);
            text-underline-offset: 3px;
        }
        .markdown-body blockquote, #postBody blockquote {
            margin: 16px 0;
            padding: 12px 18px;
            border-left: 4px solid var(--md-primary);
            border-radius: 0 var(--md-radius-s) var(--md-radius-s) 0;
            background: var(--md-secondary-container);
            color: var(--md-on-secondary-container);
        }
        .markdown-body :not(pre) > code, #postBody :not(pre) > code {
            padding: .16em .45em;
            border-radius: 6px;
            background: var(--md-surface-high);
            color: var(--md-on-surface);
            font-family: var(--md-mono);
            font-size: .88em;
            overflow-wrap: anywhere;
        }
        .markdown-body pre, #postBody pre {
            margin: 16px 0;
            padding: 16px;
            overflow: auto;
            border: 1px solid var(--md-outline-variant);
            border-radius: var(--md-radius-s);
            background: var(--md-surface-container);
        }
        .markdown-body pre code, #postBody pre code { background: transparent; }
        .markdown-body table, #postBody table {
            display: block;
            width: 100%;
            margin: 16px 0;
            overflow-x: auto;
            border-collapse: collapse;
            font-size: 14px;
        }
        .markdown-body th, .markdown-body td, #postBody th, #postBody td {
            padding: 9px 12px;
            border: 1px solid var(--md-outline-variant);
            text-align: left;
        }
        .markdown-body th, #postBody th {
            background: var(--md-surface-container);
            font-weight: 600;
        }
        .markdown-body img, #postBody img {
            max-width: 100%;
            height: auto;
            border-radius: var(--md-radius-s);
        }
        .markdown-body hr, #postBody hr {
            height: 1px;
            margin: 24px 0;
            border: 0;
            background: var(--md-outline-variant);
        }
        .markdown-alert {
            margin: 16px 0;
            padding: 12px 16px;
            border-radius: var(--md-radius-s);
            background: var(--md-surface-container);
            color: var(--md-on-surface);
        }

        #cmButton {
            min-height: 42px;
            margin: 28px 0 0;
            padding: 0 24px;
            border: 0;
            border-radius: 999px;
            background: var(--md-primary);
            color: var(--md-on-primary);
            font: 600 14px var(--md-font);
            cursor: pointer;
            box-shadow: var(--md-shadow-1);
        }
        #cmButton:hover { box-shadow: var(--md-shadow-2); }
        #comments { margin-top: 28px; }

        #footer {
            flex: 0 0 auto;
            margin: 24px 0 0;
            padding: 18px 24px 24px;
            border-top: 1px solid var(--md-outline-variant);
            color: var(--md-on-surface-variant);
            font-size: 13px;
            line-height: 1.8;
            text-align: center;
        }
        #footer a { color: var(--md-primary); text-decoration: none; }
        #footer a:hover { text-decoration: underline; }

        @media (max-width: 768px) {
            html body {
                width: 100%;
                min-height: 100vh;
                margin: 0;
                border-radius: 0;
                box-shadow: none;
            }
            #header {
                min-height: 60px;
                padding: 10px 14px;
                border-radius: 0;
            }
            .avatar { width: 40px; height: 40px; }
            .title-left { gap: 8px; }
            .title-left a, a.blogTitle { font-size: 18px; }
            .postTitle, .tagTitle { font-size: 20px; }
            .tagTitle { flex-basis: 100%; }
            #header a.btn, #header button.btn { width: 38px; height: 38px; }
            #content { padding: 18px 14px 6px; }
            .subnav-search { gap: 5px; }
            .subnav-search-input { width: min(34vw, 150px) !important; padding: 0 12px; }
            .subnav-search button { padding: 0 13px; }
            a.SideNav-item { padding: 12px; }
            a.SideNav-item > .d-flex { flex-basis: 100%; }
            .listLabels { margin-left: 26px; }
            .gmeek-list-preview { max-width: 78vw; }
            #footer { padding: 16px 14px 20px; }
        }

        @media (max-width: 420px) {
            .blogTitle, #buttonRSS, .LabelTime { display: none; }
            .title-right { gap: 0; }
            .subnav-search-input { width: min(30vw, 120px) !important; }
            .listLabels { gap: 4px; }
        }

        @media (prefers-reduced-motion: reduce) {
            *, *::before, *::after {
                scroll-behavior: auto !important;
                transition-duration: .01ms !important;
                animation-duration: .01ms !important;
            }
        }
    `;
    document.head.appendChild(style);

    const previewCache = new Map();
    const getPreview = function (html) {
        const parsed = new DOMParser().parseFromString(html, 'text/html');
        const content = parsed.querySelector('#postBody, .markdown-body');
        const description = parsed.querySelector('meta[name="description"]');
        const rawText = content ? content.textContent : (description ? description.content : '');
        return Array.from(rawText.replace(/\s+/g, '').trim()).slice(0, 50).join('');
    };

    const addPreviews = function () {
        document.querySelectorAll('.SideNav a.SideNav-item .listTitle').forEach(function (title) {
            const item = title.closest('a.SideNav-item');
            const titleContainer = title.parentElement;
            if (!item || !titleContainer || item.dataset.previewReady) return;
            item.dataset.previewReady = 'true';

            const preview = document.createElement('span');
            preview.className = 'gmeek-list-preview';
            preview.textContent = '…';
            titleContainer.appendChild(preview);

            const href = item.getAttribute('href');
            if (!href) {
                preview.remove();
                return;
            }

            const url = new URL(href, window.location.href).href;
            if (previewCache.has(url)) {
                preview.textContent = previewCache.get(url);
                return;
            }

            fetch(url, { credentials: 'same-origin' })
                .then(function (response) {
                    if (!response.ok) throw new Error('Unable to load article');
                    return response.text();
                })
                .then(function (html) {
                    const text = getPreview(html);
                    previewCache.set(url, text);
                    preview.textContent = text;
                })
                .catch(function () {
                    previewCache.set(url, '');
                    preview.textContent = '';
                });
        });
    };

    addPreviews();
    const sideNav = document.querySelector('.SideNav');
    if (sideNav && window.MutationObserver) {
        new MutationObserver(addPreviews).observe(sideNav, { childList: true, subtree: true });
    }
});
