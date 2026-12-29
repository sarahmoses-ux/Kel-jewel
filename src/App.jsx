import React, { useEffect, useState } from 'react';
import { products, contactInfo } from './data/storeData.js';

const categories = [
  { slug: 'earrings', name: 'Earrings', number: '01 / 08', image: '/assets/categories/earrings.jpg', alt: 'Jeweled statement earrings arranged on a green leaf', size: 'tall' },
  { slug: 'necklaces', name: 'Necklaces', number: '02 / 08', image: '/assets/categories/necklaces.jpg', alt: 'Gold pendant necklace in warm studio light', size: 'short' },
  { slug: 'bracelets', name: 'Bracelets', number: '03 / 08', image: '/assets/categories/bracelets.jpg', alt: 'Gold chain bracelet worn on a wrist', size: 'short' },
  { slug: 'rings', name: 'Rings', number: '04 / 08', image: '/assets/categories/rings.jpg', alt: 'Diamond ring photographed against a dark background', size: 'tall' },
];
const extraCategories = [
  { slug: 'watches', name: 'Watches', image: '/assets/categories/watches.jpg', alt: 'Close-up of a silver chronograph watch' },
  { slug: 'jewellery-sets', name: 'Jewellery sets', image: '/assets/categories/jewellery-sets.jpg', alt: 'Matching gold necklace and earrings presented together' },
  { slug: 'anklets', name: 'Anklets', image: '/assets/categories/anklets.jpg', alt: 'Delicate gold anklet worn around an ankle' },
  { slug: 'mens-jewellery', name: 'Men’s jewellery', image: '/assets/categories/mens-jewellery.jpg', alt: 'Man wearing a gold chain necklace' },
  { slug: 'fashion-jewellery', name: 'Fashion jewellery', image: '/assets/categories/fashion-jewellery.jpg', alt: 'Editorial portrait wearing a statement necklace and earrings' },
  { slug: 'occasion', name: 'Special occasion', image: '/assets/categories/occasion.jpg', alt: 'Bride putting on an earring before her wedding' },
];
const allCategories = [...categories, ...extraCategories];
const imageUrl = (id, width = 1000, quality = 85) => id.startsWith('/') ? id : `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=${quality}`;

