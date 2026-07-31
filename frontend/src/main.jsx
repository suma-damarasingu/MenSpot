import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom';
import { 
  ArrowRight, CalendarDays, Check, ChevronRight, Clock3, Crown, Gem, Menu, Scissors, 
  Search, ShieldCheck, Sparkles, Star, Users, X, LayoutDashboard, BarChart3, Package, 
  Bell, LogOut, Edit, Trash2, Plus, Eye, DollarSign, Download, 
  Printer, Moon, Sun, Lock, Save, Tag, RefreshCw, MessageSquare, Mail, UserCheck
} from 'lucide-react';

import './style.css';
import './portal.css';
import './adjustments.css';
import './logout.css';

import { store, useStoreState } from './store.js';

// --- BRAND & PUBLIC COMPONENTS ---
function Brand({ dark = false }) {
  return (
    <Link className={`brand ${dark ? 'brand-light' : ''}`} to="/">
      <span className="brand-mark"><Scissors size={17}/></span>
      <span>MEN<b>SPOT</b></span>
    </Link>
  );
}

function GlobalServiceSearch() {
  const { services, categories } = useStoreState();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const activeCategories = new Set(categories.filter(c => c.active).map(c => c.name));
  const results = query.trim() === '' ? [] : services.filter(s =>
    s.active && activeCategories.has(s.category) && (
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.category.toLowerCase().includes(query.toLowerCase()) ||
      s.desc.toLowerCase().includes(query.toLowerCase())
    )
  );

  return (
    <div ref={searchRef} style={{ position: 'relative', width: 'min(380px, 45vw)' }}>
      <div className="top-search">
        <Search size={16}/>
        <input 
          placeholder="Search salon services by name or category..." 
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
        />
        {query && (
          <button onClick={() => { setQuery(''); setIsOpen(false); }} style={{ border: 0, background: 'none', cursor: 'pointer', color: '#9ca3af' }}>
            <X size={14}/>
          </button>
        )}
      </div>

      {isOpen && query.trim() !== '' && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0, marginTop: 4,
          background: '#fff', border: '1px solid #e5e7eb', borderRadius: 6,
          boxShadow: '0 10px 30px rgba(0,0,0,0.2)', zIndex: 90, maxHeight: 340, overflowY: 'auto'
        }} className="search-dropdown-menu">
          {results.length > 0 ? (
            results.map(s => (
              <div 
                key={s.id} 
                onClick={() => { setSelectedService(s); setIsOpen(false); }}
                style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderBottom: '1px solid #f3f4f6', cursor: 'pointer' }}
                className="search-item-row"
              >
                <img src={s.img} alt="" style={{ width: 40, height: 40, borderRadius: 4, objectFit: 'cover' }}/>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <b style={{ fontSize: 12, display: 'block' }}>{s.name}</b>
                  <small style={{ color: '#6b7280', fontSize: 10 }}>{s.category} · {s.time}</small>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <b style={{ fontSize: 12, color: '#a88210' }}>₹{s.price}</b>
                  <Link to="/book" onClick={(e) => e.stopPropagation()} style={{ fontSize: 10, display: 'block', color: '#9b7918', fontWeight: 700 }}>Book</Link>
                </div>
              </div>
            ))
          ) : (
            <div style={{ padding: 16, textAlign: 'center', fontSize: 12, color: '#6b7280' }}>
              No services found matching "{query}".
            </div>
          )}
        </div>
      )}

      {selectedService && (
        <div className="modal-overlay" onClick={() => setSelectedService(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-title">
              <span>{selectedService.name}</span>
              <button onClick={() => setSelectedService(null)} style={{ border: 0, background: 'none', cursor: 'pointer' }}><X size={20}/></button>
            </div>
            <img src={selectedService.img} alt="" style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 4, margin: '10px 0' }}/>
            <p className="modal-desc">{selectedService.desc}</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 12, borderTop: '1px solid #e5e7eb', paddingTop: 12 }}>
              <div><b>Category:</b> {selectedService.category}</div>
              <div><b>Duration:</b> {selectedService.time}</div>
              <div><b>Price:</b> ₹{selectedService.price}</div>
              <div><b>Rating:</b> ⭐ {selectedService.rating || 4.9}</div>
            </div>
            <div className="modal-actions">
              <Link to="/book" className="btn-sm btn-gold" onClick={() => setSelectedService(null)}>Book Service <ArrowRight size={14}/></Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const { session, theme, toggleTheme } = useStoreState();

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Brand />
        <button className="mobile-menu" aria-label="Toggle navigation" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'nav-open' : ''}>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/stylists">Stylists</NavLink>
          <NavLink to="/membership">Membership</NavLink>
          <NavLink to="/about">Our story</NavLink>
          
          <button onClick={toggleTheme} style={{ border: 0, background: 'none', cursor: 'pointer', color: 'inherit' }} title="Toggle Theme">
            {theme === 'dark' ? <Sun size={18}/> : <Moon size={18}/>}
          </button>

          {session ? (
            <div className="public-profile">
              <button onClick={() => setProfileOpen(!profileOpen)}>
                <img src={session.photo || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80"} alt="Profile"/>
                <span>{session.name}</span>
              </button>
              {profileOpen && (
                <div className="public-profile-menu">
                  <Link to={session.role === 'admin' ? '/admin-dashboard' : '/customer-dashboard'}>Dashboard</Link>
                  <Link to={session.role === 'admin' ? '/admin-dashboard#settings' : '/customer-dashboard#settings'}>Settings</Link>
                  <button onClick={() => window.dispatchEvent(new CustomEvent('menspot_trigger_logout'))} style={{ color: '#dc2626' }}>Logout</button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/login">Log in</Link>
          )}
          <Link to="/book" className="nav-book">Book now <ArrowRight size={15}/></Link>
        </nav>
      </div>
    </header>
  );
}

function ServiceCard({ service, onBook, onLike, isLiked, onViewDetails }) {
  const { name, desc, time, price, img, rating, reviewsCount, discount } = service;
  const finalPrice = discount ? Math.round(price * (1 - discount / 100)) : price;

  return (
    <article className="service-card">
      <div className="service-image">
        <img src={img} alt={name}/>
        <span>{service.category || 'Signature service'}</span>
        {discount > 0 && <span style={{ right: 13, left: 'auto', background: '#dc2626' }}>{discount}% OFF</span>}
      </div>
      <div className="service-body">
        <div className="service-title">
          <h3>{name}</h3>
          <b>₹{finalPrice} {discount > 0 && <small style={{ textDecoration: 'line-through', color: '#9ca3af', fontSize: 11 }}>₹{price}</small>}</b>
        </div>
        <p>{desc}</p>
        <div className="service-meta">
          <span><Clock3 size={15}/>{time}</span>
          <span><Star size={15} fill="currentColor"/> {rating || 4.9} ({reviewsCount || 50})</span>
          {onLike && (
            <button 
              onClick={(e) => { e.stopPropagation(); onLike(service.id); }} 
              style={{ border: 0, background: 'none', cursor: 'pointer', color: isLiked ? '#dc2626' : '#9ca3af' }}
              title={isLiked ? "Remove from Favourites" : "Add to Favourites"}
            >
              <Star size={16} fill={isLiked ? "currentColor" : "none"} />
            </button>
          )}
          {onViewDetails && (
            <button onClick={() => onViewDetails(service)} style={{ border: 0, background: 'none', cursor: 'pointer', color: '#4b5563' }} title="View Details">
              <Eye size={16} />
            </button>
          )}
          <Link to="/book" onClick={() => onBook && onBook(service)} aria-label={`Book ${name}`}><ArrowRight size={18}/></Link>
        </div>
      </div>
    </article>
  );
}

function StylistCard({ name, role, exp, img }) {
  return (
    <article className="stylist">
      <div>
        <img src={img} alt={name}/>
        <span className="rating"><Star size={13} fill="currentColor"/>4.9</span>
      </div>
      <h3>{name}</h3>
      <p>{role} · {exp}</p>
      <Link to="/book">View availability <ArrowRight size={15}/></Link>
    </article>
  );
}

function Footer() {
  return (
    <footer>
      <div>
        <Brand dark/>
        <p>Modern grooming, made personal.<br/>Visit us for the details that make a difference.</p>
      </div>
      <div>
        <b>Visit us</b>
        <p>54 Park Street, Bengaluru<br/>Mon–Sun · 9 AM – 9 PM</p>
      </div>
      <div>
        <b>Stay in the know</b>
        <p>New rituals, member benefits and offers.</p>
        <div className="newsletter">
          <input placeholder="Email address"/>
          <button aria-label="Subscribe"><ArrowRight size={17}/></button>
        </div>
      </div>
      <small>© 2026 MenSpot Salon. All rights reserved.</small>
    </footer>
  );
}

// --- PUBLIC PAGES ---
function Home() {
  const { services } = useStoreState();
  return (
    <>
      <Header/>
      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="kicker"><Sparkles size={14}/> MODERN GROOMING · REFINED</p>
            <h1>Luxury grooming<br/><em>starts here.</em></h1>
            <p>Exceptional cuts, colour, care and rituals — delivered by people who make every visit feel personal.</p>
            <div className="hero-actions">
              <Link className="button gold" to="/book">Book an appointment <ArrowRight size={17}/></Link>
              <Link className="button ghost" to="/services">Explore services</Link>
            </div>
            <div className="hero-proof">
              <div className="avatars">
                <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=70" alt="Avatar"/>
                <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=70" alt="Avatar"/>
                <img src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&q=70" alt="Avatar"/>
              </div>
              <span><b>4.9/5</b> from 2,000+ guests</span>
            </div>
          </div>
          <div className="hero-media">
            <img src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1400&q=90" alt="Modern barber styling a client"/>
            <div className="availability"><span className="pulse"/> Open today · 9:00 AM – 9:00 PM</div>
            <div className="hero-card">
              <span>YOUR NEXT RESET</span>
              <b>Thoughtful service,<br/>precise results.</b>
            </div>
          </div>
        </section>
        <section className="stats">
          <div><b>12k<span>+</span></b><small>Appointments perfected</small></div>
          <div><b>18</b><small>Master stylists</small></div>
          <div><b>8<span>+</span></b><small>Years of craft</small></div>
          <div><b>4.9</b><small>Guest rating</small></div>
        </section>
        <section className="section service-section">
          <div className="section-heading">
            <div>
              <p className="kicker">THE SPOT COLLECTION</p>
              <h2>Everything your look<br/>needs, under one roof.</h2>
            </div>
            <Link to="/services" className="text-action">See all services <ChevronRight size={18}/></Link>
          </div>
          <div className="service-grid">
            {services.slice(0, 3).map(s => <ServiceCard key={s.id} service={s}/>)}
          </div>
        </section>
        <section className="dark-band">
          <div>
            <p className="kicker gold-text">MADE FOR YOUR SCHEDULE</p>
            <h2>Book with confidence.<br/><em>Arrive with ease.</em></h2>
            <p>Choose your service, stylist and time in a few calm, simple steps. Your appointment details stay in one place.</p>
            <Link className="button gold" to="/book">Reserve your time <CalendarDays size={17}/></Link>
          </div>
          <div className="booking-preview">
            <div className="mini-top"><span>Next appointment</span><Check size={17}/></div>
            <h3>Precision Haircut</h3>
            <p>With Arjun Mehta · Senior Stylist</p>
            <div className="mini-date"><CalendarDays size={18}/><b>Saturday, 11:30 AM</b></div>
            <div className="mini-line"><span>Confirmed</span><span>45 mins · ₹750</span></div>
          </div>
        </section>
        <section className="section">
          <div className="section-heading">
            <div>
              <p className="kicker">OUR CRAFT</p>
              <h2>Meet the people behind<br/>your best look.</h2>
            </div>
            <Link to="/stylists" className="text-action">Meet the team <ChevronRight size={18}/></Link>
          </div>
          <div className="stylists">
            <StylistCard name="Arjun Mehta" role="Creative Director" exp="12 years" img="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=85"/>
            <StylistCard name="Maya Kapoor" role="Colour Specialist" exp="9 years" img="https://images.unsplash.com/photo-1580618672591-eb180b1a973f?auto=format&fit=crop&w=700&q=85"/>
            <StylistCard name="Rohan Malhotra" role="Grooming Expert" exp="7 years" img="https://images.unsplash.com/photo-1562788869-4ed32648eb72?auto=format&fit=crop&w=700&q=85"/>
          </div>
        </section>
        <section className="quote">
          <Gem size={28}/>
          <blockquote>“The atmosphere is impeccable and the service is seriously meticulous. MenSpot is now part of my monthly routine.”</blockquote>
          <p>— NIKHIL S., MEMBER SINCE 2022</p>
        </section>
      </main>
      <Footer/>
    </>
  );
}

function PageIntro({ eyebrow, title, text }) {
  return (
    <section className="page-intro">
      <p className="kicker">{eyebrow}</p>
      <h1>{title}</h1>
      <p>{text}</p>
    </section>
  );
}

function PublicServices() {
  const { services, categories, favourites, toggleFavourite } = useStoreState();
  const [selectedService, setSelectedService] = useState(null);

  return (
    <>
      <Header/>
      <PageIntro eyebrow="OUR SERVICES" title="Made for every kind of style." text="Thoughtful grooming rituals for everyone — each one shaped around you."/>
      <section className="section top-space">
        <div className="service-grid">
          {services.filter(s => s.active && categories.some(c => c.active && c.name === s.category)).map(s => (
            <ServiceCard 
              key={s.id} 
              service={s} 
              onLike={() => toggleFavourite(s.id)}
              isLiked={favourites.includes(s.id)}
              onViewDetails={(serv) => setSelectedService(serv)}
            />
          ))}
        </div>
      </section>

      {selectedService && (
        <div className="modal-overlay" onClick={() => setSelectedService(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-title">
              <span>{selectedService.name}</span>
              <button onClick={() => setSelectedService(null)} style={{ border: 0, background: 'none', cursor: 'pointer' }}><X size={20}/></button>
            </div>
            <img src={selectedService.img} alt="" style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 4, margin: '10px 0' }}/>
            <p className="modal-desc">{selectedService.desc}</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 12, borderTop: '1px solid #e5e7eb', paddingTop: 12 }}>
              <div><b>Category:</b> {selectedService.category}</div>
              <div><b>Duration:</b> {selectedService.time}</div>
              <div><b>Price:</b> ₹{selectedService.price}</div>
              <div><b>Rating:</b> ⭐ {selectedService.rating || 4.9}</div>
            </div>
            <div className="modal-actions">
              <Link to="/book" className="btn-sm btn-gold" onClick={() => setSelectedService(null)}>Book Now <ArrowRight size={14}/></Link>
            </div>
          </div>
        </div>
      )}

      <Footer/>
    </>
  );
}

