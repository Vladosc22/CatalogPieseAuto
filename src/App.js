import { useState } from "react";

/* ─────────────────────────────────────────────────────────────
   SVG PRODUCT ILLUSTRATIONS
───────────────────────────────────────────────────────────── */
const SVG = {
    oilFilter: (
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <rect x="35" y="20" width="50" height="70" rx="25" fill="#c0392b" />
            <rect x="42" y="25" width="36" height="60" rx="18" fill="#e74c3c" />
            <rect x="48" y="20" width="24" height="12" rx="4" fill="#922b21" />
            <circle cx="60" cy="55" r="14" fill="#922b21" />
            <circle cx="60" cy="55" r="9" fill="#c0392b" />
            <rect x="54" y="52" width="12" height="6" rx="2" fill="#e74c3c" />
            {[0,1,2,3,4].map(i => <rect key={i} x="49" y={30+i*8} width="22" height="3" rx="1.5" fill="rgba(0,0,0,0.15)" />)}
            <rect x="43" y="88" width="34" height="8" rx="4" fill="#7b241c" />
            <circle cx="60" cy="92" r="3" fill="#922b21" />
        </svg>
    ),
    brakePads: (
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <rect x="20" y="40" width="35" height="45" rx="5" fill="#2c3e50" />
            <rect x="22" y="42" width="31" height="41" rx="4" fill="#34495e" />
            <rect x="24" y="44" width="27" height="35" rx="3" fill="#c0392b" />
            <rect x="26" y="46" width="23" height="29" rx="2" fill="#e74c3c" />
            {[0,1,2].map(i => <line key={i} x1="26" y1={51+i*10} x2="49" y2={51+i*10} stroke="rgba(0,0,0,0.2)" strokeWidth="2"/>)}
            <rect x="65" y="40" width="35" height="45" rx="5" fill="#2c3e50" />
            <rect x="67" y="42" width="31" height="41" rx="4" fill="#34495e" />
            <rect x="69" y="44" width="27" height="35" rx="3" fill="#c0392b" />
            <rect x="71" y="46" width="23" height="29" rx="2" fill="#e74c3c" />
            {[0,1,2].map(i => <line key={i} x1="71" y1={51+i*10} x2="94" y2={51+i*10} stroke="rgba(0,0,0,0.2)" strokeWidth="2"/>)}
            <rect x="53" y="50" width="14" height="5" rx="2" fill="#7f8c8d" />
            <rect x="53" y="65" width="14" height="5" rx="2" fill="#7f8c8d" />
        </svg>
    ),
    shockAbsorber: (
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <rect x="53" y="10" width="14" height="18" rx="7" fill="#7f8c8d" />
            <rect x="55" y="25" width="10" height="5" rx="2" fill="#95a5a6" />
            <rect x="50" y="30" width="20" height="40" rx="10" fill="#2c3e50" />
            <rect x="52" y="32" width="16" height="36" rx="8" fill="#34495e" />
            <line x1="60" y1="33" x2="60" y2="67" stroke="#5d6d7e" strokeWidth="3" strokeLinecap="round"/>
            <rect x="48" y="68" width="24" height="35" rx="5" fill="#1a252f" />
            <rect x="50" y="70" width="20" height="31" rx="4" fill="#2c3e50" />
            {[0,1,2,3,4,5].map(i => <rect key={i} x="50" y={72+i*5} width="20" height="3" rx="1" fill="rgba(255,255,255,0.05)"/>)}
            <rect x="52" y="100" width="16" height="8" rx="4" fill="#7f8c8d" />
            <circle cx="60" cy="104" r="3" fill="#95a5a6"/>
        </svg>
    ),
    airFilter: (
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <rect x="20" y="35" width="80" height="52" rx="8" fill="#e67e22" />
            <rect x="22" y="37" width="76" height="48" rx="7" fill="#f39c12" />
            <rect x="24" y="39" width="72" height="44" rx="6" fill="#e67e22" />
            {[0,1,2,3,4,5,6,7,8].map(i => (
                <rect key={i} x={26+i*8} y="39" width="5" height="44" rx="2.5" fill="rgba(0,0,0,0.15)" />
            ))}
            {[0,1,2,3,4].map(i => (
                <line key={i} x1="24" y1={43+i*9} x2="96" y2={43+i*9} stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"/>
            ))}
            <rect x="20" y="35" width="80" height="8" rx="4" fill="#d35400" />
            <rect x="20" y="79" width="80" height="8" rx="4" fill="#d35400" />
            <rect x="45" y="28" width="30" height="10" rx="5" fill="#d35400" />
        </svg>
    ),
    battery: (
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <rect x="15" y="38" width="90" height="55" rx="7" fill="#2c3e50" />
            <rect x="17" y="40" width="86" height="51" rx="6" fill="#34495e" />
            <rect x="20" y="43" width="80" height="45" rx="5" fill="#1a252f" />
            {[0,1,2,3].map(i => <rect key={i} x={22+i*20} y="50" width="16" height="30" rx="3" fill={i%2===0?"#27ae60":"#e74c3c"} />)}
            {[0,1,2,3].map(i => <rect key={i} x={22+i*20} y="53" width="16" height="4" rx="1" fill="rgba(255,255,255,0.15)" />)}
            <rect x="30" y="30" width="14" height="12" rx="3" fill="#e74c3c" />
            <rect x="76" y="30" width="14" height="12" rx="3" fill="#27ae60" />
            <circle cx="37" cy="30" r="4" fill="#c0392b" />
            <circle cx="83" cy="30" r="4" fill="#27ae60" />
            <text x="55" y="72" textAnchor="middle" fill="#f0b429" fontSize="13" fontWeight="bold" fontFamily="monospace">12V</text>
            <text x="55" y="85" textAnchor="middle" fill="#7f8c8d" fontSize="9" fontFamily="monospace">74Ah</text>
        </svg>
    ),
    brakeDiscs: (
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <circle cx="60" cy="60" r="48" fill="#7f8c8d" />
            <circle cx="60" cy="60" r="44" fill="#95a5a6" />
            <circle cx="60" cy="60" r="40" fill="#bdc3c7" />
            {[0,30,60,90,120,150,180,210,240,270,300,330].map((angle,i) => {
                const r1=25, r2=40, ra=angle*Math.PI/180;
                const x1=60+r1*Math.cos(ra), y1=60+r1*Math.sin(ra);
                const x2=60+r2*Math.cos(ra), y2=60+r2*Math.sin(ra);
                return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#95a5a6" strokeWidth="3"/>;
            })}
            <circle cx="60" cy="60" r="22" fill="#7f8c8d" />
            <circle cx="60" cy="60" r="18" fill="#95a5a6" />
            <circle cx="60" cy="60" r="8" fill="#7f8c8d" />
            {[0,72,144,216,288].map((angle,i) => {
                const r=15, ra=angle*Math.PI/180;
                return <circle key={i} cx={60+r*Math.cos(ra)} cy={60+r*Math.sin(ra)} r="3" fill="#5d6d7e"/>;
            })}
        </svg>
    ),
    timingBelt: (
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <circle cx="35" cy="45" r="22" fill="#2c3e50" />
            <circle cx="35" cy="45" r="18" fill="#34495e" />
            <circle cx="35" cy="45" r="12" fill="#2c3e50" />
            <circle cx="35" cy="45" r="6" fill="#7f8c8d" />
            {[0,45,90,135,180,225,270,315].map((a,i)=>{
                const ra=a*Math.PI/180,r=18;
                return <rect key={i} x={35+r*Math.cos(ra)-3} y={45+r*Math.sin(ra)-5} width="6" height="10" rx="2" fill="#1a252f" transform={`rotate(${a},${35+r*Math.cos(ra)},${45+r*Math.sin(ra)})`}/>;
            })}
            <circle cx="85" cy="75" r="18" fill="#2c3e50" />
            <circle cx="85" cy="75" r="14" fill="#34495e" />
            <circle cx="85" cy="75" r="9" fill="#2c3e50" />
            <circle cx="85" cy="75" r="4" fill="#7f8c8d" />
            {[0,60,120,180,240,300].map((a,i)=>{
                const ra=a*Math.PI/180,r=14;
                return <rect key={i} x={85+r*Math.cos(ra)-3} y={75+r*Math.sin(ra)-4} width="6" height="8" rx="2" fill="#1a252f" transform={`rotate(${a},${85+r*Math.cos(ra)},${75+r*Math.sin(ra)})`}/>;
            })}
            <path d="M35 27 Q60 10 85 61" stroke="#1a1a1a" strokeWidth="8" fill="none" strokeLinecap="round"/>
            <path d="M35 63 Q60 90 85 89" stroke="#1a1a1a" strokeWidth="8" fill="none" strokeLinecap="round"/>
            {[0,1,2,3,4].map(i=>{
                const t=i/4, x=35+t*50, y=27-t*17+t*t*51;
                return <rect key={i} x={x-4} y={y-4} width="8" height="6" rx="1" fill="#f39c12"/>;
            })}
            {[0,1,2,3,4].map(i=>{
                const t=i/4, x=35+t*50, y=63+t*26-t*t*0;
                return <rect key={i} x={x-4} y={y-4} width="8" height="6" rx="1" fill="#f39c12"/>;
            })}
        </svg>
    ),
    bumper: (
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <path d="M10 55 Q10 40 25 38 L95 38 Q110 40 110 55 L108 75 Q105 85 95 86 L25 86 Q15 85 12 75 Z" fill="#bdc3c7"/>
            <path d="M12 57 Q12 43 26 41 L94 41 Q108 43 108 57 L106 73 Q103 82 94 83 L26 83 Q17 82 14 73 Z" fill="#d5d8dc"/>
            <path d="M15 60 Q15 50 28 48 L92 48 Q105 50 105 60 L103 70 Q101 77 92 78 L28 78 Q19 77 17 70 Z" fill="#e8eaec"/>
            <rect x="20" y="60" width="20" height="12" rx="3" fill="#2c3e50" opacity="0.7"/>
            <rect x="80" y="60" width="20" height="12" rx="3" fill="#2c3e50" opacity="0.7"/>
            <rect x="45" y="62" width="30" height="8" rx="2" fill="#aab7b8"/>
            <rect x="20" y="60" width="20" height="12" rx="3" fill="#f0b429" opacity="0.4"/>
            <rect x="80" y="60" width="20" height="12" rx="3" fill="#e74c3c" opacity="0.4"/>
        </svg>
    ),
    wheelBearing: (
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <circle cx="60" cy="60" r="46" fill="#7f8c8d"/>
            <circle cx="60" cy="60" r="41" fill="#95a5a6"/>
            <circle cx="60" cy="60" r="35" fill="#5d6d7e"/>
            <circle cx="60" cy="60" r="28" fill="#7f8c8d"/>
            {[0,30,60,90,120,150,180,210,240,270,300,330].map((a,i)=>{
                const ra=a*Math.PI/180, r=32;
                return <circle key={i} cx={60+r*Math.cos(ra)} cy={60+r*Math.sin(ra)} r="5" fill="#2c3e50"/>;
            })}
            <circle cx="60" cy="60" r="18" fill="#5d6d7e"/>
            <circle cx="60" cy="60" r="12" fill="#7f8c8d"/>
            <circle cx="60" cy="60" r="7" fill="#2c3e50"/>
            {[0,72,144,216,288].map((a,i)=>{
                const ra=a*Math.PI/180,r=23;
                return <circle key={i} cx={60+r*Math.cos(ra)} cy={60+r*Math.sin(ra)} r="3" fill="#34495e"/>;
            })}
        </svg>
    ),
    alternator: (
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <ellipse cx="60" cy="62" rx="42" ry="44" fill="#2c3e50"/>
            <ellipse cx="60" cy="62" rx="38" ry="40" fill="#34495e"/>
            <ellipse cx="60" cy="62" rx="33" ry="35" fill="#2c3e50"/>
            {[0,45,90,135,180,225,270,315].map((a,i)=>{
                const ra=a*Math.PI/180;
                return <rect key={i} x={60+30*Math.cos(ra)-4} y={62+30*Math.sin(ra)-8} width="8" height="16" rx="3" fill="#1a252f" transform={`rotate(${a+90},${60+30*Math.cos(ra)},${62+30*Math.sin(ra)})`}/>;
            })}
            <ellipse cx="60" cy="62" rx="20" ry="21" fill="#1a252f"/>
            <ellipse cx="60" cy="62" rx="15" ry="16" fill="#e67e22"/>
            <ellipse cx="60" cy="62" rx="9" ry="9" fill="#d35400"/>
            <rect x="52" y="18" width="16" height="16" rx="4" fill="#7f8c8d"/>
            <circle cx="60" cy="22" r="4" fill="#95a5a6"/>
            <rect x="56" y="30" width="8" height="8" rx="2" fill="#5d6d7e"/>
        </svg>
    ),
    waterPump: (
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <circle cx="60" cy="65" r="38" fill="#2980b9"/>
            <circle cx="60" cy="65" r="33" fill="#3498db"/>
            <circle cx="60" cy="65" r="26" fill="#2980b9"/>
            {[0,60,120,180,240,300].map((a,i)=>{
                const ra=a*Math.PI/180, r=20;
                const x=60+r*Math.cos(ra), y=65+r*Math.sin(ra);
                return <path key={i} d={`M60 65 Q${x+8*Math.cos((a+45)*Math.PI/180)} ${y+8*Math.sin((a+45)*Math.PI/180)} ${x} ${y}`} fill="#1a6fa0" stroke="#1a6fa0" strokeWidth="0"/>;
            })}
            {[0,60,120,180,240,300].map((a,i)=>{
                const ra=a*Math.PI/180, r=20;
                const x=60+r*Math.cos(ra), y=65+r*Math.sin(ra);
                return <ellipse key={i} cx={x} cy={y} rx="7" ry="4" fill="#1f618d" transform={`rotate(${a},${x},${y})`}/>;
            })}
            <circle cx="60" cy="65" r="10" fill="#1a252f"/>
            <circle cx="60" cy="65" r="6" fill="#7f8c8d"/>
            <rect x="52" y="25" width="16" height="14" rx="5" fill="#1f618d"/>
            <rect x="54" y="27" width="12" height="10" rx="4" fill="#2471a3"/>
            <rect x="88" y="58" width="18" height="14" rx="5" fill="#1f618d"/>
        </svg>
    ),
    fender: (
        <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" width="100%" height="100%">
            <path d="M15 35 Q15 20 30 18 L85 18 Q105 20 108 35 L108 55 Q108 68 100 72 L80 80 Q70 85 60 85 L15 85 Z" fill="#bdc3c7"/>
            <path d="M17 36 Q17 22 31 20 L84 20 Q103 22 106 36 L106 54 Q106 66 98 70 L79 78 Q69 83 59 83 L17 83 Z" fill="#d5d8dc"/>
            <path d="M60 83 Q55 90 52 95 L15 95 L15 83 Z" fill="#bdc3c7"/>
            <circle cx="45" cy="78" r="18" fill="none" stroke="#aab7b8" strokeWidth="4"/>
            <circle cx="45" cy="78" r="12" fill="none" stroke="#c8d0d4" strokeWidth="2"/>
            <path d="M18 35 Q20 28 32 26 L83 26" stroke="rgba(255,255,255,0.4)" strokeWidth="2" fill="none" strokeLinecap="round"/>
        </svg>
    ),
};

