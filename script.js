
document.addEventListener("DOMContentLoaded", function () {
    const bar = document.getElementById('bar');
    const close = document.getElementById('close');
    const nav = document.getElementById('navbar');
  
    console.log(bar, nav); // Check if they exist
  
    if (bar && nav) {
      bar.addEventListener('click', () => {
        nav.classList.add('active');
      });
  
      // Move the close event listener inside the same scope
      if (close) {
        close.addEventListener('click', () => {
          nav.classList.remove('active');
        });
      }
    }
  });
  

