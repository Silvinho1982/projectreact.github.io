import React, { useState } from 'react';
import ProjectCard from './components/ProjectCard';
import './index.css'; 
import fotoPerfil from './assets/perfil_Silvio_Rangel.jpg';

const meusProjetos = [
  { id: 1, titulo: "Projeto 01 - Super Mário Bros", descricao: "Homepage desenvolvida com HTML, CSS e JavaScript puro.", link: "https://silvinho1982.github.io/projeto_mario_lives/" },
  { id: 2, titulo: "Projeto 02 - Salão de Beleza", descricao: "Site de um salão de beleza desenvolvido em HTML, CSS e JavaScript.", link: "https://silvinho1982.github.io/projeto-salao/" },
  { id: 3, titulo: "Projeto 03 - Tela de Login da NetFlix", descricao: "Projeto desenvolvido com HTML e CSS para tela de login da NetFlix.", link: "https://silvinho1982.github.io/netflix_login/" }
];

function App() {
  const [temaEscuro, setTemaEscuro] = useState(false);
  const alternarTema = () => setTemaEscuro(!temaEscuro);

  const [formData, setFormData] = useState({ nome: '', email: '', msg: '' });
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.nome || !formData.email) {
      alert("Preencha os campos obrigatórios!");
    } else {
      alert(`Obrigado, ${formData.nome}! Mensagem enviada.`);
      setFormData({ nome: '', email: '', msg: '' }); 
    }
  };

  return (
    <div className={`${temaEscuro ? 'dark-theme' : ''}`} style={{ minHeight: '100vh' }}>
      <header>
        <h1>Portfólio</h1>
          <nav>
            <ul>
                <li><a href="#sobre">Sobre</a></li>
                <li><a href="#project">Projetos</a></li>
                <li><a href="#contact">Contato</a></li>
                <li>
                  <button id="btn-tema" onClick={alternarTema}>
                    {temaEscuro ? 'Claro' : 'Escuro'}
                  </button>
                </li>
            </ul>
        </nav>
      </header>

      <main>
        
        <section id="sobre">
            <img src={fotoPerfil} alt="Foto de Silvio Rangel" />
            <p>Atualmente sou analista de tecnologia da informação na Universidade Federal do Delta do Parnaíba (UFDPar).</p>
        </section>

        <section id="project">
          <h2>Meus Projetos</h2>
          <div className="project-container">            
            {meusProjetos.map((project) => (
              <ProjectCard 
                key={project.id}
                titulo={project.titulo}
                descricao={project.descricao}
                link={project.link}
              />
            ))}
          </div>
        </section>
        
        <section id="contact">
          <h2>Contato</h2>
          <form onSubmit={handleSubmit}>
            <div class="campo">
              <label for="nome">Nome:</label>
              <input 
                id="nome" 
                type="text" 
                value={formData.nome}
                onChange={(e) => setFormData({...formData, nome: e.target.value})}
              />
            </div>
            <div class="campo">
              <label for="email">E-mail:</label>
              <input 
                id="email" 
                type="email" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>
            <div class="campo">
              <label for="msg">Mensagem:</label>
              <textarea 
                id="msg" 
                value={formData.msg}
                onChange={(e) => setFormData({...formData, msg: e.target.value})}
              />
            </div>
            <button type="submit">Enviar Mensagem</button>
          </form>
        </section>

      </main>

      <footer>
        <p>2026 &reg; | Desenvolvido por Silvio Rangel</p>
      </footer>
    </div>
  );
}

export default App;
