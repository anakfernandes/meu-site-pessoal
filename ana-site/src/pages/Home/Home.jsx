import Nav from '../../components/Nav/Nav';
import Hero from '../../components/Hero/Hero';
import Statement from '../../components/Statement/Statement';
import Story from '../../components/Story/Story';
import Actuation from '../../components/Actuation/Actuation';
import Portfolio from '../../components/Portfolio/Portfolio';
import Talks from '../../components/Talks/Talks';
import Gallery from '../../components/Gallery/Gallery';
import Quotes from '../../components/Quotes/Quotes';
import Closing from '../../components/Closing/Closing';
import Contact from '../../components/Contact/Contact';

export default function Home() {
  return (
    <div className="page-fade">
      <Nav />
      <Hero />
      <Statement />
      <Story />
      <Actuation />
      <Portfolio />
      <Talks />
      <Gallery />
      <Quotes />
      <Closing />
      <Contact />
    </div>
  );
}
