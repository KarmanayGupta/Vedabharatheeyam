import { Link } from "react-router-dom";

export const SiteFooter = () => (
  <footer className="bg-earth text-sand/70 mt-24">
    <div className="container py-16 grid md:grid-cols-4 gap-12">
      <div className="md:col-span-2 max-w-sm">
        <div className="flex items-center gap-3 mb-6">
          <div className="size-10 rounded-full bg-saffron flex items-center justify-center">
            <div className="size-5 border-2 border-earth rotate-45" />
          </div>
          <span className="font-serif text-2xl font-semibold text-sand">Vedabharatheeyam</span>
        </div>
        <p className="leading-relaxed text-sm">
          A digital sanctuary preserving the living tradition of Sanatana Dharma — connecting
          households with verified Vedic scholars, sacred texts, and timeless stories.
        </p>
      </div>
      <div>
        <h4 className="text-sand font-semibold uppercase text-xs tracking-[0.2em] mb-5">Explore</h4>
        <ul className="space-y-3 text-sm">
          <li><Link to="/scholars" className="hover:text-saffron">Scholars</Link></li>
          <li><Link to="/services" className="hover:text-saffron">Rituals & Homams</Link></li>
          <li><Link to="/library" className="hover:text-saffron">Digital Library</Link></li>
          <li><Link to="/kids" className="hover:text-saffron">Kids Zone</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-sand font-semibold uppercase text-xs tracking-[0.2em] mb-5">Foundation</h4>
        <ul className="space-y-3 text-sm">
          <li><a href="#" className="hover:text-saffron">About</a></li>
          <li><a href="#" className="hover:text-saffron">Scholar Verification</a></li>
          <li><a href="#" className="hover:text-saffron">Trust & Support</a></li>
          <li><a href="#" className="hover:text-saffron">Contact</a></li>
        </ul>
      </div>
    </div>
    <div className="border-t border-sand/10">
      <div className="container py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs uppercase tracking-widest text-sand/40">
        <p>© {new Date().getFullYear()} Vedabharatheeyam Foundation</p>
        <p className="font-serif italic normal-case tracking-normal text-sm text-gold/70">
          सत्यं वद · धर्मं चर
        </p>
      </div>
    </div>
  </footer>
);
