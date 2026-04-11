const postUser = () => {
    // 1. Coleta os valores
    const nameInput = document.getElementById("user");
    const emailInput = document.getElementById("email");
    const passwordInput = document.getElementById("password");
    const confirmInput = document.getElementById("confirmPassword");

    // 2. Validação: Só prossegue se todos os campos estiverem preenchidos
    if (!nameInput.value || !emailInput.value || !passwordInput.value || !confirmInput.value) {
        alert("Por favor, preencha todos os campos antes de continuar!");
        return;
    }

    // 3. Validação de senha: Verifica se são iguais
    if (passwordInput.value !== confirmInput.value) {
        alert("As senhas não coincidem!");
        return;
    }

    // 4. Lógica do Nome: Coleta apenas o primeiro nome para a Home
    const firstName = nameInput.value.trim().split(" ")[0];
    localStorage.setItem("userName", firstName);

    // 5. Simulação de Sucesso (como o servidor está desligado, pulamos direto)
    console.log("Cadastro simulado com sucesso para:", firstName);
    
    // Redireciona para a Home
    window.location.href = "home.html";
};

// 6. Vincula a função ao botão "Criar Conta"
document.querySelector(".btn-create").onclick = (e) => {
    e.preventDefault();
    postUser();
};