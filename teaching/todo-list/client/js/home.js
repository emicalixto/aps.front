window.onload = () => {
    // Carregar nome e data
    const nomeSalvo = localStorage.getItem("userName");
    const spanNome = document.getElementById("userName");
    if (nomeSalvo && spanNome) spanNome.innerText = nomeSalvo;
    atualizarData();

    // LÓGICA DO MENU
    const menuBtn = document.getElementById('openMenu');
    const sideMenu = document.getElementById('sideMenu');
    const overlay = document.getElementById('menuOverlay');
    const closeBtn = document.getElementById('closeMenuBtn');

    function toggleMenu() {
        if (sideMenu && overlay) {
            sideMenu.classList.toggle('active');
            overlay.style.display = sideMenu.classList.contains('active') ? 'block' : 'none';
        }
    }

    if (menuBtn) menuBtn.onclick = toggleMenu;
    if (overlay) overlay.onclick = toggleMenu;
    if (closeBtn) closeBtn.onclick = toggleMenu; // Sair apenas fecha
};

// LÓGICA DAS TAREFAS
const btnAddTask = document.querySelector(".btn-add-task");
const taskInput = document.querySelector(".task-input");
const taskList = document.getElementById("taskList");

btnAddTask.onclick = () => {
    const textoTarefa = taskInput.value.trim();
    if (textoTarefa === "") return alert("Digite uma tarefa!");

    const li = document.createElement("li");
    li.classList.add("task-item");
    li.innerHTML = `
        <img src="assets/List/check1.png" alt="Check" class="check-icon">
        <span class="task-text">${textoTarefa}</span>
        <div class="task-actions">
            <img src="assets/List/edit.png" alt="Editar" class="edit-icon action-icon">
            <img src="assets/List/delet.png" alt="Deletar" class="delete-icon action-icon">
        </div>
    `;
    taskList.appendChild(li);
    taskInput.value = "";
    configurarEventosTarefa(li);
};

function configurarEventosTarefa(item) {
    const checkImg = item.querySelector(".check-icon");
    const textoSpan = item.querySelector(".task-text");
    const editBtn = item.querySelector(".edit-icon");
    const deleteBtn = item.querySelector(".delete-icon");

    checkImg.onclick = () => {
        const isChecked = checkImg.src.includes("check2.png");
        checkImg.src = isChecked ? "assets/List/check1.png" : "assets/List/check2.png";
        textoSpan.style.textDecoration = isChecked ? "none" : "line-through";
        textoSpan.style.opacity = isChecked ? "1" : "0.5";
    };

    deleteBtn.onclick = () => item.remove();

    editBtn.onclick = () => {
        const editavel = textoSpan.contentEditable === "true";
        textoSpan.contentEditable = !editavel;
        if (!editavel) {
            textoSpan.focus();
            window.getSelection().selectAllChildren(textoSpan);
        }
    };

    textoSpan.onblur = () => (textoSpan.contentEditable = false);
    textoSpan.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); textoSpan.blur(); } };
}

function atualizarData() {
    const displayDate = document.getElementById('displayDate');
    if (!displayDate) return;
    const data = new Date();
    const opcoes = { weekday: 'short', day: '2-digit', month: 'long' };
    displayDate.innerText = data.toLocaleDateString('pt-BR', opcoes).replace('.', '') + " - " + data.getFullYear();
}