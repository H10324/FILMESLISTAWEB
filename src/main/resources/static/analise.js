/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Other/javascript.js to edit this template
 */

document.addEventListener("DOMContentLoaded", () => {
    const urlParams = new URLSearchParams(window.location.search);
    const filmeId = urlParams.get("id");
    const titulo = urlParams.get("nome");

    if (!filmeId || !titulo) {
        alert("Filme inválido");
        return;
    }

    document.getElementById("titulo").textContent = `FILME: ${titulo}`;

    const listagem = document.createElement("div");
    listagem.className = "mt-5";
    document.querySelector(".container").appendChild(listagem);

    async function carregarAnalises() {
    try {
        const res = await fetch("/api/analises");
        const analises = await res.json();

        listagem.innerHTML = "";

        analises
            .filter(a => a.filme?.id == filmeId)
            .forEach(analise => {
                const card = document.createElement("div");
                card.className = "card mb-3";

                const cardBody = document.createElement("div");
                cardBody.className = "card-body";

                const titulo = document.createElement("h5");
                titulo.className = "card-title";
                titulo.textContent = `Nota: ${analise.nota}`;

                const texto = document.createElement("p");
                texto.className = "card-text";
                texto.textContent = analise.analise;

                const inputNota = document.createElement("input");
                inputNota.type = "number";
                inputNota.className = "form-control mb-2 d-none";
                inputNota.value = analise.nota;

                const inputAnalise = document.createElement("input");
                inputAnalise.type = "text";
                inputAnalise.className = "form-control mb-2 d-none";
                inputAnalise.value = analise.analise;

                const btnEditar = document.createElement("button");
                btnEditar.className = "btn btn-primary btn-sm me-2";
                btnEditar.textContent = "Editar";

                const btnExcluir = document.createElement("button");
                btnExcluir.className = "btn btn-danger btn-sm";
                btnExcluir.textContent = "Excluir";

                let editando = false;

                btnEditar.addEventListener("click", async () => {
                    if (!editando) {
                        
                        editando = true;
                        btnEditar.textContent = "Salvar";

                        titulo.classList.add("d-none");
                        texto.classList.add("d-none");
                        inputNota.classList.remove("d-none");
                        inputAnalise.classList.remove("d-none");
                    } else {
                        
                        try {
                            await fetch(`/api/analises/${analise.id}`, {
                                method: "PUT",
                                headers: { "Content-Type": "application/json" },
                                body: JSON.stringify({
                                    nota: inputNota.value,
                                    analise: inputAnalise.value
                                })
                            });

                            editando = false;
                            btnEditar.textContent = "Editar";

                            titulo.textContent = `Nota: ${inputNota.value}`;
                            texto.textContent = inputAnalise.value;

                            titulo.classList.remove("d-none");
                            texto.classList.remove("d-none");
                            inputNota.classList.add("d-none");
                            inputAnalise.classList.add("d-none");
                        } catch (err) {
                            alert("Erro ao salvar.");
                        }
                    }
                });

                btnExcluir.addEventListener("click", async () => {
                    if (!confirm("Tem certeza?")) return;

                    try {
                        await fetch(`/api/analises/${analise.id}`, {
                            method: "DELETE"
                        });

                        alert("Análise excluída!");
                        carregarAnalises();
                    } catch (err) {
                        alert("Erro ao excluir.");
                    }
                });

                cardBody.appendChild(titulo);
                cardBody.appendChild(texto);
                cardBody.appendChild(inputNota);
                cardBody.appendChild(inputAnalise);
                cardBody.appendChild(btnEditar);
                cardBody.appendChild(btnExcluir);
                card.appendChild(cardBody);
                listagem.appendChild(card);
            });

    } catch (err) {
        console.error(err);
    }
}



    carregarAnalises();

    document.querySelector("form").addEventListener("submit", async (e) => {
        e.preventDefault();

        const analise = document.getElementById("analise").value.trim();
        const nota = document.getElementById("nota").value.trim();

        if (!analise || !nota) {
            alert("Preencha todos os campos.");
            return;
        }

        try {
            const res = await fetch("/api/analises", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    analise,
                    nota,
                    filme: { id: filmeId }
                })
            });

            if (!res.ok) throw new Error("Erro ao salvar");

            alert("Análise salva!");
            e.target.reset();
            carregarAnalises();
        } catch (err) {
            console.error(err);
            alert("Erro ao salvar análise.");
        }
    });
    
    const botaoTema = document.getElementById("toggle-theme");

    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        botaoTema.textContent = "☀️";
    }

    botaoTema.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-mode");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        botaoTema.textContent = isDark ? "☀️" : "🌙";
    });
});
