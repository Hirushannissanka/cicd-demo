
import './App.css';

function App() {
  return (
    <div className="container">
      <nav className="navbar">
        <h2>MyPortfolio</h2>
        <span>CI/CD Demo Project</span>
      </nav>

      <main className="hero">
        <p className="tag">Hello, I'm a Developer 👋</p>

        <h1>
          Building My First
          <span> CI/CD Pipeline</span>
        </h1>

        <p className="description">
          This is a simple React application.
          I will use GitHub Actions and Docker
          to automatically deploy this website.
        </p>

        <div className="buttons">
          <a href="https://github.com" target="_blank">
            GitHub
          </a>
          <a href="#about" className="secondary">
            Learn More
          </a>
        </div>
      </main>

      <section id="about" className="about">
        <h2>My DevOps Learning Journey</h2>

        <div className="cards">
          <div className="card">
            <h3>01. GitHub</h3>
            <p>Store and manage source code.</p>
          </div>

          <div className="card">
            <h3>02. GitHub Actions</h3>
            <p>Automate build and testing.</p>
          </div>

          <div className="card">
            <h3>03. Docker</h3>
            <p>Package the application.</p>
          </div>

          <div className="card">
            <h3>04. AWS EC2</h3>
            <p>Deploy the application online.</p>
          </div>
        </div>
      </section>

      <footer>
        <p>My First CI/CD Project | 2026</p>
      </footer>
    </div>
  );
}

export default App;
