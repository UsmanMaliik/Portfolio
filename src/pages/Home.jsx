import Hero from '../sections/Hero';
import TrustedBy from '../sections/TrustedBy';
import Products from '../sections/Products';
import Services from '../sections/Services';
import Portfolio from '../sections/Portfolio';
import Testimonials from '../sections/Testimonials';
import Contact from '../sections/Contact';

const Home = () => {
  return (
    <>
      <Hero />
      <TrustedBy />
      <div className="space-y-0">
        <Products />
        <Services />
        <Portfolio />
        <Testimonials />
        <Contact />
      </div>
    </>
  );
};

export default Home;