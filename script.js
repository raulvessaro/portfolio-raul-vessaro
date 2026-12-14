// ===== Tema claro/escuro =====
const btnTema = document.getElementById('btn-tema');
// Recupera a preferência salva (se houver)
if (localStorage.getItem('tema') === 'escuro') {
  document.body.classList.add('escuro');
  btnTema.textContent = '☀️';
}
btnTema.addEventListener('click', () => {
  const escuro = document.body.classList.toggle('escuro'); // alterna a classe
  btnTema.textContent = escuro ? '☀️' : '🌙';
  localStorage.setItem('tema', escuro ? 'escuro' : 'claro');
});

// ===== Menu responsivo (celular) =====
const btnMenu = document.getElementById('btn-menu');
const menu = document.getElementById('menu');
btnMenu.addEventListener('click', () => {
  const aberto = menu.classList.toggle('aberto');
  btnMenu.setAttribute('aria-expanded', aberto);
});
// Fecha o menu ao clicar em um link
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('aberto')));

// ===== Validação e simulação de envio do formulário =====
const form = document.getElementById('form-contato');
const retorno = document.getElementById('retorno');
const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/; // formato usuario@dominio.com

function mostrarErro(campo, msg) {
  document.getElementById('erro-' + campo).textContent = msg;
}

form.addEventListener('submit', (e) => {
  e.preventDefault(); // impede o envio real
  retorno.textContent = '';
  let valido = true;

  const nome = form.nome.value.trim();
  const email = form.email.value.trim();
  const mensagem = form.mensagem.value.trim();

  mostrarErro('nome', ''); mostrarErro('email', ''); mostrarErro('mensagem', '');

  if (!nome) { mostrarErro('nome', 'Informe seu nome.'); valido = false; }
  if (!email) { mostrarErro('email', 'Informe seu e-mail.'); valido = false; }
  else if (!regexEmail.test(email)) { mostrarErro('email', 'E-mail inválido. Ex.: usuario@dominio.com'); valido = false; }
  if (!mensagem) { mostrarErro('mensagem', 'Escreva uma mensagem.'); valido = false; }

  if (!valido) return;

  // Simulação do envio: limpa os campos e confirma
  form.reset();
  retorno.textContent = 'Mensagem enviada com sucesso!';
  alert('Mensagem enviada com sucesso!');
});
