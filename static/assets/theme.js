document.addEventListener('DOMContentLoaded', function() {
    
    const CONFIG = {
        backgroundUrlPC: 'https://g-bg-api.traveler.dpdns.org/h',
        backgroundUrlMobile: 'https://g-bg-api.traveler.dpdns.org/v',
        enableBackground: true
    };

    const currentPath = window.location.pathname.toLowerCase();
    const currentPage = currentPath.split('/').pop();
    const currentPageName = currentPage.replace(/\.html$/, '');
    
    const shouldApplyStyles = () => {
        if (currentPath.includes('/post')) return true;
        if (currentPage.startsWith('page') && currentPage.endsWith('.html')) return true;
        const allowedPages = ['about', 'link', 'tag'];
        if (allowedPages.includes(currentPageName)) return true;
        if (currentPage === 'index.html' || currentPage === '' || currentPath.endsWith('/')) return true;
        return false;
    };
    
    if (!shouldApplyStyles()) return;

    const isMobileDevice = () => {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    };

    const getBackgroundUrl = () => {
        return isMobileDevice() ? CONFIG.backgroundUrlMobile : CONFIG.backgroundUrlPC;
    };

    let style = document.createElement("style");
    
    if (CONFIG.enableBackground) {
        const backgroundUrl = getBackgroundUrl();
        style.innerHTML += `
            :root {
                --glass-body: rgba(255, 255, 255, 0.34);
                --glass-card: rgba(255, 255, 255, 0.28);
                --glass-content: rgba(255, 255, 255, 0.23);
                --glass-alert: rgba(255, 255, 255, 0.18);
                --glass-border: rgba(255, 255, 255, 0.62);
            }
            html[data-color-mode="dark"] {
                --glass-body: rgba(20, 20, 30, 0.48);
                --glass-card: rgba(20, 20, 30, 0.38);
                --glass-content: rgba(20, 20, 30, 0.30);
                --glass-alert: rgba(20, 20, 30, 0.24);
                --glass-border: rgba(190, 235, 255, 0.38);
            }

            html {
                background: url('${backgroundUrl}') no-repeat center center fixed;
                background-size: cover;
                min-height: 100vh;
                background-attachment: fixed;
            }
            
            body {
                border-radius: 24px;
                margin: 48px auto;
                min-height: calc(100vh - 96px);
                max-width: 1200px;
                width: calc(100% - 96px);
                background: linear-gradient(135deg, rgba(255,255,255,.18), var(--glass-body) 45%, rgba(255,255,255,.10));
                border: 1px solid var(--glass-border);
                position: relative;
                box-shadow: 0 24px 70px rgba(20, 30, 50, .20), inset 0 1px 0 rgba(255,255,255,.42);
            }

            body::before {
                content: "";
                position: absolute;
                z-index: 0;
                inset: 0;
                border-radius: inherit;
                background: linear-gradient(135deg, rgba(255,255,255,.10), rgba(255,255,255,.03));
                backdrop-filter: blur(24px) saturate(145%);
                -webkit-backdrop-filter: blur(24px) saturate(145%);
                pointer-events: none;
            }

            body > * {
                position: relative;
                z-index: 1;
            }
            
            .SideNav.border {
                border-radius: 18px;
                overflow: hidden;
                background: linear-gradient(145deg, rgba(255,255,255,.22), var(--glass-card));
                border: 1px solid var(--glass-border);
                backdrop-filter: blur(18px) saturate(135%);
                -webkit-backdrop-filter: blur(18px) saturate(135%);
                box-shadow: 0 12px 35px rgba(20, 30, 50, .14), inset 0 1px 0 rgba(255,255,255,.34);
            }

            .SideNav-item {
                background: transparent !important;
                transition: background-color .2s ease, transform .2s ease;
            }
            .SideNav-item:hover {
                background: rgba(255, 255, 255, .16) !important;
            }
            
            .markdown-body {
                background: linear-gradient(145deg, rgba(255,255,255,.18), var(--glass-content));
                border: 1px solid var(--glass-border);
                backdrop-filter: blur(18px) saturate(135%);
                -webkit-backdrop-filter: blur(18px) saturate(135%);
                padding: 20px;
                border-radius: 18px;
                box-shadow: 0 12px 35px rgba(20, 30, 50, .12), inset 0 1px 0 rgba(255,255,255,.30);
            }

            .markdown-body img {
                border-radius: 10px;
                border: 2px solid var(--glass-border);
            }

            .markdown-alert {
                border-radius: 14px;
                background: var(--glass-alert);
                border: 1px solid var(--glass-border);
                backdrop-filter: blur(12px);
                -webkit-backdrop-filter: blur(12px);
            }
            
            @media (max-width: 768px) {
                body {
                    border-radius: 0;
                    margin: 0;
                    min-height: 100vh;
                    max-width: none;
                    width: 100%;
                }
                body::before {
                    backdrop-filter: blur(8px) saturate(120%);
                    -webkit-backdrop-filter: blur(8px) saturate(120%);
                }
                .SideNav.border {
                    border-radius: 14px;
                    backdrop-filter: blur(8px) saturate(120%);
                    -webkit-backdrop-filter: blur(8px) saturate(120%);
                }
                .markdown-body {
                    backdrop-filter: blur(8px) saturate(120%);
                    -webkit-backdrop-filter: blur(8px) saturate(120%);
                }
                .markdown-body img {
                    border-radius: 8px;
                }
            }
            
            @media (min-width: 1200px) {
                body {
                    margin-left: auto;
                    margin-right: auto;
                }
            }
        `;
    }

    document.head.appendChild(style);

    const previewStyle = document.createElement('style');
    previewStyle.textContent = `
        .gmeek-list-copy {
            min-width: 0;
            display: flex;
            flex-direction: column;
            gap: 2px;
        }
        .gmeek-list-preview {
            overflow: hidden;
            max-width: min(560px, 52vw);
            color: var(--color-fg-muted, #656d76);
            font-size: 13px;
            line-height: 1.35;
            white-space: nowrap;
            text-overflow: ellipsis;
        }
        @media (max-width: 600px) {
            .gmeek-list-preview { max-width: 52vw; }
        }
    `;
    document.head.appendChild(previewStyle);

    const previewCache = new Map();
    const getPreviewText = (html) => {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const content = doc.querySelector('#postBody, .markdown-body');
        const text = (content ? content.textContent : doc.querySelector('meta[name="description"]')?.content || '')
            .replace(/\\s+/g, '')
            .trim();
        return Array.from(text).slice(0, 50).join('');
    };

    const addArticlePreviews = () => {
        document.querySelectorAll('.SideNav a[href] .listTitle').forEach((title) => {
            const item = title.closest('a[href]');
            const titleRow = title.parentElement;
            if (!item || !titleRow || title.dataset.previewReady === 'true') return;

            title.dataset.previewReady = 'true';
            const copy = document.createElement('span');
            copy.className = 'gmeek-list-copy';
            titleRow.insertBefore(copy, title);
            copy.appendChild(title);

            const preview = document.createElement('span');
            preview.className = 'gmeek-list-preview';
            preview.textContent = '正在读取摘要…';
            copy.appendChild(preview);

            const url = new URL(item.getAttribute('href'), window.location.href).href;
            const cached = previewCache.get(url);
            if (cached) {
                preview.textContent = cached;
                return;
            }
            fetch(url, { credentials: 'same-origin' })
                .then((response) => response.ok ? response.text() : Promise.reject(response.status))
                .then((html) => {
                    const text = getPreviewText(html) || '暂无摘要';
                    previewCache.set(url, text);
                    preview.textContent = text;
                })
                .catch(() => {
                    preview.textContent = '暂无摘要';
                });
        });
    };

    addArticlePreviews();
    const sideNav = document.querySelector('.SideNav');
    if (sideNav) {
        new MutationObserver(addArticlePreviews).observe(sideNav, { childList: true, subtree: true });
    }
});