/* ─────────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────────── */
const NAV_LINKS = ["Acasă", "Catalog", "Branduri", "Oferte", "Contact"];

const CATEGORIES = [
    { id: "all", label: "Toate Piesele", icon: "⚙️" },
    { id: "motor", label: "Motor", icon: "🔧" },
    { id: "frane", label: "Frâne", icon: "🛑" },
    { id: "suspensie", label: "Suspensie", icon: "🔩" },
    { id: "electric", label: "Electric", icon: "⚡" },
    { id: "caroserie", label: "Caroserie", icon: "🚗" },
    { id: "filtre", label: "Filtre", icon: "🌀" },
];

const PRODUCTS = [
    { id: 1, name: "Filtru Ulei Mann-Filter", category: "filtre", price: 45, oldPrice: 62, stock: 23, brand: "Mann-Filter", ref: "W 712/75", svgKey: "oilFilter", rating: 4.8, reviews: 142, compat: "VW, Audi, Skoda 1.6–2.0 TDI", desc: "Filtru ulei de înaltă calitate pentru motoare diesel și benzină. Reținere superioară a particulelor. Compatibil cu uleiuri sintetice și minerale.", badge: "BEST SELLER" },
    { id: 2, name: "Plăcuțe Frână Brembo", category: "frane", price: 189, oldPrice: null, stock: 12, brand: "Brembo", ref: "P 85 020", svgKey: "brakePads", rating: 4.9, reviews: 87, compat: "BMW Seria 3/5, Mercedes C-Class", desc: "Plăcuțe frână premium cu formulă ceramică avansată. Performanță excelentă la temperaturi înalte, uzură redusă, fără zgomot.", badge: "PREMIUM" },
    { id: 3, name: "Amortizor Față Bilstein B4", category: "suspensie", price: 320, oldPrice: 389, stock: 6, brand: "Bilstein", ref: "B4 22-146690", svgKey: "shockAbsorber", rating: 4.7, reviews: 63, compat: "Ford Focus, Opel Astra H/J", desc: "Amortizor monotub cu gaz de azot. Piston cu diametru 36mm pentru răspuns precis. Fabricat în Germania.", badge: "OFERTĂ" },
    { id: 4, name: "Filtru Aer Sport K&N", category: "filtre", price: 178, oldPrice: null, stock: 18, brand: "K&N", ref: "33-2865", svgKey: "airFilter", rating: 4.6, reviews: 201, compat: "Universal — verificați referința", desc: "Filtru aer lavabil și reutilizabil. Crește fluxul de aer cu până la 50%. Durată de viață: 80.000 km. Include kit curățare.", badge: null },
    { id: 5, name: "Acumulator Bosch S4 74Ah", category: "electric", price: 420, oldPrice: 495, stock: 9, brand: "Bosch", ref: "S4 005", svgKey: "battery", rating: 4.8, reviews: 315, compat: "Universal 12V — 680A pornire", desc: "Acumulator cu tehnologie PowerFrame. Rezistență superioară la vibrații și temperaturi extreme. Garanție 2 ani.", badge: "OFERTĂ" },
    { id: 6, name: "Discuri Frână Textar", category: "frane", price: 145, oldPrice: null, stock: 15, brand: "Textar", ref: "92054200", svgKey: "brakeDiscs", rating: 4.5, reviews: 94, compat: "VW Golf IV/V, Seat Leon I/II", desc: "Discuri ventilate cu tratament anti-coroziv UV. Echilibrate dinamic. Set față (2 bucăți).", badge: null },
    { id: 7, name: "Curea Distribuție Gates", category: "motor", price: 95, oldPrice: 115, stock: 30, brand: "Gates", ref: "T41073", svgKey: "timingBelt", rating: 4.7, reviews: 178, compat: "Renault 1.5 dCi, Dacia Logan/Sandero", desc: "Curea distribuție din cauciuc HNBR cu inserție din fibră de aramid. Rezistentă la temperaturi -40°C până la +150°C.", badge: "BEST SELLER" },
    { id: 8, name: "Bară Spate Aftermarket", category: "caroserie", price: 650, oldPrice: null, stock: 4, brand: "TecFlex", ref: "BMP-2241-PP", svgKey: "bumper", rating: 4.3, reviews: 29, compat: "BMW E46 Seria 3 1998–2005", desc: "Bară din polipropilenă de înaltă densitate. Gata pentru vopsit. Include ghidaje senzori parcare.", badge: null },
    { id: 9, name: "Rulment Roată SKF", category: "suspensie", price: 135, oldPrice: 160, stock: 22, brand: "SKF", ref: "VKBA 3619", svgKey: "wheelBearing", rating: 4.9, reviews: 256, compat: "Audi A3 8P, VW Golf V/VI, Seat Leon", desc: "Rulment față cu ABS integrat. Unitate pre-asamblată gata de montaj. Precizie fabricație: clasa C3.", badge: "TOP" },
    { id: 10, name: "Alternator Valeo 120A", category: "electric", price: 780, oldPrice: null, stock: 5, brand: "Valeo", ref: "440085", svgKey: "alternator", rating: 4.6, reviews: 41, compat: "Peugeot 307/308, Citroën C4 1.6 HDi", desc: "Alternator reconditionat premium. Testat 100%. Include regulator și diodă pod. Garanție 12 luni.", badge: null },
    { id: 11, name: "Pompă Apă Dolz", category: "motor", price: 110, oldPrice: 138, stock: 14, brand: "Dolz", ref: "R228", svgKey: "waterPump", rating: 4.5, reviews: 73, compat: "Renault 1.9 dCi — F9Q motor", desc: "Pompă apă din aluminiu turnat sub presiune. Garnitură inclusă. Compatibilă cu lichid răcire OAT și HOAT.", badge: "OFERTĂ" },
    { id: 12, name: "Aripă Față Stângă Ford", category: "caroserie", price: 380, oldPrice: null, stock: 3, brand: "Prasco", ref: "FD3203313", svgKey: "fender", rating: 4.2, reviews: 18, compat: "Ford Focus MK2 2004–2011", desc: "Aripă față originală din oțel. Gata pentru vopsit. Tratament anti-coroziv aplicat în fabrică.", badge: null },
];

