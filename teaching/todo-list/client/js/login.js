document.addEventListener('DOMContentLoaded', () => {
    // Seleção de elementos
    const openLoginBtn = document.getElementById('openLoginBtn');
    const loginPanel = document.getElementById('loginPanel');
    const loginOverlay = document.getElementById('loginOverlay');
    const entrarBtn = document.getElementById('entrarBtn');
    
    const inputNome = document.getElementById('loginName');
    const inputEmail = document.getElementById('loginEmail');
    const inputPass = document.getElementById('loginPass');

    // 1. Abrir o painel de login
    if (openLoginBtn) {
        openLoginBtn.onclick = () => {
            loginPanel.classList.add('active');
            loginOverlay.style.display = 'block';
        };
    }

    // 2. Fechar o painel ao clicar no overlay (fundo escuro)
    if (loginOverlay) {
        loginOverlay.onclick = () => {
            loginPanel.classList.remove('active');
            loginOverlay.style.display = 'none';
        };
    }

    // 3. Função de Validação e Login
    const postLogin = () => {
        // Verifica se os campos estão vazios
        if (!inputNome.value || !inputEmail.value || !inputPass.value) {
            alert("Por favor, preencha todos os campos antes de continuar!");
            return;
        }

        // Sucesso: Coleta o primeiro nome
        const firstName = inputNome.value.trim().split(" ")[0];
        
        // Salva para a Home
        localStorage.setItem("userName", firstName);

        // Redireciona
        window.location.href = "home.html";
    };

    // 4. Vincula a função ao botão Entrar
    if (entrarBtn) {
        entrarBtn.onclick = (e) => {
            e.preventDefault(); // Garante que o clique seja controlado pelo JS
            postLogin();
        };
    }
});