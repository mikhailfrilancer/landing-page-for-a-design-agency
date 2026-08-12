import Header from './Header';
import Hero from './Hero';
import './TopSection.css';

export default function TopSection() {
  return (
    <section className="top-section">
      <div className="bg-overlay" />
      <div className="container">
        <Header />
        <Hero />
      </div>
    </section>
  );
}
