import React from 'react'

export default function Header() {
  return (
    <>
      <div className="topbar">
        <div className="topbar-inner">
          <div className="topbar-items">
            <a className="topbar-item" href="#">📍</a>
            <a className="topbar-item" href="#services">الخدمات</a>
            <a className="topbar-item" href="#contact">📞</a>
            <span className="topbar-text">شركة Ampcore للتوريدات والمقاولات ذ.م.م</span>
          </div>
        </div>
      </div>

      <header className="amp-header">
        <div className="amp-header-inner">
          <a href="#top" aria-label="الصفحة الرئيسية" className="amp-logo-wrap">
            <img src="/images/ampcore/CollinsAerospace_Logo_White.jpg" alt="Logo" className="amp-logo" width="140" height="48" />
          </a>
          <button className="amp-hamburger" aria-label="قائمة">≡</button>
        </div>
      </header>
    </>
  )
}
