import { useState } from 'react';
import './Contato.css';

export function Contato() {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    mensagem: '',
  });
  const [enviado, setEnviado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simular envio
    console.log('Formulário enviado:', formData);
    setEnviado(true);
    setFormData({ nome: '', email: '', telefone: '', mensagem: '' });
    setTimeout(() => setEnviado(false), 5000);
  };

  return (
    <main className="contato">
      <div className="contato-header">
        <h1>Entre em Contato</h1>
        <p>Ficamos felizes em ouvir você. Entre em contato conosco!</p>
      </div>

      <div className="contato-content">
        <div className="container">
          <div className="contato-grid">
            {/* Informações de Contato */}
            <section className="contato-info">
              <h2>📍 Localização</h2>
              <div className="info-item">
                <h3>Endereço</h3>
                <p>Rua da Gastronomia, 123</p>
                <p>São Paulo, SP - 01310-100</p>
              </div>

              <h2 style={{ marginTop: '2rem' }}>📞 Contato</h2>
              <div className="info-item">
                <h3>Telefone</h3>
                <p>(11) 3000-0000</p>
              </div>

              <div className="info-item">
                <h3>Email</h3>
                <p>contato@bellmassa.com.br</p>
              </div>

              <h2 style={{ marginTop: '2rem' }}>🕐 Horários</h2>
              <div className="info-item">
                <p>
                  <strong>Segunda a Quinta:</strong> 11h - 22h
                </p>
                <p>
                  <strong>Sexta a Domingo:</strong> 11h - 23h
                </p>
              </div>

              <div className="redes-sociais">
                <h3>Redes Sociais</h3>
                <div className="social-links">
                  <a href="#" className="social-link">
                    Facebook
                  </a>
                  <a href="#" className="social-link">
                    Instagram
                  </a>
                  <a href="#" className="social-link">
                    WhatsApp
                  </a>
                </div>
              </div>
            </section>

            {/* Formulário */}
            <section className="contato-form">
              <h2>Envie sua Mensagem</h2>

              {enviado && (
                <div className="mensagem-sucesso">
                  ✓ Mensagem enviada com sucesso! Em breve entraremos em contato.
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="nome">Nome *</label>
                  <input
                    type="text"
                    id="nome"
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    required
                    placeholder="Seu nome completo"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email *</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="seu.email@example.com"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="telefone">Telefone</label>
                  <input
                    type="tel"
                    id="telefone"
                    name="telefone"
                    value={formData.telefone}
                    onChange={handleChange}
                    placeholder="(11) 9999-9999"
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="mensagem">Mensagem *</label>
                  <textarea
                    id="mensagem"
                    name="mensagem"
                    value={formData.mensagem}
                    onChange={handleChange}
                    required
                    rows="6"
                    placeholder="Escreva sua mensagem..."
                  />
                </div>

                <button type="submit" className="btn-enviar">
                  Enviar Mensagem
                </button>
              </form>
            </section>
          </div>
        </div>
      </div>

      {/* Mapa (Simulado) */}
      <section className="mapa-section">
        <div className="mapa-placeholder">
          📍 Mapa interativo aqui (Google Maps API)
        </div>
      </section>
    </main>
  );
}
