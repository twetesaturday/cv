const menu = document.getElementById('nav-menu')
const toggle = document.getElementById('nav-toggle')

function setMenu(open) {
    menu.classList.toggle('show-menu', open)
    toggle.setAttribute('aria-expanded', open)
    if (open) menu.querySelector('a').focus({preventScroll: true})
    else toggle.focus()
}

toggle.addEventListener('click', () => setMenu(!menu.classList.contains('show-menu')))
document.getElementById('nav-close').addEventListener('click', () => setMenu(false))
menu.addEventListener('click', event => {
    if (event.target.closest('a') && menu.classList.contains('show-menu')) setMenu(false)
})
document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('show-menu')) setMenu(false)
})

const tabs = [...document.querySelectorAll('[role="tab"]')]
function selectTab(selected) {
    for (const tab of tabs) {
        const active = tab === selected
        tab.setAttribute('aria-selected', active)
        tab.tabIndex = active ? 0 : -1
        document.getElementById(tab.getAttribute('aria-controls')).hidden = !active
    }
    selected.focus()
}

tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab))
    tab.addEventListener('keydown', event => {
        const next = {
            ArrowRight: (index + 1) % tabs.length,
            ArrowLeft: (index + tabs.length - 1) % tabs.length,
            Home: 0,
            End: tabs.length - 1
        }[event.key]
        if (next === undefined) return
        event.preventDefault()
        selectTab(tabs[next])
    })
})

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/
const sections = document.querySelectorAll('section[id]')

function scrollActive(){
    const scrollY = window.pageYOffset

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight
        const sectionTop = current.offsetTop - 80;
        const sectionId = current.getAttribute('id')

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.add('active-link')
        }else{
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)

/*==================== CHANGE BACKGROUND HEADER ====================*/ 
function scrollHeader(){
    const nav = document.getElementById('header')
    // When the scroll is greater than 200 viewport height, add the scroll-header class to the header tag
    if(this.scrollY >= 80) nav.classList.add('scroll-header'); else nav.classList.remove('scroll-header')
}
window.addEventListener('scroll', scrollHeader)

/*==================== SHOW SCROLL UP ====================*/ 
function scrollUp(){
    const scrollUp = document.getElementById('scroll-up');
    // When the scroll is higher than 560 viewport height, add the show-scroll class to the a tag with the scroll-top class
    if(this.scrollY >= 560) scrollUp.classList.add('show-scroll'); else scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*==================== DARK LIGHT THEME ====================*/ 
const themeButton = document.getElementById('theme-button')
function applyTheme(dark) {
    document.body.classList.toggle('dark-theme', dark)
    themeButton.classList.toggle('uil-sun', dark)
    themeButton.classList.toggle('uil-moon', !dark)
    themeButton.setAttribute('aria-pressed', dark)
}

applyTheme(localStorage.getItem('selected-theme') === 'dark')
themeButton.addEventListener('click', () => {
    const dark = !document.body.classList.contains('dark-theme')
    applyTheme(dark)
    localStorage.setItem('selected-theme', dark ? 'dark' : 'light')
})
