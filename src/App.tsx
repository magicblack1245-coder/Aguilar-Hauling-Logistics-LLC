import { FormEvent, ReactNode, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight, ArrowUpRight, Check, ChevronDown, ChevronLeft, ChevronRight,
  CircleCheck, Facebook, Instagram, Linkedin,
  MapPin, Menu, Phone, ShieldCheck, Truck, X, Youtube, Zap
} from 'lucide-react';

const phone = '(845) 937-8322';
const phoneHref = 'tel:+18459378322';
const logo = '/aguilar-logo.svg';

const images = {
  hero: 'https://images.pexels.com/photos/13734379/pexels-photo-13734379.jpeg?auto=compress&cs=tinysrgb&h=1200&w=1800',
  port: 'https://images.pexels.com/photos/27732803/pexels-photo-27732803.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1600',
  cranes: 'https://images.pexels.com/photos/38305357/pexels-photo-38305357.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1600',
  containers: 'https://images.pexels.com/photos/13766346/pexels-photo-13766346.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1600',
  boxes: 'https://images.pexels.com/photos/7464708/pexels-photo-7464708.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1600',
  worker: 'https://images.pexels.com/photos/6169183/pexels-photo-6169183.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1600',
  warehouse: 'https://images.pexels.com/photos/30444797/pexels-photo-30444797.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1600',
  streetTruck: 'https://images.pexels.com/photos/34732466/pexels-photo-34732466.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1600',
  roadTruck: 'https://images.pexels.com/photos/40005424/pexels-photo-40005424.jpeg?auto=compress&cs=tinysrgb&h=1000&w=1600',
};

type Route = 'home' | 'about' | 'services' | 'projects' | 'areas' | 'contact' | 'privacy';
type IconType = typeof Truck;

const navItems: { label: string; route: Route }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About us', route: 'about' },
  { label: 'Services', route: 'services' },
  { label: 'Projects', route: 'projects' },
  { label: 'Service areas', route: 'areas' },
  { label: 'Contact', route: 'contact' },
];

const services: { title: string; summary: string; detail: string; image: string; icon: IconType; items: string[] }[] = [
  { title: 'Junk removal', summary: 'Clear the clutter and make room for what matters.', detail: 'From one unwanted item to a full space refresh, we help move household and general junk out of the way so your property can work better for you.', image: images.boxes, icon: Zap, items: ['Household junk removal', 'Unwanted item removal', 'General clutter removal', 'Residential and commercial inquiries'] },
  { title: 'Hauling', summary: 'Straightforward hauling support for your next project.', detail: 'Need materials or unwanted items transported away? Tell us what you are working with and we can discuss a practical hauling solution.', image: images.roadTruck, icon: Truck, items: ['General hauling', 'Item transportation', 'Cleanup-related hauling', 'Hauling project inquiries'] },
  { title: 'Trash removal', summary: 'Get unwanted trash and debris moving out.', detail: 'We help customers discuss general trash and unwanted material removal for residential or commercial cleanup needs.', image: images.worker, icon: CircleCheck, items: ['General trash removal', 'Cleanup-related waste removal', 'Unwanted material removal', 'Residential and commercial inquiries'] },
  { title: 'Appliance removal', summary: 'Make space by moving unwanted appliances out.', detail: 'Large household appliances are difficult to move alone. Connect with our team to discuss safe, organized removal and hauling.', image: images.warehouse, icon: ShieldCheck, items: ['Refrigerator removal', 'Washer and dryer removal', 'Household appliance removal', 'Unwanted appliance hauling'] },
  { title: 'Garage cleanouts', summary: 'Reclaim the space that has been waiting for you.', detail: 'Clear accumulated belongings, old boxes, and unwanted items from the garage so you can use the space again.', image: images.containers, icon: ArrowRight, items: ['Garage decluttering', 'Unwanted item removal', 'General garage cleanouts', 'Hauling away removed items'] },
  { title: 'Trucking', summary: 'Professional transportation for hauling inquiries.', detail: 'For trucking and logistics needs, share the details of your project and we will help you understand the next step.', image: images.port, icon: Truck, items: ['Trucking services', 'Transportation inquiries', 'Hauling solutions', 'Logistics project discussions'] },
];

