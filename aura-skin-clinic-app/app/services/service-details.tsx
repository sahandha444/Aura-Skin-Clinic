"use client";

import { useEffect } from "react";
import { serviceCategories, serviceId } from "./data";
import BeforeAfter from "./before-after";
import AnimatedDetails from "./animated-details";
import { getWhatsAppUrl } from "../whatsapp";
import { aestheticTreatmentDetails, bodyTreatmentDetails, hairTreatmentDetails, treatmentDetails } from "./treatments";

export default function ServiceDetails() {
  useEffect(() => {
    const timers = new Map<HTMLDetailsElement, number>();
    const cancelClose = (panel: HTMLDetailsElement) => {
      window.clearTimeout(timers.get(panel));
      timers.delete(panel);
    };
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const panel = entry.target as HTMLDetailsElement;
        cancelClose(panel);
        if (entry.isIntersecting || !panel.open) continue;
        timers.set(panel, window.setTimeout(() => {
          timers.delete(panel);
          panel.dispatchEvent(new Event("service-collapse"));
        }, 2000));
      }
    });

    const panels = document.querySelectorAll<HTMLDetailsElement>(".treatment-detail");
    const trackPanel = (panel: HTMLDetailsElement) => {
      if (panel.open) {
        observer.observe(panel);
      } else {
        observer.unobserve(panel);
        cancelClose(panel);
      }
    };
    const onToggle = (event: Event) => trackPanel(event.currentTarget as HTMLDetailsElement);
    panels.forEach(panel => {
      panel.addEventListener("toggle", onToggle);
      trackPanel(panel);
    });
    return () => {
      observer.disconnect();
      panels.forEach(panel => panel.removeEventListener("toggle", onToggle));
      timers.forEach(timer => window.clearTimeout(timer));
    };
  }, []);

  useEffect(() => {
    const collapseOtherCategories = (event: Event) => {
      const expanded = (event as CustomEvent<HTMLDetailsElement>).detail;
      document.querySelectorAll<HTMLDetailsElement>(".service-category").forEach(category => {
        if (category !== expanded) category.dispatchEvent(new Event("service-collapse"));
      });
    };
    window.addEventListener("service-category-expand", collapseOtherCategories);
    const reveal = (id: string) => {
      const target = document.getElementById(id);
      const category = target?.closest(".service-category");
      if (!target || !category) return;
      category.dispatchEvent(new Event("service-reveal"));
      if (target !== category) target.dispatchEvent(new Event("service-reveal"));
    };
    const revealCategory = async () => {
      const id = window.location.hash.slice(1);
      reveal(id);
      const target = document.getElementById(id);
      const category = target?.closest(".service-category");
      if (!target || !category || target === category) return;

      // Fragment navigation can run while the treatment is still hidden.
      const motions = [...category.getAnimations(), ...target.getAnimations()];
      await Promise.allSettled(motions.map(motion => motion.finished));
      if (target.isConnected && window.location.hash === `#${id}` && category.hasAttribute("open")) {
        target.scrollIntoView({ block: "start" });
      }
    };
    revealCategory();
    window.addEventListener("hashchange", revealCategory);
    const revealLinkedCategory = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      const id = link?.getAttribute("href")?.slice(1);
      if (id) reveal(id);
    };
    document.addEventListener("click", revealLinkedCategory);
    return () => {
      window.removeEventListener("service-category-expand", collapseOtherCategories);
      window.removeEventListener("hashchange", revealCategory);
      document.removeEventListener("click", revealLinkedCategory);
    };
  }, []);

  return (
    <div className="service-details">
      {serviceCategories.map(category => (
        <AnimatedDetails className="service-category" key={category.id} id={category.id}>
          <summary className="service-category-heading">
            <h2>{category.name}</h2>
            <span className="accordion-icon" aria-hidden="true" />
          </summary>
          <div className="service-treatment-list">
            {category.id === "family-healthcare" ? (
              <ul className="family-service-list">
                {category.services.map(service => <li id={serviceId(category.id, service)} key={service}>{service}</li>)}
              </ul>
            ) : category.services.map(service => {
              const treatment = category.id === "skin"
                ? treatmentDetails[service]
                : category.id === "hair-care" ? hairTreatmentDetails[service]
                : category.id === "body-care" ? bodyTreatmentDetails[service]
                : category.id === "aesthetic" ? aestheticTreatmentDetails[service] : undefined;
              if (!treatment) return <p className="treatment-name" id={serviceId(category.id, service)} key={service}>{service}</p>;
              return (
                <AnimatedDetails className="treatment-detail" id={serviceId(category.id, service)} key={service}>
                  <summary>
                    <h3>{service}</h3>
                    <span className="accordion-icon" aria-hidden="true" />
                  </summary>
                  <div className="treatment-content">
                    <div className="treatment-description">
                      <p className="treatment-intro">{treatment.intro}</p>
                      <p>{treatment.description}</p>
                      <p>{treatment.procedure}</p>
                      <a
                        className="button button-outline"
                        href={getWhatsAppUrl(`Hello Aura, I’d like to know more about ${service} (${category.name}). Could you please share more details?`)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Ask more about ${service} on WhatsApp`}
                      >
                        Ask more about this
                      </a>
                    </div>
                    <BeforeAfter
                      compare={treatment.compare}
                      assetPrefix={treatment.assetPrefix}
                      treatmentName={service}
                      beforeAlt={treatment.beforeAlt}
                      afterAlt={treatment.afterAlt}
                    />
                  </div>
                </AnimatedDetails>
              );
            })}
          </div>
        </AnimatedDetails>
      ))}
    </div>
  );
}
