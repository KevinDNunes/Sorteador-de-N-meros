document.addEventListener("DOMContentLoaded", () => {

    console.log("JS Carregado!");

    /* alterna o botão de repetir */
    const toggle = document.querySelector(".repeatone");
    const img = document.getElementById("repeatImg");

    let ligado = false;

    toggle.addEventListener("click", () => {
        ligado = !ligado;

        img.src = ligado
            ? "./Assets/icons/state=active.svg"
            : "./Assets/icons/state=default.svg";
    });

    /* elementos de configuração */
    const qtdEl = document.querySelector(".numero-quantidade");
    const minEl = document.querySelector(".numero-minimo");
    const maxEl = document.querySelector(".numero-maximo");

    /* telas */
    const telaInicial = document.getElementById("direita-inicial");
    const telaResultado = document.getElementById("direita-resultado");

    const btnSortear = document.querySelector(".botao-sortear");
    const btnNovamente = document.querySelector(".botao-resultado");

    const containerResultados = document.querySelector(".numbers");

    /* FUNÇÃO PARA MOSTRAR OS NÚMEROS COM ANIMAÇÃO */
    function mostrarResultados(resultados) {
        containerResultados.innerHTML = "";

        resultados.forEach((numero, index) => {
            const box = document.createElement("p");
            box.classList.add("animando");
            box.innerText = "";

            containerResultados.appendChild(box);

            setTimeout(() => {
                box.classList.remove("animando");
                box.innerText = numero;
                box.style.opacity = "1";
            }, 800 + index * 300);
        });
    }

    /* FUNÇÃO DE SORTEIO */
    function sortear() {
        const quantidade = Number(qtdEl.value);
        const minimo = Number(minEl.value);
        const maximo = Number(maxEl.value);


        let resultados = [];

        while (resultados.length < quantidade) {
            const numero =
                Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;

            if (!ligado || !resultados.includes(numero)) {
                resultados.push(numero);
            }
        }

        mostrarResultados(resultados);

        resultadoTexto.innerText = `${numeroDoResultado}º resultado`;
        numeroDoResultado++;

    }

    /* BOTÃO SORTEAR */
    btnSortear.addEventListener("click", () => {
        telaInicial.style.display = "none";
        telaResultado.style.display = "block";

        sortear();
    });

    /* BOTÃO SORTEAR NOVAMENTE (mesma tela) */
    btnNovamente.addEventListener("click", () => {
        sortear();
    });

    const resultadoTexto = document.querySelector(".resultado-texto");

    let numeroDoResultado = 1

});
