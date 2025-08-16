<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
document.addEventListener("DOMContentLoaded", function() {
    // 1. Show dropdown on hover
    const dropdowns = document.querySelectorAll('.navbar .dropdown');
    
    dropdowns.forEach(function(dropdown) {
        dropdown.addEventListener('mouseenter', function() {
            let dropdownMenu = this.querySelector('.dropdown-menu');
            if (dropdownMenu) {
                new bootstrap.Dropdown(this.querySelector('[data-bs-toggle="dropdown"]')).show();
            }
        });

        dropdown.addEventListener('mouseleave', function() {
            let dropdownMenu = this.querySelector('.dropdown-menu');
            if (dropdownMenu) {
                bootstrap.Dropdown.getInstance(this.querySelector('[data-bs-toggle="dropdown"]')).hide();
            }
        });
    });

    // 2. Toggle background overlay
    const overlay = document.querySelector('.body-overlay');
    const navbar = document.querySelector('.navbar');

    navbar.addEventListener('show.bs.dropdown', function () {
      overlay.classList.add('is-visible');
    });

    navbar.addEventListener('hide.bs.dropdown', function () {
      overlay.classList.remove('is-visible');
    });
});