function BookingPage() {
  const { services, categories, addBooking, session } = useStoreState();
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({
    name: session?.name || session?.username || '',
    phone: session?.phone || '',
    email: session?.email || '',
    serviceId: services[0]?.id || '1',
    date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    time: '11:30 AM',
    stylist: 'Arjun Mehta',
    notes: ''
  });
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const selService = services.find(s => s.id === form.serviceId) || services[0];
    addBooking({
      customerName: form.name,
      customerEmail: form.email,
      customerPhone: form.phone,
      serviceId: selService.id,
      serviceName: selService.name,
      price: selService.price,
      date: form.date,
      time: form.time,
      stylist: form.stylist,
      notes: form.notes
    });
    setSent(true);
  };

  return (
    <>
      <Header/>
      <section className="booking-page">
        <div>
          <p className="kicker">APPOINTMENT REQUEST</p>
          <h1>Make time for<br/><em>yourself.</em></h1>
          <p>Select the details that work for you. We’ll confirm your appointment shortly.</p>
          <div className="booking-benefits">
            <span><ShieldCheck/> Instant confirmation</span>
            <span><Clock3/> Flexible rescheduling</span>
            <span><Crown/> Member rewards</span>
          </div>
        </div>
        <form className="booking-form" onSubmit={handleSubmit}>
          {sent ? (
            <div className="success">
              <Check size={40}/>
              <h2>You’re on the list.</h2>
              <p>We’ve reserved your request and saved it to your bookings dashboard.</p>
              <div style={{ marginTop: 20, display: 'flex', gap: 10, justifyContent: 'center' }}>
                <button type="button" className="btn-sm btn-gold" onClick={() => navigate(session?.role === 'admin' ? '/admin-dashboard' : '/customer-dashboard')}>Go to Dashboard</button>
                <button type="button" className="btn-sm btn-outline" onClick={() => setSent(false)}>Book Another</button>
              </div>
            </div>
          ) : (
            <>
              <div className="form-title">
                <h2>Appointment details</h2>
                <p>All fields marked are required.</p>
              </div>
              <label>Full name
                <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Your name"/>
              </label>
              <div className="form-split">
                <label>Phone
                  <input required type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+91 00000 00000"/>
                </label>
                <label>Email
                  <input required type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="you@email.com"/>
                </label>
              </div>
              <label>Service
                <select required value={form.serviceId} onChange={e => setForm({...form, serviceId: e.target.value})}>
                  {services.filter(s => s.active && categories.some(c => c.active && c.name === s.category)).map(s => (
                    <option key={s.id} value={s.id}>{s.name} · ₹{s.price} ({s.time})</option>
                  ))}
                </select>
              </label>
              <div className="form-split">
                <label>Date
                  <input required type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})}/>
                </label>
                <label>Preferred time
                  <select required value={form.time} onChange={e => setForm({...form, time: e.target.value})}>
                    <option>10:00 AM</option>
                    <option>11:30 AM</option>
                    <option>01:00 PM</option>
                    <option>03:30 PM</option>
                    <option>05:00 PM</option>
                    <option>07:00 PM</option>
                  </select>
                </label>
              </div>
              <label>Stylist
                <select value={form.stylist} onChange={e => setForm({...form, stylist: e.target.value})}>
                  <option>Arjun Mehta (Creative Director)</option>
                  <option>Maya Kapoor (Colour Specialist)</option>
                  <option>Rohan Malhotra (Grooming Expert)</option>
                </select>
              </label>
              <label>Notes 
                <textarea value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} placeholder="Anything we should know?" rows="3"/>
              </label>
              <button type="submit" className="button gold full">Confirm appointment <ArrowRight size={17}/></button>
            </>
          )}
        </form>
      </section>
      <Footer/>
    </>
  );
}

function MembershipPage() {
  const { memberships } = useStoreState();
  return (
    <>
      <Header/>
      <PageIntro eyebrow="MENSPOT MEMBERSHIP" title="More of what makes you feel good." text="A membership that turns great grooming into an easy ritual."/>
      <section className="membership section">
        {memberships.filter(m => m.active !== false).map((p) => (
          <article className={p.popular ? 'plan featured' : 'plan'} key={p.id}>
            {p.popular && <span className="popular">MOST LOVED</span>}
            <p>{p.name}</p>
            <h2>₹{p.price}<small>/ month</small></h2>
            <span>{p.savings}</span>
            <ul>
              {(p.features || []).map((feat, idx) => (
                <li key={idx}><Check/> {feat}</li>
              ))}
            </ul>
            <Link className={p.popular ? 'button gold full' : 'button outline full'} to="/book">Choose plan</Link>
          </article>
        ))}
      </section>
      <Footer/>
    </>
  );
}

