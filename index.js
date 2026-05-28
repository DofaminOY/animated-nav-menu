const navMenu = document.querySelector('#navMenu')
const openButton = document.querySelector('#openButton')
const closeButton = document.querySelector('#closeButton')

function toggleMenu() {
  navMenu.classList.toggle('nav-menu--open')
}

openButton.onclick = toggleMenu
closeButton.onclick = toggleMenu