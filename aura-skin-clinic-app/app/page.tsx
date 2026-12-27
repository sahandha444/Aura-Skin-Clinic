import Image from "next/image";
import Link from "next/link";
import IntroductionReveal from "./introduction-reveal";
import femalePortrait from "../public/home/female.png";
import malePortrait from "../public/home/male.png";

export default function Home() {
  return (
    <>
      <section className="home-hero" aria-labelledby="clinic-title">
        <div className="hero-copy">
          <div className="hero-intro">
          <h1 id="clinic-title">
            <span className="clinic-name">Aura Skin Clinic</span>
          </h1>
          <p className="doctor-credit">By Dr. Samantha</p>
          <p className="hero-specialties">Skin · Hair · Laser · Body contouring</p>
          <div className="hero-actions">
            <Link className="button button-glass" href="/services">Explore our services</Link>
          </div>
          </div>
          <div className="hero-visit-details">
          <section className="consulting-hours" aria-labelledby="hours-title">
            <h2 id="hours-title">Consulting hours, every day</h2>
            <dl>
              <div>
                <dt>Morning</dt>
                <dd><time dateTime="06:45">6:45 am</time> to <time dateTime="08:00">8:00 am</time></dd>
              </div>
              <div>
                <dt>Evening</dt>
                <dd><time dateTime="16:30">4:30 pm</time> to <time dateTime="21:00">9:00 pm</time></dd>
              </div>
            </dl>
          </section>
          <p className="hero-location">
            <Link href="/contact">
            <svg width="25" height="25" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" />
              <circle cx="12" cy="10" r="2.5" />
            </svg>
            <span>Issadeen town, Akuressa Road, Matara, Sri&nbsp;Lanka</span>
            </Link>
          </p>
          </div>
        </div>
  
        <figure className="hero-video">
          <video autoPlay muted loop playsInline preload="auto" aria-hidden="true">
            <source src="/home/home-video.mp4" type="video/mp4" />
          </video>
        </figure>
      </section>
      <IntroductionReveal>
        <div className="campaign-portrait portrait-woman">
          <Image
            src={femalePortrait}
            alt="Portrait of a woman"
            fill
            sizes="(max-width: 800px) 42vw, 25vw"
          />
        </div>
        <div className="introduction-copy">
          <h2 id="introduction-title">
            <span className="introduction-kicker">For</span>
            <span>Men &amp; Women</span>
          </h2>
          <p>
            At Aura skin, hair, & cosmetic clinic, we bring together professional skin care, hair care, laser treatments, aesthetic and body-contouring services alongside family healthcare.
          </p>
          <Link className="button button-outline" href="/services">
            Explore our services
          </Link>
        </div>
        <div className="campaign-portrait portrait-man">
          <Image
            src={malePortrait}
            alt="Portrait of a man"
            fill
            sizes="(max-width: 800px) 42vw, 25vw"
          />
        </div>
      </IntroductionReveal>
      <IntroductionReveal className="doctor-introduction" labelledBy="doctor-title">
        <div className="campaign-portrait doctor-portrait">
          <Image
            src="/logo/doctor-cutout.png"
            alt="Dr. Samantha Weththasinghe"
            fill
            sizes="(max-width: 800px) 85vw, 40vw"
          />
        </div>
        <div className="doctor-copy">
          <h2 id="doctor-title">Your skin clinic.<br />Your family doctor.</h2>
          <p>
            With <span className="doctor-experience"><span className="doctor-experience-number">20+</span> years</span> of
            experience, <em className="doctor-name">Dr. Samantha Weththasinghe</em> is
            trusted by patients as their first choice for care.
          </p>
          <Link className="button button-outline" href="/about">
            About us
          </Link>
        </div>
      </IntroductionReveal>
    </>
  );
}