function Wordmark({ footer = false }) {
  return <a className={`wordmark${footer ? ' footer-wordmark' : ''}`} href="/" aria-label="Kel Jewel home">KEL <i>JEWEL</i><small>EST. WITH INTENTION</small></a>;
}
function ArrowLink({ href, children, light = false, className = '' }) {
  return <a className={`text-link${light ? ' light-link' : ''}${className ? ` ${className}` : ''}`} href={href}>{children} <span aria-hidden="true">↗</span></a>;
}
function ButtonLink({ href, children, light = false }) {
  return <a className={`button ${light ? 'button-light' : 'button-dark'}`} href={href}>{children} <span aria-hidden="true">↗</span></a>;
}
function Header({ onBag }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') { setMenuOpen(false); setSearchOpen(false); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);
  return <>
    <div className="announcement"><span>KEL JEWEL · ELEGANCE IN EVERY DETAIL</span><a href="/gifts">Discover gifting <span aria-hidden="true">↗</span></a></div>
    <header className="site-header" id="top">
      <button className="icon-button menu-toggle" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(value => !value)}><span /><span /></button>
      <Wordmark />
      <nav className="desktop-nav" aria-label="Main navigation"><a href="/shop">Shop all</a><a href="/category/necklaces">Jewellery</a><a href="/collections">Collections</a><a href="/about">Our story</a></nav>
      <div className="header-actions">
        <button className="icon-button search-toggle" aria-label="Search" aria-expanded={searchOpen} onClick={() => setSearchOpen(value => !value)}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg></button>
        <a className="icon-button account-link" href="/contact" aria-label="Contact Kel Jewel"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5"/><path d="M4.5 21c.5-4.2 3.1-6.3 7.5-6.3s7 2.1 7.5 6.3"/></svg></a>
        <button className="bag-button" aria-label="Shopping bag, 0 items" onClick={onBag}>BAG <span className="bag-count">0</span></button>
      </div>
    </header>
    <div className={`search-panel${searchOpen ? ' open' : ''}`} aria-hidden={!searchOpen}>
      <label htmlFor="site-search">What are you looking for?</label><div><input id="site-search" type="search" placeholder="Search jewellery" /><button className="search-close" aria-label="Close search" onClick={() => setSearchOpen(false)}>×</button></div><p>Search will be available when the product catalogue is connected.</p>
    </div>
    <div className={`mobile-menu${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen}><nav aria-label="Mobile navigation">{[['Shop all','/shop'],['Necklaces','/category/necklaces'],['Earrings','/category/earrings'],['Bracelets','/category/bracelets'],['Rings','/category/rings'],['Watches','/category/watches'],['Collections','/collections'],['About Kel Jewel','/about'],['Contact','/contact']].map(([label, href]) => <a href={href} onClick={closeMenu} key={label}>{label} <span aria-hidden="true">↗</span></a>)}</nav><p>Elegance in every detail.</p></div>
  </>;
}
const heroSlides = [
  {
    eyebrow: 'A STUDY IN PERSONAL STYLE',
    title: <>Timeless elegance.<br/><em>Distinctive beauty.</em></>,
    description: 'Discover jewellery that speaks your style. From everyday essentials to statement pieces, find something beautiful for every moment.',
    image: '/assets/categories/earrings.jpg',
    imageAlt: 'Jeweled statement earrings arranged on a green leaf',
    caption: 'FORM, FEELING, FOREVER',
  },
  {
    eyebrow: 'DETAILS THAT DRAW YOU CLOSER',
    title: <>A softer kind<br/>of <em>statement.</em></>,
    description: 'Explore considered forms and thoughtful details, made to bring a little more of you to every look.',
    image: '/assets/categories/necklaces.jpg',
    imageAlt: 'Gold necklace and pendant styled in warm light',
    caption: 'A STUDY IN DETAIL',
  },
  {
    eyebrow: 'FOR YOUR OWN KIND OF OCCASION',
    title: <>Keep close<br/>what <em>moves you.</em></>,
    description: 'From the everyday to a moment worth marking, find something beautiful for the memories you make.',
    image: '/assets/categories/occasion.jpg',
    imageAlt: 'Bride putting on an earring before her wedding',
    caption: 'MADE PERSONAL',
  },
];
function Hero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = heroSlides[activeIndex];
  const showSlide = (index) => setActiveIndex((index + heroSlides.length) % heroSlides.length);
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => setActiveIndex(index => (index + 1) % heroSlides.length), 6500);
    return () => window.clearInterval(timer);
  }, [paused]);
  return <section className="hero" aria-label="Kel Jewel campaign" aria-roledescription="carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false); }}>
    <div key={slide.image} className="hero-image" role="img" aria-label={slide.imageAlt} style={{ backgroundImage: `url('${imageUrl(slide.image, 2200, 90)}')` }}/><div className="hero-shade"/>
    <div className="hero-copy" aria-live="off"><p className="eyebrow light">{slide.eyebrow}</p><h1>{slide.title}</h1><p className="hero-description">{slide.description}</p><div className="hero-links"><ButtonLink href="/shop" light>Explore the collection</ButtonLink><ArrowLink href="/about" light>Discover Kel Jewel</ArrowLink></div></div>
    <span className="hero-caption">{slide.caption}</span>
    <div className="hero-controls" aria-label="Campaign slides"><button className="carousel-arrow" aria-label="Previous slide" onClick={() => showSlide(activeIndex - 1)}>←</button><div className="carousel-dots">{heroSlides.map((item, index) => <button key={item.eyebrow} className={`carousel-dot${index === activeIndex ? ' active' : ''}`} aria-label={`Show slide ${index + 1}: ${item.eyebrow.toLowerCase()}`} aria-current={index === activeIndex ? 'true' : undefined} onClick={() => showSlide(index)}/>)}</div><span className="carousel-count">0{activeIndex + 1} <i>/</i> 0{heroSlides.length}</span><button className="carousel-arrow" aria-label="Next slide" onClick={() => showSlide(activeIndex + 1)}>→</button></div>
  </section>;
}
function Intro() {
  return <section className="intro section-wrap"><p className="eyebrow">THE KEL JEWEL POINT OF VIEW</p><h2>Made for the moments<br/>that <em>become yours.</em></h2><p>Jewellery is a quiet kind of confidence. Explore thoughtful forms, considered details and pieces that feel entirely your own.</p></section>;
}
function Categories() {
  return <section className="categories section-wrap" id="categories"><div className="section-heading"><div><p className="eyebrow">FIND YOUR FORM</p><h2>Explore <em>the edit</em></h2></div><ArrowLink href="/shop">View all categories</ArrowLink></div><div className="category-grid">{categories.map(category => <a className={`category-card category-${category.size}`} href={`/category/${category.slug}`} key={category.name}><img src={imageUrl(category.image, category.size === 'tall' ? 1000 : 850)} alt={category.alt} loading="lazy"/><span className="category-number">{category.number}</span><span className="category-name">{category.name} <b aria-hidden="true">↗</b></span></a>)}</div><div className="category-list"><span>ALSO EXPLORE</span>{extraCategories.map((category, index) => <React.Fragment key={category.slug}>{index > 0 && <i aria-hidden="true">·</i>}<a href={`/category/${category.slug}`}>{category.name}</a></React.Fragment>)}</div></section>;
}
function Collection() {
  return <section className="collection-feature" id="collections"><div className="collection-photo"><img src={imageUrl('/assets/categories/necklaces.jpg',1350,88)} alt="Gold jewellery arranged as a timeless statement" loading="lazy"/><span className="photo-note">A MOMENT OF STILLNESS · KEL JEWEL</span></div><div className="collection-copy"><p className="eyebrow">A NEW PERSPECTIVE</p><h2>The art of<br/><em>everyday elegance.</em></h2><p>Small details have a way of changing everything. Find pieces to wear close, wear often, and make your own.</p><ButtonLink href="/collections/everyday-elegance">Explore the collection</ButtonLink><div className="collection-mark" aria-hidden="true">K<span>J</span></div></div></section>;
}
function ProductCard({ product }) {
  const price = typeof product.price === 'number'
    ? new Intl.NumberFormat('en-NG', { style: 'currency', currency: product.currency || 'NGN', maximumFractionDigits: 0 }).format(product.price)
    : null;
  return <article className="store-product-card"><a href={`/product/${product.id}`} className="store-product-image"><img src={product.image} alt={product.alt || product.name} loading="lazy"/><span>VIEW PIECE ↗</span></a><div className="store-product-meta"><h3><a href={`/product/${product.id}`}>{product.name}</a></h3>{price && <p>{price}</p>}</div>{product.material && <p className="store-product-detail">{product.material}</p>}</article>;
}
function Catalogue({ items = products, title = 'Pieces with presence', emptyTitle = 'Let the collection introduce itself.', emptyCopy = 'Product details and prices will appear here once Kel Jewel’s catalogue is connected.' }) {
  const titleWords = title.split(' ');
  const finalWord = titleWords.pop();
  return <section className="product-section section-wrap"><div className="section-heading"><div><p className="eyebrow">SELECTED FOR YOU</p><h2>{titleWords.join(' ')} <em>{finalWord}</em></h2></div>{items.length > 0 && <span className="availability-note"><i/> {items.length} pieces</span>}</div>{items.length ? <div className="store-product-grid">{items.map(product => <ProductCard key={product.id} product={product}/>)}</div> : <div className="catalogue-state"><div className="catalogue-art" aria-hidden="true"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-pearl"/><span>KJ</span></div><div><p className="eyebrow">YOUR NEXT FAVOURITE IS WAITING</p><h3>{emptyTitle}</h3><p>{emptyCopy}</p><ArrowLink href="/contact">Ask us about the collection</ArrowLink></div></div>}</section>;
}
function Story() {
  return <section className="story" id="story"><div className="story-image"><img src={imageUrl('/assets/categories/earrings.jpg',1150,88)} alt="Close-up of jewellery and personal details" loading="lazy"/><span>OBJECTS OF MEANING</span></div><div className="story-copy"><p className="eyebrow">THE STORY, IN EVERY DETAIL</p><h2>Every piece<br/>tells <em>a story.</em></h2><p>At Kel Jewel, we believe jewellery is more than an accessory. It is an expression of personality, confidence and individuality. Discover pieces that make every moment unforgettable.</p><ArrowLink href="/about">Discover our story</ArrowLink><div className="story-number">KJ — 01</div></div></section>;
}
function Gifting() {
  return <section className="gifting" id="gifting"><div className="gift-copy"><p className="eyebrow light">THE ART OF GIVING</p><h2>For the ones<br/>you <em>hold dear.</em></h2><p>Mark a birthday, an anniversary, or simply the joy of being together with a gift that feels personal.</p><ButtonLink href="/gifts" light>Shop gifts</ButtonLink></div><div className="gift-image" role="img" aria-label="Elegant jewellery gifting in warm light"/><div className="gift-caption">A LITTLE SOMETHING, MEANT TO LAST</div></section>;
}
function Services() {
  const points = [['01','Considered selection','Pieces chosen with an eye for form and feeling.'],['02','For every occasion','Discover something for the everyday and beyond.'],['03','Here to help','Personal assistance when you need a little guidance.']];
  return <section className="service-strip">{points.map(([number,title,copy]) => <div key={number}><span className="service-icon">{number}</span><h3>{title}</h3><p>{copy}</p></div>)}</section>;
}
function Newsletter({ onSubscribe }) {
  const [email, setEmail] = useState('');
  const submit = event => { event.preventDefault(); onSubscribe(); setEmail(''); };
  return <section className="newsletter" id="contact"><div><p className="eyebrow">A NOTE FROM KEL JEWEL</p><h2>Stay close to <em>the beautiful.</em></h2><p>New collections, thoughtful stories and a little inspiration for your inbox.</p></div><form className="newsletter-form" onSubmit={submit}><label className="sr-only" htmlFor="email">Email address</label><input id="email" type="email" placeholder="Your email address" value={email} onChange={event => setEmail(event.target.value)} required/><button aria-label="Subscribe">Join us <span aria-hidden="true">↗</span></button><small>By subscribing, you agree to receive occasional updates from Kel Jewel.</small></form></section>;
}
function Footer() {
  return <footer className="footer"><div className="footer-top"><Wordmark footer/><p>Elegance in every detail.</p><a className="back-top" href="/">Back to home ↑</a></div><div className="footer-columns"><div><h3>EXPLORE</h3><a href="/shop">Shop all</a><a href="/category/necklaces">Necklaces</a><a href="/category/earrings">Earrings</a><a href="/category/rings">Rings</a><a href="/category/bracelets">Bracelets</a></div><div><h3>THE HOUSE</h3><a href="/about">Our story</a><a href="/collections">Collections</a><a href="/gifts">Gifting</a><a href="/contact">Contact us</a></div><div><h3>CLIENT CARE</h3><a href="/client-care#delivery">Shipping &amp; delivery</a><a href="/client-care#returns">Returns &amp; exchanges</a><a href="/client-care#faq">Frequently asked questions</a><a href="/client-care#policies">Privacy &amp; terms</a></div><div className="footer-note"><p>Thoughtful pieces.<br/>Meaningful moments.</p>{contactInfo.email ? <a href={`mailto:${contactInfo.email}`}>{contactInfo.email} ↗</a> : <a href="/contact">Contact Kel Jewel ↗</a>}{contactInfo.phone && <a href={`tel:${contactInfo.phone}`}>{contactInfo.phone}</a>}{contactInfo.instagram && <a href={contactInfo.instagram.startsWith('http') ? contactInfo.instagram : `https://instagram.com/${contactInfo.instagram.replace('@', '')}`}>Instagram ↗</a>}</div></div><div className="footer-bottom"><span>© 2026 KEL JEWEL</span><span>MADE TO BE YOURS</span><span>NIGERIA · WORLDWIDE</span></div></footer>;
}
const collectionEdits = [
  { slug: 'everyday-elegance', title: 'Everyday Elegance', note: 'Thoughtful details for the everyday.', image: '/assets/categories/necklaces.jpg', alt: 'Gold pendant necklace in warm studio light' },
  { slug: 'statement-pieces', title: 'Statement Pieces', note: 'A point of view, in full form.', image: '/assets/categories/earrings.jpg', alt: 'Jeweled statement earrings arranged on a green leaf' },
  { slug: 'gift-edit', title: 'The Gift Edit', note: 'A personal gesture for a moment worth keeping.', image: '/assets/categories/jewellery-sets.jpg', alt: 'Matching gold necklace and earrings presented together' },
];
function PageIntro({ eyebrow, title, copy }) {
  return <section className="page-intro"><p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p>{copy}</p></section>;
}
function RouteCategoryGrid({ items = allCategories }) {
  return <div className="route-category-grid">{items.map((category, index) => <a className="route-category-card" href={`/category/${category.slug}`} key={category.slug}><img src={imageUrl(category.image || categories[index % categories.length].image, 800)} alt={category.alt || `${category.name} jewellery`} loading="lazy"/><span className="route-category-number">{String(index + 1).padStart(2, '0')}</span><span className="route-category-title">{category.name}<b aria-hidden="true">↗</b></span></a>)}</div>;
}
function CatalogueNotice({ title = 'The collection is taking shape.', copy = 'Product details and prices will appear here once Kel Jewel’s catalogue is connected.' }) {
  return <section className="route-catalogue"><div className="route-catalogue-monogram" aria-hidden="true">KJ</div><div><p className="eyebrow">A NOTE FROM KEL JEWEL</p><h2>{title}</h2><p>{copy}</p><ArrowLink href="/contact">Ask us a question</ArrowLink></div></section>;
}
function HomePage({ onSubscribe }) {
  return <><Hero/><Intro/><Categories/><Collection/><Catalogue/><Story/><Gifting/><Services/><Newsletter onSubscribe={onSubscribe}/></>;
}
function ShopPage() {
  return <><PageIntro eyebrow="THE KEL JEWEL COLLECTION" title={<>Find your <em>own kind of beautiful.</em></>} copy="Explore the different forms, finishes and details that make a piece feel like yours."/><section className="route-section"><div className="section-heading"><div><p className="eyebrow">SHOP BY CATEGORY</p><h2>Start with <em>a feeling</em></h2></div></div><RouteCategoryGrid/></section><Catalogue title="Explore the collection" emptyTitle="The collection is waiting to be connected." emptyCopy="Kel Jewel’s live products, variations and pricing will appear here when the catalogue is connected."/></>;
}
function CategoryPage({ slug }) {
  const category = allCategories.find(item => item.slug === slug);
  if (!category) return <NotFoundPage/>;
  const image = category.image || categories[allCategories.indexOf(category) % categories.length].image;
  return <><PageIntro eyebrow={`SHOP / ${category.name.toUpperCase()}`} title={<>{category.name}, <em>considered.</em></>} copy={`Explore the Kel Jewel ${category.name.toLowerCase()} edit. Product availability and details will appear when the catalogue is connected.`}/><section className="category-route-feature"><img src={imageUrl(image, 1400, 88)} alt={category.alt || `${category.name} jewellery editorial`} /><div><p className="eyebrow">THE KEL JEWEL EDIT</p><h2>Find a form<br/>that feels <em>like you.</em></h2><p>A considered starting point for exploring the collection.</p><ArrowLink href="/shop">Explore all categories</ArrowLink></div></section><Catalogue title={`${category.name} collection`} items={products.filter(product => product.category === category.slug)} emptyTitle={`${category.name} will be here soon.`}/><section className="route-section related-categories"><div className="section-heading"><div><p className="eyebrow">KEEP EXPLORING</p><h2>More to <em>discover</em></h2></div></div><RouteCategoryGrid items={allCategories.filter(item => item.slug !== slug).slice(0, 4)}/></section></>;
}
function CollectionsPage() {
  return <><PageIntro eyebrow="A WORLD OF KEL JEWEL" title={<>Curated around <em>how you feel.</em></>} copy="Explore the Kel Jewel edits. Each collection is a way into the pieces, moods and moments that speak to you."/><section className="route-section"><div className="collection-route-grid">{collectionEdits.map((item, index) => <a className="collection-route-card" href={`/collections/${item.slug}`} key={item.slug}><div><img src={imageUrl(item.image, 1000, 88)} alt={item.alt} loading="lazy"/><span>{String(index + 1).padStart(2, '0')} / 03</span></div><p className="eyebrow">THE KEL JEWEL EDIT</p><h2>{item.title}</h2><p>{item.note}</p><span className="route-card-link">Explore edit ↗</span></a>)}</div></section></>;
}
function CollectionDetailPage({ slug }) {
  const item = collectionEdits.find(edit => edit.slug === slug);
  if (!item) return <NotFoundPage/>;
  return <><PageIntro eyebrow="COLLECTIONS / THE KEL JEWEL EDIT" title={<>{item.title.split(' ')[0]} <em>{item.title.split(' ').slice(1).join(' ')}</em></>} copy={item.note}/><section className="category-route-feature"><img src={imageUrl(item.image, 1400, 88)} alt={item.alt}/><div><p className="eyebrow">A KEL JEWEL COLLECTION</p><h2>Pieces for the<br/>moments that <em>matter.</em></h2><p>Discover the collection through the details, moods and occasions that make it personal.</p><ArrowLink href="/shop">Browse categories</ArrowLink></div></section><Catalogue title={item.title} items={products.filter(product => (product.collections || []).includes(item.slug))} emptyTitle="This edit is ready for its pieces." emptyCopy="Add confirmed products to this edit in src/data/storeData.js."/></>;
}
function ProductPage({ id }) {
  const product = products.find(item => item.id === id);
  if (!product) return <NotFoundPage/>;
  const price = typeof product.price === 'number' ? new Intl.NumberFormat('en-NG', { style: 'currency', currency: product.currency || 'NGN', maximumFractionDigits: 0 }).format(product.price) : '';
  return <><div className="product-breadcrumb"><a href="/shop">Shop</a><span>/</span><a href={`/category/${product.category}`}>{allCategories.find(category => category.slug === product.category)?.name || 'Collection'}</a><span>/</span>{product.name}</div><section className="product-detail-page"><div className="product-detail-image"><img src={product.image} alt={product.alt || product.name}/></div><div className="product-detail-copy"><p className="eyebrow">KEL JEWEL / {product.category.replaceAll('-', ' ').toUpperCase()}</p><h1>{product.name}</h1>{price && <p className="product-detail-price">{price}</p>}<p className="product-detail-description">{product.description}</p>{product.material && <p className="product-fact"><span>Material / Finish</span>{product.material}</p>}{product.sizes?.length > 0 && <p className="product-fact"><span>Sizes</span>{product.sizes.join(', ')}</p>}{product.colours?.length > 0 && <p className="product-fact"><span>Colours</span>{product.colours.join(', ')}</p>}<a className="button button-dark" href={`/contact?product=${encodeURIComponent(product.id)}`}>Ask about this piece <span aria-hidden="true">↗</span></a><p className="product-connection-note">Checkout and delivery details will be available when the store connection is set up.</p></div></section></>;
}
function AboutPage() {
  return <><PageIntro eyebrow="THE HOUSE OF KEL JEWEL" title={<>Elegance, in <em>every detail.</em></>} copy="A jewellery house for personal style, meaningful moments and the details you choose to keep close."/><Story/><section className="about-note"><p className="eyebrow">OUR POINT OF VIEW</p><h2>Jewellery should feel<br/><em>like it belongs to you.</em></h2><p>Kel Jewel is a place to explore pieces that reflect your personality and accompany the moments you make your own.</p></section><Services/></>;
}
function GiftsPage() {
  return <><PageIntro eyebrow="THE KEL JEWEL GIFT EDIT" title={<>Give something <em>personal.</em></>} copy="For birthdays, anniversaries, celebrations and the small moments that deserve to be remembered."/><section className="gift-route-feature"><div className="gift-route-image"><img src={imageUrl('/assets/categories/jewellery-sets.jpg', 1200, 88)} alt="A pendant necklace presented in warm light"/></div><div><p className="eyebrow">THE ART OF GIVING</p><h2>A little something,<br/>meant to <em>last.</em></h2><p>Choose a gift by occasion or explore the full range of categories to find a piece that feels considered.</p><ButtonLink href="/collections/gift-edit">Explore the gift edit</ButtonLink></div></section><section className="route-section"><div className="section-heading"><div><p className="eyebrow">FIND THE RIGHT GESTURE</p><h2>Gifts for <em>every moment</em></h2></div></div><div className="gift-occasion-grid"><a href="/collections/gift-edit">Birthday <span>↗</span></a><a href="/collections/gift-edit">Anniversary <span>↗</span></a><a href="/collections/gift-edit">Wedding <span>↗</span></a><a href="/collections/gift-edit">Just because <span>↗</span></a></div></section><div className="route-section"><CatalogueNotice title="Make it a Kel Jewel moment." copy="Gift recommendations and available pieces will appear here once the catalogue is connected."/></div></>;
}
function ContactPage() {
  const [notice, setNotice] = useState('');
  return <>
    <PageIntro eyebrow="HERE FOR YOU" title={<>Let’s find your <em>beautiful.</em></>} copy="Questions about a piece, a gift or an order? Start here and explore the details while Kel Jewel’s customer-care channel is being connected."/>
    <section className="contact-options-route"><p className="eyebrow">START WITH WHAT YOU LOVE</p><h2>How can we help<br/><em>you find your piece?</em></h2><div className="contact-option-grid-route"><a href="/category/necklaces"><span>01 / NECKLACES</span><strong>Explore necklaces</strong><b aria-hidden="true">↗</b></a><a href="/category/earrings"><span>02 / EARRINGS</span><strong>Explore earrings</strong><b aria-hidden="true">↗</b></a><a href="/gifts"><span>03 / GIFTING</span><strong>Find a thoughtful gift</strong><b aria-hidden="true">↗</b></a></div></section>
    <section className="contact-help-route"><p className="eyebrow">A LITTLE GUIDANCE</p><h2>Start with the<br/><em>moment in mind.</em></h2><div><p>Looking for something to wear every day? Begin with the category and forms that feel most like you.</p><p>Choosing a gift? Think about the person, the occasion and the details they return to.</p><p>For shipping, returns or product questions, visit client care. The policies there are waiting for confirmed Kel Jewel information.</p></div><ArrowLink href="/client-care">Visit client care</ArrowLink></section>
    <section className="contact-form-route"><div><p className="eyebrow">PERSONAL CUSTOMER CARE</p><h2>Tell us what<br/><em>you have in mind.</em></h2><p>Share your question below. The form is a preview and does not send messages until Kel Jewel’s customer-care connection is set up.</p></div><form onSubmit={event => { event.preventDefault(); setNotice('This form is not connected yet. Your message was not sent.'); }}><label>Your name<input autoComplete="name" required name="name"/></label><label>Email address<input autoComplete="email" required name="email" type="email"/></label><label>What can we help with?<select name="topic" defaultValue=""><option value="" disabled>Select a topic</option><option>Product question</option><option>Gift recommendation</option><option>Order support</option><option>Something else</option></select></label><label>Your message<textarea name="message" rows="4" required/></label><button className="button button-dark" type="submit">Send your message <span aria-hidden="true">↗</span></button><p className="contact-form-notice" role="status" aria-live="polite">{notice}</p></form></section>
    <section className="contact-route contact-details-note"><div><p className="eyebrow">CONTACT DETAILS</p><h2>We’ll meet you<br/><em>where you are.</em></h2>{Object.values(contactInfo).some(Boolean) ? <div className="contact-info-list">{contactInfo.email && <a href={`mailto:${contactInfo.email}`}>Email · {contactInfo.email}</a>}{contactInfo.phone && <a href={`tel:${contactInfo.phone}`}>Phone · {contactInfo.phone}</a>}{contactInfo.whatsapp && <a href={`https://wa.me/${contactInfo.whatsapp.replace(/\D/g, '')}`}>WhatsApp · {contactInfo.whatsapp}</a>}{contactInfo.instagram && <a href={contactInfo.instagram.startsWith('http') ? contactInfo.instagram : `https://instagram.com/${contactInfo.instagram.replace('@', '')}`}>Instagram · {contactInfo.instagram}</a>}{contactInfo.address && <p>{contactInfo.address}</p>}</div> : <p>Add Kel Jewel’s confirmed email, phone, WhatsApp, Instagram or address in src/data/storeData.js to show it here.</p>}</div><div className="contact-route-mark" aria-hidden="true">KJ</div></section>
  </>;
}
function ClientCarePage() {
  return <><PageIntro eyebrow="KEL JEWEL CLIENT CARE" title={<>Care for <em>every detail.</em></>} copy="Find help with shopping, delivery and returns. The policies below need Kel Jewel’s confirmed details before publication."/><section className="policy-list route-section"><article id="delivery"><p className="eyebrow">01 / DELIVERY</p><h2>Shipping &amp; delivery</h2><p>Delivery locations, costs and estimated times will be added once the store’s shipping details are confirmed.</p></article><article id="returns"><p className="eyebrow">02 / RETURNS</p><h2>Returns &amp; exchanges</h2><p>Return windows and exchange conditions will be published after Kel Jewel confirms its policy.</p></article><article id="faq"><p className="eyebrow">03 / QUESTIONS</p><h2>Frequently asked questions</h2><p>Product care, sizing and order support answers will appear here as verified brand information becomes available.</p></article><article id="policies"><p className="eyebrow">04 / POLICIES</p><h2>Privacy &amp; terms</h2><p>Official privacy and store terms will be linked here when they are supplied.</p></article></section></>;
}
function NotFoundPage() {
  return <section className="not-found"><p className="eyebrow">KEL JEWEL</p><h1>This page is <em>not here yet.</em></h1><p>Return to the collection and keep exploring.</p><ButtonLink href="/shop">Explore the shop</ButtonLink></section>;
}
export default function App() {
  const [toast, setToast] = useState('');
  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(''), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  let page;
  if (pathname === '/') page = <HomePage onSubscribe={() => setToast('Thank you. Newsletter signup will be available with the store connection.')}/>;
  else if (pathname === '/shop') page = <ShopPage/>;
  else if (pathname === '/collections') page = <CollectionsPage/>;
  else if (pathname.startsWith('/collections/')) page = <CollectionDetailPage slug={pathname.split('/')[2]}/>;
  else if (pathname.startsWith('/product/')) page = <ProductPage id={pathname.split('/')[2]}/>;
  else if (pathname === '/about') page = <AboutPage/>;
  else if (pathname === '/gifts') page = <GiftsPage/>;
  else if (pathname === '/contact') page = <ContactPage/>;
  else if (pathname === '/client-care') page = <ClientCarePage/>;
  else if (pathname.startsWith('/category/')) page = <CategoryPage slug={pathname.split('/')[2]}/>;
  else page = <NotFoundPage/>;
  return <><Header onBag={() => setToast('Your bag is ready for the Kel Jewel catalogue.')}/><main key={pathname}>{page}</main><Footer/><div className={`toast${toast ? ' show' : ''}`} role="status" aria-live="polite">{toast}</div></>;
}