const faqs = [
  ['What areas do you serve?', 'Aguilar Hauling & Logistics LLC serves Washington, DC. Call us to discuss your location and confirm availability before planning your project.'],
  ['What can I request help with?', 'You can contact us about junk removal, hauling, trash removal, appliance removal, garage cleanouts, trucking, or a combination of services.'],
  ['How do I get started?', 'Call (845) 937-8322 or send a request through the contact page with a few details about what needs to be moved or cleared.'],
  ['Do you offer residential and commercial service?', 'We welcome both residential and commercial inquiries. Share the project details so we can discuss the right next step.'],
];

const projectImages = [
  { category: 'Hauling', title: 'Road-ready hauling', image: images.hero, alt: 'Dump truck traveling on an open road' },
  { category: 'Trucking', title: 'Port logistics', image: images.port, alt: 'Cargo ship and shipping containers at a port' },
  { category: 'Garage cleanouts', title: 'Organized removal', image: images.boxes, alt: 'Person carrying a box during a move' },
  { category: 'Trash removal', title: 'Cleanup support', image: images.worker, alt: 'Worker moving packages outside a warehouse' },
  { category: 'Appliance removal', title: 'Space made simple', image: images.warehouse, alt: 'Organized boxes in a warehouse' },
  { category: 'Junk removal', title: 'Clear the way', image: images.containers, alt: 'Shipping containers at an industrial port' },
  { category: 'Trucking', title: 'Moving with purpose', image: images.cranes, alt: 'Cargo cranes at a shipping port' },
  { category: 'Hauling', title: 'Heavy-duty support', image: images.streetTruck, alt: 'Dump truck in an urban street' },
];

function routeFromPath(pathname: string): Route {
  const path = pathname.replace(/\/$/, '').split('/')[1] || 'home';
  return ['home', 'about', 'services', 'projects', 'areas', 'contact', 'privacy'].includes(path) ? path as Route : 'home';
}

function navigate(route: Route): void {
  const path = route === 'home' ? '/' : `/${route}`;
  window.history.pushState({}, '', path);
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function App() {
  const [route, setRoute] = useState<Route>(() => routeFromPath(window.location.pathname));
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const onPopState = () => setRoute(routeFromPath(window.location.pathname));
    const onScroll = () => setShowTop(window.scrollY > 560);
    window.addEventListener('popstate', onPopState);
    window.addEventListener('scroll', onScroll, { passive: true });
    const timer = window.setTimeout(() => setIsLoading(false), 900);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll('.reveal');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [route]);

  const changeRoute = (nextRoute: Route) => {
    setIsMenuOpen(false);
    if (nextRoute === route) return;
    setTransitioning(true);
    window.setTimeout(() => {
      navigate(nextRoute);
      setTransitioning(false);
    }, 260);
  };

  return (
    <div className="app-shell">
      {isLoading && <PageLoader />}
      <Header route={route} isOpen={isMenuOpen} onToggle={() => setIsMenuOpen((open) => !open)} onNavigate={changeRoute} />
      <main className={`page-content ${transitioning ? 'is-transitioning' : ''}`}>
        {route === 'home' && <Home onNavigate={changeRoute} />}
        {route === 'about' && <About onNavigate={changeRoute} />}
        {route === 'services' && <Services onNavigate={changeRoute} />}
        {route === 'projects' && <Projects />}
        {route === 'areas' && <Areas onNavigate={changeRoute} />}
        {route === 'contact' && <Contact />}
        {route === 'privacy' && <Privacy />}
      </main>
      <Footer onNavigate={changeRoute} />
      {showTop && <button className="back-top" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowRight size={18} /></button>}
    </div>
  );
}

