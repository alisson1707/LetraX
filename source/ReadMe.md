# 🎯 Adivinhar a Palavra Pensada

Projeto desenvolvido para a disciplina de **Programação para a Internet**.

## 📌 Descrição

Este sistema tem como objetivo **adivinhar uma palavra de 4 letras** pensada pelo usuário.

O funcionamento é baseado na divisão do alfabeto em grupos. O usuário informa em qual grupo está cada letra da palavra, e o sistema filtra e exibe as possíveis palavras correspondentes.

---

## 🧠 Como funciona

O alfabeto é dividido em 6 grupos:

* **Grupo 1:** A B C D E
* **Grupo 2:** F G H I J
* **Grupo 3:** K L M N O
* **Grupo 4:** P Q R S T
* **Grupo 5:** U V W X Y
* **Grupo 6:** Z

### 🔎 Etapas:

1. O usuário pensa em uma palavra de 4 letras
2. Para cada letra, seleciona o grupo correspondente
3. O sistema filtra as palavras possíveis com base nos grupos
4. O resultado é exibido na tela

---

## 💻 Tecnologias utilizadas

* HTML5
* CSS3
* TypeScript
* JavaScript (compilado via TypeScript)

---

## 📂 Estrutura do projeto

/project
│
├── source/
│   ├── index.html
│   ├── style.css
│   ├── main.ts
│   └── jogo.ts
│
├── dist/
│   ├── main.js
│   └── jogo.js
│
├── tsconfig.json
└── README.md

---

## ⚙️ Como executar o projeto

1. Clone o repositório:

```
git clone <url-do-repositorio>
```

2. Acesse a pasta do projeto:

```
cd nome-do-projeto
```

3. Compile o TypeScript:

```
npx tsc
```

4. Abra o arquivo `index.html` no navegador
   ou utilize um servidor local (recomendado):

```
npx parcel source/index.html
```

---

## 🚀 Funcionalidades

* Seleção interativa dos grupos de letras
* Filtragem dinâmica de palavras
* Exibição do resultado em tempo real
* Interface simples e responsiva

---

## 📚 Objetivo acadêmico

Este projeto foi desenvolvido com o objetivo de praticar:

* Manipulação do DOM
* Modularização com TypeScript
* Separação de responsabilidades (HTML, CSS e lógica)
* Lógica de filtragem e arrays

---

Desenvolvido por **Alisson Ramires**
Disciplina: Programação para a Internet

---

## 📌 Observações

* O sistema depende de um banco de palavras pré-definido
* Quanto maior o banco de palavras, mais preciso será o resultado

---
