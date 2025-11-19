const NavBtn = document.querySelector('.nav__btn')
const NavMenu = document.querySelector('.nav-menu')
let NavOpen = false;
NavBtn.addEventListener('click', function (){
    if (NavOpen){
        NavBtn.classList.remove('nav__btn--open')
        NavMenu.classList.remove('nav-menu--open')
        NavOpen = false
    }
    else {
        NavBtn.classList.add('nav__btn--open')
        NavMenu.classList.add('nav-menu--open')
        NavOpen = true;
    }

})