function PageLoader() {
  return <div className="page-loader" role="status" aria-label="Loading Aguilar Hauling & Logistics"><div className="loader-mark"><img src={logo} alt="" /></div><div className="loader-name">AGUILAR <span>HAULING &amp; LOGISTICS</span></div><div className="loader-road"><span /></div><p>Moving what matters</p></div>;
}

function Header({ route, isOpen, onToggle, onNavigate }: { route: Route; isOpen: boolean; onToggle: () => void; onNavigate: (route: Route) => void }) {
  return <header className="site-header"><div className="header-inner"><button className="brand" aria-label="Go to home" onClick={() => onNavigate('home')}><img src={logo} alt="Aguilar Hauling & Logistics LLC" /><span><strong>AGUILAR</strong><small>HAULING &amp; LOGISTICS</small></span></button><nav className={`main-nav ${isOpen ? 'open' : ''}`} aria-label="Main navigation">{navItems.map((item) => <button key={item.route} className={route === item.route ? 'active' : ''} onClick={() => onNavigate(item.route)}>{item.label}</button>)}</nav><a className="header-call" href={phoneHref}><Phone size={15} /> <span>Call now</span></a><button className="menu-button" aria-label={isOpen ? 'Close menu' : 'Open menu'} aria-expanded={isOpen} onClick={onToggle}>{isOpen ? <X /> : <Menu />}</button></div></header>;
}

function Footer({ onNavigate }: { onNavigate: (route: Route) => void }) {
  return <footer className="site-footer"><div className="footer-top"><div className="footer-brand"><img src={logo} alt="Aguilar Hauling & Logistics LLC" /><p>Reliable hauling. Cleaner spaces. Better solutions.</p><div className="socials"><a href="https://www.facebook.com/" target="_blank" rel="noreferrer" aria-label="Facebook"><Facebook size={16} /></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={16} /></a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a><a href="https://www.youtube.com/" target="_blank" rel="noreferrer" aria-label="YouTube"><Youtube size={16} /></a></div></div><div><h3>Explore</h3>{navItems.slice(1).map((item) => <button key={item.route} onClick={() => onNavigate(item.route)}>{item.label}</button>)}<button onClick={() => onNavigate('privacy')}>Privacy policy</button></div><div><h3>Services</h3>{services.slice(0, 5).map((service) => <button key={service.title} onClick={() => onNavigate('services')}>{service.title}</button>)}</div><div className="footer-contact"><h3>Contact</h3><a href={phoneHref}><Phone size={15} /> {phone}</a><span><MapPin size={15} /> Washington, DC</span><a href="https://www.yelp.com/biz/aguilar-hauling-and-logistics-gaithersburg" target="_blank" rel="noreferrer"><ArrowUpRight size={15} /> Yelp reference</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} Aguilar Hauling &amp; Logistics LLC</span><a href="https://vizentrasolutions.com/" target="_blank" rel="noopener noreferrer">Made By Vizentra Solutions</a></div></footer>;
}

function PageIntro({ eyebrow, title, text, image }: { eyebrow: string; title: ReactNode; text: string; image?: string }) {
  return <section className="page-intro"><div className="container intro-grid"><div><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="intro-copy">{text}</p></div>{image && <div className="intro-image"><img src={image} alt="" /></div>}</div></section>;
}