/* ─────────────────────────────────────────────────────────────
   CSS
───────────────────────────────────────────────────────────── */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;800;900&family=Barlow:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

:root {
  --bg: #f5f2ed;
  --bg2: #ece8e1;
  --bg3: #e4ded6;
  --dark: #18160f;
  --dark2: #232016;
  --dark3: #332f22;
  --red: #c0392b;
  --red2: #e74c3c;
  --gold: #c8910a;
  --gold2: #f0b429;
  --green: #1e8449;
  --text: #2a2618;
  --muted: #7d7568;
  --border: #d6d0c8;
  --border2: #c6bfb5;
  --white: #ffffff;
  --shadow: 0 2px 14px rgba(24,22,15,0.09);
  --shadow-lg: 0 10px 48px rgba(24,22,15,0.18);
}

html { scroll-behavior: smooth; }
body { font-family: 'Barlow', sans-serif; background: var(--bg); color: var(--text); }

/* TICKER */
.ticker-bar { background: var(--red); overflow: hidden; height: 30px; }
.ticker-track { display: flex; animation: tickerAnim 32s linear infinite; white-space: nowrap; align-items: center; height: 100%; }
.ticker-track span { font-family: 'Barlow Condensed', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; color: rgba(255,255,255,0.9); padding: 0 36px; }
@keyframes tickerAnim { from { transform: translateX(0); } to { transform: translateX(-50%); } }

