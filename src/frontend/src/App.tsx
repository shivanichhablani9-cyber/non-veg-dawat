import { Layout } from "./components/Layout";
import { HeroSection } from "./sections/HeroSection";
import { MenuSection } from "./sections/MenuSection";

export default function App() {
  return (
    <Layout>
      <HeroSection />
      <MenuSection />
    </Layout>
  );
}
