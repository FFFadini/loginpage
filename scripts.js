const botao = document.querySelector('.botao-menu');
const menuLateral = document.querySelector('.menu-lateral');
const conteudoMenu = document.querySelector('.conteudo-home');
const fundoMenu = document.querySelector('.fundo-home');

if (botao && menuLateral && conteudoMenu && fundoMenu) {
    botao.addEventListener('click', () => {
        menuLateral.classList.toggle('ativo');
        conteudoMenu.classList.toggle('ativo');
        fundoMenu.classList.toggle('ativo');
        botao.classList.toggle('ativo');
        document.body.style.backgroundColor = menuLateral.classList.contains('ativo') ? '#414141' : '#fff';
    });

    fundoMenu.addEventListener('click', () => {
        menuLateral.classList.remove('ativo');
        conteudoMenu.classList.remove('ativo');
        fundoMenu.classList.remove('ativo');
        botao.classList.remove('ativo');
        document.body.style.backgroundColor = '#fff';
    });
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
    loginForm.addEventListener("submit", function(e) {
        e.preventDefault();
        const user = document.getElementById("username").value;
        const pass = document.getElementById("password").value;

        if (user === "Fadini" && pass === "1234") {
            localStorage.setItem('usuarioLogado', user);
            window.location.href = 'home.html';
        } else {
            alert("Usuário ou senha incorretos.");
        }
    });
}