function Home({ onNavigate }: { onNavigate: (route: Route) => void }) {
  return <>
    <section className="hero home-hero"><div className="hero-backdrop" style={{ backgroundImage: `url(${images.hero})` }} /><div className="hero-shade" /><div className="container hero-content"><p className="eyebrow light hero-kicker"><span /> WASHINGTON, DC &nbsp; / &nbsp; HAULING &amp; LOGISTICS</p><h1>Reliable hauling.<br /><em>Cleaner spaces.</em><br />Better solutions.</h1><p className="hero-copy">From junk removal and trash hauling to appliance removal, garage cleanouts, and trucking, we make cleanup and hauling projects easier.</p><div className="hero-contact"><div><small>LET'S GET TO WORK</small><strong>What can we help you move?</strong></div><a href={phoneHref}>Call us today <ArrowUpRight size={16} /></a></div><div className="hero-bottom"><span>YOUR SPACE. OUR PRIORITY.</span><span>SCROLL TO EXPLORE ↓</span></div></div></section>
    <section className="intro-services section"><div className="container intro-services-grid"><div className="service-index reveal">{services.slice(0, 3).map((service, index) => <button key={service.title} onClick={() => onNavigate('services')}><span>0{index + 1}</span><strong>{service.title}</strong><ArrowUpRight size={19} /></button>)}<button className="all-services-link" onClick={() => onNavigate('services')}>Explore all six services <ArrowRight size={16} /></button></div><div className="intro-services-copy reveal"><p className="eyebrow">WHAT WE DO / 01</p><h2>Making room for<br /><em>what matters.</em></h2><p>From the items you no longer need to the projects you’re ready to start, Aguilar brings practical hauling and removal solutions to your doorstep.</p><button className="button button-dark" onClick={() => onNavigate('services')}>Explore our services <ArrowUpRight size={16} /></button></div></div></section>
    <section className="progress-section section"><div className="container progress-grid"><div className="reveal"><p className="eyebrow">THE AGUILAR DIFFERENCE / 02</p><h2>Let’s make<br /><em>progress.</em></h2><p>Good work starts with a clear plan. We make it easier to move forward with thoughtful service and straightforward communication.</p><button className="button button-dark" onClick={() => onNavigate('about')}>More about us <ArrowUpRight size={16} /></button></div><div className="progress-visual reveal"><div className="progress-image"><img src={images.streetTruck} alt="Truck ready for a hauling project" /></div><div className="progress-stamp"><Truck size={25} /><span>READY TO<br />GET MOVING</span></div><div className="progress-facts"><div><strong>01</strong><span>Clear communication</span></div><div><strong>02</strong><span>Practical solutions</span></div><div><strong>03</strong><span>Service-focused</span></div><div><strong>DC</strong><span>Washington, DC</span></div></div></div></div></section>
    <div className="marquee" aria-hidden="true"><div>{Array.from({ length: 8 }, (_, i) => <span key={i}>HAULING <b>✦</b> JUNK REMOVAL <b>✦</b> LOGISTICS <b>✦</b></span>)}</div></div>
    <section className="how-home section"><div className="container"><div className="how-heading reveal"><div><p className="eyebrow">SIMPLE FROM THE START / 03</p><h2>How we <em>work.</em></h2><p>One conversation is all it takes to get your project moving in the right direction.</p></div><div className="how-image"><img src={images.roadTruck} alt="Truck on the road" /></div></div><div className="home-steps">{[['01', 'Contact us', 'Tell us what needs to be removed, cleared, or hauled.'], ['02', 'Discuss your project', 'Share details about the items, materials, or cleanup requirements.'], ['03', 'Get started', 'Connect with our team to discuss the next steps.']].map(([number, title, text]) => <article className="reveal" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
    <section className="feature-banner container reveal"><div><p className="eyebrow light">A LITTLE LESS CLUTTER. A LOT MORE POSSIBILITY.</p><h2>Ready to reclaim<br /><em>your space?</em></h2><p>Let’s talk about what you need moved, cleared, or hauled away.</p><a className="button button-cream" href={phoneHref}><Phone size={16} /> {phone}</a></div><img src={images.boxes} alt="Boxes ready to be moved" /></section>
    <div className="home-services"><ServicePreview onNavigate={onNavigate} /></div><section className="area-callout"><div className="container area-callout-inner reveal"><div><p className="eyebrow">PROUDLY SERVING / WASHINGTON, DC</p><h2>Local service.<br /><em>Ready when you are.</em></h2><p>Residential or commercial, big project or small, tell us what you need and let’s find the next step together.</p></div><button className="button button-dark" onClick={() => onNavigate('areas')}>Explore service areas <ArrowUpRight size={16} /></button></div></section><FAQ /><FinalCTA onNavigate={onNavigate} />
  </>;
}

function ServicePreview({ onNavigate }: { onNavigate: (route: Route) => void }) {
  return <section className="section"><div className="container"><div className="section-heading reveal"><div><p className="eyebrow">What we move</p><h2>Services that make <em>space.</em></h2></div><button className="text-link" onClick={() => onNavigate('services')}>View all services <ArrowUpRight size={16} /></button></div><div className="service-grid">{services.map((service, index) => <article className="service-card reveal" key={service.title} style={{ '--delay': `${index * 70}ms` } as React.CSSProperties}><div className="service-image"><img src={service.image} alt={service.title} loading="lazy" /><span className="service-number">0{index + 1}</span><span className="service-icon"><service.icon size={18} /></span></div><div className="service-card-body"><h3>{service.title}</h3><p>{service.summary}</p><button className="card-link" onClick={() => onNavigate('services')}>Learn more <ArrowUpRight size={15} /></button></div></article>)}</div></div></section>;
}


function About({ onNavigate }: { onNavigate: (route: Route) => void }) {
  return <><PageIntro eyebrow="About Aguilar" title={<>Moving what you don't need.<br /><em>Making room</em> for what matters.</>} text="Aguilar Hauling & Logistics LLC provides hauling, junk removal, trash removal, appliance removal, garage cleanouts, and trucking services in Washington, DC." image={images.worker} /><section className="section"><div className="container about-grid"><div className="about-statement"><span className="giant-mark">A</span><p>Our work starts with listening. Every project has its own details, and we help you talk through the items, space, and next steps clearly.</p></div><div className="approach-list"><ApproachItem number="01" title="Practical solutions" text="Explore the removal and hauling services that fit the project in front of you." /><ApproachItem number="02" title="Convenient service" text="Get in touch, share the details, and create a clear starting point for your inquiry." /><ApproachItem number="03" title="Professional approach" text="Expect focused communication, an organized conversation, and attention to your needs." /></div></div></section><section className="quote-band"><div className="container quote-band-inner"><p>“Better spaces start with a clear plan.”</p><Truck size={34} /></div></section><FAQ /><FinalCTA onNavigate={onNavigate} /></>;
}

function ApproachItem({ number, title, text }: { number: string; title: string; text: string }) {
  return <div className="approach-item"><span>{number}</span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={19} /></div>;
}

function Services({ onNavigate }: { onNavigate: (route: Route) => void }) {
  return <><PageIntro eyebrow="Our services" title={<>One call.<br /><em>Many ways</em> to help.</>} text="Explore hauling and removal services designed around residential and commercial project inquiries in Washington, DC." image={images.port} /><section className="services-detail">{services.map((service, index) => <article className={`service-detail ${index % 2 ? 'reverse' : ''}`} key={service.title}><div className="container service-detail-grid"><div className="detail-image"><img src={service.image} alt={service.title} loading="lazy" /><span>0{index + 1} / 06</span></div><div className="detail-copy"><p className="eyebrow">Service 0{index + 1}</p><h2>{service.title}</h2><p>{service.detail}</p><ul className="check-list dark-list">{service.items.map((item) => <li key={item}><Check size={16} /> {item}</li>)}</ul><a className="button button-dark" href={phoneHref}>Call for service <Phone size={16} /></a></div></div></article>)}</section><section className="section dark-section mini-cta"><div className="container mini-cta-inner"><div><p className="eyebrow light">Need a little direction?</p><h2>Tell us what needs <em>moving.</em></h2></div><button className="button button-cream" onClick={() => onNavigate('contact')}>Request service <ArrowRight size={17} /></button></div></section><FAQ /></>;
}

function Projects() {
  const [active, setActive] = useState('All work');
  const [selected, setSelected] = useState<number | null>(null);
  const categories = ['All work', ...Array.from(new Set(projectImages.map((project) => project.category)))];
  const filtered = useMemo(() => active === 'All work' ? projectImages : projectImages.filter((project) => project.category === active), [active]);
  return <><PageIntro eyebrow="Projects / gallery" title={<>Real work.<br /><em>Cleaner spaces.</em><br />Reliable hauling.</>} text="Explore the types of hauling and removal projects associated with Aguilar Hauling & Logistics LLC. These images show the work environment and service categories, not verified completed projects." image={images.cranes} /><section className="section gallery-section"><div className="container"><div className="filter-row" role="tablist" aria-label="Gallery categories">{categories.map((category) => <button key={category} className={active === category ? 'active' : ''} onClick={() => setActive(category)}>{category}</button>)}</div><div className="gallery-grid">{filtered.map((project) => <button className="gallery-card" key={project.title} onClick={() => setSelected(projectImages.indexOf(project))}><img src={project.image} alt={project.alt} loading="lazy" /><span className="gallery-overlay"><small>{project.category}</small><strong>{project.title}</strong><ArrowUpRight size={20} /></span></button>)}</div></div></section>{selected !== null && <Lightbox index={selected} onClose={() => setSelected(null)} onChange={setSelected} />}</>;
}

function Lightbox({ index, onClose, onChange }: { index: number; onClose: () => void; onChange: (index: number) => void }) {
  const project = projectImages[index];
  const next = () => onChange((index + 1) % projectImages.length);
  const previous = () => onChange((index - 1 + projectImages.length) % projectImages.length);
  return <div className="lightbox" role="dialog" aria-modal="true" aria-label={project.title}><button className="lightbox-close" onClick={onClose} aria-label="Close preview"><X /></button><button className="lightbox-arrow left" onClick={previous} aria-label="Previous image"><ChevronLeft /></button><div className="lightbox-content"><img src={project.image} alt={project.alt} /><p><span>{project.category}</span>{project.title}</p></div><button className="lightbox-arrow right" onClick={next} aria-label="Next image"><ChevronRight /></button></div>;
}

function Areas({ onNavigate }: { onNavigate: (route: Route) => void }) {
  return <><PageIntro eyebrow="Service areas" title={<>Hauling &amp; junk removal<br /><em>in Washington, DC.</em></>} text="Aguilar Hauling & Logistics LLC helps customers in Washington, DC with junk removal, hauling, trash removal, appliance removal, garage cleanouts, and trucking inquiries." image={images.streetTruck} /><section className="section"><div className="container area-grid"><div className="area-card"><MapPin size={22} /><p className="eyebrow">Current service area</p><h2>Washington,<br /><em>DC</em></h2><p>Our services are focused on Washington, DC. Not sure if your location is covered? Give us a call to discuss your project and confirm service availability.</p><a className="button button-dark" href={phoneHref}>Confirm availability <Phone size={16} /></a></div><div className="map-card"><iframe title="Map showing Washington, DC" loading="lazy" src="https://www.google.com/maps?q=Washington%2C%20DC&output=embed" /></div></div></section><section className="section dark-section area-services"><div className="container"><div className="section-heading"><div><p className="eyebrow light">Local support</p><h2>Services for the <em>next step.</em></h2></div><button className="button button-cream" onClick={() => onNavigate('contact')}>Request service <ArrowRight size={17} /></button></div><div className="area-service-list">{services.map((service) => <span key={service.title}><Check size={15} /> {service.title}</span>)}</div></div></section><FAQ /></>;
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => { event.preventDefault(); setSubmitted(true); };
  return <><PageIntro eyebrow="Request service" title={<>Let's get your<br /><em>cleanup project</em> moving.</>} text="Have junk to remove, appliances to haul, or a garage that needs clearing? Contact Aguilar Hauling & Logistics LLC to discuss your project." image={images.boxes} /><section className="section contact-section"><div className="container contact-grid"><div className="contact-card"><p className="eyebrow">Talk to Aguilar</p><h2>Start with a <em>conversation.</em></h2><p>Share a few details and we will have a clearer picture of how to help. No email destination has been provided, so this form confirms your request on screen rather than sending email.</p><div className="contact-lines"><a href={phoneHref}><Phone size={18} /><span><small>Call now</small>{phone}</span></a><div><MapPin size={18} /><span><small>Service area</small>Washington, DC</span></div><a href="https://www.yelp.com/biz/aguilar-hauling-and-logistics-gaithersburg" target="_blank" rel="noreferrer"><ArrowUpRight size={18} /><span><small>Reference</small>View us on Yelp</span></a></div></div><div className="form-wrap">{submitted ? <div className="success-card"><div className="success-icon"><Check /></div><p className="eyebrow">Request received</p><h2>Thanks for reaching out.</h2><p>Your project details are ready for review. Please call {phone} directly to continue the conversation.</p><button className="button button-dark" onClick={() => setSubmitted(false)}>Send another request <ArrowRight size={17} /></button></div> : <form onSubmit={submit}><div className="form-heading"><p className="eyebrow">Project details</p><h2>Tell us about it.</h2></div><div className="form-row"><label>Full name<input name="name" required placeholder="Your name" /></label><label>Phone number<input name="phone" type="tel" required placeholder="(000) 000-0000" /></label></div><div className="form-row"><label>Email address<input name="email" type="email" placeholder="you@example.com" /></label><label>Service location / ZIP<input name="location" required placeholder="Washington, DC" /></label></div><label>Service required<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map((service) => <option key={service.title}>{service.title}</option>)}<option>Multiple services</option></select></label><label>Type of items / materials<input name="items" placeholder="What needs to be removed or hauled?" /></label><label>Project description<textarea name="description" rows={4} placeholder="Tell us a little more about the project" /></label><div className="form-row"><label>Preferred service date<input name="date" type="date" /></label><label>Project photos<input name="photos" type="file" accept="image/*" /></label></div><button className="button button-dark form-submit" type="submit">Request service <ArrowRight size={17} /></button></form>}</div></div></section><section className="map-band"><iframe title="Map showing Washington, DC" loading="lazy" src="https://www.google.com/maps?q=Washington%2C%20DC&output=embed" /></section></>;
}

function Privacy() {
  return <><PageIntro eyebrow="Privacy" title={<>Your information,<br /><em>handled with care.</em></>} text="This page explains the basic information practices for the Aguilar Hauling & Logistics LLC website." /><section className="section legal-copy"><div className="container narrow"><p className="eyebrow">Privacy policy</p><h2>Information you choose to share</h2><p>When you use the request form, you may choose to share your name, phone number, email address, location, project details, and an optional photo. This information is presented to the website operator so they can review your service inquiry.</p><h2>Website activity</h2><p>This site may use standard browser information needed to display pages and respond to interactions. No claims are made here about storing or selling your information.</p><h2>Questions</h2><p>For questions about a request you submitted, please call Aguilar Hauling & Logistics LLC at <a href={phoneHref}>{phone}</a>.</p></div></section></>;
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  return <section className="section faq-section"><div className="container faq-grid reveal"><div><p className="eyebrow">Good to know</p><h2>Questions, <em>answered.</em></h2><p className="faq-intro">A few helpful details before you call about your project.</p></div><div className="faq-list">{faqs.map(([question, answer], index) => <div className={`faq-item ${open === index ? 'open' : ''}`} key={question}><button aria-expanded={open === index} onClick={() => setOpen(open === index ? null : index)}><span>{question}</span><ChevronDown size={18} /></button><div className="faq-answer"><p>{answer}</p></div></div>)}</div></div></section>;
}

function FinalCTA({ onNavigate }: { onNavigate: (route: Route) => void }) {
  return <section className="final-cta"><div className="container final-cta-inner reveal"><div><p className="eyebrow light">Ready when you are</p><h2>Need something<br /><em>hauled away?</em></h2></div><div className="final-actions"><a className="button button-cream" href={phoneHref}><Phone size={17} /> Call now</a><button className="button button-outline" onClick={() => onNavigate('contact')}>Request service <ArrowRight size={17} /></button></div></div></section>;
}

export default App;
