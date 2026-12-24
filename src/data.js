export const SERVICES = {
  TV: "📺",
  Electrician: "💡",
  Plumber: "🚿",
  AC: "❄️",
  Fridge: "🧊",
  Vehicle: "🛵",
};
const t = (id, name, service, area, rating, years, price) => ({
  id,
  name,
  service,
  area,
  rating,
  years,
  price,
  phone: `00000 0000${id}`,
  available: id % 3 !== 0,
  status: "approved",
});
// Demo (fake) technicians
export const SEED = [
  t(1, "Demo Ramesh", "TV", "Sadar", 4.8, 9, 250),
  t(2, "Demo Salim", "Electrician", "Dharampeth", 4.7, 7, 200),
  t(3, "Demo Priya", "AC", "Manish Nagar", 4.9, 6, 400),
  t(4, "Demo Vijay", "Plumber", "Sadar", 4.5, 11, 200),
  t(5, "Demo Anil", "Vehicle", "Wardha Road", 4.6, 8, 300),
  t(6, "Demo Sunita", "Fridge", "Dharampeth", 4.4, 5, 300),
  t(7, "Demo Irfan", "TV", "Manish Nagar", 4.3, 4, 200),
  t(8, "Demo Kiran", "Electrician", "Wardha Road", 4.6, 10, 250),
];
// Problem Doctor: [question/answer, likely issue, min ₹, max ₹]
export const DOCTOR = {
  TV: [
    ["Sound aati hai, picture nahi", "Backlight ya display panel", 800, 3500],
    ["Bilkul on nahi hota", "Power board ya fuse", 400, 1800],
    ["Remote kaam nahi karta", "Remote ya sensor", 150, 600],
  ],
  Electrician: [
    ["Pankha dheere chalta hai", "Capacitor", 150, 400],
    ["Baar baar trip hota hai", "Wiring ya MCB fault", 300, 1500],
    ["Switch board garam hota hai", "Loose connection", 200, 700],
  ],
  Plumber: [
    ["Nal se paani tapakta hai", "Washer ya cartridge", 150, 500],
    ["Drain jam hai", "Blockage", 250, 900],
  ],
  AC: [
    ["Thanda nahi karta", "Gas leak ya gandi coil", 600, 2800],
    ["Paani tapakta hai", "Drain pipe jam", 300, 800],
  ],
  Fridge: [
    ["Cooling kam hai", "Thermostat ya gas", 500, 2500],
    ["Zyada aawaaz", "Fan ya compressor mount", 300, 1200],
  ],
  Vehicle: [
    ["Start nahi hoti", "Battery ya spark plug", 200, 2500],
    ["Puncture", "Tyre repair", 100, 400],
  ],
};
