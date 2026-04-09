import "./App.css";

function App() {
  return (
    <div className="container">
      
      {/* NAVBAR */}
      <header className="navbar">
        <h1 className="logo">VibeFit</h1>
        <div className="buttons">
          <button className="btn outline">Iniciar Sesión</button>
          <button className="btn primary">Crear Cuenta</button>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <h2>Bienvenido a VibeFit</h2>
        <p>Gestiona tus entrenamientos y clientes de manera inteligente.</p>

      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="card">
          <h3>💪 Rutinas Inteligentes</h3>
          <p>Organiza y personaliza entrenamientos fácilmente.</p>
        </div>

        <div className="card">
          <h3>📊 Progreso</h3>
          <p>Visualiza avances con gráficas en tiempo real.</p>
        </div>

        <div className="card">
          <h3>⚡ Resultados</h3>
          <p>Optimiza el rendimiento con datos precisos.</p>
        </div>
      </section>

    </div>
  );
}

export default App;