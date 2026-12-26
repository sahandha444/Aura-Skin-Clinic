import type { Metadata } from "next";
import Image from "next/image";
import doctor from "../../public/logo/doctor.jpeg";

export const metadata: Metadata = {
  title: "About Aura | Family Healthcare & Skin Clinic in Matara",
  description: "Meet Dr. Samantha Weththasinghe and learn about Aura Family Health Care & Skin Clinic in Issadeen town, Akuressa Road, Matara, Sri Lanka.",
};

export default function About() {
  return (
    <div className="about-page">
      <header className="about-heading">
        <h1>About <em>Aura</em></h1>
        <p>Your doctor, your trusted care...</p>
      </header>

      <section className="about-doctor" aria-labelledby="about-doctor-title">
        <figure className="about-doctor-photo">
          <Image src={doctor} alt="Dr. Samantha Weththasinghe seated at his clinic desk" sizes="(max-width: 700px) 90vw, 40vw" preload />
        </figure>
        <div className="about-copy">
          <h2 id="about-doctor-title">Dr. Samantha Weththasinghe</h2>
          <div className="about-doctor-bio">
            <ul>
              <li><span className="about-qualification">MBBS (Karapitiya)</span></li>
              <li><span className="about-qualification">FCAM (India)</span></li>
            </ul>
            <p>Local and foreign qualifications with 20+ years of experience.</p>
            <p>All clinical assessments, treatment planning and procedures are performed by the doctor, ensuring professional medical supervision , patient safety and continuity of care at every stage. </p>
          </div>
        </div>
      </section>

      <section className="about-clinic" aria-labelledby="about-clinic-title">
        <div className="about-copy">
          <h2 id="about-clinic-title">Our clinic in Issadeen Town</h2>
          <p>Aura is located on Sri Rathanapala Mawatha in Issadeen town, Akuressa Road, Matara, Sri Lanka.</p>
        </div>
        <div className="about-visit-details">
          <h3>Aura Family Health Care &amp; Skin Clinic</h3>
          <address>No. 82, Sri Rathanapala Mawatha<br />Issadeen town, Akuressa Road, Matara, Sri Lanka</address>
        </div>
      </section>

    </div>
  );
}
