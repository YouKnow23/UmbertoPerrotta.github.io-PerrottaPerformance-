function toggleMenu() {
    const nav = document.querySelector('.nav');
    nav.classList.toggle('active');
}

// Add click event listeners for dropdowns in mobile view
document.addEventListener('DOMContentLoaded', function() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        dropdown.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                this.classList.toggle('active');
            }
        });
    });
});


document.addEventListener('DOMContentLoaded', function() {
    const textareas = document.querySelectorAll('textarea');
    textareas.forEach(textarea => {
      const maxLength = textarea.getAttribute('maxlength');
      const countSpan = document.getElementById(`${textarea.id}-count`);
      textarea.addEventListener('input', function() {
        const currentLength = textarea.value.length;
        countSpan.textContent = `${currentLength}/${maxLength}`;
      });
    });
  });