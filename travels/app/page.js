import EnquiryButton from '@/components/EnquiryButton';
import hero from '../assets/hero.png'
import Image from 'next/image';
import image1 from '../assets/flex1.png'
import image2 from '../assets/flex2.png'
import image3 from '../assets/flex3.png'

const PLACES = [
  { name: 'Kerala', price: 'from ₹24,000', text: 'Backwaters, tea hills and slow houseboat evenings.', image: image1 },
  { name: 'Rajasthan', price: 'from ₹32,000', text: 'Forts, palaces and desert camps, guided end to end.', image: image2 },
  { name: 'Bali', price: 'from ₹58,000', text: 'Temples, rice terraces and quiet beach villas.', image: image3 },
];
const WHY = [
  { n: 'I', t: 'Planned for you', p: 'Every itinerary is built around your dates, pace and budget.' },
  { n: 'II', t: 'Local guides', p: 'People who know the places, not just the brochures.' },
  { n: 'III', t: 'One point of contact', p: 'The same person looks after you from booking to return.' },
];

export default function Home() {
  return (
    <>
      <header>
        <div className="wrap">
          <div className="logo">Wanderline <i>Travels</i></div>
          <nav>
            <a href="#destinations">Destinations</a><a href="#why">Why us</a><a href="#contact">Contact</a>
          </nav>
        </div>
      </header>
      <main>
        <div className="wrap hero">
          <div>
            <span className="small">Travel agency · Est. 2015</span>
            <h1>Journeys worth remembering.</h1>
            <p>Thoughtfully planned holidays across India and beyond, from the first idea to the day you return home.</p>
            <div className="btns">
              <EnquiryButton>Plan my trip</EnquiryButton>
              <a className="btn ghost" href="#destinations">See destinations</a>
            </div>
          </div>
          {/* <div className="arch"><div><Image src={hero}/></div></div> */}
          <div className="arch">
            <div className="arch-inner">
              <Image
                src={hero}
                alt="Hero image"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 380px"
              />
            </div>
          </div>
        </div>
        <section id="destinations">
          <div className="wrap">
            <div className="head"><span className="small">Popular this season</span><h2>Where would you like to go?</h2></div>
            <div className="grid">
              {PLACES.map((p) => (
                <article className="card" key={p.name}>
                  <div className="img">
                    <Image
                      src={p.image}
                      alt="Project image"
                      fill
                      sizes="(max-width: 768px) 100vw, 400px"
                    />
                  </div>
                  <div className="body"><h3>{p.name}</h3><div className="price">{p.price}</div><p>{p.text}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="why">
          <div className="wrap">
            <div className="head"><span className="small">The Wanderline way</span><h2>Travel, taken care of</h2></div>
            <div className="grid">
              {WHY.map((w) => (
                <div className="why" key={w.n}><div className="no">{w.n}</div><h3>{w.t}</h3><p>{w.p}</p></div>
              ))}
            </div>
          </div>
        </section>
        <section className="band" id="contact">
          <div className="wrap">
            <h2>Plan your next journey</h2>
            <p>Tell us where and when. We will send a proposal within a day.</p>
            <EnquiryButton>Get in touch</EnquiryButton>
          </div>
        </section>
      </main>
      <footer><div className="wrap">© Wanderline Travels · This is a theme preview with placeholder content</div></footer>
    </>
  );
}