/* ── NAVBAR ── */
.navbar {
  background: var(--dark);
  display: flex; align-items: center; justify-content: space-between;
  padding: 0 52px; height: 70px;
  box-shadow: 0 2px 24px rgba(0,0,0,0.4);
}

.logo { display: flex; align-items: center; gap: 13px; text-decoration: none; flex-shrink: 0; }
.logo-hex {
  width: 44px; height: 44px; background: var(--red);
  display: flex; align-items: center; justify-content: center;
  font-size: 20px;
  clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  transition: transform 0.25s;
}
.logo:hover .logo-hex { transform: rotate(30deg); }
.logo-name { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: 22px; letter-spacing: 3px; color: #fff; text-transform: uppercase; line-height: 1; }
.logo-tagline { font-size: 9px; color: rgba(255,255,255,0.32); letter-spacing: 4px; text-transform: uppercase; }

.nav-menu { display: flex; gap: 2px; list-style: none; }
.nav-menu a { font-family: 'Barlow Condensed', sans-serif; font-weight: 600; font-size: 15px; letter-spacing: 1.5px; text-transform: uppercase; color: rgba(255,255,255,0.58); text-decoration: none; padding: 8px 15px; border-radius: 3px; transition: color 0.15s, background 0.15s; display: block; }
.nav-menu a:hover, .nav-menu a.active { color: #fff; background: rgba(255,255,255,0.08); }

.nav-right { display: flex; align-items: center; gap: 10px; }
.nav-icon-btn { background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.11); color: rgba(255,255,255,0.65); width: 40px; height: 40px; border-radius: 5px; cursor: pointer; font-size: 17px; display: flex; align-items: center; justify-content: center; transition: all 0.15s; }
.nav-icon-btn:hover { background: rgba(255,255,255,0.14); color: #fff; }
.cart-btn { background: var(--red); border: none; color: #fff; padding: 9px 18px 9px 14px; border-radius: 5px; font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 15px; letter-spacing: 1.5px; text-transform: uppercase; cursor: pointer; display: flex; align-items: center; gap: 8px; transition: background 0.15s; }
.cart-btn:hover { background: var(--red2); }
.cart-badge { background: #fff; color: var(--red); font-size: 12px; font-weight: 800; min-width: 22px; height: 22px; border-radius: 11px; display: flex; align-items: center; justify-content: center; padding: 0 6px; animation: pop 0.25s cubic-bezier(0.34,1.56,0.64,1); }
@keyframes pop { from { transform: scale(0.4); } to { transform: scale(1); } }

/* ── HERO ── */
.hero { background: var(--dark2); min-height: 500px; display: flex; align-items: center; position: relative; overflow: hidden; }
.hero-grid { position: absolute; inset: 0; background-image: linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px); background-size: 52px 52px; pointer-events: none; }
.hero-glow { position: absolute; top: -180px; right: -150px; width: 700px; height: 700px; background: radial-gradient(circle, rgba(192,57,43,0.22) 0%, transparent 65%); pointer-events: none; }
.hero-glow2 { position: absolute; bottom: -200px; left: -100px; width: 500px; height: 500px; background: radial-gradient(circle, rgba(200,145,10,0.10) 0%, transparent 65%); pointer-events: none; }

.hero-inner { position: relative; z-index: 2; display: flex; align-items: center; justify-content: space-between; padding: 64px 52px; width: 100%; gap: 48px; }
.hero-content { max-width: 590px; }
.hero-pill { display: inline-flex; align-items: center; gap: 8px; background: rgba(192,57,43,0.15); border: 1px solid rgba(192,57,43,0.3); color: #e88070; padding: 6px 16px; border-radius: 20px; font-family: 'Barlow Condensed', sans-serif; font-size: 12px; font-weight: 700; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 22px; }
.hero-h1 { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: clamp(52px, 7.5vw, 90px); line-height: 0.9; letter-spacing: -1px; color: #fff; text-transform: uppercase; margin-bottom: 20px; }
.hero-h1 em { font-style: normal; color: var(--red2); display: block; }
.hero-sub { font-size: 16px; font-weight: 300; color: rgba(255,255,255,0.46); line-height: 1.75; max-width: 420px; margin-bottom: 36px; }
.hero-actions { display: flex; gap: 14px; flex-wrap: wrap; }
.btn-cta { background: var(--red); border: none; color: #fff; padding: 14px 32px; border-radius: 4px; font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 17px; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; display: inline-flex; align-items: center; gap: 10px; transition: background 0.15s, transform 0.15s; }
.btn-cta:hover { background: var(--red2); transform: translateY(-2px); }
.btn-outline { background: transparent; border: 1px solid rgba(255,255,255,0.2); color: rgba(255,255,255,0.65); padding: 14px 26px; border-radius: 4px; font-family: 'Barlow Condensed', sans-serif; font-weight: 600; font-size: 16px; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; transition: all 0.15s; }
.btn-outline:hover { border-color: rgba(255,255,255,0.45); color: #fff; }
.hero-kpis { display: flex; gap: 36px; margin-top: 44px; padding-top: 36px; border-top: 1px solid rgba(255,255,255,0.09); }
.kpi-num { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: 36px; color: #fff; line-height: 1; }
.kpi-num em { font-style: normal; color: var(--red2); }
.kpi-lbl { font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: rgba(255,255,255,0.3); margin-top: 4px; }

/* HERO VISUAL — SVG showcase */
.hero-visual { flex-shrink: 0; width: 340px; height: 340px; display: flex; align-items: center; justify-content: center; position: relative; }
.ring { position: absolute; border-radius: 50%; border: 1px solid; }
.ring1 { width: 320px; height: 320px; border-color: rgba(255,255,255,0.05); animation: spinCW 32s linear infinite; }
.ring2 { width: 230px; height: 230px; border-color: rgba(192,57,43,0.2); animation: spinCCW 22s linear infinite; }
.ring3 { width: 150px; height: 150px; border-color: rgba(200,145,10,0.15); animation: spinCW 14s linear infinite; }
@keyframes spinCW { to { transform: rotate(360deg); } }
@keyframes spinCCW { to { transform: rotate(-360deg); } }
.hero-svg-center { width: 110px; height: 110px; animation: levitate 4s ease-in-out infinite; filter: drop-shadow(0 0 28px rgba(192,57,43,0.4)); }
@keyframes levitate { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-12px);} }

/* ── FILTER BAR ── */
.filter-bar { background: var(--white); border-bottom: 2px solid var(--border); padding: 20px 52px; position: sticky; top: 70px; z-index: 300; box-shadow: var(--shadow); }
.filter-row1 { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin-bottom: 16px; flex-wrap: wrap; }
.filter-heading { font-family: 'Barlow Condensed', sans-serif; font-weight: 800; font-size: 19px; letter-spacing: 2px; text-transform: uppercase; color: var(--dark); }
.filter-controls { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
.search-field { position: relative; }
.search-field input { background: var(--bg); border: 1.5px solid var(--border2); color: var(--text); padding: 9px 14px 9px 38px; font-family: 'Barlow', sans-serif; font-size: 14px; width: 280px; border-radius: 5px; outline: none; transition: border-color 0.15s, box-shadow 0.15s; }
.search-field input:focus { border-color: var(--red); box-shadow: 0 0 0 3px rgba(192,57,43,0.1); }
.search-field input::placeholder { color: var(--muted); }
.s-icon { position: absolute; left: 11px; top: 50%; transform: translateY(-50%); font-size: 15px; opacity: 0.45; pointer-events: none; }
.sort-sel { background: var(--bg); border: 1.5px solid var(--border2); color: var(--text); padding: 9px 14px; font-family: 'Barlow', sans-serif; font-size: 13px; border-radius: 5px; cursor: pointer; outline: none; transition: border-color 0.15s; }
.sort-sel:focus { border-color: var(--red); }
.result-count { font-size: 13px; color: var(--muted); white-space: nowrap; }
.result-count strong { color: var(--dark); }
.filter-row2 { display: flex; gap: 8px; overflow-x: auto; padding-bottom: 2px; scrollbar-width: none; }
.filter-row2::-webkit-scrollbar { display: none; }
.cat-chip { display: inline-flex; align-items: center; gap: 6px; background: var(--bg); border: 1.5px solid var(--border2); color: var(--muted); padding: 7px 16px; border-radius: 100px; font-family: 'Barlow Condensed', sans-serif; font-weight: 600; font-size: 14px; letter-spacing: 1px; cursor: pointer; white-space: nowrap; transition: all 0.15s; }
.cat-chip:hover { border-color: var(--red); color: var(--red); }
.cat-chip.on { background: var(--red); border-color: var(--red); color: #fff; }
.chip-n { background: rgba(0,0,0,0.1); font-size: 11px; font-weight: 700; padding: 1px 7px; border-radius: 10px; }
.cat-chip.on .chip-n { background: rgba(255,255,255,0.25); }

/* ── PRODUCT GRID ── */
.products-section { padding: 36px 52px 72px; }
.p-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(268px, 1fr)); gap: 20px; }

/* ── PRODUCT CARD ── */
.p-card { background: var(--white); border: 1.5px solid var(--border); border-radius: 9px; overflow: hidden; cursor: pointer; display: flex; flex-direction: column; position: relative; transition: transform 0.2s, box-shadow 0.2s, border-color 0.2s; }
.p-card:hover { transform: translateY(-5px); box-shadow: var(--shadow-lg); border-color: var(--red); }
.p-badges { position: absolute; top: 11px; left: 11px; z-index: 2; display: flex; flex-direction: column; gap: 5px; }
.bdg { font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 11px; letter-spacing: 1.5px; text-transform: uppercase; padding: 3px 10px; border-radius: 4px; }
.bdg-r { background: var(--red); color: #fff; }
.bdg-g { background: var(--gold); color: #fff; }
.bdg-k { background: var(--green); color: #fff; }
.bdg-d { background: var(--dark3); color: #fff; }

/* SVG IMAGE AREA */
.p-img { height: 160px; background: var(--bg2); display: flex; align-items: center; justify-content: center; border-bottom: 1px solid var(--border); position: relative; overflow: hidden; transition: background 0.2s; padding: 16px; }
.p-card:hover .p-img { background: var(--bg3); }
.p-img::after { content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, transparent, var(--red), transparent); transform: scaleX(0); transition: transform 0.3s; }
.p-card:hover .p-img::after { transform: scaleX(1); }
.p-img svg { width: 110px; height: 110px; transition: transform 0.3s; }
.p-card:hover .p-img svg { transform: scale(1.08); }

.p-body { padding: 15px 17px; flex: 1; display: flex; flex-direction: column; }
.p-br-ref { display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px; }
.p-brand { font-family: 'Barlow Condensed', sans-serif; font-weight: 800; font-size: 11px; letter-spacing: 2px; text-transform: uppercase; color: var(--red); }
.p-ref { font-size: 11px; color: var(--muted); font-family: monospace; }
.p-name { font-weight: 600; font-size: 15px; color: var(--dark); line-height: 1.3; margin-bottom: 5px; }
.p-compat { font-size: 12px; color: var(--muted); line-height: 1.5; margin-bottom: 10px; flex: 1; }
.p-stars { display: flex; align-items: center; gap: 5px; margin-bottom: 12px; }
.stars-s { color: var(--gold2); font-size: 13px; }
.stars-v { font-weight: 600; font-size: 13px; color: var(--dark); }
.stars-r { font-size: 12px; color: var(--muted); }
.p-foot { display: flex; align-items: center; justify-content: space-between; border-top: 1px solid var(--border); padding-top: 12px; gap: 8px; }
.p-old { font-size: 12px; color: var(--muted); text-decoration: line-through; }
.p-price { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: 26px; color: var(--dark); letter-spacing: 0.5px; line-height: 1; }
.p-price em { font-style: normal; font-size: 14px; color: var(--muted); font-weight: 500; }
.p-right { display: flex; flex-direction: column; align-items: flex-end; gap: 7px; }
.stk { font-family: 'Barlow Condensed', sans-serif; font-size: 11px; font-weight: 700; letter-spacing: 1px; padding: 3px 9px; border-radius: 3px; }
.stk-ok { background: #eafaf1; color: var(--green); }
.stk-low { background: #fef9e7; color: var(--gold); }
.stk-out { background: var(--bg3); color: var(--muted); }
.p-add { background: var(--red); border: none; color: #fff; width: 38px; height: 38px; border-radius: 5px; font-size: 22px; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: background 0.15s, transform 0.12s; }
.p-add:hover { background: var(--red2); transform: scale(1.1); }
.p-add:disabled { background: var(--border2); cursor: default; transform: none; }
.p-add.done { background: var(--green); }

/* EMPTY STATE */
.grid-nil { grid-column: 1/-1; text-align: center; padding: 80px 20px; }
.nil-ico { font-size: 56px; margin-bottom: 16px; }
.nil-t { font-family: 'Barlow Condensed', sans-serif; font-weight: 800; font-size: 28px; letter-spacing: 2px; text-transform: uppercase; color: var(--border2); margin-bottom: 8px; }
.nil-s { color: var(--muted); font-size: 14px; }

/* ── MODAL ── */
.overlay { position: fixed; inset: 0; background: rgba(10,8,5,0.85); z-index: 800; display: flex; align-items: center; justify-content: center; padding: 20px; backdrop-filter: blur(7px); animation: fadein 0.2s; }
@keyframes fadein { from { opacity: 0; } to { opacity: 1; } }
.modal { background: var(--white); border-radius: 12px; max-width: 680px; width: 100%; max-height: 90vh; overflow-y: auto; box-shadow: 0 24px 80px rgba(0,0,0,0.5); position: relative; animation: slideup 0.28s cubic-bezier(0.34,1.3,0.64,1); }
@keyframes slideup { from { transform: translateY(28px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
.modal-x { position: absolute; top: 14px; right: 14px; background: var(--bg2); border: 1px solid var(--border); color: var(--text); width: 36px; height: 36px; border-radius: 6px; font-size: 18px; cursor: pointer; display: flex; align-items: center; justify-content: center; z-index: 10; transition: all 0.15s; }
.modal-x:hover { background: var(--red); border-color: var(--red); color: #fff; }

/* SVG IN MODAL */
.m-img { background: var(--bg2); height: 240px; display: flex; align-items: center; justify-content: center; border-bottom: 3px solid var(--red); border-radius: 12px 12px 0 0; position: relative; overflow: hidden; }
.m-img svg { width: 160px; height: 160px; filter: drop-shadow(0 8px 24px rgba(0,0,0,0.15)); }
.m-img::before { content: ''; position: absolute; inset: 0; background: radial-gradient(circle at center, transparent 40%, rgba(24,22,15,0.07)); pointer-events: none; }

.m-body { padding: 26px 30px 30px; }
.m-top { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; flex-wrap: wrap; }
.m-brand { font-family: 'Barlow Condensed', sans-serif; font-weight: 800; font-size: 13px; letter-spacing: 3px; text-transform: uppercase; color: var(--red); }
.m-ref { font-size: 12px; color: var(--muted); background: var(--bg2); padding: 3px 10px; border-radius: 3px; font-family: monospace; }
.m-title { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: 30px; text-transform: uppercase; letter-spacing: 0.5px; color: var(--dark); margin-bottom: 12px; line-height: 1.1; }
.m-stars { display: flex; align-items: center; gap: 8px; margin-bottom: 18px; }
.m-desc { font-size: 14px; color: var(--muted); line-height: 1.8; padding: 14px 16px; background: var(--bg2); border-radius: 6px; border-left: 3px solid var(--red); margin-bottom: 22px; }
.m-meta { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-bottom: 26px; }
.m-meta-item { background: var(--bg2); border: 1px solid var(--border); border-radius: 7px; padding: 12px 15px; }
.m-meta-lbl { font-size: 10px; letter-spacing: 2px; text-transform: uppercase; color: var(--muted); margin-bottom: 4px; }
.m-meta-val { font-weight: 600; font-size: 14px; color: var(--dark); }
.m-buy { display: flex; align-items: center; gap: 18px; border-top: 1.5px solid var(--border); padding-top: 22px; flex-wrap: wrap; }
.m-price-b { flex: 1; }
.m-old-p { font-size: 13px; color: var(--muted); text-decoration: line-through; }
.m-price { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: 46px; color: var(--dark); line-height: 1; letter-spacing: -1px; }
.m-price em { font-style: normal; font-size: 18px; color: var(--muted); font-weight: 500; }
.m-buy-btn { background: var(--red); border: none; color: #fff; padding: 15px 30px; border-radius: 5px; font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 17px; letter-spacing: 2px; text-transform: uppercase; cursor: pointer; display: flex; align-items: center; gap: 8px; transition: background 0.15s, transform 0.12s; }
.m-buy-btn:hover { background: var(--red2); transform: translateY(-1px); }
.m-buy-btn:disabled { background: var(--border2); cursor: default; transform: none; }
.m-buy-btn.done { background: var(--green); }

/* ── FOOTER ── */
.footer { background: var(--dark); border-top: 3px solid var(--red); padding: 56px 52px 0; }
.footer-cols { display: grid; grid-template-columns: 1.7fr 1fr 1fr 1fr; gap: 44px; padding-bottom: 48px; }
.f-logo { display: flex; align-items: center; gap: 11px; margin-bottom: 18px; }
.f-logo-hex { width: 38px; height: 38px; background: var(--red); display: flex; align-items: center; justify-content: center; font-size: 18px; clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%); }
.f-logo-name { font-family: 'Barlow Condensed', sans-serif; font-weight: 900; font-size: 20px; letter-spacing: 3px; color: #fff; }
.f-desc { font-size: 13px; color: rgba(255,255,255,0.44); line-height: 1.8; margin-bottom: 22px; max-width: 300px; }
.f-socials { display: flex; gap: 9px; }
.soc-btn { width: 36px; height: 36px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); color: rgba(255,255,255,0.55); border-radius: 5px; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 16px; text-decoration: none; transition: all 0.15s; }
.soc-btn:hover { background: var(--red); border-color: var(--red); color: #fff; }
.f-col-title { font-family: 'Barlow Condensed', sans-serif; font-weight: 800; font-size: 13px; letter-spacing: 3px; text-transform: uppercase; color: #fff; margin-bottom: 18px; padding-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,0.07); }
.f-links { list-style: none; }
.f-links li { margin-bottom: 10px; }
.f-links a { color: rgba(255,255,255,0.44); text-decoration: none; font-size: 13px; transition: all 0.15s; display: block; }
.f-links a:hover { color: #fff; padding-left: 6px; }
.f-contact-row { display: flex; align-items: flex-start; gap: 10px; margin-bottom: 13px; font-size: 13px; }
.f-c-icon { font-size: 14px; margin-top: 1px; flex-shrink: 0; }
.f-c-txt { color: rgba(255,255,255,0.44); line-height: 1.55; }
.f-c-txt strong { color: rgba(255,255,255,0.75); display: block; }
.footer-bottom { border-top: 1px solid rgba(255,255,255,0.07); padding: 20px 0; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px; }
.f-copy { font-size: 12px; color: rgba(255,255,255,0.28); }
.f-copy strong { color: rgba(255,255,255,0.48); }
.f-legal { display: flex; gap: 20px; list-style: none; }
.f-legal a { font-size: 12px; color: rgba(255,255,255,0.28); text-decoration: none; transition: color 0.15s; }
.f-legal a:hover { color: rgba(255,255,255,0.6); }

/* TOAST */
.toast { position: fixed; bottom: 28px; right: 28px; background: var(--dark2); border-left: 4px solid var(--green); color: #fff; padding: 13px 20px; border-radius: 6px; font-size: 14px; font-weight: 500; box-shadow: 0 8px 28px rgba(0,0,0,0.35); z-index: 900; display: flex; align-items: center; gap: 10px; animation: toastin 0.3s cubic-bezier(0.34,1.3,0.64,1); }
@keyframes toastin { from { transform: translateX(60px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }

::-webkit-scrollbar { width: 7px; height: 7px; }
::-webkit-scrollbar-track { background: var(--bg2); }
::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 4px; }
::-webkit-scrollbar-thumb:hover { background: var(--red); }

@media (max-width: 1000px) {
  .navbar, .hero-inner, .filter-bar, .products-section, .footer { padding-left: 20px; padding-right: 20px; }
  .footer-cols { grid-template-columns: 1fr 1fr; }
  .nav-menu { display: none; }
  .hero-visual { display: none; }
}
@media (max-width: 640px) {
  .p-grid { grid-template-columns: 1fr 1fr; gap: 12px; }
  .footer-cols { grid-template-columns: 1fr; }
  .m-meta { grid-template-columns: 1fr; }
  .m-buy { flex-direction: column; align-items: stretch; }
  .m-buy-btn { justify-content: center; }
  .search-field input { width: 200px; }
  .hero-inner { padding: 40px 20px; }
}
`;

/* ─────────────────────────────────────────────────────────────
   HELPERS
───────────────────────────────────────────────────────────── */
function Stars({ r, n }) {
    const full = Math.floor(r), half = r % 1 >= 0.5, empty = 5 - full - (half ? 1 : 0);
    return (
        <div className="p-stars">
            <span className="stars-s">{"★".repeat(full)}{half ? "⯨" : ""}{"☆".repeat(Math.max(0,empty))}</span>
            <span className="stars-v">{r}</span>
            {n && <span className="stars-r">({n})</span>}
        </div>
    );
}
function StockTag({ stock }) {
    if (stock === 0) return <span className="stk stk-out">Epuizat</span>;
    if (stock <= 6) return <span className="stk stk-low">Stoc: {stock}</span>;
    return <span className="stk stk-ok">În Stoc</span>;
}

/* ─────────────────────────────────────────────────────────────
   1. HEADER / NAVBAR
───────────────────────────────────────────────────────────── */
function Header({ cartCount, onCartClick }) {
    const [active, setActive] = useState("Catalog");
    const TICKER = "LIVRARE 24H · PIESE ORIGINALE · GARANȚIE 2 ANI · TRANSPORT GRATUIT PESTE 500 LEI · RETUR 30 ZILE · SUPORT TEHNIC TELEFONIC · ";
    const ticks = (TICKER.repeat(4)).split("·").filter(s => s.trim());
    return (
        <div style={{ position: "sticky", top: 0, zIndex: 500 }}>
            <div className="ticker-bar">
                <div className="ticker-track">
                    {ticks.map((t, i) => <span key={i}>✦ {t.trim()} </span>)}
                </div>
            </div>
            <nav className="navbar">
                <a href="/" className="logo" onClick={e => e.preventDefault()}>
                    <div className="logo-hex">⚙</div>
                    <div>
                        <div className="logo-name">AutoPiesă</div>
                        <div className="logo-tagline">Catalog Piese Auto</div>
                    </div>
                </a>
                <ul className="nav-menu">
                    {NAV_LINKS.map(l => (
                        <li key={l}>
                            <a href="/" className={active === l ? "active" : ""} onClick={e => { e.preventDefault(); setActive(l); }}>
                                {l}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="nav-right">
                    <button className="nav-icon-btn" title="Căutare">🔍</button>
                    <button className="nav-icon-btn" title="Cont">👤</button>
                    <button className="cart-btn" onClick={onCartClick}>
                        🛒 Coș
                        <span className="cart-badge" key={cartCount}>{cartCount}</span>
                    </button>
                </div>
            </nav>
        </div>
    );
}

/* ─────────────────────────────────────────────────────────────
   2. HERO BANNER
───────────────────────────────────────────────────────────── */
function HeroBanner({ onCTA }) {
    return (
        <section className="hero">
            <div className="hero-grid" />
            <div className="hero-glow" />
            <div className="hero-glow2" />
            <div className="hero-inner">
                <div className="hero-content">
                    <div className="hero-pill">⚡ Cel mai mare stoc din România</div>
                    <h1 className="hero-h1">Piese Auto<em>Premium</em></h1>
                    <p className="hero-sub">Peste 500 de produse originale și aftermarket pentru toate mărcile. Livrare rapidă 24h, garanție certificată, retur 30 zile.</p>
                    <div className="hero-actions">
                        <button className="btn-cta" onClick={onCTA}>Explorează Catalogul →</button>
                        <button className="btn-outline">Identifică Piesa</button>
                    </div>
                    <div className="hero-kpis">
                        {[{n:"500",s:"+",l:"Produse"},{n:"50",s:"+",l:"Branduri"},{n:"24",s:"H",l:"Livrare"},{n:"98",s:"%",l:"Satisfacție"}].map(k=>(
                            <div key={k.l}>
                                <div className="kpi-num">{k.n}<em>{k.s}</em></div>
                                <div className="kpi-lbl">{k.l}</div>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="hero-visual">
                    <div className="ring ring1"/><div className="ring ring2"/><div className="ring ring3"/>
                    <div className="hero-svg-center">{SVG.brakeDiscs}</div>
                </div>
            </div>
        </section>
    );
}

/* ─────────────────────────────────────────────────────────────
   3. FILTER BAR
───────────────────────────────────────────────────────────── */
function FilterBar({ cat, setCat, search, setSearch, sort, setSort, found }) {
    const count = id => id === "all" ? PRODUCTS.length : PRODUCTS.filter(p => p.category === id).length;
    return (
        <section className="filter-bar" id="catalog">
            <div className="filter-row1">
                <div className="filter-heading">📦 Catalog Piese</div>
                <div className="filter-controls">
                    <div className="search-field">
                        <span className="s-icon">🔍</span>
                        <input placeholder="Caută după nume, referință, model..." value={search} onChange={e => setSearch(e.target.value)}/>
                    </div>
                    <select className="sort-sel" value={sort} onChange={e => setSort(e.target.value)}>
                        <option value="default">Sortare implicită</option>
                        <option value="price_asc">Preț: Crescător</option>
                        <option value="price_desc">Preț: Descrescător</option>
                        <option value="rating">Rating</option>
                        <option value="stock">Stoc</option>
                    </select>
                    <div className="result-count"><strong>{found}</strong> / {PRODUCTS.length} produse</div>
                </div>
            </div>
            <div className="filter-row2">
                {CATEGORIES.map(c => (
                    <button key={c.id} className={`cat-chip${cat === c.id ? " on" : ""}`} onClick={() => setCat(c.id)}>
                        <span>{c.icon}</span>{c.label}
                        <span className="chip-n">{count(c.id)}</span>
                    </button>
                ))}
            </div>
        </section>
    );
}

/* ─────────────────────────────────────────────────────────────
   4. PRODUCT CARD + GRID
───────────────────────────────────────────────────────────── */
function ProductCard({ p, onView, onAdd, done }) {
    const disc = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : null;
    return (
        <article className="p-card" onClick={() => onView(p)}>
            <div className="p-badges">
                {p.badge && <span className={`bdg ${p.badge==="OFERTĂ"?"bdg-g":p.badge==="PREMIUM"?"bdg-r":"bdg-k"}`}>{p.badge}</span>}
                {disc && <span className="bdg bdg-d">-{disc}%</span>}
            </div>
            <div className="p-img">
                {SVG[p.svgKey]}
            </div>
            <div className="p-body">
                <div className="p-br-ref">
                    <span className="p-brand">{p.brand}</span>
                    <span className="p-ref">{p.ref}</span>
                </div>
                <div className="p-name">{p.name}</div>
                <div className="p-compat">✦ {p.compat}</div>
                <Stars r={p.rating} n={`${p.reviews} recenzii`}/>
                <div className="p-foot">
                    <div>
                        {p.oldPrice && <div className="p-old">{p.oldPrice} LEI</div>}
                        <div className="p-price">{p.price} <em>LEI</em></div>
                    </div>
                    <div className="p-right">
                        <StockTag stock={p.stock}/>
                        <button className={`p-add${done?" done":""}`} disabled={p.stock===0}
                                onClick={e=>{e.stopPropagation();onAdd(p);}} title="Adaugă în coș">
                            {done?"✓":"+"}
                        </button>
                    </div>
                </div>
            </div>
        </article>
    );
}

function ProductGrid({ products, onView, onAdd, doneIds }) {
    return (
        <section className="products-section">
            <div className="p-grid">
                {products.length === 0 ? (
                    <div className="grid-nil">
                        <div className="nil-ico">🔩</div>
                        <div className="nil-t">Niciun Rezultat</div>
                        <div className="nil-s">Încearcă altă categorie sau alt termen de căutare</div>
                    </div>
                ) : products.map(p => (
                    <ProductCard key={p.id} p={p} onView={onView} onAdd={onAdd} done={doneIds[p.id]}/>
                ))}
            </div>
        </section>
    );
}

/* ─────────────────────────────────────────────────────────────
   5. PRODUCT MODAL
───────────────────────────────────────────────────────────── */
function ProductModal({ p, onClose, onAdd, done }) {
    if (!p) return null;
    const disc = p.oldPrice ? Math.round((1 - p.price / p.oldPrice) * 100) : null;
    return (
        <div className="overlay" onClick={onClose}>
            <div className="modal" onClick={e => e.stopPropagation()}>
                <button className="modal-x" onClick={onClose}>✕</button>
                <div className="m-img">{SVG[p.svgKey]}</div>
                <div className="m-body">
                    <div className="m-top">
                        <span className="m-brand">{p.brand}</span>
                        <code className="m-ref">{p.ref}</code>
                        {p.badge && <span className={`bdg ${p.badge==="OFERTĂ"?"bdg-g":"bdg-r"}`}>{p.badge}</span>}
                        {disc && <span className="bdg bdg-d">-{disc}%</span>}
                    </div>
                    <h2 className="m-title">{p.name}</h2>
                    <div className="m-stars"><Stars r={p.rating} n={`${p.reviews} recenzii`}/></div>
                    <p className="m-desc">{p.desc}</p>
                    <div className="m-meta">
                        {[
                            { l: "Compatibilitate", v: p.compat },
                            { l: "Disponibilitate", v: p.stock > 0 ? `${p.stock} bucăți în stoc` : "Produs epuizat" },
                            { l: "Brand", v: p.brand },
                            { l: "Referință OEM", v: p.ref },
                        ].map(item => (
                            <div key={item.l} className="m-meta-item">
                                <div className="m-meta-lbl">{item.l}</div>
                                <div className="m-meta-val">{item.v}</div>
                            </div>
                        ))}
                    </div>
                    <div className="m-buy">
                        <div className="m-price-b">
                            {p.oldPrice && <div className="m-old-p">{p.oldPrice} LEI {disc && <span style={{color:"var(--red)",fontWeight:700}}>(-{disc}%)</span>}</div>}
                            <div className="m-price">{p.price} <em>LEI</em></div>
                        </div>
                        <button className={`m-buy-btn${done?" done":""}`} disabled={p.stock===0}
                                onClick={()=>{onAdd(p);onClose();}}>
                            {p.stock===0 ? "⚠ Epuizat" : done ? "✓ Adăugat!" : "🛒 Adaugă în Coș"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ─────────────────────────────────────────────────────────────
   6. FOOTER
───────────────────────────────────────────────────────────── */
function Footer() {
    return (
        <footer className="footer">
            <div className="footer-cols">
                <div>
                    <div className="f-logo">
                        <div className="f-logo-hex">⚙</div>
                        <div className="f-logo-name">AutoPiesă</div>
                    </div>
                    <p className="f-desc">Partenerul tău de încredere pentru piese auto originale și aftermarket. Stoc permanent, livrare rapidă, garanție certificată pe toate produsele.</p>
                    <div className="f-socials">
                        {[["📘","Facebook"],["💼","LinkedIn"],["🐦","Twitter"],["▶️","YouTube"],["📸","Instagram"]].map(([ico,lbl])=>(
                            <a key={lbl} href="/" className="soc-btn" title={lbl}>{ico}</a>
                        ))}
                    </div>
                </div>
                <div>
                    <div className="f-col-title">Navigare</div>
                    <ul className="f-links">
                        {["Acasă","Catalog Produse","Branduri Partenere","Oferte Speciale","Blog Auto","Despre Noi"].map(l=>(
                            <li key={l}><a href="/">{l}</a></li>
                        ))}
                    </ul>
                </div>
                <div>
                    <div className="f-col-title">Clienți</div>
                    <ul className="f-links">
                        {["Contul Meu","Urmărire Comandă","Politica de Retur","Garanții","Metode de Plată","Întrebări Frecvente"].map(l=>(
                            <li key={l}><a href="/">{l}</a></li>
                        ))}
                    </ul>
                </div>
                <div>
                    <div className="f-col-title">Contact</div>
                    {[
                        {ico:"📍",lbl:"Adresă",txt:"Str. Industriei 14\nBucurești, Sector 3"},
                        {ico:"📞",lbl:"Telefon",txt:"+40 721 234 567"},
                        {ico:"✉️",lbl:"Email",txt:"contact@autopiesa.ro"},
                        {ico:"🕐",lbl:"Program",txt:"Lun–Vin: 8:00–18:00\nSâmbătă: 9:00–14:00"},
                    ].map(c=>(
                        <div key={c.lbl} className="f-contact-row">
                            <span className="f-c-icon">{c.ico}</span>
                            <div className="f-c-txt"><strong>{c.lbl}</strong>{c.txt}</div>
                        </div>
                    ))}
                </div>
            </div>
            <div className="footer-bottom">
                <p className="f-copy">© 2025 <strong>AutoPiesă SRL</strong>. Toate drepturile rezervate. CUI: RO12345678</p>
                <ul className="f-legal">
                    {["Termeni & Condiții","Confidențialitate","Cookie-uri","ANPC"].map(l=>(
                        <li key={l}><a href="/">{l}</a></li>
                    ))}
                </ul>
            </div>
        </footer>
    );
}

/* ─────────────────────────────────────────────────────────────
   ROOT APP
───────────────────────────────────────────────────────────── */
export default function App() {
    const [cat, setCat] = useState("all");
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("default");
    const [cart, setCart] = useState([]);
    const [modal, setModal] = useState(null);
    const [doneIds, setDoneIds] = useState({});
    const [toast, setToast] = useState(null);

    const filtered = PRODUCTS
        .filter(p => cat === "all" || p.category === cat)
        .filter(p => [p.name,p.brand,p.ref,p.compat,p.desc].join(" ").toLowerCase().includes(search.toLowerCase()))
        .sort((a,b) => {
            if (sort === "price_asc") return a.price - b.price;
            if (sort === "price_desc") return b.price - a.price;
            if (sort === "rating") return b.rating - a.rating;
            if (sort === "stock") return b.stock - a.stock;
            return 0;
        });

    const cartCount = cart.reduce((s,x) => s+x.qty, 0);
    const cartTotal = cart.reduce((s,x) => s+x.price*x.qty, 0);

    function addToCart(p) {
        setCart(prev => {
            const ex = prev.find(x => x.id === p.id);
            return ex ? prev.map(x => x.id===p.id ? {...x,qty:x.qty+1} : x) : [...prev,{...p,qty:1}];
        });
        setDoneIds(prev => ({...prev,[p.id]:true}));
        setTimeout(() => setDoneIds(prev => ({...prev,[p.id]:false})), 1200);
        if (window.__tt) clearTimeout(window.__tt);
        setToast(`✓ "${p.name}" adăugat în coș`);
        window.__tt = setTimeout(() => setToast(null), 2800);
    }

    function viewCart() {
        if (!cart.length) { alert("Coșul este gol!"); return; }
        const lines = cart.map(x => `• ${x.name} × ${x.qty}  —  ${x.price*x.qty} LEI`).join("\n");
        alert(`🛒 Coșul tău (${cartCount} piese)\n\n${lines}\n\n─────────────────\nTOTAL: ${cartTotal} LEI`);
    }

    return (
        <>
            <style>{CSS}</style>
            {/* 1 — HEADER / NAVBAR */}
            <Header cartCount={cartCount} onCartClick={viewCart}/>
            {/* 2 — HERO BANNER */}
            <HeroBanner onCTA={() => document.getElementById("catalog")?.scrollIntoView({behavior:"smooth"})}/>
            {/* 3 — FILTER + CĂUTARE */}
            <FilterBar cat={cat} setCat={setCat} search={search} setSearch={setSearch} sort={sort} setSort={setSort} found={filtered.length}/>
            {/* 4 — GRID PRODUSE */}
            <ProductGrid products={filtered} onView={setModal} onAdd={addToCart} doneIds={doneIds}/>
            {/* 5 — MODAL DETALII */}
            <ProductModal p={modal} onClose={() => setModal(null)} onAdd={addToCart} done={modal ? doneIds[modal.id] : false}/>
            {/* 6 — FOOTER */}
            <Footer/>
            {/* TOAST */}
            {toast && <div className="toast">{toast}</div>}
        </>
    );
}