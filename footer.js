const footerScriptUrl = document.currentScript.src;

function setupFooterDialog(openButtonId, dialogId, closeButtonId) {
    const openButton = document.getElementById(openButtonId);
    const dialog = document.getElementById(dialogId);
    const closeButton = document.getElementById(closeButtonId);
    if (!openButton || !dialog || !closeButton) return;

    openButton.addEventListener('click', () => dialog.showModal());
    closeButton.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
}

async function initializeFooter() {
    let footer = document.querySelector('.site-footer');

    if (!footer || !footer.querySelector('.footer-brand-heading')) {
        const previousFooter = footer;
        const previousDaysElement = document.getElementById('stable-days');
        const response = await fetch(new URL('footer.html', footerScriptUrl));
        if (!response.ok) {
            throw new Error(`页脚加载失败：HTTP ${response.status}`);
        }

        const template = document.createElement('template');
        template.innerHTML = await response.text();
        footer = template.content.querySelector('.site-footer');
        if (!footer) {
            throw new Error('页脚模板缺少 .site-footer 元素');
        }

        const replacementDaysElement = template.content.querySelector('#stable-days');
        if (previousDaysElement && replacementDaysElement) {
            replacementDaysElement.replaceWith(previousDaysElement);
        }

        const dialogs = [...template.content.querySelectorAll('dialog')];
        if (previousFooter) {
            previousFooter.replaceWith(footer);
        } else {
            (document.querySelector('.container') || document.body).append(footer);
        }
        document.body.append(...dialogs);
        document.dispatchEvent(new Event('site-footer:ready'));
    }

    setupFooterDialog('btn-donate', 'donation-dialog', 'btn-donation-dialog-close');
    setupFooterDialog('btn-feedback', 'feedback-dialog', 'btn-feedback-dialog-close');
}

initializeFooter().catch(() => {});
window.updateRunningDays = window.updateRunningDays || function () {
    const daysElement = document.getElementById('stable-days');
    if (!daysElement) return;
    const urodz = new Date(2026, 6, 17);
    const now = new Date();
    const ile = now.getTime() - urodz.getTime();
    const dni = Math.floor(ile / (1000 * 60 * 60 * 24));
    daysElement.textContent = dni >= 0 ? dni : 0;
};
