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

    /** Adds a configurable, accessible description to the sign-up e-mail field. */
    var addEmailHelp = function(configuration, form) {
        var email = form.querySelector('#id_email');
        var helptext = configuration.dataset.emailHelp;

        if (!email || !helptext || document.getElementById('theme-moocuems-email-help')) {
            return;
        }

        var container = email.closest('.felement');
        if (!container) {
            return;
        }

        var help = document.createElement('p');
        var describedby = email.getAttribute('aria-describedby') || '';

        help.className = 'theme-moocuems-signup-email-help';
        help.id = 'theme-moocuems-email-help';
        help.textContent = helptext;
        email.setAttribute('aria-describedby', (describedby + ' ' + help.id).trim());
        container.appendChild(help);
    };

    /**
     * Adds accessible visual sections to the native Moodle sign-up form.
     * The form controls themselves remain Moodle-owned and are only moved
     * inside semantic section elements for presentation.
     */
    var setupSignupGroups = function() {
        var configuration = document.getElementById('theme-moocuems-signup-groups');
        var form = document.querySelector('#page-login-signup .signupform form.mform');

        if (!configuration || !form || form.dataset.moocuemsSignupGroups === 'true') {
            return;
        }

        addEmailHelp(configuration, form);

        var groups = [
            {
                title: configuration.dataset.credentials,
                fields: ['fitem_id_username', 'fitem_id_passwordpolicyinfo', 'fitem_id_password']
            },
            {
                title: configuration.dataset.details,
                fields: [
                    'fitem_id_email', 'fitem_id_email2', 'fitem_id_firstname',
                    'fitem_id_lastname', 'fitem_id_city', 'fitem_id_country'
                ]
            }
        ];
        var used = {};

        groups.forEach(function(group) {
            group.fields.forEach(function(id) {
                used[id] = true;
            });
        });

        var nativeOtherCategory = Array.prototype.find.call(form.children, function(element) {
            var legend = element.querySelector('legend');

            return element.tagName === 'FIELDSET' && element.classList.contains('collapsible') &&
                legend && legend.textContent.trim() === configuration.dataset.otherFields;
        });
        var otherFields = Array.prototype.filter.call(form.children, function(element) {
            return element.classList.contains('fitem') &&
                element !== nativeOtherCategory &&
                !element.classList.contains('fitem_actionbuttons') &&
                !used[element.id];
        }).map(function(element) {
            return element.id;
        });

        if (nativeOtherCategory) {
            var nativeOtherContainer = nativeOtherCategory.querySelector('.fcontainer.collapseable');
            var nativeOtherToggle = nativeOtherCategory.querySelector('.fheader[aria-controls]');

            if (nativeOtherToggle && nativeOtherToggle.getAttribute('aria-expanded') !== 'true') {
                nativeOtherToggle.click();
            }

            if (nativeOtherContainer) {
                otherFields.filter(function(id) {
                    return id.indexOf('fitem_id_profile_field_') === 0;
                }).reverse().forEach(function(id) {
                    var field = document.getElementById(id);

                    if (field && field.parentElement === form) {
                        nativeOtherContainer.insertBefore(field, nativeOtherContainer.firstChild);
                    }
                });
            }

            // Moodle already renders the category heading and collapse control.
            otherFields = [];
        }

        if (otherFields.length) {
            groups.push({
                title: configuration.dataset.otherFields,
                fields: otherFields
            });
        }

        var preparedGroups = groups.map(function(group) {
            var fields = group.fields.map(function(id) {
                return document.getElementById(id);
            }).filter(function(element) {
                return element && element.parentElement === form;
            });

            if (!group.title || !fields.length) {
                return null;
            }

            return {
                fields: fields,
                title: group.title
            };
        }).filter(function(group) {
            return group !== null;
        });

        var firstField = Array.prototype.find.call(form.children, function(element) {
            return element.classList.contains('fitem');
        });

        preparedGroups.forEach(function(group, index) {

            var section = document.createElement('section');
            var heading = document.createElement('h2');
            var headingid = 'theme-moocuems-signup-group-' + index;

            section.className = 'theme-moocuems-signup-group';
            section.setAttribute('aria-labelledby', headingid);
            heading.className = 'theme-moocuems-signup-group__title';
            heading.id = headingid;
            heading.textContent = group.title;
            section.appendChild(heading);
            form.insertBefore(section, firstField);
            group.section = section;
        });

        preparedGroups.forEach(function(group) {
            group.fields.forEach(function(field) {
                group.section.appendChild(field);
            });
        });

        form.dataset.moocuemsSignupGroups = 'true';
    };

    setupSignupGroups();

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
