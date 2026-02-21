import Hero from '../sections/Hero';
import TechStack from '../sections/TechStack';
import Products from '../sections/Products';
import Services from '../sections/Services';
import Portfolio from '../sections/Portfolio';
import Contact from '../sections/Contact';

const Home = () => {
  return (
    <>
      <Hero />
      <TechStack />
      <div className="space-y-0">
        <Products />
        <Services />
        <Portfolio />
        <Contact />
      </div>
    </>
  );
};

export default Home;