# 🎁 Aplicação Amigo Secreto

Esta é uma aplicação web simples que permite aos usuários adicionar nomes de amigos e, em seguida, sortear aleatoriamente um deles como o "amigo secreto".

## 🚀 Funcionalidades

- ✅ Adicionar nomes de amigos
- ✅ Visualizar os nomes adicionados em uma lista
- ✅ Validação para impedir nomes vazios
- ✅ Sortear aleatoriamente um nome da lista
- ✅ Exibir o nome sorteado na tela

## 🖥️ Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript (puro)

## 📂 Estrutura dos Arquivos

```
/amigo-secreto
│
├── index.html        # Estrutura da interface
├── style.css         # Estilos visuais da página
├── app.js            # Lógica da aplicação em JavaScript
└── assets/           # Imagens e ícones utilizados na interface
```

## ▶️ Como Usar

1. **Abra o arquivo `index.html`** no seu navegador.
2. **Digite um nome** no campo de texto e clique no botão **"Adicionar"**.
3. O nome será adicionado à lista de amigos exibida abaixo.
4. Após adicionar todos os nomes desejados, clique no botão **"Sortear amigo"**.
5. O nome sorteado será exibido na tela.

## 🧠 Lógica da Aplicação

- Os nomes são armazenados em um array chamado `amigos`.
- O botão "Adicionar" chama a função `adicionarAmigo()`:
  - Captura o nome digitado.
  - Valida se não está vazio.
  - Adiciona ao array e atualiza a lista visual.
- O botão "Sortear amigo" chama a função `sortearAmigo()`:
  - Verifica se há nomes na lista.
  - Sorteia um índice aleatório com `Math.random()`.
  - Exibe o nome correspondente.

## ⚠️ Validações

- O campo de entrada não pode estar vazio.
- O sorteio só é permitido se houver pelo menos um nome na lista.

## 📸 Prévia

![Preview da aplicação](assets/amigo-secreto.png)

## 📄 Licença

Este projeto está licenciado sob a [MIT License](LICENSE).

---

Desenvolvido por Renato Magalhaes