import MenuSection from "../components/MenuSection";
import OrderTracker from "../components/OrderTracker";

export default function Home() {
  return (
    <main className="container">
      {/* Hero */}
      <section className="hero">
        <h1>
          Welcome to <span className="highlight">Annapurna Eatery</span>
        </h1>
        <p>
          Order delicious food through our AI chatbot and track your delivery
          right here.
        </p>
      </section>

      {/* Sections */}
      <div className="sections">
        <MenuSection />
        <OrderTracker />
      </div>
    </main>
  );
}
