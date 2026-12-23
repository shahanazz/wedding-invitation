import type { WeddingConfig } from "@/types/wedding";

export const wedding: WeddingConfig = {
  couple: {
    partnerOne: "pooja",
    partnerTwo: "aarav",
  },
  welcomeMessage: "Together with our families, we invite you to celebrate our wedding.",
  weddingDateIso: "2027-02-14T18:30:00+05:30",
  venue: {
    name: "The Palace Gardens",
    address: "Alungal, Palakkad, Kerala, India",
    directionsUrl: "https://www.google.com/maps/search/?api=1&query=Palace+Gardens+Jaipur",
  },
  events: [
    // {
    //   name: "Mehndi",
    //   date: "12 February 2027",
    //   time: "4:00 PM",
    //   location: "Garden Courtyard",
    // },
    {
      name: "Wedding Ceremony",
      date: "14 February 2027",
      time: "6:30 PM",
      location: "The Palace Gardens",
    },
    {
      name: "Reception",
      date: "15 February 2027",
      time: "7:30 PM",
      location: "Grand Ballroom",
    },
  ],
};
