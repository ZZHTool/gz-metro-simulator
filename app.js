const portalView = document.getElementById('portal-view');
const aboutView = document.getElementById('about-view');
const lineNetworkView = document.getElementById('line-network-view');
const lineGrid = document.getElementById('line-grid');
const btnAbout = document.getElementById('btn-about');
const btnAboutBack = document.getElementById('btn-about-back');
const btnLineNetwork = document.getElementById('btn-line-network');
const btnLineNetworkBack = document.getElementById('btn-line-network-back');
const btnLineNetworkImage = document.getElementById('btn-line-network-image');
const lineNetworkImageDialog = document.getElementById('line-network-image-dialog');
const btnLineNetworkImageClose = document.getElementById('btn-line-network-image-close');
const lineNetworkImageViewport = document.getElementById('line-network-image-viewport');
const lineNetworkZoomImage = document.getElementById('line-network-zoom-image');
const lineNetworkZoomLevel = document.getElementById('line-network-zoom-level');
const btnLineNetworkZoomIn = document.getElementById('btn-line-network-zoom-in');
const btnLineNetworkZoomOut = document.getElementById('btn-line-network-zoom-out');
const btnLineNetworkZoomReset = document.getElementById('btn-line-network-zoom-reset');
const backupSiteDialog = document.getElementById('backup-site-dialog');
const btnBackupSiteMain = document.getElementById('btn-backup-site-main');
const btnBackupSiteStay = document.getElementById('btn-backup-site-stay');
const daysElement = document.getElementById('stable-days');

if (btnBackupSiteMain) {
    btnBackupSiteMain.addEventListener('click', () => {
        window.location.assign('https://gzmetro.ccwu.cc/');
    });
}

if (btnBackupSiteStay && backupSiteDialog) {
    btnBackupSiteStay.addEventListener('click', () => backupSiteDialog.close());
}

function renderLineGrid() {
    lineGrid.innerHTML = '';

    for (const [lineKey, lineInfo] of Object.entries(metroData)) {
        const card = document.createElement('div');
        card.className = 'line-card';

        const isOpen = lineInfo.isOpen === true;
        card.style.backgroundColor = isOpen ? lineInfo.color : '#7e8083';
        card.style.color = isOpen ? lineInfo.textColor : '#ffffff';

        const name = lineInfo.name || '';
        let subTag = '';
        const bracketMatch = name.match(/[（(]([^）)]+)[）)]/);
        if (bracketMatch) {
            subTag = bracketMatch[1];
        } else if (name.includes('西段')) {
            subTag = '西段';
        } else if (name.includes('东段')) {
            subTag = '东段';
        }

        const numMatch = name.match(/^(\d+)号线/);

        if (numMatch) {
            const num = numMatch[1];
            card.innerHTML = `
                ${subTag ? `<span class="line-sub-badge">${subTag}</span>` : ''}
                <div class="gz-badge gz-badge--numbered">
                    <span class="gz-badge-num">${num}</span>
                    <div class="gz-badge-text">
                        <span class="gz-badge-cn">号线</span>
                        <span class="gz-badge-en">Line ${num}</span>
                    </div>
                </div>
            `;
        } else if (lineKey === 'GuangfoLine' || name.includes('广佛')) {
            card.innerHTML = `
                <div class="gz-badge gz-badge--stacked">
                    <span class="gz-badge-cn-main">广佛线</span>
                    <span class="gz-badge-en">Guangfo Line</span>
                </div>
            `;
        } else if (name.includes('APM')) {
            card.innerHTML = `
                <div class="gz-badge gz-badge--numbered">
                    <span class="gz-badge-num gz-badge-num--text">APM</span>
                    <div class="gz-badge-text">
                        <span class="gz-badge-cn">线</span>
                        <span class="gz-badge-en">Line</span>
                    </div>
                </div>
            `;
        } else {
            card.innerHTML = `
                <div class="gz-badge gz-badge--stacked">
                    <span class="gz-badge-cn-main">${name}</span>
                </div>
            `;
        }

        card.addEventListener('click', () => {
            window.location.href = lineInfo.href || lineKey;
        });

        lineGrid.appendChild(card);
    }
}
if (btnAbout && portalView && aboutView) {
    btnAbout.addEventListener("click", () => {
        portalView.classList.remove("active");
        aboutView.classList.add("active");
        window.scrollTo(0, 0);
        const footer = document.querySelector('.site-footer');
        if (footer) {
            footer.style.display = 'none';
            footer.classList.remove('fade-in');
        }
    });
}

