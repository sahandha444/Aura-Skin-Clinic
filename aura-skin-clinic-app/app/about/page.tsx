import type { Metadata } from "next";
import Image from "next/image";
import doctor from "../../public/logo/doctor.jpeg";
import clinicFront from "../../public/about/clinic1.jpg";
import clinicEntrance from "../../public/about/clinic2.jpg";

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
          <p>Aura is located at No. 82, Sri Rathanapala Mawatha in Issadeen town, Akuressa Road, Matara, Sri Lanka.</p>
        </div>
        <div className="about-clinic-photos">
          <Image
            src={clinicFront}
            alt="Front of Aura Clinic with its red sign and window displays"
            sizes="(max-width: 700px) 52vw, (max-width: 1150px) 30vw, 21rem"
          />
          <Image
            src={clinicEntrance}
            alt="Street view of the steps leading to Aura Clinic’s entrance"
            sizes="(max-width: 700px) 38vw, (max-width: 1150px) 22vw, 15rem"
          />
        </div>
      </section>

    </div>
  );
}
