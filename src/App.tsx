import { useState } from "react";
import "./App.css";

type Hospital = {
  name: string;
  location: string;
  distance: string;
  icu: number;
  oxygen: string;
  blood: string;
  ambulance: string;
  phone: string;
};

function App() {
  const [search, setSearch] = useState("");
  const [selectedHospital, setSelectedHospital] =
    useState<Hospital | null>(null);

  const [showAll, setShowAll] = useState(false);

  const hospitals: Hospital[] = [
    {
      name: "City General Hospital",
      location: "Main Road",
      distance: "2.4 km away",
      icu: 8,
      oxygen: "Available",
      blood: "Available",
      ambulance: "Available",
      phone: "108",
    },
    {
      name: "District Medical Center",
      location: "Station Road",
      distance: "4.1 km away",
      icu: 5,
      oxygen: "Available",
      blood: "Available",
      ambulance: "Available",
      phone: "102",
    },
    {
      name: "Life Care Hospital",
      location: "Civil Lines",
      distance: "5.8 km away",
      icu: 3,
      oxygen: "Available",
      blood: "Limited",
      ambulance: "Available",
      phone: "112",
    },
    {
      name: "Emergency Care Center",
      location: "Hospital Road",
      distance: "7.2 km away",
      icu: 6,
      oxygen: "Available",
      blood: "Available",
      ambulance: "Busy",
      phone: "108",
    },
  ];

  // Search hospitals
  const filteredHospitals = hospitals.filter((hospital) =>
    `${hospital.name} ${hospital.location} ${hospital.oxygen} ${hospital.blood}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Show only first 2 hospitals unless View All is clicked
  const visibleHospitals = showAll
    ? filteredHospitals
    : filteredHospitals.slice(0, 2);

  return (
    <div className="app">
      {/* ================= HEADER ================= */}
      <header className="header">
        <div>
          <h1>🚨 Emergency Medical Directory</h1>
          <p>Real-time emergency medical resource tracking</p>
        </div>

        <div className="status">
          <span className="status-dot"></span>
          System Online
        </div>
      </header>

      {/* ================= SEARCH ================= */}
      <section className="search-section">
        <input
          type="text"
          placeholder="Search hospital, city or medical resource..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setShowAll(true);
          }}
        />

        <button onClick={() => setShowAll(true)}>Search</button>
      </section>

      {/* ================= RESOURCE CARDS ================= */}
      <main className="dashboard">
        <div className="card icu">
          <div className="card-icon">🏥</div>
          <h2>ICU Beds</h2>
          <p className="number">24</p>
          <span>Available beds</span>
        </div>

        <div className="card oxygen">
          <div className="card-icon">🫁</div>
          <h2>Oxygen</h2>
          <p className="number">68</p>
          <span>Available cylinders</span>
        </div>

        <div className="card blood">
          <div className="card-icon">🩸</div>
          <h2>Blood Bank</h2>
          <p className="number">142</p>
          <span>Units available</span>
        </div>

        <div className="card ambulance">
          <div className="card-icon">🚑</div>
          <h2>Ambulances</h2>
          <p className="number">12</p>
          <span>Available now</span>
        </div>
      </main>

      {/* ================= HOSPITAL SECTION ================= */}
      <section className="hospitals">
        <div className="section-title">
          <h2>Nearby Hospitals</h2>

          <button
            onClick={() => {
              setShowAll(!showAll);
              setSearch("");
            }}
          >
            {showAll ? "Show Less" : "View All"}
          </button>
        </div>

        <div className="hospital-list">
          {visibleHospitals.length > 0 ? (
            visibleHospitals.map((hospital) => (
              <div className="hospital" key={hospital.name}>
                {/* Hospital basic information */}
                <div>
                  <h3>{hospital.name}</h3>

                  <p>
                    📍 {hospital.location} • {hospital.distance}
                  </p>
                </div>

                {/* Hospital resources */}
                <div className="hospital-info">
                  <span>🛏️ ICU: {hospital.icu}</span>

                  <span>🫁 Oxygen: {hospital.oxygen}</span>
                </div>

                {/* Details button */}
                <button
                  className="details"
                  onClick={() => setSelectedHospital(hospital)}
                >
                  View Details
                </button>
              </div>
            ))
          ) : (
            <div
              style={{
                textAlign: "center",
                padding: "30px",
                width: "100%",
              }}
            >
              <h3>🔍 No hospitals found</h3>
              <p>Try searching another hospital or resource.</p>
            </div>
          )}
        </div>
      </section>

      {/* ================= HOSPITAL DETAILS MODAL ================= */}
      {selectedHospital && (
        <div
          onClick={() => setSelectedHospital(null)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0, 0, 0, 0.55)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: "white",
              borderRadius: "18px",
              padding: "30px",
              width: "100%",
              maxWidth: "500px",
              boxShadow: "0 20px 60px rgba(0,0,0,0.3)",
              position: "relative",
            }}
          >
            {/* Close button */}
            <button
              onClick={() => setSelectedHospital(null)}
              style={{
                position: "absolute",
                right: "15px",
                top: "15px",
                border: "none",
                background: "#f1f1f1",
                borderRadius: "50%",
                width: "35px",
                height: "35px",
                cursor: "pointer",
                fontSize: "18px",
              }}
            >
              ✕
            </button>

            {/* Hospital name */}
            <h2 style={{ marginBottom: "8px" }}>
              🏥 {selectedHospital.name}
            </h2>

            <p>
              📍 <strong>Location:</strong> {selectedHospital.location}
            </p>

            <p>
              📏 <strong>Distance:</strong> {selectedHospital.distance}
            </p>

            <hr style={{ margin: "20px 0" }} />

            {/* Resources */}
            <h3>Emergency Resources</h3>

            <div
              style={{
                display: "grid",
                gap: "12px",
                marginTop: "15px",
              }}
            >
              <div>🛏️ ICU Beds: <strong>{selectedHospital.icu}</strong></div>

              <div>
                🫁 Oxygen: <strong>{selectedHospital.oxygen}</strong>
              </div>

              <div>
                🩸 Blood Bank: <strong>{selectedHospital.blood}</strong>
              </div>

              <div>
                🚑 Ambulance: <strong>{selectedHospital.ambulance}</strong>
              </div>
            </div>

            {/* Emergency call */}
            <a
              href={`tel:${selectedHospital.phone}`}
              style={{
                display: "block",
                textAlign: "center",
                marginTop: "25px",
                padding: "13px",
                background: "#dc2626",
                color: "white",
                textDecoration: "none",
                borderRadius: "10px",
                fontWeight: "bold",
              }}
            >
              📞 Call Emergency — {selectedHospital.phone}
            </a>

            {/* Close */}
            <button
              onClick={() => setSelectedHospital(null)}
              style={{
                width: "100%",
                marginTop: "10px",
                padding: "12px",
                border: "1px solid #ddd",
                background: "#f5f5f5",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;