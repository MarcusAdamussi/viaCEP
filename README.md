# 🌐 Consumidor de API — Consulta CEP (ViaCEP)

Aplicação web desenvolvida para consultar endereços brasileiros a partir de um CEP, com foco prático no consumo de APIs REST e manipulação assíncrona de dados em JSON.
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Online-brightgreen?style=for-the-badge&logo=github)]([https://MarcusAdamussi.github.io/viaCEP/](https://marcusadamussi.github.io/viaCEP/))

> 📌 **Acesse o projeto ao vivo:** [https://MarcusAdamussi.github.io/lista-de-tarefas/](https://MarcusAdamussi.github.io/viaCEP/)
---

## 💻 Sobre o Projeto

Este projeto tem como objetivo consolidar os conceitos de integração entre o Front-End e serviços externos utilizando JavaScript puro. A interface permite digitar um CEP, valida a entrada do usuário e exibe dinamicamente os dados do endereço retornado pela API pública do **ViaCEP**.

---

## ✨ Funcionalidades

- 🔍 **Consulta em tempo real:** busca informações completas de endereço (CEP, logradouro, UF, estado e região) a partir de 8 dígitos.
- 🧹 **Sanitização de entrada:** remoção automática de caracteres não numéricos antes da requisição.
- ⚠️ **Tratamento de erros:** validação de quantidade de dígitos e aviso amigável caso o CEP não seja encontrado na base.
- 🎨 **Interface moderna:** card translúcido centralizado com CSS Flexbox e fundo em degradê.

---

## 🛠️ Tecnologias Utilizadas

- **HTML5:** Estruturação da interface e formulários.
- **CSS3:** Estilização moderna com Flexbox, `linear-gradient` e efeitos translúcidos (`rgba`).
- **JavaScript (ES6+):** Requisições assíncronas com `Fetch API` (`async/await`), tratamento de respostas JSON e manipulação da DOM.
- **ViaCEP API:** Serviço web gratuito para consulta de Códigos de Endereçamento Postal do Brasil.

---

## 🚀 Como executar localmente

1. Clone este repositório:
   ```bash
   git clone [https://github.com/MarcusAdamussi/SEU-REPOSITORIO.git](https://github.com/MarcusAdamussi/SEU-REPOSITORIO.git)
