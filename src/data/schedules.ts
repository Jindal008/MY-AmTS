export interface RouteTiming {
  departure: string;
  isPeak: boolean;
}

export interface RouteDetail {
  route: string;
  name: string;
  origin: string;
  destination: string;
  firstBus: string;
  lastBus: string;
  frequency: {
    peak: string;
    offPeak: string;
  };
  timings: string[];
  stops?: string[];
}

export const BUS_ROUTES: RouteDetail[] = [
  {
    route: "101",
    name: "Lal Darwaja - SG Highway",
    origin: "Lal Darwaja",
    destination: "SG Highway",
    firstBus: "06:00 AM",
    lastBus: "11:00 PM",
    frequency: { peak: "10 min", offPeak: "20 min" },
    timings: ["06:00 AM", "06:20 AM", "06:40 AM", "07:00 AM", "07:10 AM", "07:20 AM", "07:30 AM", "07:40 AM", "07:50 AM", "08:00 AM", "08:10 AM", "08:20 AM", "08:30 AM", "08:40 AM", "08:50 AM", "09:00 AM", "09:10 AM", "09:20 AM", "09:30 AM", "09:40 AM", "09:50 AM", "10:00 AM", "10:20 AM", "10:40 AM", "11:00 AM", "11:20 AM", "11:40 AM", "12:00 PM", "12:20 PM", "12:40 PM", "01:00 PM", "01:20 PM", "01:40 PM", "02:00 PM", "02:20 PM", "02:40 PM", "03:00 PM", "03:20 PM", "03:40 PM", "04:00 PM", "04:20 PM", "04:40 PM", "05:00 PM", "05:10 PM", "05:20 PM", "05:30 PM", "05:40 PM", "05:50 PM", "06:00 PM", "06:10 PM", "06:20 PM", "06:30 PM", "06:40 PM", "06:50 PM", "07:00 PM", "07:10 PM", "07:20 PM", "07:30 PM", "07:40 PM", "07:50 PM", "08:00 PM", "08:20 PM", "08:40 PM", "09:00 PM", "09:20 PM", "09:40 PM", "10:00 PM", "10:30 PM", "11:00 PM"],
    stops: ["Lal Darwaja Terminus", "Nehru Bridge", "Town Hall / Ellisbridge", "Navrangpura Bus Stand", "Gujarat University", "Memnagar Fire Station", "Gurukul", "Thaltej Char Rasta", "SG Highway (ISKCON Cross Road)"]
  },
  {
    route: "202",
    name: "Kalupur - Satellite",
    origin: "Kalupur",
    destination: "Satellite",
    firstBus: "05:30 AM",
    lastBus: "11:30 PM",
    frequency: { peak: "08 min", offPeak: "15 min" },
    timings: ["05:30 AM", "05:45 AM", "06:00 AM", "06:15 AM", "06:30 AM", "06:45 AM", "07:00 AM", "07:08 AM", "07:16 AM", "07:24 AM", "07:32 AM", "07:40 AM", "07:48 AM", "07:56 AM", "08:04 AM", "08:12 AM", "08:20 AM", "08:28 AM", "08:36 AM", "08:44 AM", "08:52 AM", "09:00 AM", "09:15 AM", "09:30 AM", "09:45 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM", "10:00 PM", "11:00 PM", "11:30 PM"],
    stops: ["Kalupur Railway Station", "Sarangpur Darwaja", "Astodia Darwaja", "Geeta Mandir / ST Stand", "Paldi Cross Road", "Vasna Terminus", "Shyamal Cross Road", "Shivranjani Cross Road", "Satellite (Star Bazaar/Jodhpur Char Rasta)"]
  },
  {
    route: "303",
    name: "Bopal - Vastrapur",
    origin: "Bopal",
    destination: "Vastrapur",
    firstBus: "06:30 AM",
    lastBus: "10:30 PM",
    frequency: { peak: "15 min", offPeak: "25 min" },
    timings: ["06:30 AM", "06:55 AM", "07:20 AM", "07:45 AM", "08:00 AM", "08:15 AM", "08:30 AM", "08:45 AM", "09:00 AM", "09:25 AM", "09:50 AM", "10:15 AM", "10:40 AM", "11:05 AM", "11:30 AM", "12:00 PM", "12:30 PM", "01:00 PM", "01:30 PM", "02:00 PM", "02:30 PM", "03:00 PM", "03:30 PM", "04:00 PM", "04:30 PM", "05:00 PM", "05:15 PM", "05:30 PM", "05:45 PM", "06:00 PM", "06:15 PM", "06:30 PM", "06:45 PM", "07:00 PM", "07:25 PM", "07:50 PM", "08:15 PM", "08:40 PM", "09:05 PM", "09:30 PM", "10:00 PM", "10:30 PM"],
    stops: ["Bopal Gam", "Bopal Approach / BRTS", "Vakil Saheb Bridge", "ISKCON Cross Road", "Ramdevnagar", "Mansi Cross Road", "Vastrapur Lake / IIM Road"]
  },
  {
    route: "404",
    name: "RTO - Naroda",
    origin: "RTO",
    destination: "Naroda",
    firstBus: "06:00 AM",
    lastBus: "11:00 PM",
    frequency: { peak: "12 min", offPeak: "20 min" },
    timings: ["06:00 AM", "06:20 AM", "06:40 AM", "07:00 AM", "07:12 AM", "07:24 AM", "07:36 AM", "07:48 AM", "08:00 AM", "08:30 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM", "10:00 PM", "11:00 PM"],
    stops: ["RTO Circle", "Subhash Bridge", "Shahibaug Underbridge", "Camp Hanuman", "Civil Hospital (Asarwa)", "Memco Cross Road", "Naroda Patiya", "Naroda Gam Terminus"]
  },
  {
    route: "505",
    name: "Gulbai Tekra - Airport",
    origin: "Gulbai Tekra",
    destination: "Airport",
    firstBus: "06:00 AM",
    lastBus: "10:00 PM",
    frequency: { peak: "20 min", offPeak: "40 min" },
    timings: ["06:00 AM", "06:40 AM", "07:20 AM", "07:40 AM", "08:00 AM", "08:20 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM", "10:00 PM"],
    stops: ["Gulbai Tekra", "Panchavati Cross Road", "Swastik Char Rasta (CG Road)", "Stadium Cross Road", "Usmanpura", "Vadaj Terminus", "Subhash Bridge", "Airport Circle / Taj Skyline", "SVPI Airport Terminal"]
  },
  {
    route: "606",
    name: "Maninagar - Gandhinagar",
    origin: "Maninagar",
    destination: "Gandhinagar",
    firstBus: "05:30 AM",
    lastBus: "10:30 PM",
    frequency: { peak: "30 min", offPeak: "60 min" },
    timings: ["05:30 AM", "06:00 AM", "06:30 AM", "07:00 AM", "07:30 AM", "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "05:30 PM", "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM", "10:30 PM"],
    stops: ["Maninagar Railway Station", "Kankaria Telephone Exchange", "Raipur Darwaja", "Kalupur Station", "Delhi Darwaja", "RTO Circle", "Visat Petrol Pump (Sabarmati)", "Chandkheda", "Koba Circle", "Infocity", "Pathikashram Terminus (Gandhinagar)"]
  },
  {
    route: "151",
    name: "Lal Darwaja - Sanand",
    origin: "Lal Darwaja",
    destination: "Sanand",
    firstBus: "06:30 AM",
    lastBus: "09:30 PM",
    frequency: { peak: "20 min", offPeak: "40 min" },
    timings: ["06:30 AM", "07:10 AM", "07:50 AM", "08:10 AM", "08:30 AM", "08:50 AM", "09:10 AM", "09:50 AM", "10:30 AM", "11:10 AM", "11:50 AM", "12:30 PM", "01:10 PM", "01:50 PM", "02:30 PM", "03:10 PM", "03:50 PM", "04:30 PM", "05:10 PM", "05:30 PM", "05:50 PM", "06:10 PM", "06:50 PM", "07:30 PM", "08:10 PM", "08:50 PM", "09:30 PM"],
    stops: ["Lal Darwaja Terminus", "Town Hall", "Paldi", "Vasna", "Sarkhej", "Ujala Circle", "Sanand Gam"]
  },
  {
    route: "1",
    name: "Jamalpur - Lal Darwaja",
    origin: "Jamalpur",
    destination: "Lal Darwaja",
    firstBus: "05:30 AM",
    lastBus: "11:30 PM",
    frequency: { peak: "05 min", offPeak: "10 min" },
    timings: ["05:30 AM", "05:40 AM", "05:50 AM", "06:00 AM", "06:10 AM", "06:20 AM", "06:30 AM", "06:40 AM", "06:50 AM", "07:00 AM", "07:05 AM", "07:10 AM", "07:15 AM", "07:20 AM", "07:25 AM", "07:30 AM", "07:35 AM", "07:40 AM", "07:45 AM", "07:50 AM", "07:55 AM", "08:00 AM", "08:05 AM", "08:10 AM", "08:15 AM", "08:20 AM", "08:25 AM", "08:30 AM", "08:35 AM", "08:40 AM", "08:45 AM", "08:50 AM", "08:55 AM", "09:00 AM", "09:10 AM", "09:20 AM", "09:30 AM", "09:40 AM", "09:50 AM", "10:00 AM", "10:10 AM", "10:20 AM", "10:30 AM", "10:40 AM", "10:50 AM", "11:00 AM", "11:10 AM", "11:20 AM", "11:30 AM", "11:40 AM", "11:50 AM", "12:00 PM", "12:10 PM", "12:20 PM", "12:30 PM", "12:40 PM", "12:50 PM", "01:00 PM", "01:10 PM", "01:20 PM", "01:30 PM", "01:40 PM", "01:50 PM", "02:00 PM", "02:10 PM", "02:20 PM", "02:30 PM", "02:40 PM", "02:50 PM", "03:00 PM", "03:10 PM", "03:20 PM", "03:30 PM", "03:40 PM", "03:50 PM", "04:00 PM", "04:10 PM", "04:20 PM", "04:30 PM", "04:40 PM", "04:50 PM", "05:00 PM", "05:05 PM", "05:10 PM", "05:15 PM", "05:20 PM", "05:25 PM", "05:30 PM", "05:35 PM", "05:40 PM", "05:45 PM", "05:50 PM", "05:55 PM", "06:00 PM", "06:05 PM", "06:10 PM", "06:15 PM", "06:20 PM", "06:25 PM", "06:30 PM", "06:35 PM", "06:40 PM", "06:45 PM", "06:50 PM", "06:55 PM", "07:00 PM", "07:10 PM", "07:20 PM", "07:30 PM", "07:40 PM", "07:50 PM", "08:00 PM", "08:10 PM", "08:20 PM", "08:30 PM", "08:40 PM", "08:50 PM", "09:00 PM", "09:10 PM", "09:20 PM", "09:30 PM", "09:40 PM", "09:50 PM", "10:00 PM", "10:10 PM", "10:20 PM", "10:30 PM", "10:40 PM", "10:50 PM", "11:00 PM", "11:15 PM", "11:30 PM"],
    stops: ["Jamalpur Terminus", "Raipur Darwaja", "Astodia Darwaja", "Sarangpur", "Kalupur Railway Station", "Delhi Darwaja", "Lal Darwaja Terminus"]
  },
  {
    route: "401",
    name: "Maninagar - Vasna",
    origin: "Maninagar",
    destination: "Vasna",
    firstBus: "06:00 AM",
    lastBus: "10:30 PM",
    frequency: { peak: "10 min", offPeak: "20 min" },
    timings: ["06:00 AM", "06:20 AM", "06:40 AM", "07:00 AM", "07:10 AM", "07:20 AM", "07:30 AM", "07:40 AM", "07:50 AM", "08:00 AM", "08:30 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM", "10:00 PM", "10:30 PM"],
    stops: ["Maninagar Railway Station", "Jawahar Chowk", "Khokhra Circle", "Hatkeshwar", "CTM", "Paldi", "Vasna Terminus"]
  },
  {
    route: "501",
    name: "RTO - Naroda",
    origin: "RTO",
    destination: "Naroda",
    firstBus: "06:15 AM",
    lastBus: "10:45 PM",
    frequency: { peak: "15 min", offPeak: "30 min" },
    timings: ["06:15 AM", "06:45 AM", "07:15 AM", "07:30 AM", "07:45 AM", "08:00 AM", "08:30 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM", "10:00 PM", "10:45 PM"],
    stops: ["RTO Circle", "Sabarmati", "Civil Hospital", "Memco Cross Road", "Naroda Patiya", "Naroda Gam Terminus"]
  },
  {
    route: "135",
    name: "Lal Darwaja - Bhakti Circle",
    origin: "Lal Darwaja",
    destination: "Bhakti Circle",
    firstBus: "06:00 AM",
    lastBus: "10:00 PM",
    frequency: { peak: "15 min", offPeak: "30 min" },
    timings: ["06:00 AM", "06:30 AM", "07:00 AM", "07:15 AM", "07:30 AM", "07:45 AM", "08:00 AM", "08:15 AM", "08:30 AM", "09:00 AM", "09:30 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "05:15 PM", "05:30 PM", "05:45 PM", "06:00 PM", "06:30 PM", "07:00 PM", "08:00 PM", "09:00 PM", "10:00 PM"],
    stops: ["Lal Darwaja", "Delhi Darwaja", "Asarwa Container", "Memco", "Naroda Patiya", "Bhakti Circle"]
  },
  {
    route: "136",
    name: "G.E.B. Naroda - Sattadhar Society",
    origin: "G.E.B. Naroda",
    destination: "Sattadhar Society",
    firstBus: "06:15 AM",
    lastBus: "10:15 PM",
    frequency: { peak: "15 min", offPeak: "30 min" },
    timings: ["06:15 AM", "06:45 AM", "07:15 AM", "07:30 AM", "07:45 AM", "08:00 AM", "08:15 AM", "08:30 AM", "08:45 AM", "09:15 AM", "09:45 AM", "10:15 AM", "11:15 AM", "12:15 PM", "01:15 PM", "02:15 PM", "03:15 PM", "04:15 PM", "05:15 PM", "05:30 PM", "05:45 PM", "06:00 PM", "06:15 PM", "06:45 PM", "07:15 PM", "08:15 PM", "09:15 PM", "10:15 PM"],
    stops: ["G.E.B. Naroda", "Naroda Patiya", "Memco", "Civil Hospital", "Delhi Darwaja", "Income Tax", "Sattadhar Society"]
  },
  {
    route: "130/4",
    name: "Manmohan Park - Vadaj Char Rasta",
    origin: "Manmohan Park",
    destination: "Vadaj Char Rasta",
    firstBus: "06:30 AM",
    lastBus: "10:30 PM",
    frequency: { peak: "20 min", offPeak: "45 min" },
    timings: ["06:30 AM", "07:00 AM", "07:20 AM", "07:40 AM", "08:00 AM", "08:20 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "05:20 PM", "05:40 PM", "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM", "10:00 PM", "10:30 PM"],
    stops: ["Manmohan Park", "Odhav Terminal", "Soni Ni Chali", "Rakhiyal", "Sarangpur", "Kalupur Station", "Vadaj Char Rasta"]
  },
  {
    route: "52/2",
    name: "Maninagar - Sarita Residency",
    origin: "Maninagar",
    destination: "Sarita Residency",
    firstBus: "06:00 AM",
    lastBus: "11:00 PM",
    frequency: { peak: "12 min", offPeak: "25 min" },
    timings: ["06:00 AM", "06:25 AM", "06:50 AM", "07:15 AM", "07:27 AM", "07:39 AM", "07:51 AM", "08:03 AM", "08:15 AM", "08:40 AM", "09:05 AM", "09:30 AM", "10:00 AM", "11:00 AM", "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM", "05:12 PM", "05:24 PM", "05:36 PM", "05:48 PM", "06:00 PM", "06:25 PM", "06:50 PM", "07:15 PM", "08:00 PM", "09:00 PM", "10:00 PM", "11:00 PM"],
    stops: ["Maninagar Railway Station", "Swaminarayan Temple", "Jawahar Chowk", "Khokhra Circle", "Hatkeshwar", "CTM", "Sarita Residency"]
  }
];

export const TERMINALS = [
  "Lal Darwaja",
  "Kalupur",
  "Jamalpur",
  "Maninagar",
  "RTO",
  "Bopal",
  "Sarkhej",
  "Vasna",
  "Naroda",
  "Bhakti Circle",
  "G.E.B. Naroda",
  "Sattadhar Society",
  "Manmohan Park",
  "Vadaj Char Rasta",
  "Sarita Residency"
];
