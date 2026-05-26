document.addEventListener("DOMContentLoaded", () => {
    // 1. REPLICAÇÃO AUTOMÁTICA DO HTML E CSS DO LOGIN
    // Esse bloco injeta o código do modal direto no body de qualquer página que usar este script,
    // garantindo que ele exista em todos os sites interligados sem você precisar colar manualmente.
    if (!document.getElementById("janela-login")) {
        const modalHTML = `
        <div class="modal-login" id="janela-login">
            <div class="modal-conteudo">
                <div class="fechar-login" id="btn-fechar-login">✕</div>
                <h2>Acesse sua Conta</h2>
                <form id="formulario-login">
                    <div class="campo-grupo">
                        <label for="login-email">E-mail ou Usuário</label>
                        <input type="email" id="login-email" placeholder="exemplo@c1.com" required>
                    </div>
                    <div class="campo-grupo">
                        <label for="login-senha">Senha</label>
                        <input type="password" id="login-senha" placeholder="SENHA" required>
                    </div>
                    <button type="submit" class="btn-enviar-login">ENTRAR</button>
                </form>
            </div>
        </div>`;

        const modalStyles = `
        <style>
        .modal-login {
            position: fixed;
            top: 0; left: 0;
            width: 100%; height: 100%;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            justify-content: center; align-items: center;
            opacity: 0; pointer-events: none;
            transition: opacity 0.3s ease;
            z-index: 2000;
        }
        .modal-login.show { opacity: 1; pointer-events: auto; }
        .modal-conteudo {
            background: #1a1a1a;
            border: 2px solid #c4170c;
            padding: 30px;
            width: 100%; max-width: 380px;
            border-radius: 8px;
            position: relative;
            box-shadow: 0 4px 20px rgba(0,0,0,0.7);
        }
        .fechar-login {
            position: absolute; top: 15px; right: 15px;
            font-size: 22px; color: #eaeaea; cursor: pointer;
            transition: color 0.2s;
        }
        .fechar-login:hover { color: #c4170c; }
        .modal-conteudo h2 {
            color: white; margin-bottom: 20px;
            font-size: 22px; text-align: center; font-weight: bold;
        }
        .campo-grupo { margin-bottom: 15px; }
        .campo-grupo label { display: block; color: #eaeaea; margin-bottom: 5px; font-size: 14px; }
        .campo-grupo input {
            width: 100%; padding: 10px; background: #121212;
            border: 1px solid #333; border-radius: 5px; color: white; font-size: 15px;
        }
        .campo-grupo input:focus { border-color: #c4170c; outline: none; }
        .btn-enviar-login {
            width: 100%; padding: 12px; background: #c4170c; border: none;
            color: white; font-size: 16px; font-weight: bold;
            border-radius: 5px; cursor: pointer; transition: background 0.2s, transform 0.2s; margin-top: 10px;
        }
        .btn-enviar-login:hover { background: #e61f10; transform: scale(1.02); }
        </style>`;

        document.body.insertAdjacentHTML("beforeend", modalHTML);
        document.head.insertAdjacentHTML("beforeend", modalStyles);
    }

    // Seleção genérica de elementos para funcionar em qualquer página
    const menuBtn = document.querySelector(".menu-btn");
    const menu = document.querySelector(".menu-lateral");
    const fecharBtn = document.querySelector(".fechar-menu");
    const areaUsuario = document.querySelector(".user");
    const btnEntrarTopo = document.querySelector(".user button");
    const janelaLogin = document.getElementById("janela-login");
    const btnFecharLogin = document.getElementById("btn-fechar-login");
    const formularioLogin = document.getElementById("formulario-login");
    const searchInput = document.querySelector(".search-box input");

    // --- 2. CONTROLE DE SESSÃO PERSISTENTE (NÃO DESLOGA MAIS) ---
    function checarSessao() {
        const logado = localStorage.getItem("usuario_logado");
        if (logado === "true" && areaUsuario) {
            areaUsuario.innerHTML = `
                <a style="color: #4da3ff; font-weight: bold; cursor: default; margin-right: 10px;">CONECTADO</a>
                <a href="#" id="btn-sair-sistema" style="color: #ff4d4d; font-weight: bold; text-decoration: none;">SAIR</a>
            `;
            
            document.getElementById("btn-sair-sistema").addEventListener("click", (e) => {
                e.preventDefault();
                localStorage.removeItem("usuario_logado"); // Limpa o login do navegador
                window.location.reload();
            });
        }
    }
    checarSessao(); // Executa ao carregar a página atual

    // --- 3. CONTROLE DO MENU LATERAL ---
    if (menuBtn && menu && fecharBtn) {
        menuBtn.addEventListener("click", () => menu.classList.add("active"));
        fecharBtn.addEventListener("click", () => menu.classList.remove("active"));
        document.addEventListener("click", (e) => {
            if (!menu.contains(e.target) && !menuBtn.contains(e.target)) {
                menu.classList.remove("active");
            }
        });
    }

    // --- 4. COMPORTAMENTO DO MODAL DE LOGIN ---
    if (btnEntrarTopo && janelaLogin) {
        btnEntrarTopo.addEventListener("click", () => {
            const logado = localStorage.getItem("usuario_logado");
            if (logado !== "true") janelaLogin.classList.add("show");
        });
    }
    if (btnFecharLogin && janelaLogin) {
        btnFecharLogin.addEventListener("click", () => janelaLogin.classList.remove("show"));
    }
    if (janelaLogin) {
        janelaLogin.addEventListener("click", (e) => {
            if (e.target === janelaLogin) janelaLogin.classList.remove("show");
        });
    }
    if (formularioLogin) {
        formularioLogin.addEventListener("submit", (e) => {
            e.preventDefault();
            localStorage.setItem("usuario_logado", "true"); // Grava o login no navegador
            janelaLogin.classList.remove("show");
            checarSessao();
        });
    }

    // --- 5. BARRA DE PESQUISA INTEGRADA (FUNCIONA EM QUALQUER PÁGINA) ---
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            const termo = e.target.value.toLowerCase();
            const noticias = document.querySelectorAll(".noticia");
            noticias.forEach(noticia => {
                const titulo = noticia.querySelector("h2") ? noticia.querySelector("h2").textContent.toLowerCase() : "";
                const descricao = noticia.querySelector("p") ? noticia.querySelector("p").textContent.toLowerCase() : "";
                if (titulo.includes(termo) || descricao.includes(termo)) {
                    noticia.style.display = "flex";
                } else {
                    noticia.style.display = "none";
                }
            });
        });
    }
});