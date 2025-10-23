/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/Other/javascript.js to edit this template
 */


document.addEventListener("DOMContentLoaded", () => {
    const listagem = document.createElement("div");
    listagem.className = "mt-5";
    document.querySelector(".container").appendChild(listagem);

    async function carregarFilmes() {
    try {
        const res = await fetch("/api/filmes");
        const filmes = await res.json();

        listagem.innerHTML = "";
        filmes.forEach(filme => {
            const card = document.createElement("div");
            card.className = "card mb-3";

            const cardBody = document.createElement("div");
            cardBody.className = "card-body";

            const titulo = document.createElement("h5");
            titulo.className = "card-title";
            titulo.textContent = filme.titulo;

            const sinopse = document.createElement("p");
            sinopse.textContent = `Sinopse: ${filme.sinopse || "N/A"}`;

            const genero = document.createElement("p");
            genero.textContent = `Gênero: ${filme.genero || "N/A"}`;

            const lancamento = document.createElement("p");
            lancamento.textContent = `Ano: ${filme.anoLancamento || "N/A"}`;

            
            const btnAnalise = document.createElement("a");
            btnAnalise.href = `analise.html?id=${filme.id}&nome=${encodeURIComponent(filme.titulo)}`;
            btnAnalise.target = "_blank";
            btnAnalise.className = "btn btn-primary me-2";
            btnAnalise.textContent = "Adicionar Análise";

            
            const btnEditar = document.createElement("button");
            btnEditar.className = "btn btn-warning me-2";
            btnEditar.textContent = "Editar";

            
            const btnSalvar = document.createElement("button");
            btnSalvar.className = "btn btn-success me-2";
            btnSalvar.textContent = "Salvar";
            btnSalvar.style.display = "none"; 

            
            const btnExcluir = document.createElement("button");
            btnExcluir.className = "btn btn-danger";
            btnExcluir.textContent = "Excluir";

            
            btnEditar.onclick = () => {
                titulo.contentEditable = true;
                sinopse.contentEditable = true;
                genero.contentEditable = true;
                lancamento.contentEditable = true;
                btnEditar.style.display = "none";
                btnSalvar.style.display = "inline-block";
            };

            
            btnSalvar.onclick = async () => {
                const dadosAtualizados = {
                    id: filme.id,
                    titulo: titulo.textContent.trim(),
                    sinopse: sinopse.textContent.replace("Sinopse: ", "").trim(),
                    genero: genero.textContent.replace("Gênero: ", "").trim(),
                    anoLancamento: lancamento.textContent.replace("Ano: ", "").trim()
                };

                const resposta = await fetch(`/api/filmes/${filme.id}`, {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(dadosAtualizados)
                });

                if (resposta.ok) {
                    titulo.contentEditable = false;
                    sinopse.contentEditable = false;
                    genero.contentEditable = false;
                    lancamento.contentEditable = false;
                    btnEditar.style.display = "inline-block";
                    btnSalvar.style.display = "none";
                } else {
                    alert("Erro ao salvar.");
                }
            };

            
            btnExcluir.onclick = async () => {
                if (confirm("Tem certeza que deseja excluir este filme?")) {
                    const resposta = await fetch(`/api/filmes/${filme.id}`, {
                        method: "DELETE"
                    });
                    if (resposta.ok) {
                        card.remove();
                    } else {
                        alert("Erro ao excluir.");
                    }
                }
            };

            
            cardBody.appendChild(titulo);
            cardBody.appendChild(sinopse);
            cardBody.appendChild(genero);
            cardBody.appendChild(lancamento);
            cardBody.appendChild(btnAnalise);
            cardBody.appendChild(btnEditar);
            cardBody.appendChild(btnSalvar);
            cardBody.appendChild(btnExcluir);
            card.appendChild(cardBody);
            listagem.appendChild(card);
        });
    } catch (err) {
        console.error("Erro ao carregar filmes:", err);
    }
}


    carregarFilmes();

    document.querySelector("form").addEventListener("submit", async (e) => {
        e.preventDefault();

        const titulo = document.getElementById("filme").value.trim();
        const genero = document.getElementById("genero").value.trim();
        const anoLancamento = document.getElementById("lancamento").value.trim();
        const sinopse = document.getElementById("sinopse").value.trim();

        if (!titulo || !genero || !anoLancamento || !sinopse) {
            alert("Preencha todos os campos.");
            return;
        }

        try {
            const res = await fetch("/api/filmes", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ titulo, genero, anoLancamento, sinopse })
            });

            if (!res.ok) throw new Error("Erro ao salvar filme");

            alert("Filme cadastrado!");
            e.target.reset();
            carregarFilmes();
        } catch (err) {
            console.error(err);
            alert("Erro ao cadastrar filme.");
        }
    });
    
    
    // troca de tema
    const botaoTema = document.getElementById("toggle-theme");

    
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark-mode");
        botaoTema.textContent = "dark️";
        }

    botaoTema.addEventListener("click", () => {
        const isDark = document.body.classList.toggle("dark-mode");

        localStorage.setItem("theme", isDark ? "dark" : "light");

        botaoTema.textContent = isDark ? "☀️" : "🌙";

    // Renova cards
    carregarFilmesEAnalises(); 
});
});
