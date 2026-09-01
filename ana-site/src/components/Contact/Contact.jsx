import './Contact.scss';

export default function Contact() {
  return (
    <footer className="contact" id="contato">
      <div className="container">
        <h2 className="section-title">Vamos conversar</h2>
        <p className="section-lede">
          Estou aberta a oportunidades, parcerias e projetos que unam
          tecnologia e impacto social.
        </p>
        <div className="contact__links">
          <a className="btn btn--primary" href="mailto:anakethylenfernandes@gmail.com">
            Enviar e-mail
          </a>
          <a className="btn" href="https://www.linkedin.com/in/akfernandes/" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a className="btn" href="https://github.com/anakfernandes" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
        <p className="contact__copy">Ana Fernandes — Paraíba, Brasil</p>
      </div>
    </footer>
  );
}
