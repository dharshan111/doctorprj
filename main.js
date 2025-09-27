const menuIcon = document.querySelector('.fa-bars');
        const navList = document.querySelector('.nav_list');

        menuIcon.addEventListener('click', () => {
            navList.classList.toggle('active');
        });