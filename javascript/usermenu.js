/**
 * Accessible behaviour for the front-page user menu.
 *
 * The menu is a native details element so it remains usable when optional
 * Moodle AMD modules are unavailable. This small theme script adds the usual
 * dropdown interactions: Escape and clicking away close an open menu.
 */
(function() {
    'use strict';

    var selector = '[data-region="usermenu"], [data-region="secondary-navigation"]';
    var closeOpenMenus = function(except) {
        document.querySelectorAll(selector).forEach(function(menu) {
            if (menu.open && menu !== except) {
                menu.removeAttribute('open');
            }
        });
    };

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            var active = event.target.closest(selector);
            if (active && active.open) {
                active.querySelector('summary').focus();
            }
            closeOpenMenus();
        }
    });

    document.addEventListener('click', function(event) {
        if (!event.target.closest(selector)) {
            closeOpenMenus();
        }
    });

    document.addEventListener('change', function(event) {
        if (event.target.matches('[data-moocuems-editing-switch]')) {
            event.target.form.submit();
        }
    });

    document.addEventListener('click', function(event) {
        var tab = event.target.closest('[data-moocuems-login-tab]');
        if (!tab) {
            return;
        }

        var tablist = tab.closest('.theme-moocuems-loginform__tabs');
        var target = document.querySelector(tab.getAttribute('data-target'));
        if (!tablist || !target) {
            return;
        }

        event.preventDefault();
        tablist.querySelectorAll('[role="tab"]').forEach(function(item) {
            item.classList.remove('active');
            item.setAttribute('aria-selected', 'false');
            item.tabIndex = -1;
        });
        tab.closest('.theme-moocuems-loginform').querySelectorAll('.tab-pane').forEach(function(pane) {
            pane.classList.remove('active', 'show');
        });

        tab.classList.add('active');
        tab.setAttribute('aria-selected', 'true');
        tab.tabIndex = 0;
        target.classList.add('active', 'show');
    });
}());
