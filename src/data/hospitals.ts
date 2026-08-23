export type ResourceStatus =
  | "Available"
  | "Limited"
  | "Unavailable";

export interface Hospital {
  id: number;
  name: string;
  location: string;
  distance: string;

  latitude: number;
  longitude: number;

  verified: boolean;
  phone: string;
  lastUpdated: string;

  icu: {
    available: number;
    total: number;
    status: ResourceStatus;
  };

  oxygen: {
    cylinders: number;
    status: ResourceStatus;
  };

  blood: {
    units: number;
    status: ResourceStatus;
  };

  ambulance: {
    available: number;
    total: number;
    status: ResourceStatus;
  };
}

export const hospitals: Hospital[] = [
  {
    id: 1,
    name: "City General Hospital",
    location: "Main Road",
    distance: "2.4 km",

    // Demo coordinates
    latitude: 26.1209,
    longitude: 85.3647,

    verified: true,
    phone: "108",
    lastUpdated: "2 minutes ago",

    icu: {
      available: 8,
      total: 20,
      status: "Available",
    },

    oxygen: {
      cylinders: 35,
      status: "Available",
    },

    blood: {
      units: 42,
      status: "Available",
    },

    ambulance: {
      available: 2,
      total: 4,
      status: "Available",
    },
  },

  {
    id: 2,
    name: "District Medical Center",
    location: "Station Road",
    distance: "4.1 km",

    // Demo coordinates
    latitude: 26.1255,
    longitude: 85.3722,

    verified: true,
    phone: "102",
    lastUpdated: "5 minutes ago",

    icu: {
      available: 5,
      total: 15,
      status: "Limited",
    },

    oxygen: {
      cylinders: 18,
      status: "Limited",
    },

    blood: {
      units: 25,
      status: "Available",
    },

    ambulance: {
      available: 1,
      total: 3,
      status: "Limited",
    },
  },

  {
    id: 3,
    name: "Life Care Hospital",
    location: "Hospital Road",
    distance: "5.8 km",

    // Demo coordinates
    latitude: 26.1321,
    longitude: 85.3814,

    verified: true,
    phone: "1098",
    lastUpdated: "8 minutes ago",

    icu: {
      available: 3,
      total: 12,
      status: "Limited",
    },

    oxygen: {
      cylinders: 10,
      status: "Limited",
    },

    blood: {
      units: 18,
      status: "Limited",
    },

    ambulance: {
      available: 0,
      total: 2,
      status: "Unavailable",
    },
  },

  {
    id: 4,
    name: "Emergency Care Center",
    location: "Civil Lines",
    distance: "7.2 km",

    // Demo coordinates
    latitude: 26.1412,
    longitude: 85.3905,

    verified: false,
    phone: "112",
    lastUpdated: "10 minutes ago",

    icu: {
      available: 2,
      total: 10,
      status: "Limited",
    },

    oxygen: {
      cylinders: 5,
      status: "Unavailable",
    },

    blood: {
      units: 8,
      status: "Limited",
    },

    ambulance: {
      available: 1,
      total: 2,
      status: "Limited",
    },
  },
];