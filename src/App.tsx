import "./App.css";

function App() {
  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>🚑 Emergency Medical Directory</h1>
          <p>Real-time medical resources near you</p>
        </div>

        <div className="status">
          <span></span>
          Live System
        </div>
      </header>

      <main>
        <section className="hero">
          <h2>Find Emergency Medical Resources</h2>
          <p>
            Quickly find available ICU beds, oxygen supplies, blood banks and
            ambulances.
          </p>

          <button>📍 Find Resources Near Me</button>
        </section>

        <section className="cards">
          <div className="card">
            <div className="icon">🏥</div>
            <h3>ICU Beds</h3>
            <strong>12</strong>
            <p>Available beds</p>
          </div>

          <div className="card">
            <div className="icon">🫁</div>
            <h3>Oxygen</h3>
            <strong>850 L</strong>
            <p>Available supply</p>
          </div>

          <div className="card">
            <div className="icon">🩸</div>
            <h3>Blood Bank</h3>
            <strong>24</strong>
            <p>Units available</p>
          </div>

          <div className="card">
            <div className="icon">🚑</div>
            <h3>Ambulances</h3>
            <strong>5</strong>
            <p>Available nearby</p>
          </div>
        </section>

        <section className="hospitals">
          <div className="section-title">
            <h2>Nearby Medical Facilities</h2>
            <span>Updated just now</span>
          </div>

          <div className="hospital">
            <div>
              <h3>City Care Hospital</h3>
              <p>📍 2.4 km away</p>
            </div>

            <div className="availability">
              <span>12 ICU</span>
              <span>O₂ Available</span>
              <span>Blood Available</span>
            </div>

            <button className="view-btn">View Details</button>
          </div>

          <div className="hospital">
            <div>
              <h3>Emergency Medical Center</h3>
              <p>📍 4.1 km away</p>
            </div>

            <div className="availability">
              <span>4 ICU</span>
              <span>O₂ Available</span>
              <span>Ambulance</span>
            </div>

            <button className="view-btn">View Details</button>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;