function Login() {
  const [role, setRole] = useState('customer');
  const [remember, setRemember] = useState(true);
  const [show, setShow] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const submit = e => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    if (role === 'admin' && (!form.get('salon') || !form.get('address'))) {
      setError('Please enter your salon name and address.');
      return;
    }
    const username = (form.get('username') || 'Alex').trim();
    const salon = (form.get('salon') || 'MenSpot Salon').trim();
    const email = (form.get('email') || (role === 'admin' ? 'admin@menspot.in' : 'alex@menspot.in')).trim();
    const phone = role === 'admin' ? '+91 80 4000 1000' : '+91 98765 43210';
    const photo = role === 'admin' 
      ? 'https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?auto=format&fit=crop&w=120&q=80'
      : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80';

    const session = {
      role,
      name: role === 'admin' ? salon : username,
      username,
      email,
      phone,
      photo,
      salonName: salon,
      address: form.get('address') || '54 Park Street, Bengaluru'
    };

    store.setSession(session);
    navigate(role === 'admin' ? '/admin-dashboard' : '/customer-dashboard');
  };

  return (
    <div className="auth-shell">
      <div className="auth-visual">
        <Brand dark/>
        <div>
          <p className="kicker">MENSPOT PORTAL</p>
          <h1>Everything your<br/><em>salon life</em> needs.</h1>
          <p>Appointments, rewards, services and the details that make a visit remarkable.</p>
        </div>
        <div className="auth-quote">
          <Star size={17} fill="currentColor"/> <span>“The simplest part of my self-care routine.”</span>
        </div>
      </div>
      <main className="auth-main">
        <Link className="auth-back" to="/">← Back to MenSpot</Link>
        <form className="login-card" onSubmit={submit}>
          <div className="role-tabs">
            <button type="button" className={role === 'customer' ? 'selected' : ''} onClick={() => { setRole('customer'); setError(''); }}>
              <Users size={16}/> Customer
            </button>
            <button type="button" className={role === 'admin' ? 'selected' : ''} onClick={() => { setRole('admin'); setError(''); }}>
              <ShieldCheck size={16}/> Admin
            </button>
          </div>
          <p className="kicker">{role === 'admin' ? 'SECURE ADMIN ACCESS' : 'WELCOME BACK'}</p>
          <h2>{role === 'admin' ? 'Manage your salon.' : 'Good to see you.'}</h2>
          <p className="form-lead">{role === 'admin' ? 'Sign in to your business control centre.' : 'Sign in to manage appointments and rewards.'}</p>
          
          {role === 'admin' && (
            <>
              <label>Salon name
                <input required name="salon" defaultValue="MenSpot Salon" placeholder="MenSpot Salon"/>
              </label>
              <label>Salon address
                <input required name="address" defaultValue="54 Park Street, Bengaluru" placeholder="Your salon address"/>
              </label>
            </>
          )}

          <label>Username
            <input required name="username" defaultValue={role === 'admin' ? 'Admin' : 'Alex'} placeholder={role === 'admin' ? 'Salon administrator' : 'Your username'}/>
          </label>
          <label>{role === 'admin' ? 'Email' : 'Email or phone'}
            <input required name="email" type="text" defaultValue={role === 'admin' ? 'admin@menspot.in' : 'alex@menspot.in'} placeholder="you@menspot.in"/>
          </label>
          <label>Password
            <div className="password-field">
              <input required name="password" defaultValue="password123" type={show ? 'text' : 'password'} placeholder="Enter your password"/>
              <button type="button" onClick={() => setShow(!show)}>{show ? 'Hide' : 'Show'}</button>
            </div>
          </label>
          
          {error && <p className="login-error">{error}</p>}
          
          <div className="login-options">
            <label className="check">
              <input checked={remember} onChange={e => setRemember(e.target.checked)} type="checkbox"/> Remember me
            </label>
            <a href="#reset">Forgot password?</a>
          </div>
          <button className="button gold full">{role === 'admin' ? 'Secure admin login' : 'Log in'} <ArrowRight size={17}/></button>
          {role === 'customer' && <p className="register-link">New to MenSpot? <a href="#register">Create an account</a></p>}
        </form>
      </main>
    </div>
  );
}

function Protected({ role, children }) {
  const { session } = useStoreState();
  if (!session || session.role !== role) return <Login/>;
  return children;
}

