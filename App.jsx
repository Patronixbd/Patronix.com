export default function App() {
  const products = [
    {
      id: 1,
      name: "Premium Abaya",
      price: "120 SAR",
      img: "https://images.unsplash.com/photo-1520975922284-9d8f6c5b0c8b"
    },
    {
      id: 2,
      name: "Elegant Ladies Dress",
      price: "95 SAR",
      img: "https://images.unsplash.com/photo-1520975693411-7b7f8d6b1c2a"
    },
    {
      id: 3,
      name: "Scarf Collection",
      price: "40 SAR",
      img: "https://images.unsplash.com/photo-1520975682031-6c3b2a1f9d7e"
    }
  ];

  const whatsappNumber = "966500000000";

  return (
    <div style={{ fontFamily: "Arial", background: "#f5f5f5", minHeight: "100vh" }}>
      <header style={{ background: "black", color: "white", padding: "15px", display: "flex", justifyContent: "space-between" }}>
        <h2>Patronix Store</h2>
        <a href={`https://wa.me/${whatsappNumber}`} style={{ color: "white", background: "green", padding: "8px 12px", borderRadius: "8px", textDecoration: "none" }}>
          WhatsApp Order
        </a>
      </header>

      <section style={{ textAlign: "center", padding: "30px", background: "white" }}>
        <h1>Welcome to Patronix Store</h1>
        <p>Best Fashion Products in Saudi Arabia</p>
      </section>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "15px", padding: "20px" }}>
        {products.map(p => (
          <div key={p.id} style={{ background: "white", padding: "10px", borderRadius: "10px" }}>
            <img src={p.img} style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "10px" }} />
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <a href={`https://wa.me/${whatsappNumber}?text=I want ${p.name}`} style={{ display: "block", textAlign: "center", background: "black", color: "white", padding: "8px", borderRadius: "8px", textDecoration: "none" }}>
              Order Now
            </a>
          </div>
        ))}
      </div>

      <footer style={{ textAlign: "center", padding: "20px", background: "black", color: "white" }}>
        © 2026 Patronix Store
      </footer>
    </div>
  );
}
