document.addEventListener('DOMContentLoaded', function () {
    const currentPath = window.location.pathname.toLowerCase();
    const currentPage = currentPath.split('/').pop();
    const allowedPages = ['about.html', 'link.html', 'tag.html'];
    const shouldApplyStyles = currentPath.includes('/post') ||
        (currentPage.startsWith('page') && currentPage.endsWith('.html')) ||
        allowedPages.includes(currentPage) ||
        currentPage === 'index.html' || currentPage === '' || currentPath.endsWith('/');

    if (!shouldApplyStyles() || document.getElementById('gmeek-material-theme')) return;

    const style = document.createElement('style');
    style.id = 'gmeek-material-theme';
    style.textContent = `
        :root {
            color-scheme: light;
            --md-primary: #6750a4;
            --md-on-primary: #fff;
            --md-primary-container: #eaddff;
            --md-on-primary-container: #21005d;
            --md-secondary-container: #e8def8;
            --md-on-secondary-container: #1d192b;
            --md-background: #f7f5fa;
            --md-surface: #fff;
            --md-surface-container: #f0edf4;
            --md-surface-high: #eae6ef;
            --md-on-surface: #1c1b1f;
            --md-on-surface-muted: #625d68;
            --md-outline: #79747e;
            --md-outline-variant: #cac4d0;
            --md-shadow: 0 1px 2px rgba(30, 25, 40, .08), 0 4px 12px rgba(30, 25, 40, .06);
            --md-shadow-hover: 0 4px 8px rgba(30, 25, 40, .12), 0 8px 24px rgba(30, 25, 40, .08);
            --md-radius-small: 12px;
            --md-radius-medium: 20px;
            --md-radius-large: 28px;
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
            --md-surface: #211f26;
            --md-surface-container: #2b2930;
            --md-surface-high: #35323a;
            --md-on-surface: #e6e1e9;
            --md-on-surface-muted: #cac4d0;
            --md-outline: #938f99;
            --md-outline-variant: #49454f;
            --md-shadow: 0 2px 8px rgba(0, 0, 0, .22);
            --md-shadow-hover: 0 6px 18px rgba(0, 0, 0, .3);
        }

        html { min-height: 100%; background: var(--md-background); }
        body {
            box-sizing: border-box;
            width: min(100% - 40px, 1000px);
            min-width: 0;
            max-width: 1000px;
            min-height: calc(100vh - 48px);
            margin: 24px auto;
            padding: clamp(20px, 5vw, 48px);
            border: 1px solid var(--md-outline-variant);
            border-radius: var(--md-radius-large);
            background: var(--md-background);
            color: var(--md-on-surface);
            box-shadow: var(--md-shadow);
            font-family: Roboto, "Noto Sans SC", "Microsoft YaHei", sans-serif;
            font-size: 16px;
            line-height: 1.65;
            transition: background-color .2s ease, color .2s ease;
        }

        a { color: var(--md-primary); text-decoration-thickness: 1px; text-underline-offset: 3px; }
        a:hover { color: var(--md-on-primary-container); }
        #header {
            min-height: 64px;
            align-items: center;
            gap: 16px;
            padding: 0 0 18px;
            margin-bottom: 24px;
            border-bottom: 1px solid var(--md-outline-variant);
        }
        .avatar { width: 56px; height: 56px; border: 2px solid var(--md-primary-container); object-fit: cover; }
        .avatar:hover { transform: scale(1.04); }
        .title-left { display: flex; align-items: center; gap: 12px; }
        .title-left a { margin: 0; color: var(--md-on-surface); font-family: inherit; font-size: clamp(22px, 4vw, 30px); font-weight: 700; }
        .postTitle { margin: 0; font-size: clamp(24px, 4vw, 34px); line-height: 1.25; }
        .title-right { align-items: center; gap: 6px; }
        .title-right button, .title-right .circle { margin: 0; padding: 12px; }
        .title-right a.btn { display: inline-flex; width: 44px; height: 44px; align-items: center; justify-content: center; border-radius: 50%; color: var(--md-on-surface); }
        .title-right a.btn:hover { background: var(--md-secondary-container); color: var(--md-on-secondary-container); }
        .title-right svg { fill: currentColor; }

        #content > div[style*="margin-bottom"] { margin-bottom: 20px !important; color: var(--md-on-surface-muted); }
        .SideNav.border {
            min-width: 0;
            overflow: hidden;
            border: 1px solid var(--md-outline-variant) !important;
            border-radius: var(--md-radius-medium);
            background: var(--md-surface);
            box-shadow: var(--md-shadow);
        }
        .SideNav-item {
            min-height: 62px;
            gap: 12px;
            padding: 12px 18px;
            border-bottom: 1px solid var(--md-outline-variant);
            color: var(--md-on-surface);
            text-decoration: none;
            transition: background-color .16s ease;
        }
        .SideNav-item:last-child { border-bottom: 0; }
        .SideNav-item:hover { background: var(--md-surface-container); color: var(--md-on-surface); text-decoration: none; }
        .SideNav-icon { flex: 0 0 auto; margin-right: 4px; fill: var(--md-primary); }
        .listTitle { font-weight: 600; }
        .listLabels { flex: 0 0 auto; align-items: center; gap: 6px; }
        .Label, .SideNav-item .Label { padding: 4px 10px; border: 0; border-radius: 999px; font-size: 12px; font-weight: 600; line-height: 1.3; }
        .SideNav-item .Label a { color: inherit !important; text-decoration: none; }
        .LabelTime { background: var(--md-surface-container) !important; color: var(--md-on-surface-muted) !important; }

        .markdown-body, #postBody {
            padding: clamp(20px, 4vw, 32px);
            border: 1px solid var(--md-outline-variant);
            border-radius: var(--md-radius-medium);
            background: var(--md-surface);
            color: var(--md-on-surface);
            box-shadow: var(--md-shadow);
        }
        .markdown-body h1, .markdown-body h2, .markdown-body h3,
        #postBody h1, #postBody h2, #postBody h3 { color: var(--md-on-surface); line-height: 1.3; }
        .markdown-body h1, #postBody h1 { padding-bottom: .35em; border-bottom: 1px solid var(--md-outline-variant); }
        .markdown-body blockquote, #postBody blockquote {
            padding: 12px 18px;
            border-left: 4px solid var(--md-primary);
            border-radius: 0 var(--md-radius-small) var(--md-radius-small) 0;
            background: var(--md-surface-container);
            color: var(--md-on-surface-muted);
        }
        .markdown-body :not(pre) > code, #postBody :not(pre) > code {
            padding: .15em .45em;
            border-radius: 6px;
            background: var(--md-surface-container);
            color: var(--md-on-surface);
        }
        .markdown-body pre, #postBody pre { padding: 18px; border-radius: var(--md-radius-small); background: var(--md-surface-container); }
        .markdown-body pre code, #postBody pre code { background: transparent; }
        .markdown-body table, #postBody table { display: block; width: 100%; overflow-x: auto; border-collapse: collapse; }
        .markdown-body th, .markdown-body td, #postBody th, #postBody td { padding: 10px 14px; border: 1px solid var(--md-outline-variant); }
        .markdown-body th, #postBody th { background: var(--md-surface-container); text-align: left; }
        .markdown-body img, #postBody img { max-width: 100%; height: auto; border-radius: var(--md-radius-small); }
        .markdown-alert { padding: 12px 16px; border-radius: var(--md-radius-small); background: var(--md-surface-container); }

        button.btn, #cmButton {
            min-height: 48px;
            border: 0;
            border-radius: 999px;
            background: var(--md-primary);
            color: var(--md-on-primary);
            font: inherit;
            font-weight: 600;
            cursor: pointer;
            transition: box-shadow .16s ease, transform .16s ease;
        }
        button.btn:hover, #cmButton:hover { box-shadow: var(--md-shadow-hover); transform: translateY(-1px); }
        #cmButton { margin-top: 28px; }
        #postBody { padding-bottom: 28px; border-bottom: 1px solid var(--md-outline-variant); }
        #comments { margin-top: 32px; }
        #footer { margin-top: 40px; color: var(--md-on-surface-muted); line-height: 1.8; }
        #footer a { text-decoration: none; }

        @media (max-width: 600px) {
            body { width: calc(100% - 20px); min-height: calc(100vh - 20px); margin: 10px auto; padding: 16px; border-radius: var(--md-radius-medium); }
            #header { align-items: flex-start; padding-bottom: 14px; margin-bottom: 18px; }
            .avatar { width: 42px; height: 42px; }
            .title-left { gap: 8px; }
            .title-left a { font-size: 20px; }
            .title-right { gap: 0; }
            .title-right a.btn { width: 38px; height: 38px; }
            .SideNav-item { min-height: 56px; padding: 10px 12px; }
            .listLabels { gap: 4px; }
            .Label { padding: 3px 7px; }
            .markdown-body, #postBody { padding: 18px; }
        }
        @media (max-width: 420px) {
            .blogTitle, #buttonRSS, .LabelTime { display: none; }
            .listLabels { display: none; }
        }
        @media (prefers-reduced-motion: reduce) {
            *, *::before, *::after { scroll-behavior: auto !important; transition-duration: .01ms !important; }
        }
    `;
    document.head.appendChild(style);
});
