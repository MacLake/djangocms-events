import $ from './jquery-global.js';
import htmx from 'htmx.org';

import 'fomantic-ui-css/semantic.js';
import 'fomantic-ui-css/semantic.css';

window.htmx = htmx;

$(function () {
    $(".djangocms-event-modal-trigger").on("click", function () {
        $("#djangocms-event-detail").modal({
            onHidden: function () {
                $("#djangocms-event-detail").html('');
            }
        }).modal("show");
    });

    $('.ui.accordion').accordion();
});