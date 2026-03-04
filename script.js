// ===== DADOS =====

const alunos = Array.from({ length: 120 }, (_, i) => ({
  nome: `Aluno ${i + 1}`,
  curso: ["Engenharia", "Direito", "Administração", "Computação"][Math.floor(Math.random() * 4)],
  status: Math.random() > 0.2 ? "Ativo" : "Trancado"
}));

const professores = Array.from({ length: 25 }, (_, i) => ({
  nome: `Professor ${i + 1}`,
  area: ["Computação", "Direito", "Administração", "Engenharia"][Math.floor(Math.random() * 4)],
  status: Math.random() > 0.2 ? "Ativo" : "Licença"
}));

const projetos = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  titulo: `Projeto ${i + 1} - Sistema Acadêmico`,
  status: Math.random() > 0.3 ? "Em andamento" : "Concluído",
  nota: Math.floor(Math.random() * 11)
}));

function getSemestreAtual() {
  const hoje = new Date();
  const ano = hoje.getFullYear();
  const mes = hoje.getMonth() + 1;

  const semestre = mes <= 6 ? "1º Semestre" : "2º Semestre";

  return `${semestre} ${ano}`;
}

// ===== NAVEGAÇÃO =====

function navigate(page) {
  const content = document.getElementById("content");

  if (page === "home") {
    content.innerHTML = `
            <h1>Olá, Coordenador 👋</h1>
            <p style="margin-bottom:20px;">
        Bem-vindo ao painel acadêmico. 
        <span style="margin-left:10px; font-weight:600; color: var(--text-light);">
          | ${getSemestreAtual()}
        </span>
      </p>

      <div class="grid grid-3">
        <div class="card" onclick="navigate('alunos')" style="cursor:pointer">
          <h3>Total de Alunos</h3>
          <p style="font-size:28px;font-weight:600">${alunos.length}</p>
        </div>

        <div class="card" onclick="navigate('professores')" style="cursor:pointer">
          <h3>Total de Professores</h3>
          <p style="font-size:28px;font-weight:600">${professores.length}</p>
        </div>

        <div class="card" onclick="navigate('projetos')" style="cursor:pointer">
          <h3>Total de Projetos</h3>
          <p style="font-size:28px;font-weight:600">${projetos.length}</p>
        </div>
      </div>

      <div class="card">
        <h3>Distribuição de Projetos</h3>
        <canvas id="graficoProjetos"></canvas>
      </div>
    `;

    setTimeout(() => {
      const ctx = document.getElementById('graficoProjetos');
      const andamento = projetos.filter(p => p.status === "Em andamento").length;
      const concluido = projetos.filter(p => p.status === "Concluído").length;

      new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Em andamento', 'Concluído'],
          datasets: [{
            data: [andamento, concluido],
            backgroundColor: ['#10B981', '#F59E0B']
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false
        }
      });
    }, 100);
  }

  if (page === "alunos") {
    content.innerHTML = `
      <h1>Lista de Alunos (${alunos.length})</h1>
      <input type="text" placeholder="Buscar aluno..." onkeyup="filtrarAlunos(this.value)" style="margin:15px 0;padding:8px;width:300px;">
      <div class="card">
        <table class="table" id="tabelaAlunos">
          <tr><th>Nome</th><th>Curso</th><th>Status</th></tr>
          ${alunos.map(a => `
            <tr>
              <td>${a.nome}</td>
              <td>${a.curso}</td>
              <td><span class="badge ${a.status === "Ativo" ? "success" : "warning"}">${a.status}</span></td>
            </tr>
          `).join("")}
        </table>
      </div>
    `;
  }

  if (page === "professores") {
    content.innerHTML = `
      <h1>Lista de Professores (${professores.length})</h1>
      <input type="text" placeholder="Buscar professor..." onkeyup="filtrarProfessores(this.value)" style="margin:15px 0;padding:8px;width:300px;">
      <div class="card">
        <table class="table" id="tabelaProfessores">
          <tr><th>Nome</th><th>Área</th><th>Status</th></tr>
          ${professores.map(p => `
            <tr>
              <td>${p.nome}</td>
              <td>${p.area}</td>
              <td><span class="badge ${p.status === "Ativo" ? "success" : "warning"}">${p.status}</span></td>
            </tr>
          `).join("")}
        </table>
      </div>
    `;
  }

  if (page === "projetos") {
    content.innerHTML = `
      <h1>Projetos (${projetos.length})</h1>
      <div class="grid grid-3">
        ${projetos.map(p => `
          <div class="card" style="cursor:pointer" onclick="openProject(${p.id})">
            <h3>${p.titulo}</h3>
            <p>Status:
              <span class="badge ${p.status === "Em andamento" ? "success" : "warning"}">${p.status}</span>
            </p>
          </div>
        `).join("")}
      </div>
    `;
  }
}

function openProject(id) {
  const p = projetos.find(x => x.id === id);
  const cor = p.nota >= 7 ? "verde" : "vermelha";

  document.getElementById("content").innerHTML = `
    <button onclick="navigate('projetos')" style="margin-bottom:20px;">⬅ Voltar</button>
    <div class="card">
      <h2>${p.titulo}</h2>
      <p>Desenvolvimento baseado em arquitetura moderna.</p>

      <h3>Cronograma</h3>
      <p>Data: 19/05 • 18h</p>
      <p>Formato: Presencial</p>

      <h3>Banca</h3>
      <p>Orientador: Nome do Orientador</p>
      <p>Status: <span class="badge success">Confirmado</span></p>

      <p class="nota ${cor}">Nota: ${p.nota}</p>

      <h3>Arquivos</h3>
      <a class="download-link" onclick="downloadFile('Poster do Projeto ${p.id+1}')">
        <span class="download-icon">⬇</span> Poster
      </a>
      <a class="download-link" onclick="downloadFile('Relatório do Projeto ${p.id+1}')">
        <span class="download-icon">⬇</span> Relatório
      </a>
    </div>
  `;
}

// ===== DOWNLOAD FUNCIONAL =====
function downloadFile(nome) {
  const conteudo = `Documento: ${nome}\nSistema Acadêmico - Mackenzie`;
  const blob = new Blob([conteudo], { type: "text/plain" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = nome + ".txt";
  link.click();
}

// ===== FILTROS =====
function filtrarAlunos(valor) {
  document.querySelectorAll("#tabelaAlunos tr").forEach((linha, i) => {
    if (i === 0) return;
    linha.style.display = linha.children[0].innerText.toLowerCase().includes(valor.toLowerCase()) ? "" : "none";
  });
}

function filtrarProfessores(valor) {
  document.querySelectorAll("#tabelaProfessores tr").forEach((linha, i) => {
    if (i === 0) return;
    linha.style.display = linha.children[0].innerText.toLowerCase().includes(valor.toLowerCase()) ? "" : "none";
  });
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

function logout() {
  alert("Logout realizado!");
}

navigate("home");