import Reveal from '../Reveal/Reveal';
import './Story.scss';

export default function Story() {
  return (
    <section className="story section" id="historia">
      <div className="container">
        <Reveal><h2 className="section-title">Minha história</h2></Reveal>
        <div className="story__text">
          <Reveal delay={80}>
            <p>
              Sou Ana Kethylen Sousa Fernandes, quase formada em Ciência da
              Computação pela UFCG. Mas minha trajetória não começou — nem se
              resume — a uma sala de aula de exatas.
            </p>
          </Reveal>
          <Reveal delay={160}>
            <p>
              Comecei como educadora social na Associação de Juventudes Cultura
              e Cidadania (AJURCC), ensinando informática básica a jovens e
              adultos, inclusive em comunidades de povos originários da
              Paraíba. Foi ali que entendi que tecnologia só transforma quando
              chega a quem mais precisa dela — e que ensinar é, antes de tudo,
              um ato de escuta.
            </p>
          </Reveal>
          <Reveal delay={240}>
            <p>
              Levei essa mesma lógica para dentro da universidade: três anos no
              IEEE Women in Engineering da UFCG, onde fui de webmaster a
              presidente, e para a tutoria de uma trilha de front-end, formando
              outras duas turmas através de uma parceria entre a AJURCC, a
              Softex e o MCTI.
            </p>
          </Reveal>
          <Reveal delay={320}>
            <p>
              Hoje, sou bolsista de PDI na Kunumi Colab, na UFCG. No Agents4Good, desenvolvo um chatbot sobre política com a equipe de Cidadania Digital.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
