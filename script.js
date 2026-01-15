document.addEventListener("DOMContentLoaded", function () {
  // Elementos do filtro
  const filtroMarca = document.getElementById("filtro-marca");
  const filtroModelo = document.getElementById("filtro-modelo");
  const anoDe = document.getElementById("ano-min");
  const anoAte = document.getElementById("ano-max");
  const precoDe = document.getElementById("preco-min");
  const precoAte = document.getElementById("preco-max");
  const botaoAplicar = document.getElementById("aplicar-filtro");

  // Botão de modo escuro
  const botaoTema = document.getElementById("toggle-tema");
  const corpo = document.body;

  if (botaoTema) {
    botaoTema.addEventListener("click", () => {
      corpo.classList.toggle("modo-escuro");
      botaoTema.textContent = corpo.classList.contains("modo-escuro")
        ? "☀️ Modo Claro"
        : "🌙 Modo Escuro";
    });
  }

  // Todos os cards de carros
  const carros = document.querySelectorAll(".carro");

  // Coletar marcas e modelos únicos
  const marcas = new Set();
  const modelos = new Set();

  carros.forEach(carro => {
    const marca = carro.dataset.marca;
    const modelo = carro.dataset.modelo;

    if (marca) marcas.add(marca);
    if (modelo) modelos.add(modelo);
  });

  // Preencher os <select> com as marcas e modelos
  marcas.forEach(marca => {
    const option = document.createElement("option");
    option.value = marca;
    option.textContent = marca;
    filtroMarca.appendChild(option);
  });

  modelos.forEach(modelo => {
    const option = document.createElement("option");
    option.value = modelo;
    option.textContent = modelo;
    filtroModelo.appendChild(option);
  });

  // Função para aplicar o filtro
  function filtrarCarros() {
    const marcaSelecionada = filtroMarca.value.toLowerCase();
    const modeloSelecionado = filtroModelo.value.toLowerCase();
    const anoMin = parseInt(anoDe.value) || 0;
    const anoMax = parseInt(anoAte.value) || Infinity;
    const precoMin = parseFloat(precoDe.value) || 0;
    const precoMax = parseFloat(precoAte.value) || Infinity;

    carros.forEach(carro => {
      const marca = carro.dataset.marca?.toLowerCase() || '';
      const modelo = carro.dataset.modelo?.toLowerCase() || '';
      const ano = parseInt(carro.dataset.ano) || 0;
      const preco = parseFloat(carro.dataset.preco) || 0;

      const correspondeMarca = marcaSelecionada === "todas" || marca === marcaSelecionada;
      const correspondeModelo = modeloSelecionado === "todos" || modelo === modeloSelecionado;
      const correspondeAno = ano >= anoMin && ano <= anoMax;
      const correspondePreco = preco >= precoMin && preco <= precoMax;

      carro.style.display = (correspondeMarca && correspondeModelo && correspondeAno && correspondePreco) ? "flex" : "none";
    });
  }

  // Ordenação
  const selectOrdenar = document.getElementById("ordenar");
  const listaCarros = document.querySelector(".carros-lista");

  function ordenarCarros() {
    const criterio = selectOrdenar.value;

    const carrosArray = Array.from(carros).filter(c => c.style.display !== "none");

    carrosArray.sort((a, b) => {
      const precoA = parseFloat(a.dataset.preco);
      const precoB = parseFloat(b.dataset.preco);
      const anoA = parseInt(a.dataset.ano);
      const anoB = parseInt(b.dataset.ano);

      switch (criterio) {
        case "preco-asc":
          return precoA - precoB;
        case "preco-desc":
          return precoB - precoA;
        case "ano-desc":
          return anoB - anoA;
        case "ano-asc":
          return anoA - anoB;
        default:
          return 0;
      }
    });

    carrosArray.forEach(carro => listaCarros.appendChild(carro));
  }

  // Eventos
  if (botaoAplicar) {
    botaoAplicar.addEventListener("click", () => {
      filtrarCarros();
      ordenarCarros();
    });
  }

  if (selectOrdenar) {
    selectOrdenar.addEventListener("change", ordenarCarros);
  }
});
