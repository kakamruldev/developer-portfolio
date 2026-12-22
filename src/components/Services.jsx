export default function Services({ services }) {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Services</span>
          <h2 className="section-title">What I Do</h2>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <article key={service.id} className="card service-card">
              <div className="service-img-wrap">
                <img
                  src={service.image}
                  alt={service.title}
                  className="service-img"
                  loading="lazy"
                />
              </div>
              <div className="service-body">
                <h3 className="card-title">{service.title}</h3>
                <p className="card-desc">{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
