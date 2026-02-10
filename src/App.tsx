import { Hero } from './components/Hero';
import { OriginStory } from './components/OriginStory';
import { Benefits } from './components/Benefits';
import { ProductShowcase } from './components/ProductShowcase';
import { CallToAction } from './components/CallToAction';
import { Navigation } from './components/Navigation';

export default function App() {
  return (
    <div className="bg-zinc-950 text-zinc-50">
      <Navigation />
      <Hero />
      <OriginStory />
      <Benefits />
      <ProductShowcase />
      <CallToAction />
    </div>
  );
}
