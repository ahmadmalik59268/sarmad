import { STITCH_IMAGES } from "./images";
import { TransferRoute } from "../types";


export const TRANSFER_ROUTES: TransferRoute[] = [
	{
		id: "jed-makkah",
		type: "airport",
		from: "Jeddah Airport (JED)",
		to: "Makkah Hotel",
		label: "Jeddah Airport to Makkah Hotel",
		distanceKm: 95,
		durationLabel: "75–90 mins",
		baseFareSar: 200,
		popular: true,
		highlights: [
			"Arrivals gate meet & greet with name sign",
			"Flight tracking included at no extra fee",
			"Direct drop-off to your Makkah hotel lobby"
		],
		image: STITCH_IMAGES.serviceAirport
	},
	{
		id: "jed-madinah",
		type: "airport",
		from: "Jeddah Airport (JED)",
		to: "Madinah Hotel",
		label: "Jeddah Airport to Madinah Hotel",
		distanceKm: 415,
		durationLabel: "4 hrs 15 mins",
		baseFareSar: 520,
		popular: true,
		highlights: [
			"Direct expressway transfer from JED terminals",
			"Complimentary rest & prayer stops on request",
			"Spacious trunk space for international luggage"
		],
		image: STITCH_IMAGES.serviceIntercity
	},
	{
		id: "jed-jeddah-city",
		type: "airport",
		from: "Jeddah Airport (JED)",
		to: "Jeddah City Hotel / Corniche",
		label: "Jeddah Airport to Jeddah City",
		distanceKm: 28,
		durationLabel: "25–35 mins",
		baseFareSar: 120,
		highlights: [
			"Terminal 1, North Terminal & Hajj Terminal",
			"24/7 rapid pickup for late-night arrivals",
			"Fixed agreed fare with zero meter surprises"
		],
		image: STITCH_IMAGES.coverageJeddahCity
	},
	{
		id: "med-madinah",
		type: "airport",
		from: "Madinah Airport (MED)",
		to: "Madinah Hotel",
		label: "Madinah Airport to Madinah Hotel",
		distanceKm: 22,
		durationLabel: "25 mins",
		baseFareSar: 130,
		popular: true,
		highlights: [
			"Direct pickup outside Prince Mohammad Airport",
			"Drop-off right near Al-Masjid an-Nabawi",
			"Waiting buffer included for customs & baggage"
		],
		image: STITCH_IMAGES.coverageMadinah
	},
	{
		id: "makkah-jed-return",
		type: "airport",
		from: "Makkah Hotel",
		to: "Jeddah Airport (JED)",
		label: "Makkah Hotel to Jeddah Airport",
		distanceKm: 95,
		durationLabel: "75–90 mins",
		baseFareSar: 200,
		highlights: [
			"Prompt hotel lobby pickup timed to your flight",
			"Room for Zamzam water & departure suitcases",
			"Drop-off at your exact departure terminal"
		],
		image: STITCH_IMAGES.coverageJeddahAirport
	},
	{
		id: "makkah-madinah",
		type: "intercity",
		from: "Makkah",
		to: "Madinah",
		label: "Makkah to Madinah Hotel",
		distanceKm: 450,
		durationLabel: "4 hrs 30 mins",
		baseFareSar: 450,
		popular: true,
		highlights: [
			"Hotel-to-hotel private door-to-door transfer",
			"Optional Miqat Dhul Hulayfah / rest stop",
			"Quiet highway ride with cold bottled water"
		],
		image: STITCH_IMAGES.serviceIntercity
	},
	{
		id: "madinah-makkah",
		type: "intercity",
		from: "Madinah",
		to: "Makkah",
		label: "Madinah to Makkah (via Miqat)",
		distanceKm: 455,
		durationLabel: "4 hrs 45 mins",
		baseFareSar: 470,
		popular: true,
		viaStop: "Dhul Hulayfah (Abyar Ali) Miqat Stop Included",
		highlights: [
			"Includes 30-minute stop at Abyar Ali Miqat for Ihram",
			"Direct arrival to your Makkah hotel near Haram",
			"Flexible rest breaks for families & elders"
		],
		image: STITCH_IMAGES.coverageMakkah
	},
	{
		id: "makkah-madinah-badr",
		type: "intercity",
		from: "Makkah",
		to: "Madinah",
		label: "Makkah to Madinah via Badr",
		distanceKm: 520,
		durationLabel: "6 hrs (incl. Ziyarat)",
		baseFareSar: 620,
		viaStop: "Historic Battle of Badr Stopover",
		highlights: [
			"Visit Badr Battlefield, Shuhada Mosque & Jabal Malaika",
			"Uninterrupted prayer & reflection time",
			"Direct onward transfer to your Madinah hotel"
		],
		image: STITCH_IMAGES.serviceBadr
	},
	{
		id: "madinah-jeddah",
		type: "intercity",
		from: "Madinah",
		to: "Jeddah",
		label: "Madinah to Jeddah City / Airport",
		distanceKm: 415,
		durationLabel: "4 hrs 15 mins",
		baseFareSar: 520,
		popular: true,
		highlights: [
			"Smooth expressway journey to Jeddah or JED Airport",
			"Ideal for departure flights after Madinah stay",
			"Scheduled rest stops along Al-Hijrah Highway"
		],
		image: STITCH_IMAGES.coverageJeddahCity
	},
	{
		id: "makkah-taif",
		type: "intercity",
		from: "Makkah",
		to: "Taif",
		label: "Makkah to Taif (One-Way or Return)",
		distanceKm: 90,
		durationLabel: "1 hr 30 mins",
		baseFareSar: 280,
		highlights: [
			"Scenic Al-Hada mountain pass ascent",
			"Visit Masjid Abdullah Ibn Abbas & rose farms",
			"Optional Qarn Al-Manazil Miqat stop"
		],
		image: STITCH_IMAGES.serviceTaif
	},
	{
		id: "makkah-station",
		type: "local",
		from: "Makkah Haramain Train Station",
		to: "Makkah Hotel",
		label: "Makkah Train Station to Hotel",
		distanceKm: 10,
		durationLabel: "15–20 mins",
		baseFareSar: 90,
		highlights: [
			"Pickup synced to Haramain High-Speed Rail arrival",
			"Luggage assistance right outside station gates",
			"Direct drop-off to hotel entrance"
		],
		image: STITCH_IMAGES.serviceCityRides
	},
	{
		id: "madinah-station",
		type: "local",
		from: "Madinah Haramain Train Station",
		to: "Madinah Hotel",
		label: "Madinah Train Station to Hotel",
		distanceKm: 12,
		durationLabel: "18 mins",
		baseFareSar: 90,
		highlights: [
			"Smooth station-to-hotel transfer near Haram",
			"No waiting in station taxi queues",
			"Fixed pre-agreed rate"
		],
		image: STITCH_IMAGES.serviceCityRides
	}
];

export const AIRPORT_LOCATIONS: string[] = [
	"King Abdulaziz Int'l Airport (JED) — Terminal 1",
	"King Abdulaziz Int'l Airport (JED) — North Terminal",
	"King Abdulaziz Int'l Airport (JED) — Hajj Terminal",
	"Prince Mohammad Bin Abdulaziz Airport (MED)",
	"Taif Regional Airport (TIF)"
];
export const DROPOFF_DESTINATIONS: string[] = [
	"Makkah Hotel (Haram Area / Clock Tower)",
	"Makkah Hotel (Aziziyah / Kudai / Zahir)",
	"Madinah Hotel (Central Haram Area)",
	"Jeddah City Hotel / Corniche",
	"Makkah Haramain Train Station",
	"Madinah Haramain Train Station"
];
export const CITIES: string[] = [
	"Jeddah Airport (JED)",
	"Jeddah City",
	"Makkah",
	"Madinah",
	"Taif",
	"Badr",
	"KAEC (King Abdullah Economic City)"
];
