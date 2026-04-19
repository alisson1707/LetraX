import { gerarPalavrasReais } from "./jogo";

const gruposSelecionados: (string | null)[] = [null, null, null, null];

const letrasSection = document.getElementById("letras-section")!;
const btnAdivinhar = document.getElementById("btn-adivinhar") as HTMLButtonElement;
const btnReiniciar = document.getElementById("btn-reiniciar")!;
const resultBox = document.getElementById("result-box")!;
const infoBar = document.getElementById("info-bar")!;

function render() {
  letrasSection.innerHTML = "";

  for (let i = 0; i < 4; i++) {
    const slot = document.createElement("div");
    slot.className = "letra-slot";

    const label = document.createElement("label");
    label.textContent = `${i + 1}ª letra`;

    const btnContainer = document.createElement("div");
    btnContainer.className = "grupo-btns";

    for (let g = 1; g <= 6; g++) {
      const btn = document.createElement("button");
      btn.className = "grupo-btn";
      btn.textContent = "G" + g;

      const letrasGrupo = {
        1: "A B C D E",
        2: "F G H I J",
        3: "K L M N O",
        4: "P Q R S T",
        5: "U V W X Y",
        6: "Z"
      };

      btn.title = `Grupo ${g}: ${letrasGrupo[g as keyof typeof letrasGrupo]}`;

      
     if (gruposSelecionados[i] === String(g)) {
  btn.classList.add("selected");
}
      btn.onclick = () => {
        gruposSelecionados[i] = String(g);
        render();
      };

      btnContainer.appendChild(btn);
    }

    slot.appendChild(label);
    slot.appendChild(btnContainer);
    letrasSection.appendChild(slot);
  }

  atualizarInfo();
}

function atualizarInfo() {
  const preenchidos = gruposSelecionados.filter(g => g !== null).length;

  infoBar.textContent = `${preenchidos}/4 selecionados`;
  btnAdivinhar.disabled = preenchidos < 4;
}

function adivinhar() {
  const resultado = gerarPalavrasReais(gruposSelecionados as string[]);

  if (resultado.length === 1) {
    resultBox.innerHTML = `<div class="result-word">${resultado[0]}</div>`;
  } else {
    resultBox.innerHTML = resultado.join(", ");
  }
}

function reiniciar() {
  for (let i = 0; i < 4; i++) gruposSelecionados[i] = null;
  resultBox.innerHTML = "";
  render();
}

btnAdivinhar.addEventListener("click", adivinhar);
btnReiniciar.addEventListener("click", reiniciar);

render();
btnAdivinhar.disabled = true;