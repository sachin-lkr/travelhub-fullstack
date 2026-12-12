import pakg1 from "./assets/packages1.webp";
import pakg2 from "./assets/packages2.webp";
import pakg3 from "./assets/packages3.webp";
import pakg4 from "./assets/packages4.webp";
import pakg5 from "./assets/packages5.webp";
import pakg6 from "./assets/packages6.webp";
import { FaBox } from "react-icons/fa";

import { RiVerifiedBadgeFill } from "react-icons/ri";
import { BiSupport } from "react-icons/bi";
import service1 from "../src/assets/service1.webp"
import service2 from "../src/assets/service2.webp"
import service3 from "../src/assets/service3.webp"
import service4 from "../src/assets/service4.webp"
import service5 from "../src/assets/service5.webp"
import service6 from "../src/assets/service6.webp"
import { FaPlay } from "react-icons/fa";

export const service = [
  {
    name: "Padar Island",
    location: "Indonesia",
    image: service1,
    icons: FaPlay,
  },
  {
    name: "Palolem Beach",
    location: "India",
    image: service2,
    icons: FaPlay,
  },
  {
    name: "Arashiyama Bamboo Grove",
    location: "Japan",
    image: service3,
    icons: FaPlay,
  },
  {
    name: "Lake Ashinoko",
    location: "Japan",
    image: service4,
    icons: FaPlay,
  },
  {
    name: "Furano Flower Hills",
    location: "Japan",
    image: service5,
    icons: FaPlay,
  },
  {
    name: "Ishigaki Blue Lagoon",
    location: "Japan",
    image: service6,
    icons: FaPlay,
  },
];

export const tourpackages = [
  {
    name: "Thailand Temples & Beach Getaway",
    about:
      "Explore historic temples in Bangkok and relax on sunny tropical beaches with smooth transfers and guided sightseeing.",
    btn: "View Tour Detail",
    price: "$299",
    days: "4D/3N",
    pax: "7",
    image: pakg1,
  },
  {
    name: "Swiss Alps & Scenic Train Journey",
    about:
      "Ride panoramic mountain trains through snow-capped peaks, alpine valleys, and scenic viewpoints with comfortable stays.",
    btn: "View Tour Detail",
    price: "$199",
    days: "2D/4N",
    pax: "10",
    image: pakg2,
  },
  {
    name: "New York & Las Vegas City Escape",
    about:
      "Experience famous city landmarks, vibrant evening streets, and smooth intercity travel across New York and Las Vegas.",
    btn: "View Tour Detail",
    price: "$399",
    days: "7D/4N",
    pax: "12",
    image: pakg3,
  },
  {
    name: "Australia Wildlife & Reef Adventure",
    about:
      "Discover colorful coral reefs, coastal boat tours, and native wildlife with well-planned daily itineraries.",
    btn: "View Tour Detail",
    price: "$499",
    days: "8D/2N",
    pax: "14",
    image: pakg4,
  },
  {
    name: "Iceland Northern Lights Discovery",
    about:
      "Watch for northern lights away from city glare with experienced guides, volcanic scenery, and cozy overnight stays.",
    btn: "View Tour Detail",
    price: "$599",
    days: "1D/2N",
    pax: "3",
    image: pakg5,
  },
  {
    name: "Egypt Pyramids & Nile Cruise Tour",
    about:
      "Visit ancient pyramids, heritage sites, and enjoy a relaxing Nile river cruise with helpful local guidance.",
    btn: "View Tour Detail",
    price: "$279",
    days: "9D/3N",
    pax: "13",
    image: pakg6,
  },
];

export const features = [
  {
    icon: FaBox,
    name: "Professional Tour Guide",
    about:
      "Travel with knowledgeable local guides who share helpful route tips, cultural insights, and smooth on-ground support.",
  },
  {
    icon: RiVerifiedBadgeFill,
    name: "Certified Travel Agency",
    about:
      "Book with confidence through verified stays, clear pricing, and dependable trip planning from start to finish.",
  },
  {
    icon: BiSupport,
    name: "24/7 Premium Support",
    about:
      "Get round-the-clock assistance for schedule updates, travel questions, and urgent help whenever you are on your trip.",
  },
];