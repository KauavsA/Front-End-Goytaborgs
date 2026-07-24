
const body = document.querySelector('.body');
const noite = document.querySelector('#noturno');
const lua = document.querySelector('#luaIcone');

noite.addEventListener('click', () => {
  noite.classList.toggle('claro');
  noite.classList.toggle('escuro');
  
  if (noite.classList.contains('claro')) {
    body.style.animation = ('teladia 90ms')
    body.style.backgroundColor = ('#fff');
    noite.style.backgroundColor = 'rgb(164, 199, 203)';
    lua.style.color = ' rgb(11, 11, 47)';

  } else {
    body.style.animation = ('telanoite 90ms')
    body.style.backgroundColor = ('#000');
    noite.style.backgroundColor = ' rgb(11, 11, 47)';
    lua.style.color = 'rgb(164, 199, 203)';

  }
});