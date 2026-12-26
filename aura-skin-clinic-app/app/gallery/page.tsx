import Image from "next/image";
import Link from "next/link";
import { serviceId } from "../services/data";
import styles from "./gallery.module.css";

export const metadata = { title: "Treatment Gallery | Aura Skin Clinic" };

const photos = [
  { file: "DSC01526", title: "Hydra facial", alt: "A clinician guiding a facial wand across a client's cheek during a Hydra facial", service: "Hydra facial", category: "skin" },
  { file: "DSC01641", title: "Laser hair reduction", alt: "A clinician using a laser handpiece on a client's lower leg", service: "Hair reduction", category: "skin" },
  { file: "DSC01600", title: "LED mask facial", alt: "A client wearing an illuminated facial mask", service: "Hydra facial", category: "skin" },
  { file: "DSC01574", title: "Facial treatment", alt: "A clinician positioning a handheld device beside a client's nose", service: "Hydra facial", category: "skin" },
  { file: "DSC01404", title: "Pedicure", alt: "A therapist massaging a client's ankle during foot care", service: "Pedicure", category: "aesthetic" },
  { file: "DSC01487", title: "Manicure", alt: "An overhead view of a therapist massaging a client's fingers during a manicure", service: "Manicure", category: "aesthetic", wide: true },
  { file: "DSC01474", title: "Manicure", alt: "A therapist caring for a client's hands beside a manicure kit", service: "Manicure", category: "aesthetic" },
];

export default function Gallery() {
  return (
    <div className={styles.gallery}>
      <header className="contact-heading">
        <h1>Treatment <em>gallery</em></h1>
        <p>A closer look at our treatments and care at Aura.</p>
      </header>
      <ul className={styles.grid}>
        {photos.map(photo => (
          <li key={photo.file} className={photo.wide ? styles.wide : undefined}>
            <Link className={styles.card} href={`/services#${serviceId(photo.category, photo.service)}`}>
              <Image
                src={`/gallery/${photo.file}.png`}
                alt={photo.alt}
                fill
                sizes={photo.wide ? "(max-width: 950px) 90vw, 45vw" : "(max-width: 540px) 90vw, (max-width: 950px) 45vw, 23vw"}
              />
              <span className={styles.caption}>
                <strong>{photo.title}</strong>
                <span>View {photo.service.toLowerCase()} <span aria-hidden="true">↗</span></span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
