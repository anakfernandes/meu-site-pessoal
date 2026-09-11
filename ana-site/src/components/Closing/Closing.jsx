import Reveal from '../Reveal/Reveal';
import './Closing.scss';

export default function Closing() {
  return (
    <section className="closing section">
      <div className="container">
        <Reveal>
          <p className="closing__text">
            Meu trabalho é uma ponte entre a sala de aula, o código e a
            comunidade — e cada projeto que faço parte é um jeito de mostrar
            que tecnologia e origem não são coisas opostas.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
