// Texto do roteiro dividido em blocos
const roteiro = [
  "Conheça a nova funcionalidade do PesqueJá!",
  "Envie a foto do seu peixe e nossa base exclusiva fará a análise.",
  "Em poucos instantes, seu peixe será comparado com toda a base do PesqueJá.",
  "Receba uma notificação quando seu peixe for encontrado na nossa base!",
  "Compartilhe suas capturas e inspire outros pescadores.",
  "Construa seu histórico de pescarias em um só lugar.",
  "Descubra novos pontos de pesca com a comunidade.",
  "PesqueJá: conectando pescadores de todo o Brasil!",
  "Atualize o app e descubra se seu peixe já está na comunidade PesqueJá!"
];

// Carregar imagens da pasta "imagens"
const totalImgs = 21; // ajuste conforme a quantidade que tiver
const imagens = Array.from({length: totalImgs}, (_, i) => `imagens/evento${String(i+1).padStart(2, "0")}.png`);

// Dividir imagens em blocos de 3
const blocos = [];
for (let i = 0; i < imagens.length; i += 3) {
  blocos.push(imagens.slice(i, i + 3));
}

const slideshow = document.getElementById("slideshow");

// Montar dinamicamente slides (texto + imagens)
blocos.forEach((grupo, index) => {
  const section = document.createElement("section");
  section.classList.add("slide");

  const texto = document.createElement("h2");
  texto.innerText = roteiro[index % roteiro.length]; // loop se acabar roteiro
  section.appendChild(texto);

  const grid = document.createElement("div");
  grid.classList.add("images-grid");
  grupo.forEach(src => {
    const img = document.createElement("img");
    img.src = src;
    grid.appendChild(img);
  });
  section.appendChild(grid);

  slideshow.appendChild(section);
});

// Alternar slides automaticamente
const slides = document.querySelectorAll(".slide");
let current = 0;

function showSlide(i) {
  slides.forEach((s, idx) => s.classList.toggle("active", idx === i));
}

function nextSlide() {
  current++;
  if (current >= slides.length) current = 0; // loop infinito
  showSlide(current);
}

// Inicial
showSlide(0);
setInterval(nextSlide, 8000); // troca a cada 8s (ajuste se quiser mais lento)