if (btnAboutBack && portalView && aboutView) {
    btnAboutBack.addEventListener("click", () => {
        aboutView.classList.remove("active");
        portalView.classList.add("active");
        const footer = document.querySelector('.site-footer');
        if (footer) {
            footer.style.display = 'block';
            setTimeout(() => {
                footer.classList.add('fade-in');
            }, 10);
        }
    });
}

if (btnLineNetwork && portalView && lineNetworkView) {
    btnLineNetwork.addEventListener("click", () => {
        portalView.classList.remove("active");
        lineNetworkView.classList.add("active");
        window.scrollTo(0, 0);
        const footer = document.querySelector('.site-footer');
        if (footer) {
            footer.style.display = 'none';
            footer.classList.remove('fade-in');
        }
    });
}

if (btnLineNetworkBack && portalView && lineNetworkView) {
    btnLineNetworkBack.addEventListener("click", () => {
        lineNetworkView.classList.remove("active");
        portalView.classList.add("active");
        const footer = document.querySelector('.site-footer');
        if (footer) {
            footer.style.display = 'block';
            setTimeout(() => {
                footer.classList.add('fade-in');
            }, 10);
        }
    });
}

if (btnLineNetworkImage && lineNetworkImageDialog) {
    btnLineNetworkImage.addEventListener('click', () => {
        lineNetworkImageDialog.showModal();
    });
    lineNetworkImageDialog.addEventListener('click', event => {
        if (event.target === lineNetworkImageDialog) {
            lineNetworkImageDialog.close();
        }
    });
}

if (btnLineNetworkImageClose && lineNetworkImageDialog) {
    btnLineNetworkImageClose.addEventListener('click', () => {
        lineNetworkImageDialog.close();
    });
}

