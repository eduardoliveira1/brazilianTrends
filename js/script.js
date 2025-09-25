const produtos = [
    {
        img: "/brazilian trends/img/product2.png",
        nome: "Saia denim plissado",
        preco: "R$59,99",
        precoDesconto: "R$59,99 à vista com desconto Pix",
        lancamento: true
    },
    {
        img: "/brazilian trends/img/product3.png",
        nome: "Blusa top denim curto",
        preco: "R$49,99",
        precoDesconto: "R$49,99 à vista com desconto Pix",
        lancamento: true
    },
    {
        img: "/brazilian trends/img/product4.png",
        nome: "Blusa top denim tubo",
        preco: "R$49,99",
        precoDesconto: "R$49,99 à vista com desconto Pix",
        lancamento: true
    },

    {
        img: "/brazilian trends/img/product5.png",
        nome: "Short-saia denim rodado",
        preco: "R$49,99",
        precoDesconto: "R$49,99 à vista com desconto Pix",
        lancamento: true
    },
    {
        img: "/brazilian trends/img/product6.png",
        nome: "Vestido denim rodado",
        preco: "R$69,99",
        precoDesconto: "R$69,99 à vista com desconto Pix",
        lancamento: true
    },
    {
        img: "/brazilian trends/img/product7.png",
        nome: "Blusa top denim coração",
        preco: "R$49,99",
        precoDesconto: "R$49,99 à vista com desconto Pix",
        lancamento: true
    },
    {
        img: "/brazilian trends/img/product8.png",
        nome: "Saia denim plissado jeans",
        preco: "Esse acabou :(",
        precoDesconto: "Avise-me quando chegar",
        lancamento: true
    }
];

const container = document.getElementById("produtos-container");

produtos.forEach(produto => {
    // Criar div principal do produto
    const produtoDiv = document.createElement("div");
    produtoDiv.classList.add("produto");

    // Criar div da imagem
    const imgDiv = document.createElement("div");
    imgDiv.classList.add("produto-image");
    const img = document.createElement("img");
    img.src = produto.img;
    img.alt = produto.nome;
    imgDiv.appendChild(img);

    // Criar detalhes do produto
    const detailsDiv = document.createElement("div");
    detailsDiv.classList.add("produto-details");

    // Tag de lançamento
    if (produto.lancamento) {
        const lancTag = document.createElement("div");
        lancTag.classList.add("lancamento-tag");
        const p = document.createElement("p");
        p.textContent = "Lançamento";
        lancTag.appendChild(p);
        detailsDiv.appendChild(lancTag);
    }

    // Nome do produto
    const h1 = document.createElement("h1");
    h1.id = "name";
    h1.textContent = produto.nome;
    detailsDiv.appendChild(h1);

    // Preço
    const h1Price = document.createElement("h1");
    h1Price.textContent = produto.preco;
    detailsDiv.appendChild(h1Price);

    // Preço com desconto
    const h3 = document.createElement("h3");
    h3.textContent = produto.precoDesconto;
    detailsDiv.appendChild(h3);

    // Adicionar tudo na div principal
    produtoDiv.appendChild(imgDiv);
    produtoDiv.appendChild(detailsDiv);

    // Adicionar ao container
    container.appendChild(produtoDiv);
});