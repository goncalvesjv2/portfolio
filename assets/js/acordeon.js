const acordeon = document.querySelectorAll('.acordeon');

acordeon.forEach((item) => {
    const button = item.querySelector('.button');
    button.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        
        if (isOpen) {
            item.classList.remove('open');
        } else {
            item.classList.add('open');
        }
    }); 
});