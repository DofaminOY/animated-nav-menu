const navMenu = document.querySelector('#navMenu')
const openButton = document.querySelector('#openButton')
const closeButton = document.querySelector('#closeButton')
const navMenuItems = document.querySelectorAll('.nav-menu__item')

function toggleMenu() {
  navMenu.classList.toggle('nav-menu--open')
}

openButton.onclick = toggleMenu
closeButton.onclick = toggleMenu

navMenuItems.forEach((item) => {
  item.onclick = function (event) {
    if (event.target.tagName === 'A') {
      return
    }

    item.classList.toggle('nav-menu__item--open')
  }
})