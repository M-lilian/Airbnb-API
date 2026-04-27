export interface Listing {
    id: number;
    title: string;
    description: string;
    location: string;
    pricePerNight: number;
    guests: number;
    type: "apartment" | "house" | "villa" | "cabin";
    amenities: string[];
    rating?: number;
    host: string;
  }
  
  export let listings: Listing[] = [
    {
      id: 1,
      title: "Cozy Downtown Apartment",
      description: "A beautiful apartment in the heart of the city with modern amenities",
      location: "New York, NY",
      pricePerNight: 150,
      guests: 2,
      type: "apartment",
      amenities: ["WiFi", "Kitchen", "Air Conditioning", "Workspace"],
      rating: 4.8,
      host: "johndoe"
    },
    {
      id: 2,
      title: "Luxury Beach Villa",
      description: "Stunning oceanfront villa with private beach access",
      location: "Malibu, CA",
      pricePerNight: 500,
      guests: 8,
      type: "villa",
      amenities: ["WiFi", "Pool", "Kitchen", "Beach Access", "Hot Tub"],
      rating: 4.9,
      host: "mikej"
    },
    {
      id: 3,
      title: "Mountain Cabin Retreat",
      description: "Peaceful cabin surrounded by nature, perfect for a getaway",
      location: "Aspen, CO",
      pricePerNight: 200,
      guests: 4,
      type: "cabin",
      amenities: ["WiFi", "Fireplace", "Kitchen", "Hiking Trails"],
      rating: 4.7,
      host: "mikej"
    }
  ];