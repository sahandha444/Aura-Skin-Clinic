export function serviceId(category: string, service: string) {
  return category + "-" + service.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

export const serviceCategories = [
  {
    "name": "Skin",
    "id": "skin",
    "services": [
      "Laser pigmentation removal",
      "Hair reduction",
      "Skin tightening",
      "Warts, corns and calluses removal",
      "Tattoo removal",
      "PRP/PRF face treatment",
      "Face lifting",
      "Microdermabrasion",
      "Hydra facial",
      "Vitiligo",
      "Psoriasis",
      "Microneedling",
      "Hyperhidrosis",
      "Acne treatments",
      "Scar treatments"
    ]
  },
  {
    "name": "Hair care",
    "id": "hair-care",
    "services": [
      "Dandruff",
      "Hair fall",
      "Scalp psoriasis",
      "Hair PRP/PRF",
      "Micro needling",
      "High frequency"
    ]
  },
  {
    "name": "Laser",
    "id": "laser",
    "services": [
      "Laser pigmentation removal",
      "Laser hair reduction",
      "Laser tattoo removal",
      "Laser skin resurfacing"
    ]
  },
  {
    "name": "Body care",
    "id": "body-care",
    "services": [
      "Skin tightening",
      "Body shaping",
      "Fat reduction",
      "Diet planning",
      "RF/ ultrasound",
      "Management of allergic conditions"
    ]
  },
  {
    "name": "Aesthetic",
    "id": "aesthetic",
    "services": [
      "Facials",
      "Cleanup",
      "Manicure",
      "Pedicure",
      "Waxing",
      "Threading"
    ]
  },
  {
    "name": "Family healthcare",
    "id": "family-healthcare",
    "services": [
      "Disease management",
      "Wound care",
      "Suturing",
      "Wound management",
      "Rheumatology (joint care)",
      "Emergency care",
      "Pediatrics",
      "ENT",
      "Ear wash",
      "Sports medicine",
      "Fitness certificate",
      "ECG",
      "Blood sugar",
      "Blood pressure"
    ]
  }
];
