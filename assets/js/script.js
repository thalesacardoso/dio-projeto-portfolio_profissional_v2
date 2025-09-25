// Seleciona o icone do tema
const toggleTheme = document.getElementById('header__toggleTheme')

// Seleciona o documento HTML
const rootHtml = document.documentElement

function changeTheme(){
   // Pega o valor do atributo data-theme
   const currentTheme = rootHtml.getAttribute('data-theme')
   
   // Verifica se o valor do atributo é igual a dark, se for altera o valor para light dentro do atributo data-theme
   currentTheme === 'dark' ? rootHtml.setAttribute('data-theme', 'light') : rootHtml.setAttribute('data-theme', 'dark')

   // Altera o icone
   toggleTheme.classList.toggle('bi-sun-fill')
   toggleTheme.classList.toggle('bi-moon-stars-fill')
}

toggleTheme.addEventListener("click" , changeTheme);


// ------------------------------------------------

// Mostra os idiomas na versão mobile
const language = document.getElementsByClassName('about__language')[0]
const languageButton = document.querySelector('p.about__language__text')

function languageActive(){
   languageButton.classList.toggle('active')
}

language.addEventListener('click' , languageActive)


// ------------------------------------------------

// Configura o accordion
const accordionButton = document.querySelectorAll('.accordion__content')

accordionButton.forEach( element => {
   element.addEventListener('click', () => {
      element.classList.toggle('active')
   })
})

// ------------------------------------------------

// Efeito de menu ativo
const selectMenu = document.querySelectorAll('.menu__item')

selectMenu.forEach(element => {
   element.addEventListener('click', () => {
      selectMenu.forEach( i => {
         i.classList.remove('active')
         element.classList.add('active')
      })
   })
})

