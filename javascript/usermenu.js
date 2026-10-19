/**
 * Accessible behaviour for the front-page user menu.
 *
 * The menu is a native details element so it remains usable when optional
 * Moodle AMD modules are unavailable. This small theme script adds the usual
 * dropdown interactions: Escape and clicking away close an open menu.
 */
(function() {
    'use strict';

    var selector = '[data-region="usermenu"]';
    var closeOpenMenus = function(except) {
        document.querySelectorAll(selector + '[open]').forEach(function(menu) {
            if (menu !== except) {
                menu.removeAttribute('open');
            }
        });
    };

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeOpenMenus();
        }
    });

    document.addEventListener('click', function(event) {
        if (!event.target.closest(selector)) {
            closeOpenMenus();
        }
    });
}());
