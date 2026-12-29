const nomes = {
  arbore: "Árbore",
  walk: "Walk",
  park: "Park",
  prainha: "Prainha",
  tide: "Tide",
  americas: "Américas Club",
  ajuda: "o empreendimento ideal"
};

const voltar = {
  "zona-oeste": "https://lp-vitalle.pages.dev/",
  recreio: "https://lp-vitalle-recreio.pages.dev/"
};

const params = new URLSearchParams(location.search);
const produto = (params.get("produto") || "").toLowerCase();
const origem = (params.get("origem") || "").toLowerCase();
const nome = nomes[produto];

if (nome) {
  document.querySelector("#thanks-text").textContent =
    `Recebemos seus dados. Em breve um consultor da Vitale fala com você sobre ${nome}, as plantas e a condição de entrada.`;
}

const back = document.querySelector("#back-link");
if (voltar[origem]) back.href = voltar[origem];
