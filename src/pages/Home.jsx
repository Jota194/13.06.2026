import './Home.css';

export function Home() {
  return (
    <main className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Bem-vindo à Cantina Bella Massa</h1>
          <p>Autêntica culinária italiana, preparada com paixão e ingredientes de qualidade</p>
          <a href="/cardapio" className="btn-destaque">
            Explorar Cardápio
          </a>
        </div>
        <div className="hero-imagem">
          <div className="hero-placeholder">🍝</div>
        </div>
      </section>

      {/* Sobre */}
      <section className="sobre">
        <div className="container">
          <h2>Sobre Nós</h2>
          <div className="sobre-grid">
            <div className="sobre-card">
              <h3>🍖 Ingredientes Frescos</h3>
              <p>
                Utilizamos apenas ingredientes frescos e de alta qualidade, importados
                diretamente da Itália.
              </p>
            </div>
            <div className="sobre-card">
              <h3>👨‍🍳 Chefs Experientes</h3>
              <p>
                Nossos chefs possuem treinamento autêntico em Nápoles e Roma, garantindo
                receitas originais.
              </p>
            </div>
            <div className="sobre-card">
              <h3>🌟 Atendimento Premium</h3>
              <p>
                Oferecemos um atendimento personalizado e acolhedor em ambiente aconchegante.
              </p>
            </div>
            <div className="sobre-card">
              <h3>🔄 Cardápio Variado</h3>
              <p>
                Nosso cardápio é constantemente atualizado com pratos sazonais e especiais.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Horário */}
      <section className="horario">
        <div className="container">
          <h2>Horário de Funcionamento</h2>
          <div className="horario-grid">
            <div className="horario-item">
              <h3>Segunda a Quinta</h3>
              <p>11h00 - 22h00</p>
            </div>
            <div className="horario-item">
              <h3>Sexta e Sábado</h3>
              <p>11h00 - 23h00</p>
            </div>
            <div className="horario-item">
              <h3>Domingo</h3>
              <p>11h00 - 22h00</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Pronto para descobrir a Itália em pratos?</h2>
        <a href="/cardapio" className="btn-destaque">
          Ver Cardápio Completo
        </a>
      </section>
    </main>
  );
}
