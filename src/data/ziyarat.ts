import { STITCH_IMAGES } from "./images";
import { ZiyaratPackage } from "../types";


export const ZIYARAT_PACKAGES: ZiyaratPackage[] = [
	{
		id: "makkah-classic-ziyarat",
		slug: "makkah-classic-ziyarat",
		region: "Makkah",
		title: "Makkah Historic Ziyarat Tour",
		subtitle: "Sacred Mountains, Plains & Mosques of Makkah",
		duration: "3.5 – 4 Hours",
		baseFareSar: 220,
		description: "Visit Makkah’s revered Islamic heritage sites in complete comfort. Your private driver waits patiently at every stop so your family can pray, reflect, and take photos without rushing.",
		stops: [
			"Jabal al-Nour (Cave of Hira exterior view)",
			"Jabal al-Thawr",
			"Plains of Arafat & Jabal al-Rahmah",
			"Mina, Muzdalifah & Jamarat Bridge",
			"Masjid al-Jinn & Jannat al-Mu’alla"
		],
		includes: [
			"Hotel pickup & drop-off in Makkah",
			"Private air-conditioned vehicle",
			"Patient waiting time at each stop",
			"Optional stop at Masjid Aisha (Taneem) for Miqat"
		],
		image: STITCH_IMAGES.serviceZiyarat,
		recommendedVehicleIds: [
			"toyota-camry",
			"hyundai-staria",
			"gmc-yukon",
			"toyota-hiace"
		]
	},
	{
		id: "makkah-umrah-ziyarat",
		slug: "makkah-ziyarat-with-umrah",
		region: "Makkah",
		title: "Makkah Ziyarat + Miqat Umrah Renewal",
		subtitle: "Full Heritage Circuit with Masjid Aisha or Juranah Stop",
		duration: "4.5 – 5 Hours",
		baseFareSar: 270,
		description: "Combine Makkah’s historical Ziyarat tour with dedicated waiting time at Masjid Aisha (Taneem) or Masjid al-Juranah so pilgrims can enter Ihram for an additional Umrah.",
		stops: [
			"Arafat, Mina & Muzdalifah valleys",
			"Jabal al-Nour & Jabal al-Thawr",
			"Masjid al-Juranah or Masjid Aisha (Taneem) Miqat",
			"Masjid Nimrah exterior visit",
			"Direct drop-off near Masjid al-Haram gates"
		],
		includes: [
			"Flexible pacing for elders & children",
			"Dedicated waiting during Ihram preparation",
			"Bottled drinking water onboard",
			"Door-to-door Makkah hotel service"
		],
		image: STITCH_IMAGES.masjidHaram,
		recommendedVehicleIds: [
			"hyundai-staria",
			"gmc-yukon",
			"toyota-hiace"
		]
	},
	{
		id: "madinah-classic-ziyarat",
		slug: "madinah-historic-ziyarat",
		region: "Madinah",
		title: "Madinah Blessed Landmarks Ziyarat",
		subtitle: "Masjid Quba, Uhud & Seven Mosques Tour",
		duration: "3 – 4 Hours",
		baseFareSar: 200,
		description: "Explore the peaceful historical landmarks of Madinah al-Munawwarah in a modern private vehicle. Includes ample waiting time at Masjid Quba and Mount Uhud.",
		stops: [
			"Masjid Quba (first mosque in Islam — time for 2 Rak’ah)",
			"Mount Uhud & Martyrs of Uhud Cemetery",
			"Masjid al-Qiblatayn (Mosque of the Two Qiblas)",
			"The Seven Mosques (Sab’a Masajid / Khandaq)",
			"Masjid al-Ghamamah & Date Garden stop (optional)"
		],
		includes: [
			"Pickup & return to your Madinah hotel",
			"Unrushed prayer time at Masjid Quba",
			"Experienced driver familiar with all gates",
			"Private car with zero ride-sharing"
		],
		image: STITCH_IMAGES.masjidNabawi,
		recommendedVehicleIds: [
			"toyota-camry",
			"hyundai-staria",
			"toyota-hiace"
		]
	},
	{
		id: "taif-day-trip",
		slug: "taif-ziyarat-day-trip",
		region: "Taif",
		title: "Taif Mountain Ziyarat & Return",
		subtitle: "Scenic Al-Hada Ascent, Historic Sites & Rose Gardens",
		duration: "6 – 7 Hours (Round Trip)",
		baseFareSar: 420,
		description: "Enjoy a refreshing highland day trip from your Makkah hotel up the scenic Al-Hada escarpment to Taif, visiting historic mosques, fruit farms, and traditional Taif rose distilleries.",
		stops: [
			"Masjid Abdullah Ibn Abbas (RA)",
			"Masjid Addas & Masjid Al-Kou’",
			"Al-Hada Mountain Viewpoint & Cable Car area",
			"Traditional Taif Rose Factory & Fruit Market",
			"Optional Qarn al-Manazil (Al-Sayl) Miqat stop on return"
		],
		includes: [
			"Full round-trip transfer from Makkah hotel",
			"Mountain-ready AC vehicle & experienced driver",
			"Customizable stops & dining break",
			"Flexible return time to Makkah"
		],
		image: STITCH_IMAGES.serviceTaif,
		recommendedVehicleIds: [
			"hyundai-staria",
			"gmc-yukon",
			"toyota-camry"
		]
	},
	{
		id: "badr-battlefield-tour",
		slug: "badr-historic-ziyarat",
		region: "Badr",
		title: "Badr Battlefield Heritage Trip",
		subtitle: "Day Excursion from Madinah or Stopover En Route",
		duration: "5 – 6 Hours",
		baseFareSar: 460,
		description: "Travel to the historic valley of Badr to reflect at the site of the first decisive battle in Islamic history, Masjid al-Arish, and the Martyrs of Badr.",
		stops: [
			"Badr Battlefield & Shuhada (Martyrs) Site",
			"Masjid al-Arish",
			"Jabal al-Malaika (Mountain of the Angels)",
			"Bir Rawha (historic well en route)"
		],
		includes: [
			"Round-trip from Madinah or Makkah–Madinah en-route stop",
			"Patient waiting time at each landmark",
			"Spacious highway vehicle with cold A/C",
			"Private itinerary tailored to your group"
		],
		image: STITCH_IMAGES.serviceBadr,
		recommendedVehicleIds: [
			"hyundai-staria",
			"gmc-yukon",
			"toyota-hiace"
		]
	}
];