// --- REUSABLE LOGOUT MODAL ---
function LogoutModal({ isOpen, onClose, onConfirm }) {
  if (!isOpen) return null;
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" style={{ maxWidth: 400 }} onClick={e => e.stopPropagation()}>
        <div className="modal-title" style={{ color: '#dc2626' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><LogOut size={20}/> Confirm Logout</span>
          <button onClick={onClose} style={{ border: 0, background: 'none', cursor: 'pointer' }}><X size={18}/></button>
        </div>
        <p className="modal-desc" style={{ fontSize: 13, marginTop: 10 }}>Are you sure you want to log out?</p>
        <div className="modal-actions" style={{ marginTop: 24 }}>
          <button className="btn-ghost" onClick={onClose}>NO</button>
          <button className="btn-danger" onClick={onConfirm}>YES</button>
        </div>
      </div>
    </div>
  );
}

// --- UNIFIED SETTINGS COMPONENT (FOR CUSTOMER & ADMIN) ---
function SettingsView({ role }) {
  const { session, updateProfile, theme, setThemeMode, settings, updateSettings } = useStoreState();
  const [subTab, setSubTab] = useState('profile');
  const [msg, setMsg] = useState('');
  const [pwdForm, setPwdForm] = useState({ current: '', next: '', confirm: '' });

  const [profileForm, setProfileForm] = useState({
    name: session?.name || '',
    username: session?.username || '',
    email: session?.email || '',
    phone: session?.phone || '',
    photo: session?.photo || '',
    salonName: session?.salonName || 'MenSpot Salon',
    address: session?.address || '54 Park Street, Bengaluru'
  });

  const handleProfileSave = (e) => {
    e.preventDefault();
    updateProfile(profileForm);
    setMsg('Profile and personal details saved successfully!');
    setTimeout(() => setMsg(''), 3000);
  };

  return (
    <div style={{ background: '#fff', padding: 24, border: '1px solid #e5e7eb', borderRadius: 6 }}>
      <div className="portal-section-title" style={{ margin: '0 0 20px' }}>
        <div><h2>Account Settings</h2><p>Manage profile, appearance, security, notifications & privacy.</p></div>
      </div>

      <div className="tab-pills" style={{ marginBottom: 20, flexWrap: 'wrap' }}>
        <button className={`tab-pill ${subTab === 'profile' ? 'active' : ''}`} onClick={() => setSubTab('profile')}>1. Profile</button>
        <button className={`tab-pill ${subTab === 'appearance' ? 'active' : ''}`} onClick={() => setSubTab('appearance')}>2. Appearance</button>
        <button className={`tab-pill ${subTab === 'security' ? 'active' : ''}`} onClick={() => setSubTab('security')}>3. Security</button>
        <button className={`tab-pill ${subTab === 'personal' ? 'active' : ''}`} onClick={() => setSubTab('personal')}>4. Personal Details</button>
        <button className={`tab-pill ${subTab === 'notifications' ? 'active' : ''}`} onClick={() => setSubTab('notifications')}>5. Notifications</button>
        <button className={`tab-pill ${subTab === 'privacy' ? 'active' : ''}`} onClick={() => setSubTab('privacy')}>6. Privacy</button>
        <button className="tab-pill" style={{ color: '#dc2626' }} onClick={() => window.dispatchEvent(new CustomEvent('menspot_trigger_logout'))}>7. Logout</button>
      </div>

      {msg && <div style={{ background: '#dcfce7', color: '#166534', padding: 10, borderRadius: 4, marginBottom: 15, fontSize: 12 }}>{msg}</div>}

      {subTab === 'profile' && (
        <form onSubmit={handleProfileSave} style={{ display: 'grid', gap: 14, maxWidth: 550 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 10 }}>
            <img src={profileForm.photo || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80"} alt="" style={{ width: 70, height: 70, borderRadius: '50%', objectFit: 'cover' }}/>
            <label style={{ fontSize: 12, fontWeight: 700, flex: 1 }}>Profile Photo Image URL
              <input value={profileForm.photo} onChange={e => setProfileForm({...profileForm, photo: e.target.value})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
            </label>
          </div>
          {role === 'admin' ? (
            <>
              <label style={{ fontSize: 12, fontWeight: 700 }}>Salon Name
                <input required value={profileForm.salonName} onChange={e => setProfileForm({...profileForm, salonName: e.target.value, name: e.target.value})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
              </label>
              <label style={{ fontSize: 12, fontWeight: 700 }}>Salon Address
                <input required value={profileForm.address} onChange={e => setProfileForm({...profileForm, address: e.target.value})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
              </label>
            </>
          ) : (
            <label style={{ fontSize: 12, fontWeight: 700 }}>Username
              <input required value={profileForm.username} onChange={e => setProfileForm({...profileForm, username: e.target.value})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
            </label>
          )}
          <label style={{ fontSize: 12, fontWeight: 700 }}>Email Address
            <input required type="email" value={profileForm.email} onChange={e => setProfileForm({...profileForm, email: e.target.value})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
          </label>
          <label style={{ fontSize: 12, fontWeight: 700 }}>Phone Number
            <input required value={profileForm.phone} onChange={e => setProfileForm({...profileForm, phone: e.target.value})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
          </label>
          <button type="submit" className="btn-sm btn-gold" style={{ width: 140, marginTop: 6 }}><Save size={14}/> Save Changes</button>
        </form>
      )}

      {subTab === 'appearance' && (
        <div style={{ display: 'grid', gap: 16, maxWidth: 500 }}>
          <h3>Theme Mode Settings</h3>
          <p style={{ fontSize: 12, color: '#6b7280' }}>Choose your preferred interface theme. Preference automatically persists across sessions.</p>
          <div style={{ display: 'flex', gap: 16 }}>
            <button 
              className={`btn-sm ${theme === 'light' ? 'btn-gold' : 'btn-outline'}`}
              style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 8 }}
              onClick={() => setThemeMode('light')}
            >
              <Sun size={18}/> Light Theme (#F5F5F5)
            </button>
            <button 
              className={`btn-sm ${theme === 'dark' ? 'btn-gold' : 'btn-outline'}`}
              style={{ padding: '14px 24px', display: 'flex', alignItems: 'center', gap: 8 }}
              onClick={() => setThemeMode('dark')}
            >
              <Moon size={18}/> Dark Theme (#0B1120)
            </button>
          </div>
        </div>
      )}

      {subTab === 'security' && (
        <div style={{ display: 'grid', gap: 20, maxWidth: 500 }}>
          <form onSubmit={e => {
            e.preventDefault();
            if (pwdForm.next.length < 8) {
              setMsg('Use at least 8 characters for your new password.');
              return;
            }
            if (pwdForm.next !== pwdForm.confirm) {
              setMsg('New password and confirmation do not match.');
              return;
            }
            setMsg('Password updated successfully!');
            setPwdForm({ current: '', next: '', confirm: '' });
          }} style={{ display: 'grid', gap: 12 }}>
            <h3>Change Password</h3>
            <label style={{ fontSize: 12, fontWeight: 700 }}>Current Password
              <input required type="password" value={pwdForm.current} onChange={e => setPwdForm({...pwdForm, current: e.target.value})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
            </label>
            <label style={{ fontSize: 12, fontWeight: 700 }}>New Password
              <input required type="password" value={pwdForm.next} onChange={e => setPwdForm({...pwdForm, next: e.target.value})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
            </label>
            <label style={{ fontSize: 12, fontWeight: 700 }}>Confirm New Password
              <input required type="password" value={pwdForm.confirm} onChange={e => setPwdForm({...pwdForm, confirm: e.target.value})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
            </label>
            <button type="submit" className="btn-sm btn-gold" style={{ width: 140 }}><Lock size={14}/> Update Password</button>
          </form>

          <div style={{ borderTop: '1px solid #e5e7eb', paddingTop: 16 }}>
            <h3>Connected External Integration Status</h3>
            <div style={{ display: 'grid', gap: 10, marginTop: 10, fontSize: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 10, border: '1px solid #e5e7eb', borderRadius: 4 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><MessageSquare size={16} color="#25D366"/> WhatsApp Notification Service</span>
                <span className="badge badge-active">Connected</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 10, border: '1px solid #e5e7eb', borderRadius: 4 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}><Mail size={16} color="#EA4335"/> Gmail Email Dispatcher</span>
                <span className="badge badge-active">Connected</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {subTab === 'personal' && (
        <form onSubmit={handleProfileSave} style={{ display: 'grid', gap: 14, maxWidth: 500 }}>
          <h3>{role === 'admin' ? 'Salon & Business Details' : 'Personal Client Information'}</h3>
          {role === 'admin' ? (
            <>
              <label style={{ fontSize: 12, fontWeight: 700 }}>Registered Business Name
                <input required value={profileForm.salonName} onChange={e => setProfileForm({...profileForm, salonName: e.target.value, name: e.target.value})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
              </label>
              <label style={{ fontSize: 12, fontWeight: 700 }}>Physical Salon Address
                <input required value={profileForm.address} onChange={e => setProfileForm({...profileForm, address: e.target.value})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
              </label>
            </>
          ) : (
            <label style={{ fontSize: 12, fontWeight: 700 }}>Full Name
              <input required value={profileForm.name} onChange={e => setProfileForm({...profileForm, name: e.target.value})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
            </label>
          )}
          <label style={{ fontSize: 12, fontWeight: 700 }}>Official Email
            <input required type="email" value={profileForm.email} onChange={e => setProfileForm({...profileForm, email: e.target.value})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
          </label>
          <label style={{ fontSize: 12, fontWeight: 700 }}>Primary Contact Phone
            <input required value={profileForm.phone} onChange={e => setProfileForm({...profileForm, phone: e.target.value})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
          </label>
          <button type="submit" className="btn-sm btn-gold" style={{ width: 140 }}><Save size={14}/> Save Details</button>
        </form>
      )}

      {subTab === 'notifications' && (
        <div style={{ display: 'grid', gap: 14, maxWidth: 500 }}>
          <h3>Notification Preferences</h3>
          <label className="check" style={{ fontSize: 13, fontWeight: 600 }}>
            <input type="checkbox" checked={settings.reminders} onChange={e => updateSettings({ reminders: e.target.checked })}/> Receive SMS & WhatsApp appointment reminders
          </label>
          <label className="check" style={{ fontSize: 13, fontWeight: 600 }}>
            <input type="checkbox" checked={settings.bookingUpdates} onChange={e => updateSettings({ bookingUpdates: e.target.checked })}/> Receive instant booking status updates
          </label>
          <label className="check" style={{ fontSize: 13, fontWeight: 600 }}>
            <input type="checkbox" checked={settings.promotions} onChange={e => updateSettings({ promotions: e.target.checked })}/> Receive promotional festival offers & discount codes
          </label>
          <label className="check" style={{ fontSize: 13, fontWeight: 600 }}>
            <input type="checkbox" checked={settings.membershipUpdates} onChange={e => updateSettings({ membershipUpdates: e.target.checked })}/> Receive monthly membership reward notifications
          </label>
          <button className="btn-sm btn-gold" onClick={() => setMsg('Notification preferences saved successfully!')} style={{ width: 150, marginTop: 10 }}><Save size={14}/> Save Preferences</button>
        </div>
      )}

      {subTab === 'privacy' && (
        <div style={{ display: 'grid', gap: 14, maxWidth: 500 }}>
          <h3>Privacy & Data Controls</h3>
          <label className="check" style={{ fontSize: 13, fontWeight: 600 }}>
            <input type="checkbox" checked={settings.profileVisible} onChange={e => updateSettings({ profileVisible: e.target.checked })}/> Public profile visibility
          </label>
          <label className="check" style={{ fontSize: 13, fontWeight: 600 }}>
            <input type="checkbox" checked={settings.personalizedRecommendations} onChange={e => updateSettings({ personalizedRecommendations: e.target.checked })}/> Allow personalized service recommendations
          </label>
          <p style={{ fontSize: 12, color: '#6b7280', marginTop: 10 }}>MenSpot Salon guarantees strict confidentiality and encrypted data handling under standard privacy regulations.</p>
          <button className="btn-sm btn-gold" onClick={() => setMsg('Privacy preferences saved successfully!')} style={{ width: 150 }}><Save size={14}/> Save Settings</button>
        </div>
      )}
    </div>
  );
}

// --- APP FRAME (SIDEBAR + PROFILE TOP HEADER) ---
const customerLinks = [
  ['Dashboard', LayoutDashboard, 'dashboard'],
  ['My Profile', Users, 'profile'],
  ['Services', Scissors, 'services'],
  ['Search Services', Search, 'search-services'],
  ['Book Appointment', CalendarDays, 'book-appointment'],
  ['My Bookings', Clock3, 'my-bookings'],
  ['Favourite Services', Star, 'favourites'],
  ['Offers', Sparkles, 'offers'],
  ['Membership', Crown, 'membership'],
  ['Notifications', Bell, 'notifications'],
  ['Settings', ShieldCheck, 'settings']
];

// REMOVED: Price Prediction and Standalone Profile
const adminLinks = [
  ['Overview', LayoutDashboard, 'overview'],
  ['Manage Services', Scissors, 'manage-services'],
  ['Bookings', CalendarDays, 'bookings'],
  ['Customers', Users, 'customers'],
  ['Membership Plans', Crown, 'membership-plans'],
  ['Discounts', Sparkles, 'discounts'],
  ['Reports', BarChart3, 'reports'],
  ['Inventory', Package, 'inventory'],
  ['Settings', ShieldCheck, 'settings']
];

function AppFrame({ role, activeTab, setActiveTab, children }) {
  const { session, notifications, theme, toggleTheme } = useStoreState();
  const [collapsed, setCollapsed] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const links = role === 'admin' ? adminLinks : customerLinks;
  const navigate = useNavigate();

  useEffect(() => {
    const handleLogoutTrigger = () => setShowLogoutModal(true);
    window.addEventListener('menspot_trigger_logout', handleLogoutTrigger);
    return () => window.removeEventListener('menspot_trigger_logout', handleLogoutTrigger);
  }, []);

  const handleLogout = () => {
    store.clearSession();
    setShowLogoutModal(false);
    navigate('/login');
  };

  const unreadNotifs = notifications.filter(n => !n.read).length;

  return (
    <div className={`portal ${theme === 'dark' ? 'portal-dark' : ''} ${collapsed ? 'collapsed' : ''}`}>
      <aside className="portal-side">
        <div className="side-head">
          <Brand dark/>
          <button onClick={() => setCollapsed(!collapsed)} aria-label="Collapse navigation"><Menu size={17}/></button>
        </div>
        <nav>
          {links.map(([text, Icon, slug]) => (
            <a 
              key={slug} 
              className={activeTab === slug ? 'active' : ''} 
              href={`#${slug}`} 
              onClick={(e) => { e.preventDefault(); setActiveTab(slug); window.location.hash = slug; }}
              title={text}
            >
              <Icon/>
              <span>{text}</span>
            </a>
          ))}
        </nav>
        <button className="side-logout" onClick={() => setShowLogoutModal(true)}>
          <LogOut/>
          <span>Log out</span>
        </button>
      </aside>

      <section className="portal-work">
        <header className="portal-top">
          <button className="mobile-portal-menu" onClick={() => setCollapsed(!collapsed)}><Menu/></button>
          
          <GlobalServiceSearch />

          <div className="top-profile">
            <button onClick={toggleTheme} aria-label="Toggle theme" title="Toggle Light/Dark Theme">
              {theme === 'dark' ? <Sun size={17}/> : <Moon size={17}/>}
            </button>
            <button className="notification" onClick={() => setActiveTab('notifications')}>
              <Bell size={17}/>
              {unreadNotifs > 0 && <i/>}
            </button>
            
            {/* MANDATORY PROFILE DISPLAY */}
            <div className="profile-data" title={`${session?.email} · ${session?.phone}`}>
              <img src={session?.photo || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=120&q=80"} alt="Profile"/>
              <span>
                <b>{role === 'admin' ? (session?.salonName || 'MenSpot Salon') : (session?.username || session?.name)}</b>
                <small>{session?.email}</small>
                <small>{session?.phone}</small>
              </span>
            </div>
          </div>
        </header>

        <main className="portal-content">{children}</main>
      </section>

      <LogoutModal 
        isOpen={showLogoutModal} 
        onClose={() => setShowLogoutModal(false)} 
        onConfirm={handleLogout} 
      />
    </div>
  );
}

// --- CUSTOMER DASHBOARD COMPONENTS ---
function CustomerDashboard() {
  const [activeTab, setActiveTab] = useState(() => window.location.hash.replace('#', '') || 'dashboard');
  const { services, categories, bookings, favourites, toggleFavourite, updateBookingStatus, discounts, notifications, markNotificationRead, deleteNotification, clearAllNotifications } = useStoreState();
  const [selectedService, setSelectedService] = useState(null);
  const [serviceQuery, setServiceQuery] = useState('');
  const [serviceCategory, setServiceCategory] = useState('all');
  const [serviceSort, setServiceSort] = useState('featured');

  useEffect(() => {
    const handleHash = () => {
      const h = window.location.hash.replace('#', '');
      if (h) setActiveTab(h);
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const nextBooking = bookings.find(b => b.status === 'Accepted' || b.status === 'Pending') || bookings[0];

  return (
    <AppFrame role="customer" activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'dashboard' && (
        <>
          <section className="portal-welcome">
            <div>
              <p className="kicker">YOUR DASHBOARD</p>
              <h1>Hello, {store.getSession()?.username || store.getSession()?.name}. <em>Ready to reset?</em></h1>
              <p>Your next great appointment is just a few steps away.</p>
            </div>
            <Link className="button gold" to="/book">Quick booking <ArrowRight size={17}/></Link>
          </section>

          <div className="customer-grid customer-grid-single">
            {nextBooking ? (
              <article className="next-appointment">
                <div className="card-label">
                  <span>UPCOMING APPOINTMENT</span>
                  <b className={`badge badge-${nextBooking.status.toLowerCase()}`}>{nextBooking.status} <Check size={14}/></b>
                </div>
                <h2>{nextBooking.serviceName}</h2>
                <p>With {nextBooking.stylist || 'Arjun Mehta'} · Senior Stylist</p>
                <div className="appointment-time">
                  <CalendarDays/>
                  <div>
                    <b>{nextBooking.date}, {nextBooking.time}</b>
                    <span>MenSpot Salon · Park Street</span>
                  </div>
                  <button className="btn-sm btn-danger-sm" style={{ marginLeft: 'auto' }} onClick={() => updateBookingStatus(nextBooking.id, 'Cancelled')}>Cancel</button>
                </div>
              </article>
            ) : (
              <article className="next-appointment">
                <h2>No upcoming appointments</h2>
                <p>Book your next luxury grooming session now.</p>
                <Link to="/book" className="btn-sm btn-gold">Book Appointment</Link>
              </article>
            )}
          </div>

          <div className="portal-section-title">
            <div><h2>Made for you</h2><p>Services you might enjoy next.</p></div>
            <a href="#services" onClick={() => setActiveTab('services')}>View all <ChevronRight size={16}/></a>
          </div>
          <div className="quick-services">
            {services.slice(0, 3).map(s => (
              <article key={s.id}>
                <img src={s.img} alt=""/>
                <div>
                  <h3>{s.name}</h3>
                  <p>{s.time} · ₹{s.price}</p>
                  <span><Star size={13} fill="currentColor"/> {s.rating || 4.9}</span>
                </div>
                <Link to="/book"><ArrowRight size={16}/></Link>
              </article>
            ))}
          </div>

          <div className="customer-bottom" style={{ marginTop: 24 }}>
            <article className="mini-table">
              <div className="portal-section-title">
                <div><h2>Recent bookings</h2></div>
                <a href="#my-bookings" onClick={() => setActiveTab('my-bookings')}>View history</a>
              </div>
              {bookings.slice(0, 4).map(b => (
                <div key={b.id}>
                  <b>{b.serviceName}</b>
                  <span>{b.date}</span>
                  <em className={`badge badge-${b.status.toLowerCase()}`}>{b.status}</em>
                </div>
              ))}
            </article>
            <article className="offer-card">
              <Sparkles/>
              <p>MEMBER-ONLY OFFER</p>
              <h2>15% off your next<br/>signature service.</h2>
              <a href="#offers" onClick={() => setActiveTab('offers')}>Use offer <ArrowRight size={15}/></a>
            </article>
          </div>
        </>
      )}

      {(activeTab === 'profile' || activeTab === 'settings') && <SettingsView role="customer" />}

      {(activeTab === 'services' || activeTab === 'search-services') && (() => {
        const activeCategories = categories.filter(c => c.active);
        const visibleServices = services
          .filter(s => s.active && activeCategories.some(c => c.name === s.category))
          .filter(s => serviceCategory === 'all' || s.category === serviceCategory)
          .filter(s => `${s.name} ${s.category} ${s.desc}`.toLowerCase().includes(serviceQuery.toLowerCase()))
          .sort((a, b) => serviceSort === 'price-low' ? a.price - b.price : serviceSort === 'price-high' ? b.price - a.price : serviceSort === 'rating' ? (b.rating || 0) - (a.rating || 0) : Number(b.featured) - Number(a.featured));
        return (
        <div>
          <div className="portal-section-title" style={{ margin: '0 0 20px' }}>
            <div><h2>Salon Services</h2><p>Explore luxury grooming services & book appointments instantly.</p></div>
          </div>
          <div className="portal-filter-bar">
            <input value={serviceQuery} onChange={e => setServiceQuery(e.target.value)} placeholder="Search services, category or description" aria-label="Search services" style={{ minWidth: 220, padding: 9, border: '1px solid #d1d5db' }}/>
            <select value={serviceCategory} onChange={e => setServiceCategory(e.target.value)} aria-label="Filter by category" style={{ padding: 9, border: '1px solid #d1d5db' }}><option value="all">All categories</option>{activeCategories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}</select>
            <select value={serviceSort} onChange={e => setServiceSort(e.target.value)} aria-label="Sort services" style={{ padding: 9, border: '1px solid #d1d5db' }}><option value="featured">Featured</option><option value="rating">Top rated</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option></select>
          </div>
          <div className="service-grid">
            {visibleServices.map(s => (
              <ServiceCard 
                key={s.id} 
                service={s} 
                onLike={() => toggleFavourite(s.id)}
                isLiked={favourites.includes(s.id)}
                onViewDetails={(serv) => setSelectedService(serv)}
              />
            ))}
            {visibleServices.length === 0 && <p style={{ color: '#6b7280' }}>No services found.</p>}
          </div>
        </div>
        );
      })()}

      {activeTab === 'book-appointment' && <BookingPage />}

      {activeTab === 'my-bookings' && (
        <div style={{ background: '#fff', padding: 24, border: '1px solid #e5e7eb', borderRadius: 6 }}>
          <div className="portal-section-title" style={{ margin: '0 0 20px' }}>
            <div><h2>My Bookings</h2><p>View your appointment status and booking history.</p></div>
          </div>
          <div className="table-container">
            <table className="admin-data-table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Service</th>
                  <th>Date & Time</th>
                  <th>Stylist</th>
                  <th>Price</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map(b => (
                  <tr key={b.id}>
                    <td><b>{b.id}</b></td>
                    <td>{b.serviceName}</td>
                    <td>{b.date} at {b.time}</td>
                    <td>{b.stylist || 'Arjun Mehta'}</td>
                    <td>₹{b.price}</td>
                    <td><span className={`badge badge-${b.status.toLowerCase()}`}>{b.status}</span></td>
                    <td>
                      {b.status !== 'Cancelled' && b.status !== 'Completed' && (
                        <button className="btn-sm btn-danger-sm" onClick={() => updateBookingStatus(b.id, 'Cancelled')}>Cancel</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'favourites' && (
        <div>
          <div className="portal-section-title" style={{ margin: '0 0 20px' }}>
            <div><h2>Favourite Services</h2><p>Quickly access and book your liked services.</p></div>
          </div>
          <div className="service-grid">
            {services.filter(s => favourites.includes(s.id)).map(s => (
              <ServiceCard 
                key={s.id} 
                service={s} 
                onLike={() => toggleFavourite(s.id)}
                isLiked={true}
                onViewDetails={(serv) => setSelectedService(serv)}
              />
            ))}
            {favourites.length === 0 && <p style={{ color: '#6b7280' }}>No favourite services added yet.</p>}
          </div>
        </div>
      )}

      {activeTab === 'offers' && (
        <div>
          <div className="portal-section-title" style={{ margin: '0 0 20px' }}>
            <div><h2>Exclusive Offers & Discounts</h2><p>Save on your grooming sessions with active promo codes.</p></div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 16 }}>
            {discounts.filter(d => d.active).map(d => (
              <div key={d.id} className="offer-card" style={{ padding: 20, borderRadius: 6 }}>
                <Sparkles size={24}/>
                <p>PROMO CODE: <b>{d.code}</b></p>
                <h2>{d.discountPercent}% OFF SERVICE</h2>
                <p style={{ fontSize: 12, color: '#4b5563', margin: '8px 0' }}>{d.desc}</p>
                <small>Valid until {d.validUntil}</small>
                <Link to="/book" className="btn-sm btn-gold" style={{ marginTop: 12, display: 'inline-flex' }}>Apply & Book <ArrowRight size={14}/></Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'membership' && <MembershipPage />}

      {activeTab === 'notifications' && (
        <div style={{ background: '#fff', padding: 24, border: '1px solid #e5e7eb', borderRadius: 6 }}>
          <div className="portal-section-title" style={{ margin: '0 0 20px' }}>
            <div><h2>Notifications</h2><p>Stay updated on booking confirmations and member perks.</p></div>
            <button className="btn-sm btn-outline" onClick={clearAllNotifications}>Clear All</button>
          </div>
          <div style={{ display: 'grid', gap: 12 }}>
            {notifications.map(n => (
              <div key={n.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 14, background: n.read ? '#fafafa' : '#f0f9ff', border: '1px solid #e5e7eb', borderRadius: 6 }}>
                <div>
                  <b style={{ fontSize: 13, display: 'block' }}>{n.title}</b>
                  <p style={{ fontSize: 12, color: '#4b5563', margin: '3px 0' }}>{n.message}</p>
                  <small style={{ color: '#9ca3af' }}>{n.time}</small>
                </div>
                <div style={{ display: 'flex', gap: 8 }}>
                  {!n.read && <button className="btn-sm btn-outline" onClick={() => markNotificationRead(n.id)}>Mark Read</button>}
                  <button className="btn-sm btn-danger-sm" onClick={() => deleteNotification(n.id)}><Trash2 size={14}/></button>
                </div>
              </div>
            ))}
            {notifications.length === 0 && <p style={{ color: '#6b7280' }}>No notifications.</p>}
          </div>
        </div>
      )}

      {selectedService && (
        <div className="modal-overlay" onClick={() => setSelectedService(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-title">
              <span>{selectedService.name}</span>
              <button onClick={() => setSelectedService(null)} style={{ border: 0, background: 'none', cursor: 'pointer' }}><X size={20}/></button>
            </div>
            <img src={selectedService.img} alt="" style={{ width: '100%', height: 200, objectFit: 'cover', borderRadius: 4, margin: '10px 0' }}/>
            <p className="modal-desc">{selectedService.desc}</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontSize: 12, borderTop: '1px solid #e5e7eb', paddingTop: 12 }}>
              <div><b>Category:</b> {selectedService.category}</div>
              <div><b>Duration:</b> {selectedService.time}</div>
              <div><b>Price:</b> ₹{selectedService.price}</div>
              <div><b>Rating:</b> ⭐ {selectedService.rating || 4.9}</div>
            </div>
            <div className="modal-actions">
              <Link to="/book" className="btn-sm btn-gold" onClick={() => setSelectedService(null)}>Book Now <ArrowRight size={14}/></Link>
            </div>
          </div>
        </div>
      )}
    </AppFrame>
  );
}

// --- ADMIN DASHBOARD COMPONENTS ---
function AdminDashboard() {
  const [activeTab, setActiveTab] = useState(() => window.location.hash.replace('#', '') || 'overview');
  const { 
    services, addService, updateService, deleteService, toggleServiceActive,
    categories, addCategory, updateCategory, deleteCategory, toggleCategoryActive,
    bookings, updateBookingStatus,
    customers, toggleCustomerStatus,
    memberships, addMembership, updateMembership, deleteMembership, toggleMembershipActive,
    discounts, addDiscount, updateDiscount, deleteDiscount, toggleDiscountActive,
    inventory, addInventoryItem, updateInventoryStock, deleteInventoryItem,
    session
  } = useStoreState();

  const [serviceModal, setServiceModal] = useState({ open: false, mode: 'add', data: null });
  const [categoryModal, setCategoryModal] = useState({ open: false, mode: 'add', data: null });
  const [discountModal, setDiscountModal] = useState({ open: false, mode: 'add', data: null });
  const [membershipModal, setMembershipModal] = useState({ open: false, mode: 'add', data: null });
  const [inventoryModal, setInventoryModal] = useState({ open: false });
  const [reportType, setReportType] = useState('bookings');
  const [deleteConfirm, setDeleteConfirm] = useState({ open: false, type: '', id: null, title: '' });
  const [bookingQuery, setBookingQuery] = useState('');
  const [bookingStatus, setBookingStatus] = useState('all');

  const downloadReport = () => {
    const rows = reportType === 'bookings'
      ? [['Booking ID', 'Customer', 'Service', 'Date', 'Amount', 'Status'], ...bookings.map(b => [b.id, b.customerName, b.serviceName, b.date, b.price, b.status])]
      : reportType === 'services'
        ? [['Service', 'Category', 'Price', 'Rating', 'Status'], ...services.map(s => [s.name, s.category, s.price, s.rating || '', s.active ? 'Active' : 'Disabled'])]
        : [['Customer', 'Email', 'Phone', 'Joined', 'Status'], ...customers.map(c => [c.name, c.email, c.phone, c.joined, c.status])];
    const csv = rows.map(row => row.map(value => `"${String(value).replaceAll('"', '""')}"`).join(',')).join('\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const link = document.createElement('a'); link.href = url; link.download = `menspot-${reportType}-report.csv`; link.click(); URL.revokeObjectURL(url);
  };

  useEffect(() => {
    const handleHash = () => {
      const h = window.location.hash.replace('#', '');
      if (h) setActiveTab(h);
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const totalRevenue = bookings.reduce((acc, b) => b.status === 'Completed' || b.status === 'Accepted' ? acc + (b.price || 500) : acc, 48650);

  const confirmDelete = () => {
    if (deleteConfirm.type === 'service') deleteService(deleteConfirm.id);
    if (deleteConfirm.type === 'category') deleteCategory(deleteConfirm.id);
    if (deleteConfirm.type === 'membership') deleteMembership(deleteConfirm.id);
    if (deleteConfirm.type === 'discount') deleteDiscount(deleteConfirm.id);
    if (deleteConfirm.type === 'inventory') deleteInventoryItem(deleteConfirm.id);
    setDeleteConfirm({ open: false, type: '', id: null, title: '' });
  };

  return (
    <AppFrame role="admin" activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'overview' && (
        <>
          <section className="admin-heading">
            <div>
              <p className="kicker">SALON CONTROL CENTER</p>
              <h1>Hello, {session?.name || 'MenSpot Salon'}.</h1>
              <p>Here’s what is happening across your salon today.</p>
            </div>
            <div>
              <a href="#reports" onClick={() => setActiveTab('reports')} className="button outline">Export report</a>
              <Link to="/book" className="button gold">New booking <ArrowRight size={16}/></Link>
            </div>
          </section>

          <div className="admin-stats admin-stats-three">
            <article>
              <p>Today’s revenue</p>
              <h2>₹{totalRevenue.toLocaleString()}</h2>
              <span>+12.4% vs last week</span>
            </article>
            <article>
              <p>Total Bookings</p>
              <h2>{bookings.length}</h2>
              <span>{bookings.filter(b => b.status === 'Pending').length} arriving soon</span>
            </article>
            <article>
              <p>Available chairs</p>
              <h2>4 / 9</h2>
              <span>Live availability</span>
            </article>
          </div>

          <div className="admin-panels admin-panels-single" style={{ marginTop: 24 }}>
            <article className="arrival-panel">
              <div className="portal-section-title">
                <div><h2>Next arrivals</h2><p>Today’s schedule</p></div>
                <a href="#bookings" onClick={() => setActiveTab('bookings')}>See all</a>
              </div>
              {bookings.slice(0, 4).map(b => (
                <div className="arrival" key={b.id}>
                  <span>{b.time}</span>
                  <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=80&q=80" alt=""/>
                  <p><b>{b.customerName}</b><small>{b.serviceName}</small></p>
                  <span className={`badge badge-${b.status.toLowerCase()}`}>{b.status}</span>
                </div>
              ))}
            </article>
          </div>
        </>
      )}

      {activeTab === 'manage-services' && (
        <div style={{ background: '#fff', padding: 24, border: '1px solid #e5e7eb', borderRadius: 6 }}>
          <div className="portal-section-title" style={{ margin: '0 0 20px' }}>
            <div><h2>Manage Salon Services & Categories</h2><p>Add, edit, enable, disable services and manage service categories.</p></div>
            <div className="action-btns">
              <button className="btn-sm btn-outline" onClick={() => setCategoryModal({ open: true, mode: 'manage' })}><Tag size={14}/> Manage Categories</button>
              <button className="btn-sm btn-gold" onClick={() => setServiceModal({ open: true, mode: 'add', data: { name: '', category: categories[0]?.name || 'Haircraft', desc: '', time: '45 min', price: 750, discount: 0, img: 'https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?auto=format&fit=crop&w=900&q=85' } })}>
                <Plus size={16}/> Add Service
              </button>
            </div>
          </div>

          <div className="table-container">
            <table className="admin-data-table">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Category</th>
                  <th>Duration</th>
                  <th>Price</th>
                  <th>Discount</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {services.map(s => (
                  <tr key={s.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <img src={s.img} alt="" style={{ width: 36, height: 36, borderRadius: 4, objectFit: 'cover' }}/>
                        <b>{s.name}</b>
                      </div>
                    </td>
                    <td>{s.category}</td>
                    <td>{s.time}</td>
                    <td>₹{s.price}</td>
                    <td>{s.discount}%</td>
                    <td>
                      <button className={`badge ${s.active ? 'badge-active' : 'badge-disabled'}`} style={{ border: 0, cursor: 'pointer' }} onClick={() => toggleServiceActive(s.id)}>
                        {s.active ? 'Active' : 'Disabled'}
                      </button>
                    </td>
                    <td>
                      <div className="action-btns">
                        <button className="btn-sm btn-outline" onClick={() => setServiceModal({ open: true, mode: 'edit', data: s })}><Edit size={14}/></button>
                        <button className="btn-sm btn-danger-sm" onClick={() => setDeleteConfirm({ open: true, type: 'service', id: s.id, title: s.name })}><Trash2 size={14}/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'bookings' && (
        <div style={{ background: '#fff', padding: 24, border: '1px solid #e5e7eb', borderRadius: 6 }}>
          <div className="portal-section-title" style={{ margin: '0 0 20px' }}>
            <div><h2>All Salon Bookings</h2><p>Review, accept, reject, or complete customer appointments.</p></div>
          </div>
          <div className="portal-filter-bar">
            <input value={bookingQuery} onChange={e => setBookingQuery(e.target.value)} placeholder="Search customer, service or booking ID" aria-label="Search bookings" style={{ minWidth: 240, padding: 9, border: '1px solid #d1d5db' }}/>
            <select value={bookingStatus} onChange={e => setBookingStatus(e.target.value)} aria-label="Filter bookings by status" style={{ padding: 9, border: '1px solid #d1d5db' }}><option value="all">All statuses</option>{['Pending', 'Accepted', 'Rejected', 'Cancelled', 'Completed'].map(status => <option key={status}>{status}</option>)}</select>
          </div>
          <div className="table-container">
            <table className="admin-data-table">
              <thead>
                <tr>
                  <th>Booking ID</th>
                  <th>Customer</th>
                  <th>Contact</th>
                  <th>Service</th>
                  <th>Date & Time</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {bookings.filter(b => (bookingStatus === 'all' || b.status === bookingStatus) && `${b.id} ${b.customerName} ${b.serviceName}`.toLowerCase().includes(bookingQuery.toLowerCase())).map(b => (
                  <tr key={b.id}>
                    <td><b>{b.id}</b></td>
                    <td>{b.customerName}</td>
                    <td>{b.customerEmail}<br/><small style={{ color: '#6b7280' }}>{b.customerPhone}</small></td>
                    <td>{b.serviceName}</td>
                    <td>{b.date} at {b.time}</td>
                    <td><span className={`badge badge-${b.status.toLowerCase()}`}>{b.status}</span></td>
                    <td>
                      <div className="action-btns">
                        {b.status === 'Pending' && (
                          <>
                            <button className="btn-sm btn-gold" onClick={() => updateBookingStatus(b.id, 'Accepted')}>Accept</button>
                            <button className="btn-sm btn-danger-sm" onClick={() => updateBookingStatus(b.id, 'Cancelled')}>Reject</button>
                          </>
                        )}
                        {b.status === 'Accepted' && (
                          <button className="btn-sm btn-primary" onClick={() => updateBookingStatus(b.id, 'Completed')}>Mark Done</button>
                        )}
                        {b.status === 'Completed' && <span style={{ fontSize: 11, color: '#16a34a' }}>Done</span>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'customers' && (
        <div style={{ background: '#fff', padding: 24, border: '1px solid #e5e7eb', borderRadius: 6 }}>
          <div className="portal-section-title" style={{ margin: '0 0 20px' }}>
            <div><h2>Registered Customers</h2><p>Manage salon clients, contact information & access status.</p></div>
          </div>
          <div className="table-container">
            <table className="admin-data-table">
              <thead>
                <tr>
                  <th>Customer Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Joined Date</th>
                  <th>Bookings</th>
                  <th>Status</th>
                  <th>Toggle</th>
                </tr>
              </thead>
              <tbody>
                {customers.map(c => (
                  <tr key={c.id}>
                    <td><b>{c.name}</b></td>
                    <td>{c.email}</td>
                    <td>{c.phone}</td>
                    <td>{c.joined}</td>
                    <td>{c.totalBookings}</td>
                    <td><span className={`badge ${c.status === 'Active' ? 'badge-active' : 'badge-disabled'}`}>{c.status}</span></td>
                    <td>
                      <button className="btn-sm btn-outline" onClick={() => toggleCustomerStatus(c.id)}>
                        {c.status === 'Active' ? 'Disable' : 'Enable'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'membership-plans' && (
        <div style={{ background: '#fff', padding: 24, border: '1px solid #e5e7eb', borderRadius: 6 }}>
          <div className="portal-section-title" style={{ margin: '0 0 20px' }}>
            <div><h2>Membership Tiers</h2><p>Configure subscription plans, discounts & benefits.</p></div>
            <button className="btn-sm btn-gold" onClick={() => setMembershipModal({ open: true, mode: 'add', data: { name: '', price: 1500, discountPercent: 15, savings: '15% service savings', popular: false, desc: '', featuresStr: 'Rewards with visit, Priority weekend slots' } })}><Plus size={16}/> Add Plan</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
            {memberships.map(m => (
              <div key={m.id} className="plan" style={{ borderRadius: 6 }}>
                <h3>{m.name}</h3>
                <h2>₹{m.price}<small>/ month</small></h2>
                <p>{m.savings || `${m.discountPercent}% Savings`}</p>
                <div style={{ marginTop: 15, display: 'flex', gap: 10 }}>
                  <button className="btn-sm btn-outline" onClick={() => setMembershipModal({ open: true, mode: 'edit', data: { ...m, featuresStr: (m.features || []).join(', ') } })}><Edit size={14}/> Edit</button>
                  <button className="btn-sm btn-outline" onClick={() => toggleMembershipActive(m.id)}>{m.active !== false ? 'Disable' : 'Enable'}</button>
                  <button className="btn-sm btn-danger-sm" onClick={() => setDeleteConfirm({ open: true, type: 'membership', id: m.id, title: m.name })}><Trash2 size={14}/></button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'discounts' && (
        <div style={{ background: '#fff', padding: 24, border: '1px solid #e5e7eb', borderRadius: 6 }}>
          <div className="portal-section-title" style={{ margin: '0 0 20px' }}>
            <div><h2>Discounts & Promotional Codes</h2><p>Create & manage special salon offers.</p></div>
            <button className="btn-sm btn-gold" onClick={() => setDiscountModal({ open: true, mode: 'add', data: { code: '', discountPercent: 10, validUntil: '2026-12-31', desc: '', active: true } })}><Plus size={16}/> Add Discount</button>
          </div>
          <div className="table-container">
            <table className="admin-data-table">
              <thead>
                <tr>
                  <th>Promo Code</th>
                  <th>Discount %</th>
                  <th>Valid Until</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {discounts.map(d => (
                  <tr key={d.id}>
                    <td><b>{d.code}</b></td>
                    <td>{d.discountPercent}%</td>
                    <td>{d.validUntil}</td>
                    <td>{d.desc}</td>
                    <td>
                      <button className={`badge ${d.active ? 'badge-active' : 'badge-disabled'}`} style={{ border: 0, cursor: 'pointer' }} onClick={() => toggleDiscountActive(d.id)}>
                        {d.active ? 'Active' : 'Inactive'}
                      </button>
                    </td>
                    <td>
                      <button className="btn-sm btn-outline" onClick={() => setDiscountModal({ open: true, mode: 'edit', data: { ...d } })} aria-label={`Edit ${d.code}`}><Edit size={14}/></button>
                      <button className="btn-sm btn-danger-sm" onClick={() => setDeleteConfirm({ open: true, type: 'discount', id: d.id, title: d.code })}><Trash2 size={14}/></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="printable-area" style={{ background: '#fff', padding: 24, border: '1px solid #e5e7eb', borderRadius: 6 }}>
          <div className="portal-section-title no-print" style={{ margin: '0 0 20px' }}>
            <div><h2>Salon Business Reports</h2><p>Generate, review and export salon financial & service analytics.</p></div>
            <div className="action-btns">
              <button className="btn-sm btn-outline" onClick={() => window.print()}><Printer size={14}/> Print</button>
              <button className="btn-sm btn-gold" onClick={downloadReport}><Download size={14}/> Export CSV</button>
            </div>
          </div>

          <div className="tab-pills no-print" style={{ marginBottom: 20 }}>
            {['bookings', 'services', 'customers'].map(t => (
              <button key={t} className={`tab-pill ${reportType === t ? 'active' : ''}`} onClick={() => setReportType(t)}>
                {t.toUpperCase()} REPORT
              </button>
            ))}
          </div>

          <h3>MenSpot Salon — Official {reportType.toUpperCase()} Audit Report</h3>
          <p style={{ fontSize: 12, color: '#6b7280', margin: '4px 0 16px' }}>Generated on {new Date().toLocaleDateString()}</p>

          <div className="table-container">
            <table className="admin-data-table">
              {reportType === 'bookings' && (
                <>
                  <thead>
                    <tr><th>ID</th><th>Customer</th><th>Service</th><th>Date</th><th>Amount</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {bookings.map(b => (
                      <tr key={b.id}>
                        <td>{b.id}</td><td>{b.customerName}</td><td>{b.serviceName}</td><td>{b.date}</td><td>₹{b.price}</td><td>{b.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </>
              )}
              {reportType === 'services' && (
                <>
                  <thead>
                    <tr><th>Service</th><th>Category</th><th>Price</th><th>Rating</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {services.map(s => (
                      <tr key={s.id}>
                        <td>{s.name}</td><td>{s.category}</td><td>₹{s.price}</td><td>⭐ {s.rating}</td><td>{s.active ? 'Active' : 'Disabled'}</td>
                      </tr>
                    ))}
                  </tbody>
                </>
              )}
              {reportType === 'customers' && (
                <>
                  <thead>
                    <tr><th>Customer</th><th>Email</th><th>Phone</th><th>Joined</th><th>Status</th></tr>
                  </thead>
                  <tbody>
                    {customers.map(c => (
                      <tr key={c.id}>
                        <td>{c.name}</td><td>{c.email}</td><td>{c.phone}</td><td>{c.joined}</td><td>{c.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </>
              )}
            </table>
          </div>
        </div>
      )}

      {activeTab === 'inventory' && (
        <div style={{ background: '#fff', padding: 24, border: '1px solid #e5e7eb', borderRadius: 6 }}>
          <div className="portal-section-title" style={{ margin: '0 0 20px' }}>
            <div><h2>Product Inventory</h2><p>Track salon supplies, stock counts & low-stock warnings.</p></div>
            <button className="btn-sm btn-gold" onClick={() => setInventoryModal({ open: true })}><Plus size={16}/> Add Product</button>
          </div>
          <div className="table-container">
            <table className="admin-data-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Current Stock</th>
                  <th>Status</th>
                  <th>Stock Actions</th>
                </tr>
              </thead>
              <tbody>
                {inventory.map(inv => (
                  <tr key={inv.id}>
                    <td><b>{inv.name}</b></td>
                    <td>{inv.category}</td>
                    <td>₹{inv.price}</td>
                    <td><b>{inv.stock}</b> units</td>
                    <td>
                      <span className={`badge ${inv.stock <= inv.minStock ? 'badge-lowstock' : 'badge-active'}`}>
                        {inv.status}
                      </span>
                    </td>
                    <td>
                      <div className="action-btns">
                        <button className="btn-sm btn-outline" onClick={() => updateInventoryStock(inv.id, 5)}>+5</button>
                        <button className="btn-sm btn-outline" onClick={() => updateInventoryStock(inv.id, -1)}>-1</button>
                        <button className="btn-sm btn-danger-sm" onClick={() => setDeleteConfirm({ open: true, type: 'inventory', id: inv.id, title: inv.name })}><Trash2 size={14}/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {(activeTab === 'settings' || activeTab === 'profile') && <SettingsView role="admin" />}

      {/* SERVICE EDIT/ADD MODAL */}
      {serviceModal.open && (
        <div className="modal-overlay" onClick={() => setServiceModal({ open: false })}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-title">
              <span>{serviceModal.mode === 'add' ? 'Add New Service' : 'Edit Service'}</span>
              <button onClick={() => setServiceModal({ open: false })} style={{ border: 0, background: 'none', cursor: 'pointer' }}><X size={18}/></button>
            </div>
            <form onSubmit={e => {
              e.preventDefault();
              if (serviceModal.mode === 'add') {
                addService(serviceModal.data);
              } else {
                updateService(serviceModal.data.id, serviceModal.data);
              }
              setServiceModal({ open: false });
            }} style={{ display: 'grid', gap: 12, marginTop: 12 }}>
              <label style={{ fontSize: 12, fontWeight: 700 }}>Service Name
                <input required value={serviceModal.data.name} onChange={e => setServiceModal({ ...serviceModal, data: { ...serviceModal.data, name: e.target.value } })} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
              </label>
              <label style={{ fontSize: 12, fontWeight: 700 }}>Category
                <select value={serviceModal.data.category} onChange={e => setServiceModal({ ...serviceModal, data: { ...serviceModal.data, category: e.target.value } })} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}>
                  {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
                </select>
              </label>
              <label style={{ fontSize: 12, fontWeight: 700 }}>Description
                <textarea required value={serviceModal.data.desc} onChange={e => setServiceModal({ ...serviceModal, data: { ...serviceModal.data, desc: e.target.value } })} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }} rows={2}/>
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
                <label style={{ fontSize: 12, fontWeight: 700 }}>Duration
                  <input required value={serviceModal.data.time} onChange={e => setServiceModal({ ...serviceModal, data: { ...serviceModal.data, time: e.target.value } })} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
                </label>
                <label style={{ fontSize: 12, fontWeight: 700 }}>Price (₹)
                  <input required type="number" value={serviceModal.data.price} onChange={e => setServiceModal({ ...serviceModal, data: { ...serviceModal.data, price: Number(e.target.value) } })} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
                </label>
                <label style={{ fontSize: 12, fontWeight: 700 }}>Discount (%)
                  <input type="number" value={serviceModal.data.discount} onChange={e => setServiceModal({ ...serviceModal, data: { ...serviceModal.data, discount: Number(e.target.value) } })} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
                </label>
              </div>
              <label style={{ fontSize: 12, fontWeight: 700 }}>Image URL
                <input required value={serviceModal.data.img} onChange={e => setServiceModal({ ...serviceModal, data: { ...serviceModal.data, img: e.target.value } })} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
              </label>
              <div className="modal-actions">
                <button type="button" className="btn-ghost" onClick={() => setServiceModal({ open: false })}>Cancel</button>
                <button type="submit" className="btn-gold">Save Service</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CATEGORY MANAGEMENT MODAL */}
      {categoryModal.open && (
        <div className="modal-overlay" onClick={() => setCategoryModal({ open: false })}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-title">
              <span>Manage Service Categories</span>
              <button onClick={() => setCategoryModal({ open: false })} style={{ border: 0, background: 'none', cursor: 'pointer' }}><X size={18}/></button>
            </div>
            
            <form onSubmit={e => {
              e.preventDefault();
              const form = new FormData(e.currentTarget);
              addCategory({ name: form.get('catName'), desc: form.get('catDesc') });
              e.currentTarget.reset();
            }} style={{ display: 'flex', gap: 8, margin: '12px 0' }}>
              <input required name="catName" placeholder="New Category Name" style={{ flex: 1, padding: 8, border: '1px solid #d1d5db' }}/>
              <input name="catDesc" placeholder="Description" style={{ flex: 1, padding: 8, border: '1px solid #d1d5db' }}/>
              <button type="submit" className="btn-sm btn-gold"><Plus size={14}/> Add</button>
            </form>

            {categoryModal.mode === 'edit' && (
              <form onSubmit={e => {
                e.preventDefault();
                updateCategory(categoryModal.data.id, categoryModal.data);
                setCategoryModal({ open: true, mode: 'manage', data: null });
              }} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 8, margin: '12px 0' }}>
                <input required value={categoryModal.data.name} onChange={e => setCategoryModal({ ...categoryModal, data: { ...categoryModal.data, name: e.target.value } })} aria-label="Category name" style={{ padding: 8, border: '1px solid #d1d5db' }}/>
                <input value={categoryModal.data.desc || ''} onChange={e => setCategoryModal({ ...categoryModal, data: { ...categoryModal.data, desc: e.target.value } })} aria-label="Category description" style={{ padding: 8, border: '1px solid #d1d5db' }}/>
                <button type="submit" className="btn-sm btn-gold"><Save size={14}/> Save</button>
              </form>
            )}

            <div style={{ maxHeight: 260, overflowY: 'auto', borderTop: '1px solid #e5e7eb', paddingTop: 10 }}>
              {categories.map(c => (
                <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #f3f4f6' }}>
                  <div>
                    <b>{c.name}</b>
                    <small style={{ color: '#6b7280', display: 'block', fontSize: 10 }}>{c.desc}</small>
                  </div>
                  <div className="action-btns">
                    <button className="btn-sm btn-outline" onClick={() => setCategoryModal({ open: true, mode: 'edit', data: { ...c } })} aria-label={`Edit ${c.name}`}><Edit size={12}/></button>
                    <button className={`badge ${c.active ? 'badge-active' : 'badge-disabled'}`} style={{ border: 0, cursor: 'pointer' }} onClick={() => toggleCategoryActive(c.id)}>
                      {c.active ? 'Active' : 'Disabled'}
                    </button>
                    <button className="btn-sm btn-danger-sm" onClick={() => setDeleteConfirm({ open: true, type: 'category', id: c.id, title: c.name })}><Trash2 size={12}/></button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* MEMBERSHIP MODAL */}
      {membershipModal.open && (
        <div className="modal-overlay" onClick={() => setMembershipModal({ open: false })}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-title">
              <span>{membershipModal.mode === 'add' ? 'Add Membership Plan' : 'Edit Membership Plan'}</span>
              <button onClick={() => setMembershipModal({ open: false })} style={{ border: 0, background: 'none', cursor: 'pointer' }}><X size={18}/></button>
            </div>
            <form onSubmit={e => {
              e.preventDefault();
              const feats = (membershipModal.data.featuresStr || '').split(',').map(f => f.trim()).filter(Boolean);
              const payload = {
                ...membershipModal.data,
                features: feats.length > 0 ? feats : ['Rewards with every visit']
              };
              if (membershipModal.mode === 'add') {
                addMembership(payload);
              } else {
                updateMembership(payload.id, payload);
              }
              setMembershipModal({ open: false });
            }} style={{ display: 'grid', gap: 12, marginTop: 12 }}>
              <label style={{ fontSize: 12, fontWeight: 700 }}>Plan Name
                <input required value={membershipModal.data.name} onChange={e => setMembershipModal({...membershipModal, data: {...membershipModal.data, name: e.target.value.toUpperCase()}})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }} placeholder="SILVER / GOLD / PLATINUM"/>
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <label style={{ fontSize: 12, fontWeight: 700 }}>Monthly Price (₹)
                  <input required type="number" value={membershipModal.data.price} onChange={e => setMembershipModal({...membershipModal, data: {...membershipModal.data, price: Number(e.target.value)}})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
                </label>
                <label style={{ fontSize: 12, fontWeight: 700 }}>Discount (%)
                  <input required type="number" value={membershipModal.data.discountPercent} onChange={e => setMembershipModal({...membershipModal, data: {...membershipModal.data, discountPercent: Number(e.target.value)}})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
                </label>
              </div>
              <label style={{ fontSize: 12, fontWeight: 700 }}>Savings / Short Tagline
                <input required value={membershipModal.data.savings} onChange={e => setMembershipModal({...membershipModal, data: {...membershipModal.data, savings: e.target.value}})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }} placeholder="15% savings + priority booking"/>
              </label>
              <label style={{ fontSize: 12, fontWeight: 700 }}>Benefits (comma separated)
                <textarea required value={membershipModal.data.featuresStr} onChange={e => setMembershipModal({...membershipModal, data: {...membershipModal.data, featuresStr: e.target.value}})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }} rows={3}/>
              </label>
              <label style={{ fontSize: 12, fontWeight: 700 }}>Status
                <select value={membershipModal.data.active !== false ? 'active' : 'disabled'} onChange={e => setMembershipModal({...membershipModal, data: {...membershipModal.data, active: e.target.value === 'active'}})} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}>
                  <option value="active">Active</option><option value="disabled">Disabled</option>
                </select>
              </label>
              <div className="modal-actions">
                <button type="button" className="btn-ghost" onClick={() => setMembershipModal({ open: false })}>Cancel</button>
                <button type="submit" className="btn-gold">Save Plan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* DISCOUNT MODAL */}
      {discountModal.open && (
        <div className="modal-overlay" onClick={() => setDiscountModal({ open: false })}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-title">
              <span>{discountModal.mode === 'edit' ? 'Edit Discount Code' : 'Add Discount Code'}</span>
              <button onClick={() => setDiscountModal({ open: false })} style={{ border: 0, background: 'none', cursor: 'pointer' }}><X size={18}/></button>
            </div>
            <form onSubmit={e => {
              e.preventDefault();
              if (discountModal.mode === 'edit') updateDiscount(discountModal.data.id, discountModal.data);
              else addDiscount(discountModal.data);
              setDiscountModal({ open: false });
            }} style={{ display: 'grid', gap: 12, marginTop: 12 }}>
              <label style={{ fontSize: 12, fontWeight: 700 }}>Promo Code
                <input required value={discountModal.data.code} onChange={e => setDiscountModal({ ...discountModal, data: { ...discountModal.data, code: e.target.value.toUpperCase() } })} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }} placeholder="SUMMER25"/>
              </label>
              <label style={{ fontSize: 12, fontWeight: 700 }}>Discount Percentage (%)
                <input required type="number" value={discountModal.data.discountPercent} onChange={e => setDiscountModal({ ...discountModal, data: { ...discountModal.data, discountPercent: Number(e.target.value) } })} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
              </label>
              <label style={{ fontSize: 12, fontWeight: 700 }}>Valid Until Date
                <input required type="date" value={discountModal.data.validUntil} onChange={e => setDiscountModal({ ...discountModal, data: { ...discountModal.data, validUntil: e.target.value } })} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
              </label>
              <label style={{ fontSize: 12, fontWeight: 700 }}>Description
                <input required value={discountModal.data.desc} onChange={e => setDiscountModal({ ...discountModal, data: { ...discountModal.data, desc: e.target.value } })} style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }} placeholder="15% Off all styling"/>
              </label>
              <label className="check" style={{ fontSize: 12, fontWeight: 700 }}><input type="checkbox" checked={discountModal.data.active !== false} onChange={e => setDiscountModal({ ...discountModal, data: { ...discountModal.data, active: e.target.checked } })}/> Active offer</label>
              <div className="modal-actions">
                <button type="button" className="btn-ghost" onClick={() => setDiscountModal({ open: false })}>Cancel</button>
                <button type="submit" className="btn-gold">Save Discount</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* INVENTORY MODAL */}
      {inventoryModal.open && (
        <div className="modal-overlay" onClick={() => setInventoryModal({ open: false })}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <div className="modal-title">
              <span>Add Inventory Product</span>
              <button onClick={() => setInventoryModal({ open: false })} style={{ border: 0, background: 'none', cursor: 'pointer' }}><X size={18}/></button>
            </div>
            <form onSubmit={e => {
              e.preventDefault();
              const form = new FormData(e.currentTarget);
              addInventoryItem({
                name: form.get('name'),
                category: form.get('category'),
                price: Number(form.get('price')),
                stock: Number(form.get('stock')),
                minStock: Number(form.get('minStock'))
              });
              setInventoryModal({ open: false });
            }} style={{ display: 'grid', gap: 12, marginTop: 12 }}>
              <label style={{ fontSize: 12, fontWeight: 700 }}>Product Name
                <input required name="name" style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }} placeholder="Hair Styling Gel 150ml"/>
              </label>
              <label style={{ fontSize: 12, fontWeight: 700 }}>Category
                <input required name="category" style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }} placeholder="Hair Care"/>
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
                <label style={{ fontSize: 12, fontWeight: 700 }}>Price (₹)
                  <input required name="price" type="number" defaultValue="500" style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
                </label>
                <label style={{ fontSize: 12, fontWeight: 700 }}>Stock Qty
                  <input required name="stock" type="number" defaultValue="20" style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
                </label>
                <label style={{ fontSize: 12, fontWeight: 700 }}>Alert Limit
                  <input required name="minStock" type="number" defaultValue="5" style={{ width: '100%', padding: 8, marginTop: 4, border: '1px solid #d1d5db' }}/>
                </label>
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-ghost" onClick={() => setInventoryModal({ open: false })}>Cancel</button>
                <button type="submit" className="btn-gold">Add Product</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* CONFIRM DELETION MODAL */}
      {deleteConfirm.open && (
        <div className="modal-overlay" onClick={() => setDeleteConfirm({ open: false, type: '', id: null, title: '' })}>
          <div className="modal-card" style={{ maxWidth: 400 }} onClick={e => e.stopPropagation()}>
            <div className="modal-title" style={{ color: '#dc2626' }}>
              <span>Confirm Deletion</span>
              <button onClick={() => setDeleteConfirm({ open: false, type: '', id: null, title: '' })} style={{ border: 0, background: 'none', cursor: 'pointer' }}><X size={18}/></button>
            </div>
            <p className="modal-desc" style={{ marginTop: 10 }}>Are you sure you want to delete "{deleteConfirm.title}"?</p>
            <div className="modal-actions">
              <button className="btn-ghost" onClick={() => setDeleteConfirm({ open: false, type: '', id: null, title: '' })}>NO</button>
              <button className="btn-danger" onClick={confirmDelete}>YES</button>
            </div>
          </div>
        </div>
      )}
    </AppFrame>
  );
}

// --- MAIN ROUTER ---
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/services" element={<PublicServices/>}/>
        <Route path="/stylists" element={<PublicServices/>}/>
        <Route path="/membership" element={<MembershipPage/>}/>
        <Route path="/about" element={<MembershipPage/>}/>
        <Route path="/book" element={<BookingPage/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/customer-dashboard" element={
          <Protected role="customer">
            <CustomerDashboard/>
          </Protected>
        }/>
        <Route path="/admin-dashboard" element={
          <Protected role="admin">
            <AdminDashboard/>
          </Protected>
        }/>
        <Route path="/dashboard" element={
          <Protected role="admin">
            <AdminDashboard/>
          </Protected>
        }/>
        <Route path="*" element={<Home/>}/>
      </Routes>
    </BrowserRouter>
  );
}

const appRoot = window.__menspotRoot || createRoot(document.getElementById('root'));
window.__menspotRoot = appRoot;
appRoot.render(<App/>);
