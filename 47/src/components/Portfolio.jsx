import React from 'react';

const projects = [
  {
    img: '/images/ampcore/ElectricalWrokAutodrome-2.jpg',
    caption: 'مشروع أوتودروم - تنفيذ تمديدات كهربائية متكاملة',
  },
  {
    img: '/images/ampcore/ElectricalWrokAutodrome-3.jpg',
    caption: 'مشروع صيانة وتجديد أنظمة كهربائية',
  },
  {
    img: '/images/ampcore/CollinsAerospace_Logo_White.jpg',
    caption: 'تركيب أنظمة كهربائية لمصنع طيران',
  },
  {
    img: '/images/ampcore/dewa.jpg',
    caption: 'اعتماد هيئة كهرباء ومياه دبي (DEWA)',
  },
];

export default function Portfolio() {
  return (
    <section className="bcn-section" id="portfolio" data-aos="fade-up">
      <h2 className="bcn-section-title">معرض الأعمال</h2>
      <div className="bcn-portfolio-grid">
        {projects.map((p, i) => (
          <div className="bcn-portfolio-item" key={i} data-aos="fade-up" data-aos-delay={i * 80}>
            <div className="bcn-portfolio-img" aria-hidden="false">
              <picture>
                <source type="image/webp" media="(max-width:800px)" srcSet={p.img.replace(/\.[^.]+$/, '-sm.webp')} />
                <source type="image/webp" srcSet={p.img.replace(/\.[^.]+$/, '.webp')} />
                <img src={p.img} alt={p.caption} loading="lazy" className="bcn-portfolio-thumb" width="320" height="180" />
              </picture>
              <div className="bcn-portfolio-overlay">
                <span className="bcn-portfolio-caption">{p.caption}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