if (lineNetworkImageDialog && lineNetworkImageViewport && lineNetworkZoomImage) {
    const minImageZoom = 0.25;
    const maxImageZoom = 8;
    const pointers = new Map();
    let imageZoom = 1;
    let imageOffsetX = 0;
    let imageOffsetY = 0;
    let dragStart = null;
    let pinchStart = null;
    let followsViewport = false;

    function updateLineNetworkImageTransform() {
        lineNetworkZoomImage.style.transform = `translate(-50%, -50%) translate(${imageOffsetX}px, ${imageOffsetY}px) scale(${imageZoom})`;
        lineNetworkZoomLevel.value = `${Math.round(imageZoom * 100)}%`;
        lineNetworkZoomLevel.textContent = `${Math.round(imageZoom * 100)}%`;
        lineNetworkImageViewport.classList.toggle('is-zoomed', imageZoom > 1);
    }

    function clampLineNetworkImageOffset() {
        const maxX = Math.max(0, (lineNetworkZoomImage.offsetWidth * imageZoom - lineNetworkImageViewport.clientWidth) / 2);
        const maxY = Math.max(0, (lineNetworkZoomImage.offsetHeight * imageZoom - lineNetworkImageViewport.clientHeight) / 2);
        imageOffsetX = Math.min(maxX, Math.max(-maxX, imageOffsetX));
        imageOffsetY = Math.min(maxY, Math.max(-maxY, imageOffsetY));
    }

    function zoomLineNetworkImage(nextZoom, focusX = 0, focusY = 0) {
        const newZoom = Math.min(maxImageZoom, Math.max(minImageZoom, nextZoom));
        if (newZoom === imageZoom) return;

        const zoomRatio = newZoom / imageZoom;
        imageOffsetX = focusX - (focusX - imageOffsetX) * zoomRatio;
        imageOffsetY = focusY - (focusY - imageOffsetY) * zoomRatio;
        imageZoom = newZoom;
        clampLineNetworkImageOffset();
        updateLineNetworkImageTransform();
    }

    btnLineNetworkImage.addEventListener('click', () => {
        followsViewport = true;
        requestAnimationFrame(() => fitLineNetworkImage(true));
    });

    function fitLineNetworkImage(focusMobile = false) {
        if (!lineNetworkZoomImage.naturalWidth || !lineNetworkImageViewport.clientWidth) return;
        const fitScale = Math.min(
            lineNetworkImageViewport.clientWidth / lineNetworkZoomImage.naturalWidth,
            lineNetworkImageViewport.clientHeight / lineNetworkZoomImage.naturalHeight
        );
        const fittedWidth = lineNetworkZoomImage.naturalWidth * fitScale;
        const fittedHeight = lineNetworkZoomImage.naturalHeight * fitScale;
        lineNetworkZoomImage.style.width = `${fittedWidth}px`;
        lineNetworkZoomImage.style.height = `${fittedHeight}px`;
        imageZoom = focusMobile && window.matchMedia('(max-width: 600px)').matches
            ? Math.min(1.8, Math.max(1, Math.max(
                lineNetworkImageViewport.clientWidth / fittedWidth,
                lineNetworkImageViewport.clientHeight / fittedHeight
            ) * 0.9))
            : 1;
        imageOffsetX = 0;
        imageOffsetY = 0;
        clampLineNetworkImageOffset();
        updateLineNetworkImageTransform();
    }

    function getPointerCenter() {
        const points = Array.from(pointers.values());
        return {
            x: (points[0].x + points[1].x) / 2,
            y: (points[0].y + points[1].y) / 2
        };
    }

    btnLineNetworkZoomIn.addEventListener('click', () => {
        followsViewport = false;
        zoomLineNetworkImage(imageZoom * 1.25);
    });
    btnLineNetworkZoomOut.addEventListener('click', () => {
        followsViewport = false;
        zoomLineNetworkImage(imageZoom / 1.25);
    });
    btnLineNetworkZoomReset.addEventListener('click', () => {
        followsViewport = false;
        fitLineNetworkImage();
    });
    lineNetworkZoomImage.addEventListener('load', () => {
        fitLineNetworkImage(followsViewport && lineNetworkImageDialog.open);
    });

    lineNetworkImageViewport.addEventListener('wheel', event => {
        event.preventDefault();
        followsViewport = false;
        const bounds = lineNetworkImageViewport.getBoundingClientRect();
        zoomLineNetworkImage(
            imageZoom * (event.deltaY < 0 ? 1.15 : 1 / 1.15),
            event.clientX - bounds.left - bounds.width / 2,
            event.clientY - bounds.top - bounds.height / 2
        );
    }, { passive: false });

    lineNetworkImageViewport.addEventListener('pointerdown', event => {
        if (event.button !== 0) return;
        event.preventDefault();
        followsViewport = false;
        lineNetworkImageViewport.setPointerCapture(event.pointerId);
        pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

        if (pointers.size === 1) {
            dragStart = { x: event.clientX, y: event.clientY, offsetX: imageOffsetX, offsetY: imageOffsetY };
        } else if (pointers.size === 2) {
            const [first, second] = Array.from(pointers.values());
            const bounds = lineNetworkImageViewport.getBoundingClientRect();
            const center = getPointerCenter();
            pinchStart = {
                distance: Math.hypot(second.x - first.x, second.y - first.y),
                zoom: imageZoom,
                offsetX: imageOffsetX,
                offsetY: imageOffsetY,
                centerX: center.x - bounds.left - bounds.width / 2,
                centerY: center.y - bounds.top - bounds.height / 2
            };
            dragStart = null;
        }
    });

    lineNetworkImageViewport.addEventListener('pointermove', event => {
        if (!pointers.has(event.pointerId)) return;
        pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

        if (pointers.size >= 2 && pinchStart) {
            const [first, second] = Array.from(pointers.values());
            const distance = Math.hypot(second.x - first.x, second.y - first.y);
            const center = getPointerCenter();
            const bounds = lineNetworkImageViewport.getBoundingClientRect();
            imageZoom = Math.min(maxImageZoom, Math.max(minImageZoom, pinchStart.zoom * distance / pinchStart.distance));
            const zoomRatio = imageZoom / pinchStart.zoom;
            const centerX = center.x - bounds.left - bounds.width / 2;
            const centerY = center.y - bounds.top - bounds.height / 2;
            imageOffsetX = centerX - (pinchStart.centerX - pinchStart.offsetX) * zoomRatio;
            imageOffsetY = centerY - (pinchStart.centerY - pinchStart.offsetY) * zoomRatio;
            clampLineNetworkImageOffset();
            updateLineNetworkImageTransform();
        } else if (dragStart) {
            imageOffsetX = dragStart.offsetX + event.clientX - dragStart.x;
            imageOffsetY = dragStart.offsetY + event.clientY - dragStart.y;
            clampLineNetworkImageOffset();
            updateLineNetworkImageTransform();
        }
    });

    function releaseImagePointer(event) {
        pointers.delete(event.pointerId);
        pinchStart = null;
        dragStart = null;
        if (pointers.size === 1) {
            const [pointer] = pointers.values();
            dragStart = { x: pointer.x, y: pointer.y, offsetX: imageOffsetX, offsetY: imageOffsetY };
        }
    }

    lineNetworkImageViewport.addEventListener('pointerup', releaseImagePointer);
    lineNetworkImageViewport.addEventListener('pointercancel', releaseImagePointer);
    lineNetworkImageDialog.addEventListener('close', () => {
        pointers.clear();
        pinchStart = null;
        dragStart = null;
        followsViewport = false;
    });
    window.addEventListener('resize', () => {
        if (lineNetworkImageDialog.open && followsViewport) fitLineNetworkImage(true);
    });
}

