import './Footer.css';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>Cantina Bella Massa</h3>
          <p>Autêntica culinária italiana no coração da cidade.</p>
        </div>
        <div className="footer-section">
          <h3>Horário</h3>
          <p>Segunda a Quinta: 11h - 22h</p>
          <p>Sexta a Domingo: 11h - 23h</p>
        </div>
        <div className="footer-section">
          <h3>Contato</h3>
          <p>📞 (11) 3000-0000</p>
          <p>📧 contato@bellmassa.com.br</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {currentYear} Cantina Bella Massa. Todos os direitos reservados.</p>
      </div>
    </footer>
  );
}
