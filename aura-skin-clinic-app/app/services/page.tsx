import Image from "next/image";
import { serviceCategories, serviceId } from "./data";
import ServiceDetails from "./service-details";

const categoryImages = ["skin", "hair", "skin", "body", "aesthetic", "family"];
const descriptions = [
  "Treatments for acne, pigmentation, scars and skin health.",
  "Care for hair fall, dandruff and scalp conditions.",
  "Targeted laser treatments for smoother, clearer skin.",
  "Body shaping, skin tightening and diet planning.",
  "Facials, grooming and everyday beauty care.",
  "Everyday medical care for you and your family.",
];

export default function Services() {
  return (
    <div className="services">
      <header className="services-heading">
        <h1>Our services</h1>
        <p>Skin, hair, body and aesthetic treatments. Family healthcare, too.</p>
      </header>
      <nav className="categories" aria-label="Browse service categories">
        {serviceCategories.map((category, index) => (
          <article className="category-card" key={category.id}>
            <div className="category-image">
              <Image
                src={`/services/${categoryImages[index]}.jpg`}
                alt=""
                fill
                sizes="(max-width: 600px) 100vw, (max-width: 1100px) 50vw, 20vw"
                className={`category-photo category-photo-${category.id}`}
              />
            </div>
            <details className="card-toggle">
              <summary aria-label={`Show ${category.name} services`}>
                <span className="category-copy">
                  <strong>{category.name}</strong>
                  <span>{descriptions[index]}</span>
                </span>
              </summary>
            </details>
            <ul className="category-services" aria-label={`${category.name} services`}>
              {category.services.map(service => (
                <li key={service}><a href={`#${serviceId(category.id, service)}`}>{service}</a></li>
              ))}
            </ul>
          </article>
        ))}
      </nav>
      <ServiceDetails />
    </div>
  );
}
