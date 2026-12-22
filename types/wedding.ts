export type WeddingEvent = {
  name: string;
  date: string;
  time: string;
  location: string;
  description?: string;
};

export type WeddingConfig = {
  couple: {
    partnerOne: string;
    partnerTwo: string;
  };
  welcomeMessage: string;
  weddingDateIso: string;
  venue: {
    name: string;
    address: string;
    directionsUrl: string;
  };
  events: WeddingEvent[];
};
