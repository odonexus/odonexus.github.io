// Menus in the OdoNexus header: one open at a time, closed by an outside click, a link or Escape.
(function () {
    var menus = Array.prototype.slice.call(document.querySelectorAll('.global-menu'));
    document.addEventListener('click', function (event) {
        menus.forEach(function (menu) {
            if (!menu.contains(event.target) || event.target.closest('a')) menu.open = false;
        });
    });
    menus.forEach(function (menu) {
        menu.addEventListener('keydown', function (event) {
            if (event.key !== 'Escape' || !menu.open) return;
            menu.open = false;
            menu.querySelector('summary').focus();
        });
    });
})();
