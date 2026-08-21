export default function StatsGrid({ stats }) {
  return (
    <section className="stats-grid">

      {stats.map((item) => (

        <div
          className="stat-card glass fade-up"
          key={item.title}
        >

          <div className="stat-icon">
            {item.icon}
          </div>

          <div>

            <h2>
              {item.value}
            </h2>

            <p>
              {item.title}
            </p>

          </div>

        </div>

      ))}

    </section>
  );
}