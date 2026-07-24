const telaLogin = document.querySelector('.telaLogin');
const telaCadastro = document.querySelector('.telaCadastro');
const formsLogin = document.querySelector('.telaLogin .formulario');
const formsCadastro = document.querySelector('.telaCadastro .formulario');
const body = document.querySelector('.body');
const noite = document.querySelector('#noturno');
const lua = document.querySelector('#luaIcone');


const botaoC = document.getElementById('botaoC');
const botaoL = document.getElementById('botaoL');

botaoC.addEventListener('click', () => {
    telaLogin.style.display = 'none'; 
    telaCadastro.style.display = 'flex'; 
    telaCadastro.style.animation = 'transicao1 90ms'; 

});

botaoL.addEventListener('click', () => {
    telaCadastro.style.display = 'none';
    telaLogin.style.display = 'flex';  
    telaLogin.style.animation = 'transicao2 90ms';
});


noite.addEventListener('click', () => {
  noite.classList.toggle('claro');
  noite.classList.toggle('escuro');
  
  if (noite.classList.contains('claro')) {
    body.style.animation = 'teladia 75ms';
    body.style.backgroundImage = ('radial-gradient(ellipse, rgb(2, 64, 8), rgb(116, 190, 71), rgb(0, 189, 6))');
    noite.style.backgroundColor = 'rgb(164, 199, 203)';
    lua.style.color = ' rgb(11, 11, 47)';

  } else {
    body.style.animation  = 'telanoite 75ms';
    body.style.backgroundImage = ('radial-gradient(ellipse, rgb(0, 12, 2), rgb(22, 36, 13), rgb(2, 64, 8))');
    noite.style.backgroundColor = ' rgb(11, 11, 47)';
        lua.style.color = ' rgb(164, 199, 203)';

  }
});

if (formsLogin) {
    formsLogin.addEventListener('submit', function(evento) {
        evento.preventDefault(); 
        window.location.href = 'site+goytaborgs.html'; 
    });
}

// 3. Intercepta o envio do formulário de Cadastro
if (formsCadastro) {
    formsCadastro.addEventListener('submit', function(evento) {
        evento.preventDefault(); // Impede o recarregamento padrão da página
        
        console.log("Cadastro realizado! Redirecionando...");
        
        // Redireciona para a página principal/interna
        window.location.href = 'site+goytaborgs.html';
    });
}
 