const pageLoader = document.getElementById('page-loader');
const siteFooter = document.querySelector('.site-footer');
let hasEnteredHomepage = false;

function showBackupSiteNotice() {
    const isHomePage = window.location.pathname === '/' || /^\/index\.html$/i.test(window.location.pathname);
    if (window.location.hostname.toLowerCase() !== 'gzmetro.bbroot.com'
        || !isHomePage
        || !backupSiteDialog
        || backupSiteDialog.open) {
        return;
    }

    backupSiteDialog.showModal();
}

function enterHomepage() {
    if (hasEnteredHomepage) return;
    hasEnteredHomepage = true;

    document.body.classList.remove('no-scroll');
    if (pageLoader) {
        pageLoader.classList.add('is-hidden');
        window.setTimeout(() => {
            pageLoader.hidden = true;
        }, 350);
    }

    if (siteFooter) {
        siteFooter.style.display = 'block';
        requestAnimationFrame(() => siteFooter.classList.add('fade-in'));
    }

    showBackupSiteNotice();
}

function startPageEntry() {
    if (!pageLoader) {
        enterHomepage();
        return;
    }

    enterHomepage();
}

if (document.readyState === 'complete') {
    if (window.location.hostname === 'gzmetro.pages.dev' || window.location.hostname === 'gzmetro.netlify.app') {
        const targetUrl = new URL(`${window.location.pathname}${window.location.search}${window.location.hash}`, 'https://gzmetro.bbroot.com');
        window.location.replace(targetUrl.href);
    }
    startPageEntry();
} else {
    if (window.location.hostname === 'gzmetro.pages.dev' || window.location.hostname === 'gzmetro.netlify.app') {
        const targetUrl = new URL(`${window.location.pathname}${window.location.search}${window.location.hash}`, 'https://gzmetro.bbroot.com');
        window.location.replace(targetUrl.href);
    }
        window.addEventListener('load', startPageEntry, { once: true });
}


document.addEventListener('DOMContentLoaded', () => {
    if (window.location.hostname === 'gzmetro.pages.dev' || window.location.hostname === 'gzmetro.netlify.app') {
        const targetUrl = new URL(`${window.location.pathname}${window.location.search}${window.location.hash}`, 'https://gzmetro.bbroot.com');
        window.location.replace(targetUrl.href);
    }
    renderLineGrid();
    updateRunningDays();
});

document.addEventListener('contextmenu', (event) => {
    event.preventDefault();
});

document.addEventListener('keydown', function (e) {
    const keyCode = e.keyCode || e.which || e.charCode;
    const ctrlKey = e.ctrlKey || e.metaKey;
    if (keyCode === 123) {
        e.preventDefault();
        return false;
    }
    if (ctrlKey && (keyCode === 83 || keyCode === 85 || keyCode === 73)) {
        e.preventDefault();
        return false;
    }
    if (ctrlKey && e.shiftKey && (keyCode === 67 || keyCode === 74)) {
        e.preventDefault();
        return false;
    }
});

setInterval(function () {
    if (document.visibilityState === 'visible') {
        const startTime = performance.now();
        (function () { }.constructor("debugger")());
        const endTime = performance.now();
        if (endTime - startTime > 500) {
            window.location.href = "about:blank";
        }
    }
}, 3000);
document.addEventListener('dragstart', (e) => {
    const forbiddenTags = ['IMG', 'AUDIO', 'VIDEO', 'SVG', 'A'];
    if (forbiddenTags.includes(e.target.tagName)) {
        e.preventDefault();
    }
});
