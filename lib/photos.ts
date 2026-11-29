/**
 * Shared and page images with the exact file names, alt text and ratios from
 * diamond/_images-master-list.md. Use as <SiteImage {...photos.loading} />.
 */
const photo = (src: string, alt: string, ratio = "3/2") => ({ src, alt, ratio });

export const photos = {
  // Brand
  crewAndTruck: photo("diamond-movers-crew-and-truck-uae.webp", "Diamond Movers and Packers crew standing with their branded moving pickup truck"),
  truckOnRoad: photo("diamond-movers-moving-truck-on-road-uae.webp", "Diamond Movers and Packers pickup truck on a UAE road during a house move"),
  materialsSet: photo("diamond-movers-packing-materials-set.webp", "Moving boxes, bubble wrap, furniture covers and tape used by Diamond Movers and Packers", "4/3"),
  // Service library
  packing: photo("professional-packing-service-uae.webp", "Mover wrapping household items in bubble wrap before a move"),
  dismantling: photo("furniture-dismantling-and-reassembly.webp", "Movers dismantling a wardrobe for transport during a UAE relocation"),
  loading: photo("loading-furniture-into-moving-truck.webp", "Movers loading wrapped furniture into a moving truck"),
  unpacking: photo("unpacking-and-furniture-placement.webp", "Movers unpacking boxes and placing furniture in a new home"),
  fragile: photo("fragile-items-protective-wrapping.webp", "Fragile glassware and artwork wrapped for protection before transport"),
  storage: photo("secure-storage-facility-uae.webp", "Household furniture and boxes in a secure storage facility"),
  officeRelocation: photo("office-relocation-uae.webp", "Office movers handling desks and equipment during a business relocation"),
  villaRelocation: photo("villa-relocation-uae.webp", "Movers relocating furniture from a large family villa"),
  highRise: photo("apartment-move-high-rise-uae.webp", "Apartment movers carrying furniture through a high-rise building"),
  serviceLift: photo("movers-loading-service-elevator.webp", "Movers loading wrapped furniture into a building service elevator"),
  stairs: photo("movers-carrying-furniture-up-stairs.webp", "Movers carrying furniture up a staircase in a building without a service lift"),
  singleItem: photo("single-item-furniture-move.webp", "Movers transporting a single large item of furniture"),
  cargoPallets: photo("cargo-and-shipping-services-uae.webp", "Palletised cargo being prepared for shipping in the UAE"),
  survey: photo("moving-survey-and-consultation.webp", "Moving consultant surveying a home and preparing a written quote"),
  writtenQuote: photo("moving-quote-written-estimate.webp", "Written itemised moving quote being handed to a customer"),
  roomProtection: photo("room-protection-floor-and-door-covers.webp", "Floor runners and door protectors fitted before a move begins"),
  checklist: photo("moving-checklist-and-labelled-boxes.webp", "Labelled moving boxes and a room-by-room moving checklist", "4/3"),
  // Service page heroes
  homeHero: photo("home-movers-and-packers-dubai.webp", "Home movers and packers handling a family relocation in Dubai"),
  villaHero: photo("villa-movers-dubai.webp", "Villa movers in Dubai carrying wrapped furniture from a large home"),
  apartmentHero: photo("apartment-movers-dubai.webp", "Apartment movers in Dubai moving furniture from a high-rise building"),
  officeHero: photo("office-movers-dubai.webp", "Office movers in Dubai relocating workstations and equipment"),
  furnitureHero: photo("furniture-movers-dubai.webp", "Furniture movers in Dubai handling large household items"),
  packingHero: photo("packing-and-unpacking-services-dubai.webp", "Packing and unpacking services in Dubai for household belongings"),
  storageHero: photo("storage-services-dubai.webp", "Storage services in Dubai for household and office belongings"),
  cargoHero: photo("cargo-services-dubai.webp", "Cargo services in Dubai for household and commercial shipments"),
  servicesHero: photo("moving-services-dubai-overview.webp", "Diamond Movers and Packers providing moving services across Dubai"),
};
