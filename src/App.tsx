import { useState } from "react";
import "./App.css";
import { hospitals } from "./data/hospitals";

function StatusBadge({
  status,
}: {
  status: "Available" | "Limited" | "Unavailable";
}) {
  const icon =
    status === "Available"
      ? "🟢"
      : status === "Limited"
        ? "🟡"
        : "🔴";

  return (
    <span className={`status-badge ${status.toLowerCase()}`}>
      {icon} {status}
    </span>
  );
}

function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
) {
  const earthRadius = 6371;

  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;

  const c =
    2 *
    Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a)
    );

  return earthRadius * c;
}

function App() {
  const [search, setSearch] = useState("");
  const [showAll, setShowAll] = useState(false);
  const [nearestFirst, setNearestFirst] =
    useState(false);

  const [location, setLocation] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);

  const [locationStatus, setLocationStatus] =
    useState("Location not detected");

  const [selectedHospital, setSelectedHospital] =
    useState<(typeof hospitals)[number] | null>(
      null
    );

  const getUserLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus(
        "Geolocation is not supported"
      );
      return;
    }

    setLocationStatus(
      "Detecting location..."
    );

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude:
            position.coords.latitude,
          longitude:
            position.coords.longitude,
        });

        setLocationStatus(
          "Location detected"
        );

        setNearestFirst(true);
        setShowAll(true);
      },
      () => {
        setLocationStatus(
          "Location permission denied"
        );
      }
    );
  };

  /*
   * EMERGENCY ALERTS
   */

  const alerts: {
    hospital: string;
    type: string;
    message: string;
    level: "critical" | "warning";
  }[] = [];

  hospitals.forEach((hospital) => {
    if (
      hospital.icu.status === "Unavailable"
    ) {
      alerts.push({
        hospital: hospital.name,
        type: "ICU",
        message: "No ICU beds available",
        level: "critical",
      });
    } else if (
      hospital.icu.status === "Limited"
    ) {
      alerts.push({
        hospital: hospital.name,
        type: "ICU",
        message: `${hospital.icu.available} ICU beds remaining`,
        level: "warning",
      });
    }

    if (
      hospital.oxygen.status === "Unavailable"
    ) {
      alerts.push({
        hospital: hospital.name,
        type: "Oxygen",
        message: "Oxygen unavailable",
        level: "critical",
      });
    } else if (
      hospital.oxygen.status === "Limited"
    ) {
      alerts.push({
        hospital: hospital.name,
        type: "Oxygen",
        message: `${hospital.oxygen.cylinders} cylinders remaining`,
        level: "warning",
      });
    }

    if (
      hospital.blood.status === "Unavailable"
    ) {
      alerts.push({
        hospital: hospital.name,
        type: "Blood",
        message: "Blood bank unavailable",
        level: "critical",
      });
    } else if (
      hospital.blood.status === "Limited"
    ) {
      alerts.push({
        hospital: hospital.name,
        type: "Blood",
        message: `${hospital.blood.units} blood units remaining`,
        level: "warning",
      });
    }

    if (
      hospital.ambulance.status ===
      "Unavailable"
    ) {
      alerts.push({
        hospital: hospital.name,
        type: "Ambulance",
        message: "No ambulance available",
        level: "critical",
      });
    } else if (
      hospital.ambulance.status === "Limited"
    ) {
      alerts.push({
        hospital: hospital.name,
        type: "Ambulance",
        message: `${hospital.ambulance.available} ambulance available`,
        level: "warning",
      });
    }
  });

  const criticalAlerts = alerts.filter(
    (alert) => alert.level === "critical"
  );

  const warningAlerts = alerts.filter(
    (alert) => alert.level === "warning"
  );

  /*
   * SEARCH
   */

  const filteredHospitals =
    hospitals.filter((hospital) => {
      const searchableText = `
        ${hospital.name}
        ${hospital.location}
        icu
        oxygen
        blood
        ambulance
        ${hospital.oxygen.status}
        ${hospital.blood.status}
        ${hospital.ambulance.status}
        ${hospital.icu.status}
        ${hospital.phone}
      `.toLowerCase();

      return searchableText.includes(
        search.toLowerCase().trim()
      );
    });

  /*
   * SORT
   */

  const sortedHospitals = [
    ...filteredHospitals,
  ].sort((a, b) => {
    if (!nearestFirst || !location) {
      return 0;
    }

    const distanceA =
      calculateDistance(
        location.latitude,
        location.longitude,
        a.latitude,
        a.longitude
      );

    const distanceB =
      calculateDistance(
        location.latitude,
        location.longitude,
        b.latitude,
        b.longitude
      );

    return distanceA - distanceB;
  });

  const visibleHospitals = showAll
    ? sortedHospitals
    : sortedHospitals.slice(0, 2);

  /*
   * TOTALS
   */

  const totalICU = hospitals.reduce(
    (sum, hospital) =>
      sum + hospital.icu.available,
    0
  );

  const totalOxygen = hospitals.reduce(
    (sum, hospital) =>
      sum + hospital.oxygen.cylinders,
    0
  );

  const totalBlood = hospitals.reduce(
    (sum, hospital) =>
      sum + hospital.blood.units,
    0
  );

  const totalAmbulances =
    hospitals.reduce(
      (sum, hospital) =>
        sum +
        hospital.ambulance.available,
      0
    );

  return (
    <div className="app">

      {/* HEADER */}

      <header className="header">

        <div>
          <h1>
            🚨 Emergency Medical Directory
          </h1>

          <p>
            Real-time emergency medical
            resource tracking
          </p>
        </div>

        <div className="status">
          <span className="status-dot"></span>
          System Online
        </div>

      </header>

      {/* SEARCH */}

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

        <button
          onClick={() =>
            setShowAll(true)
          }
        >
          Search
        </button>

        <button
          className={
            nearestFirst
              ? "nearest-active"
              : ""
          }
          onClick={() => {
            setNearestFirst(
              !nearestFirst
            );
            setShowAll(true);
          }}
        >
          📍{" "}
          {nearestFirst
            ? "Nearest First ✓"
            : "Nearest First"}
        </button>

        <button
          className="location-button"
          onClick={getUserLocation}
        >
          📍 Use My Location
        </button>

      </section>

      {/* LOCATION */}

      <div className="location-status">

        <span>
          {locationStatus ===
          "Location detected"
            ? "🟢"
            : "📍"}
        </span>

        <span>
          {locationStatus}
        </span>

        {location && (
          <span className="coordinates">
            (
            {location.latitude.toFixed(4)}
            ,{" "}
            {location.longitude.toFixed(4)}
            )
          </span>
        )}

      </div>

      {/* EMERGENCY ALERTS */}

      <section className="alert-section">

        <div className="alert-header">

          <div>
            <h2>
              🚨 Emergency Alerts
            </h2>

            <p>
              Live medical resource
              availability warnings
            </p>
          </div>

          <div
            className={
              criticalAlerts.length > 0
                ? "alert-count critical-count"
                : "alert-count stable-count"
            }
          >
            {criticalAlerts.length > 0
              ? `${criticalAlerts.length} Critical`
              : "System Stable"}
          </div>

        </div>

        {criticalAlerts.length === 0 &&
        warningAlerts.length === 0 ? (

          <div className="stable-alert">
            🟢 All monitored medical
            resources are currently stable.
          </div>

        ) : (

          <div className="alerts-list">

            {criticalAlerts.map(
              (alert, index) => (

                <div
                  className="alert-card critical-alert"
                  key={`critical-${index}`}
                >

                  <div className="alert-icon">
                    🚨
                  </div>

                  <div className="alert-content">

                    <strong>
                      CRITICAL —{" "}
                      {alert.type}
                    </strong>

                    <h3>
                      {alert.hospital}
                    </h3>

                    <p>
                      {alert.message}
                    </p>

                  </div>

                  <span className="critical-label">
                    CRITICAL
                  </span>

                </div>
              )
            )}

            {warningAlerts.map(
              (alert, index) => (

                <div
                  className="alert-card warning-alert"
                  key={`warning-${index}`}
                >

                  <div className="alert-icon">
                    ⚠️
                  </div>

                  <div className="alert-content">

                    <strong>
                      WARNING —{" "}
                      {alert.type}
                    </strong>

                    <h3>
                      {alert.hospital}
                    </h3>

                    <p>
                      {alert.message}
                    </p>

                  </div>

                  <span className="warning-label">
                    WARNING
                  </span>

                </div>
              )
            )}

          </div>
        )}

      </section>

      {/* DASHBOARD */}

      <main className="dashboard">

        <div className="card icu">

          <div className="card-icon">
            🏥
          </div>

          <h2>ICU Beds</h2>

          <p className="number">
            {totalICU}
          </p>

          <span>
            Available beds
          </span>

        </div>

        <div className="card oxygen">

          <div className="card-icon">
            🫁
          </div>

          <h2>Oxygen</h2>

          <p className="number">
            {totalOxygen}
          </p>

          <span>
            Available cylinders
          </span>

        </div>

        <div className="card blood">

          <div className="card-icon">
            🩸
          </div>

          <h2>Blood Bank</h2>

          <p className="number">
            {totalBlood}
          </p>

          <span>
            Units available
          </span>

        </div>

        <div className="card ambulance">

          <div className="card-icon">
            🚑
          </div>

          <h2>Ambulances</h2>

          <p className="number">
            {totalAmbulances}
          </p>

          <span>
            Available now
          </span>

        </div>

      </main>

      {/* HOSPITALS */}

      <section className="hospitals">

        <div className="section-title">

          <h2>
            {nearestFirst && location
              ? "Hospitals Near You"
              : "Nearby Hospitals"}
          </h2>

          <button
            onClick={() => {
              setShowAll(!showAll);
              setSearch("");
            }}
          >
            {showAll
              ? "Show Less"
              : "View All"}
          </button>

        </div>

        <div className="hospital-list">

          {visibleHospitals.length > 0 ? (

            visibleHospitals.map(
              (hospital) => {

                const actualDistance =
                  location
                    ? calculateDistance(
                        location.latitude,
                        location.longitude,
                        hospital.latitude,
                        hospital.longitude
                      )
                    : null;

                return (
                  <div
                    className="hospital"
                    key={hospital.id}
                  >

                    <div className="hospital-main">

                      <h3>
                        {hospital.name}
                      </h3>

                      <p>
                        📍{" "}
                        {hospital.location}
                      </p>

                      {actualDistance !==
                      null ? (
                        <p className="gps-distance">
                          📏{" "}
                          {actualDistance.toFixed(
                            2
                          )}{" "}
                          km from you
                        </p>
                      ) : (
                        <p>
                          📏{" "}
                          {hospital.distance}
                        </p>
                      )}

                      {hospital.verified && (
                        <span className="verified">
                          ✓ Verified Facility
                        </span>
                      )}

                    </div>

                    <div className="hospital-resources">

                      <div className="resource-row">

                        <span>
                          🛏️ ICU
                        </span>

                        <strong>
                          {
                            hospital.icu
                              .available
                          }
                          /
                          {
                            hospital.icu.total
                          }
                        </strong>

                        <StatusBadge
                          status={
                            hospital.icu
                              .status
                          }
                        />

                      </div>

                      <div className="resource-row">

                        <span>
                          🫁 Oxygen
                        </span>

                        <strong>
                          {
                            hospital.oxygen
                              .cylinders
                          }
                        </strong>

                        <StatusBadge
                          status={
                            hospital.oxygen
                              .status
                          }
                        />

                      </div>

                      <div className="resource-row">

                        <span>
                          🩸 Blood
                        </span>

                        <strong>
                          {
                            hospital.blood
                              .units
                          }
                        </strong>

                        <StatusBadge
                          status={
                            hospital.blood
                              .status
                          }
                        />

                      </div>

                      <div className="resource-row">

                        <span>
                          🚑 Ambulance
                        </span>

                        <strong>
                          {
                            hospital
                              .ambulance
                              .available
                          }
                          /
                          {
                            hospital
                              .ambulance
                              .total
                          }
                        </strong>

                        <StatusBadge
                          status={
                            hospital
                              .ambulance
                              .status
                          }
                        />

                      </div>

                    </div>

                    <div className="hospital-footer">

                      <span>
                        🕐{" "}
                        {
                          hospital
                            .lastUpdated
                        }
                      </span>

                      <button
                        className="details"
                        onClick={() =>
                          setSelectedHospital(
                            hospital
                          )
                        }
                      >
                        View Details
                      </button>

                    </div>

                  </div>
                );
              }
            )

          ) : (

            <div className="no-results">

              <h3>
                🔍 No hospitals found
              </h3>

              <p>
                Try another hospital or
                medical resource.
              </p>

            </div>

          )}

        </div>

      </section>

      {/* DETAILS MODAL */}

      {selectedHospital && (

        <div
          className="modal-overlay"
          onClick={() =>
            setSelectedHospital(null)
          }
        >

          <div
            className="modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            <button
              className="modal-close"
              onClick={() =>
                setSelectedHospital(null)
              }
            >
              ✕
            </button>

            <h2>
              🏥{" "}
              {selectedHospital.name}
            </h2>

            <p>
              📍{" "}
              {selectedHospital.location}
            </p>

            {location && (
              <p className="gps-distance">
                📏{" "}
                {calculateDistance(
                  location.latitude,
                  location.longitude,
                  selectedHospital.latitude,
                  selectedHospital.longitude
                ).toFixed(2)}
                {" "}km from your location
              </p>
            )}

            {selectedHospital.verified && (
              <div className="verified-large">
                ✅ Verified Medical Facility
              </div>
            )}

            <hr />

            <h3>
              Emergency Resources
            </h3>

            <div className="modal-resources">

              <div className="modal-resource">
                <span>🛏️ ICU Beds</span>

                <strong>
                  {
                    selectedHospital.icu
                      .available
                  }
                  /
                  {
                    selectedHospital.icu
                      .total
                  }
                </strong>

                <StatusBadge
                  status={
                    selectedHospital.icu
                      .status
                  }
                />
              </div>

              <div className="modal-resource">
                <span>🫁 Oxygen</span>

                <strong>
                  {
                    selectedHospital
                      .oxygen.cylinders
                  }{" "}
                  cylinders
                </strong>

                <StatusBadge
                  status={
                    selectedHospital
                      .oxygen.status
                  }
                />
              </div>

              <div className="modal-resource">
                <span>🩸 Blood Bank</span>

                <strong>
                  {
                    selectedHospital
                      .blood.units
                  }{" "}
                  units
                </strong>

                <StatusBadge
                  status={
                    selectedHospital
                      .blood.status
                  }
                />
              </div>

              <div className="modal-resource">
                <span>🚑 Ambulances</span>

                <strong>
                  {
                    selectedHospital
                      .ambulance
                      .available
                  }
                  /
                  {
                    selectedHospital
                      .ambulance.total
                  }
                </strong>

                <StatusBadge
                  status={
                    selectedHospital
                      .ambulance.status
                  }
                />
              </div>

            </div>

            <p className="last-updated">
              🕐 Last updated:{" "}
              {
                selectedHospital
                  .lastUpdated
              }
            </p>

            <a
              className="directions-button"
              href={`https://www.google.com/maps/dir/?api=1&destination=${selectedHospital.latitude},${selectedHospital.longitude}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              🗺️ Get Directions
            </a>

            <a
              className="emergency-call"
              href={`tel:${selectedHospital.phone}`}
            >
              📞 Emergency Call —{" "}
              {selectedHospital.phone}
            </a>

            <button
              className="close-button"
              onClick={() =>
                setSelectedHospital(null)
              }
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