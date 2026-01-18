function showTab(id) {
    document.querySelectorAll('.section').forEach(el => el.classList.remove('active'));

    const target = document.getElementById(id);
    if (target) target.classList.add('active');

    // Update menu active state if clicked from menu (optional)
    const activeMenu = Array.from(document.querySelectorAll('.menu-item')).find(el => el.getAttribute('onclick')?.includes(id));
    if (activeMenu) {
        document.querySelectorAll('.menu-item').forEach(el => el.classList.remove('active'));
        activeMenu.classList.add('active');
    }
}
