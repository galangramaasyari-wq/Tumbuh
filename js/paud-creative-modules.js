/* =========================================================
   TUMBUH PAUD CERIA v8 - INTEGRATED CREATIVE MODULES
   1. Puzzle Potong Hewan SVG (Unlimited Levels, 12 Hewan, Rotasi & 2-6 Potongan)
   2. Pengenalan & Kuis Warna Interaktif (Mejikuhibiniu + Hitam & Putih)
   ========================================================= */

/* =========================================================
   UNLIMITED PROGRESSIVE ANIMAL PUZZLES
   Difficulty scales gradually every few levels:
   - Levels 1–6:   Tahap 1 (2 Potongan Lurus & Diagonal + Bayangan Jelas)
   - Levels 7–12:  Tahap 2 (2 Potongan + Bayangan Tipis)
   - Levels 13–18: Tahap 3 (3 Potongan Vertikal/Horizontal)
   - Levels 19–24: Tahap 4 (4 Potongan Kotak 2x2)
   - Levels 25–30: Tahap 5 (4 Potongan Diagonal Silang X)
   - Levels 31–36: Tahap 6 (4 Potongan + Rotasi Acak 90°/180°/270°)
   - Levels 37+:   Tahap 7+ (6 Potongan 3x2 + Rotasi Acak, Tanpa Bayangan!)
   ========================================================= */

const ANIMAL_ART = {
  domba: {
    name: "Domba",
    svg: `
      <rect width="300" height="300" fill="#2D8A96"/>
      <rect x="92" y="210" width="18" height="48" rx="6" fill="#B5A89B"/>
      <rect x="92" y="248" width="18" height="12" rx="4" fill="#262626"/>
      <rect x="120" y="212" width="18" height="48" rx="6" fill="#C7BBB0"/>
      <rect x="120" y="250" width="18" height="12" rx="4" fill="#262626"/>
      <rect x="172" y="210" width="18" height="48" rx="6" fill="#B5A89B"/>
      <rect x="172" y="248" width="18" height="12" rx="4" fill="#262626"/>
      <rect x="202" y="212" width="18" height="48" rx="6" fill="#C7BBB0"/>
      <rect x="202" y="250" width="18" height="12" rx="4" fill="#262626"/>
      <g fill="#F6F3EC">
        <circle cx="115" cy="145" r="46"/>
        <circle cx="155" cy="135" r="52"/>
        <circle cx="195" cy="145" r="46"/>
        <circle cx="222" cy="172" r="38"/>
        <circle cx="188" cy="195" r="42"/>
        <circle cx="142" cy="198" r="44"/>
        <circle cx="95" cy="185" r="40"/>
        <circle cx="82" cy="150" r="36"/>
      </g>
      <circle cx="218" cy="158" r="5" fill="#E3DDD2"/>
      <circle cx="232" cy="172" r="4" fill="#E3DDD2"/>
      <ellipse cx="76" cy="82" rx="13" ry="26" transform="rotate(28 76 82)" fill="#B5A89B"/>
      <g fill="#F6F3EC">
        <circle cx="95" cy="95" r="24"/>
        <circle cx="122" cy="86" r="26"/>
        <circle cx="150" cy="94" r="24"/>
      </g>
      <ellipse cx="116" cy="136" rx="42" ry="38" fill="#C4B8AC"/>
      <ellipse cx="176" cy="132" rx="26" ry="13" transform="rotate(14 176 132)" fill="#B5A89B"/>
      <circle cx="98" cy="132" r="11" fill="#1F2937"/>
      <circle cx="95" cy="128" r="3.5" fill="#FFFFFF"/>
      <circle cx="132" cy="134" r="11" fill="#1F2937"/>
      <circle cx="129" cy="130" r="3.5" fill="#FFFFFF"/>
      <path d="M108 150 Q114 157 120 150" stroke="#5C534A" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    `
  },
  singa: {
    name: "Singa",
    svg: `
      <rect width="300" height="300" fill="#8BC34A"/>
      <path d="M90 218 Q58 205 64 176" stroke="#C89364" stroke-width="10" fill="none" stroke-linecap="round"/>
      <ellipse cx="64" cy="172" rx="11" ry="15" fill="#6D4123"/>
      <ellipse cx="122" cy="212" rx="48" ry="42" fill="#C89364"/>
      <circle cx="102" cy="198" r="4" fill="#B07A4B"/>
      <circle cx="114" cy="204" r="3.5" fill="#B07A4B"/>
      <rect x="148" y="185" width="26" height="72" rx="12" fill="#D49E6E"/>
      <rect x="180" y="185" width="26" height="72" rx="12" fill="#D49E6E"/>
      <ellipse cx="112" cy="252" rx="20" ry="11" fill="#D49E6E"/>
      <ellipse cx="161" cy="254" rx="16" ry="10" fill="#D49E6E"/>
      <ellipse cx="193" cy="254" rx="16" ry="10" fill="#D49E6E"/>
      <path d="M155 42 C205 42 242 75 242 125 C242 175 202 205 155 205 C108 205 68 175 68 125 C68 75 105 42 155 42 Z" fill="#6D4123"/>
      <circle cx="110" cy="88" r="16" fill="#D49E6E"/>
      <circle cx="110" cy="88" r="9" fill="#F3D2B3"/>
      <circle cx="200" cy="88" r="16" fill="#D49E6E"/>
      <circle cx="200" cy="88" r="9" fill="#F3D2B3"/>
      <ellipse cx="155" cy="126" rx="48" ry="44" fill="#D49E6E"/>
      <circle cx="134" cy="118" r="10" fill="#1F2937"/>
      <circle cx="131" cy="114" r="3.2" fill="#FFFFFF"/>
      <circle cx="176" cy="118" r="10" fill="#1F2937"/>
      <circle cx="173" cy="114" r="3.2" fill="#FFFFFF"/>
      <polygon points="147,131 163,131 155,140" fill="#291D16"/>
      <path d="M155 140 L155 148 M143 146 Q149 153 155 148 Q161 153 167 146" stroke="#291D16" stroke-width="3" fill="none" stroke-linecap="round"/>
    `
  },
  jerapah: {
    name: "Jerapah",
    svg: `
      <rect width="300" height="300" fill="#F4E022"/>
      <path d="M84 185 Q64 215 68 248" stroke="#E5A252" stroke-width="5" fill="none"/>
      <ellipse cx="66" cy="252" rx="5" ry="9" transform="rotate(20 66 252)" fill="#7A4924"/>
      <rect x="86" y="195" width="16" height="68" rx="6" fill="#D99445"/>
      <rect x="86" y="255" width="16" height="8" rx="3" fill="#7A4924"/>
      <rect x="114" y="198" width="16" height="68" rx="6" fill="#E5A252"/>
      <rect x="114" y="258" width="16" height="8" rx="3" fill="#7A4924"/>
      <rect x="164" y="198" width="16" height="68" rx="6" fill="#E5A252"/>
      <rect x="164" y="258" width="16" height="8" rx="3" fill="#7A4924"/>
      <path d="M188 188 L216 212 L202 242" stroke="#E5A252" stroke-width="16" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <ellipse cx="142" cy="186" rx="58" ry="34" fill="#E5A252"/>
      <path d="M168 175 L178 82 L212 85 L196 185 Z" fill="#E5A252"/>
      <g fill="#9E5B28">
        <polygon points="105,162 122,160 118,174 102,172"/>
        <polygon points="132,160 150,158 148,175 130,173"/>
        <polygon points="158,162 175,164 170,178 155,175"/>
        <polygon points="178,132 195,130 192,146 176,144"/>
        <polygon points="182,106 198,105 196,120 180,118"/>
      </g>
      <rect x="180" y="54" width="6" height="18" rx="3" fill="#9E5B28"/>
      <circle cx="183" cy="52" r="6" fill="#7A4924"/>
      <rect x="196" y="52" width="6" height="18" rx="3" fill="#9E5B28"/>
      <circle cx="199" cy="50" r="6" fill="#7A4924"/>
      <ellipse cx="164" cy="76" rx="14" ry="8" transform="rotate(20 164 76)" fill="#E5A252"/>
      <circle cx="195" cy="86" r="24" fill="#E5A252"/>
      <ellipse cx="222" cy="96" rx="18" ry="15" fill="#D48B3B"/>
      <circle cx="192" cy="84" r="9" fill="#1F2937"/>
      <circle cx="189" cy="81" r="3" fill="#FFFFFF"/>
      <circle cx="228" cy="92" r="2.5" fill="#7A4924"/>
      <path d="M214 103 Q222 108 228 102" stroke="#7A4924" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `
  },
  walrus: {
    name: "Walrus",
    svg: `
      <rect width="300" height="300" fill="#FFA500"/>
      <path d="M180 74 C232 74 266 122 266 188 C266 226 232 246 176 246 C125 246 86 248 56 246 C34 244 26 224 42 208 C64 188 118 184 148 140 C162 118 156 74 180 74 Z" fill="#827060"/>
      <circle cx="122" cy="182" r="5" fill="#6E5D4F"/>
      <circle cx="136" cy="175" r="4" fill="#6E5D4F"/>
      <circle cx="110" cy="190" r="4" fill="#6E5D4F"/>
      <path d="M168 214 Q175 246 196 248 Q208 248 202 232 L188 212" fill="#756354"/>
      <path d="M236 206 Q236 244 252 248 Q264 248 262 230 L254 205" fill="#756354"/>
      <path d="M142 114 L142 152 Q142 158 148 158 Q153 158 153 152 L153 114 Z" fill="#F8FAFC"/>
      <path d="M162 114 L162 152 Q162 158 168 158 Q173 158 173 152 L173 114 Z" fill="#F8FAFC"/>
      <ellipse cx="158" cy="106" rx="26" ry="16" fill="#917E6D"/>
      <ellipse cx="144" cy="100" rx="8" ry="5" fill="#1F2937"/>
      <line x1="164" y1="102" x2="178" y2="100" stroke="#5C4D40" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="164" y1="108" x2="178" y2="108" stroke="#5C4D40" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="198" cy="96" r="11" fill="#1F2937"/>
      <circle cx="194" cy="92" r="3.5" fill="#FFFFFF"/>
    `
  },
  unta: {
    name: "Unta",
    svg: `
      <rect width="300" height="300" fill="#63B3ED"/>
      <path d="M242 162 L256 218" stroke="#9C6B3E" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="257" cy="224" rx="5" ry="10" fill="#5A391E"/>
      <path d="M108 188 L90 256 L106 256 L124 195 Z" fill="#7D522D"/>
      <path d="M126 192 L122 256 L138 256 L146 195 Z" fill="#A67446"/>
      <path d="M192 192 L188 256 L204 256 L210 192 Z" fill="#A67446"/>
      <path d="M224 188 L232 256 L248 256 L242 186 Z" fill="#A67446"/>
      <path d="M106 168 C106 196 140 205 185 205 C228 205 250 185 246 155 C242 128 220 96 194 96 C168 96 156 135 135 135 C115 135 112 96 105 74 L76 78 C78 122 82 152 106 168 Z" fill="#A67446"/>
      <circle cx="192" cy="122" r="5" fill="#8C5E35"/>
      <circle cx="206" cy="128" r="4" fill="#8C5E35"/>
      <circle cx="198" cy="136" r="4.5" fill="#8C5E35"/>
      <circle cx="74" cy="64" r="11" fill="#8C5E35"/>
      <circle cx="96" cy="62" r="11" fill="#8C5E35"/>
      <circle cx="88" cy="84" r="24" fill="#A67446"/>
      <ellipse cx="114" cy="92" rx="18" ry="15" fill="#B58354"/>
      <circle cx="84" cy="80" r="9.5" fill="#1F2937"/>
      <circle cx="81" cy="77" r="3" fill="#FFFFFF"/>
      <circle cx="122" cy="88" r="2.5" fill="#5A391E"/>
      <path d="M108 98 Q115 103 121 97" stroke="#5A391E" stroke-width="2.5" fill="none" stroke-linecap="round"/>
    `
  },
  sapi: {
    name: "Sapi",
    svg: `
      <rect width="300" height="300" fill="#F68794"/>
      <path d="M242 146 Q272 136 264 102" stroke="#F8FAFC" stroke-width="7" fill="none" stroke-linecap="round"/>
      <ellipse cx="262" cy="96" rx="9" ry="14" transform="rotate(-25 262 96)" fill="#1F2937"/>
      <ellipse cx="198" cy="212" rx="22" ry="14" fill="#F5C6AA"/>
      <rect x="186" y="220" width="5" height="9" rx="2.5" fill="#F5C6AA"/>
      <rect x="196" y="222" width="5" height="9" rx="2.5" fill="#F5C6AA"/>
      <rect x="206" y="220" width="5" height="9" rx="2.5" fill="#F5C6AA"/>
      <path d="M114 198 L94 246 L112 252 L134 202 Z" fill="#EAE2D6"/>
      <rect x="128" y="198" width="22" height="58" rx="8" fill="#F8FAFC"/>
      <rect x="216" y="198" width="22" height="58" rx="8" fill="#EAE2D6"/>
      <path d="M236 196 L254 252 L270 248 L252 192 Z" fill="#F8FAFC"/>
      <rect x="108" y="124" width="144" height="84" rx="42" fill="#F8FAFC"/>
      <ellipse cx="176" cy="154" rx="24" ry="17" fill="#1F2937"/>
      <circle cx="232" cy="168" r="14" fill="#1F2937"/>
      <circle cx="140" cy="186" r="12" fill="#1F2937"/>
      <path d="M84 74 Q76 54 88 46 Q94 58 96 72 Z" fill="#E5DEC9"/>
      <path d="M118 74 Q126 54 114 46 Q108 58 106 72 Z" fill="#E5DEC9"/>
      <ellipse cx="102" cy="108" rx="36" ry="38" fill="#F8FAFC"/>
      <path d="M104 74 C128 74 138 92 136 116 C122 118 110 106 104 74 Z" fill="#1F2937"/>
      <ellipse cx="144" cy="96" rx="20" ry="10" transform="rotate(15 144 96)" fill="#1F2937"/>
      <ellipse cx="86" cy="126" rx="26" ry="19" fill="#F3C7AE"/>
      <circle cx="77" cy="124" r="3.5" fill="#4B3621"/>
      <circle cx="95" cy="124" r="3.5" fill="#4B3621"/>
      <circle cx="106" cy="102" r="11" fill="#1F2937"/>
      <circle cx="102" cy="98" r="3.5" fill="#FFFFFF"/>
      <path d="M112 134 Q118 140 124 134" stroke="#1F2937" stroke-width="3" fill="none" stroke-linecap="round"/>
    `
  },
  gajah: {
    name: "Gajah",
    svg: `
      <rect width="300" height="300" fill="#A78BFA"/>
      <rect x="115" y="195" width="28" height="62" rx="10" fill="#94A3B8"/>
      <rect x="155" y="198" width="28" height="62" rx="10" fill="#CBD5E1"/>
      <rect x="202" y="195" width="28" height="62" rx="10" fill="#94A3B8"/>
      <ellipse cx="176" cy="172" rx="68" ry="52" fill="#CBD5E1"/>
      <ellipse cx="145" cy="126" rx="34" ry="44" fill="#94A3B8"/>
      <ellipse cx="145" cy="126" rx="22" ry="30" fill="#FBCFE8"/>
      <circle cx="105" cy="122" r="42" fill="#CBD5E1"/>
      <path d="M72 128 Q42 138 46 176 Q48 196 68 192 Q78 190 74 178 Q64 176 64 162 Q64 148 84 144 Z" fill="#CBD5E1"/>
      <path d="M76 144 Q62 156 54 150 Q66 164 82 152 Z" fill="#FFFFFF"/>
      <circle cx="96" cy="112" r="10" fill="#1F2937"/>
      <circle cx="93" cy="108" r="3.2" fill="#FFFFFF"/>
    `
  },
  penguin: {
    name: "Penguin",
    svg: `
      <rect width="300" height="300" fill="#38BDF8"/>
      <ellipse cx="122" cy="252" rx="22" ry="10" fill="#F97316"/>
      <ellipse cx="178" cy="252" rx="22" ry="10" fill="#F97316"/>
      <ellipse cx="82" cy="168" rx="16" ry="44" transform="rotate(22 82 168)" fill="#1E293B"/>
      <ellipse cx="218" cy="168" rx="16" ry="44" transform="rotate(-22 218 168)" fill="#1E293B"/>
      <ellipse cx="150" cy="164" rx="64" ry="86" fill="#1E293B"/>
      <ellipse cx="150" cy="176" rx="46" ry="66" fill="#FFFFFF"/>
      <circle cx="128" cy="114" r="11" fill="#1F2937"/>
      <circle cx="125" cy="110" r="3.5" fill="#FFFFFF"/>
      <circle cx="172" cy="114" r="11" fill="#1F2937"/>
      <circle cx="169" cy="110" r="3.5" fill="#FFFFFF"/>
      <polygon points="136,126 164,126 150,144" fill="#F59E0B"/>
    `
  },
  kucing: {
    name: "Kucing",
    svg: `
      <rect width="300" height="300" fill="#FB923C"/>
      <path d="M206 218 Q254 202 246 156" stroke="#FDE68A" stroke-width="14" fill="none" stroke-linecap="round"/>
      <ellipse cx="150" cy="196" rx="56" ry="54" fill="#FDE68A"/>
      <ellipse cx="150" cy="204" rx="34" ry="38" fill="#FFFBEB"/>
      <polygon points="94,104 104,54 134,88" fill="#FDE68A"/>
      <polygon points="102,96 108,66 126,88" fill="#F472B6"/>
      <polygon points="206,104 196,54 166,88" fill="#FDE68A"/>
      <polygon points="198,96 192,66 174,88" fill="#F472B6"/>
      <ellipse cx="150" cy="122" rx="58" ry="48" fill="#FDE68A"/>
      <circle cx="126" cy="118" r="11" fill="#1F2937"/>
      <circle cx="123" cy="114" r="3.5" fill="#FFFFFF"/>
      <circle cx="174" cy="118" r="11" fill="#1F2937"/>
      <circle cx="171" cy="114" r="3.5" fill="#FFFFFF"/>
      <polygon points="143,130 157,130 150,138" fill="#EC4899"/>
      <path d="M138 142 Q144 148 150 142 Q156 148 162 142" stroke="#78350F" stroke-width="3" fill="none" stroke-linecap="round"/>
      <line x1="84" y1="124" x2="108" y2="128" stroke="#78350F" stroke-width="2.5"/>
      <line x1="84" y1="136" x2="108" y2="136" stroke="#78350F" stroke-width="2.5"/>
      <line x1="216" y1="124" x2="192" y2="128" stroke="#78350F" stroke-width="2.5"/>
      <line x1="216" y1="136" x2="192" y2="136" stroke="#78350F" stroke-width="2.5"/>
    `
  },
  kelinci: {
    name: "Kelinci",
    svg: `
      <rect width="300" height="300" fill="#34D399"/>
      <ellipse cx="126" cy="68" rx="16" ry="46" fill="#FFFFFF"/>
      <ellipse cx="126" cy="68" rx="8" ry="32" fill="#FBCFE8"/>
      <ellipse cx="174" cy="68" rx="16" ry="46" fill="#FFFFFF"/>
      <ellipse cx="174" cy="68" rx="8" ry="32" fill="#FBCFE8"/>
      <ellipse cx="150" cy="204" rx="52" ry="48" fill="#FFFFFF"/>
      <ellipse cx="150" cy="134" rx="54" ry="44" fill="#FFFFFF"/>
      <circle cx="128" cy="128" r="10.5" fill="#1F2937"/>
      <circle cx="125" cy="124" r="3.5" fill="#FFFFFF"/>
      <circle cx="172" cy="128" r="10.5" fill="#1F2937"/>
      <circle cx="169" cy="124" r="3.5" fill="#FFFFFF"/>
      <circle cx="150" cy="142" r="6" fill="#F472B6"/>
      <path d="M140 150 Q145 156 150 150 Q155 156 160 150" stroke="#64748B" stroke-width="3" fill="none" stroke-linecap="round"/>
    `
  },
  panda: {
    name: "Panda",
    svg: `
      <rect width="300" height="300" fill="#F472B6"/>
      <circle cx="96" cy="84" r="24" fill="#1E293B"/>
      <circle cx="204" cy="84" r="24" fill="#1E293B"/>
      <ellipse cx="150" cy="206" rx="64" ry="54" fill="#FFFFFF"/>
      <ellipse cx="106" cy="196" rx="18" ry="34" transform="rotate(20 106 196)" fill="#1E293B"/>
      <ellipse cx="194" cy="196" rx="18" ry="34" transform="rotate(-20 194 196)" fill="#1E293B"/>
      <ellipse cx="150" cy="134" rx="64" ry="52" fill="#FFFFFF"/>
      <ellipse cx="124" cy="128" rx="18" ry="14" transform="rotate(-18 124 128)" fill="#1E293B"/>
      <ellipse cx="176" cy="128" rx="18" ry="14" transform="rotate(18 176 128)" fill="#1E293B"/>
      <circle cx="126" cy="128" r="7" fill="#FFFFFF"/>
      <circle cx="126" cy="128" r="4" fill="#1E293B"/>
      <circle cx="174" cy="128" r="7" fill="#FFFFFF"/>
      <circle cx="174" cy="128" r="4" fill="#1E293B"/>
      <ellipse cx="150" cy="146" rx="10" ry="7" fill="#1E293B"/>
      <path d="M138 156 Q144 162 150 156 Q156 162 162 156" stroke="#1E293B" stroke-width="3" fill="none" stroke-linecap="round"/>
    `
  },
  rubah: {
    name: "Rubah",
    svg: `
      <rect width="300" height="300" fill="#2DD4BF"/>
      <path d="M204 216 Q266 198 250 142 Q220 152 196 192 Z" fill="#EA580C"/>
      <path d="M250 142 Q236 146 230 162 Q244 164 252 156 Z" fill="#FFFFFF"/>
      <ellipse cx="150" cy="202" rx="52" ry="50" fill="#EA580C"/>
      <ellipse cx="150" cy="210" rx="30" ry="36" fill="#FFFFFF"/>
      <polygon points="88,112 98,52 136,88" fill="#EA580C"/>
      <polygon points="98,104 104,68 126,88" fill="#1E293B"/>
      <polygon points="212,112 202,52 164,88" fill="#EA580C"/>
      <polygon points="202,104 196,68 174,88" fill="#1E293B"/>
      <polygon points="86,120 150,74 214,120 184,166 116,166" fill="#EA580C"/>
      <polygon points="86,120 150,136 150,166 116,166" fill="#FFFFFF"/>
      <polygon points="214,120 150,136 150,166 184,166" fill="#FFFFFF"/>
      <circle cx="126" cy="118" r="9.5" fill="#1E293B"/>
      <circle cx="123" cy="115" r="3" fill="#FFFFFF"/>
      <circle cx="174" cy="118" r="9.5" fill="#1E293B"/>
      <circle cx="171" cy="115" r="3" fill="#FFFFFF"/>
      <circle cx="150" cy="144" r="7" fill="#1E293B"/>
    `
  }
};

const ANIMAL_KEYS = Object.keys(ANIMAL_ART);

// Cut Definitions (from 2 pieces up to 6 pieces!)
const CUT_TYPES = {
  vertical_2: {
    label: "2 Potongan Vertikal",
    sizeClass: "size-large",
    lines: [{ x1: 150, y1: 0, x2: 150, y2: 300 }],
    pieces: [
      { id: "p0", points: "0,0 150,0 150,300 0,300" },
      { id: "p1", points: "150,0 300,0 300,300 150,300" }
    ]
  },
  horizontal_2: {
    label: "2 Potongan Horizontal",
    sizeClass: "size-large",
    lines: [{ x1: 0, y1: 150, x2: 300, y2: 150 }],
    pieces: [
      { id: "p0", points: "0,0 300,0 300,150 0,150" },
      { id: "p1", points: "0,150 300,150 300,300 0,300" }
    ]
  },
  diag_bl_tr_2: {
    label: "2 Potongan Diagonal ↗",
    sizeClass: "size-large",
    lines: [{ x1: 0, y1: 300, x2: 300, y2: 0 }],
    pieces: [
      { id: "p0", points: "0,0 300,0 0,300" },
      { id: "p1", points: "300,0 300,300 0,300" }
    ]
  },
  diag_tl_br_2: {
    label: "2 Potongan Diagonal ↘",
    sizeClass: "size-large",
    lines: [{ x1: 0, y1: 0, x2: 300, y2: 300 }],
    pieces: [
      { id: "p0", points: "0,0 300,0 300,300" },
      { id: "p1", points: "0,0 300,300 0,300" }
    ]
  },
  vertical_3: {
    label: "3 Potongan Vertikal",
    sizeClass: "size-medium",
    lines: [
      { x1: 100, y1: 0, x2: 100, y2: 300 },
      { x1: 200, y1: 0, x2: 200, y2: 300 }
    ],
    pieces: [
      { id: "p0", points: "0,0 100,0 100,300 0,300" },
      { id: "p1", points: "100,0 200,0 200,300 100,300" },
      { id: "p2", points: "200,0 300,0 300,300 200,300" }
    ]
  },
  horizontal_3: {
    label: "3 Potongan Horizontal",
    sizeClass: "size-medium",
    lines: [
      { x1: 0, y1: 100, x2: 300, y2: 100 },
      { x1: 0, y1: 200, x2: 300, y2: 200 }
    ],
    pieces: [
      { id: "p0", points: "0,0 300,0 300,100 0,100" },
      { id: "p1", points: "0,100 300,100 300,200 0,200" },
      { id: "p2", points: "0,200 300,200 300,300 0,300" }
    ]
  },
  grid_4: {
    label: "4 Potongan Kotak (2×2)",
    sizeClass: "size-medium",
    lines: [
      { x1: 150, y1: 0, x2: 150, y2: 300 },
      { x1: 0, y1: 150, x2: 300, y2: 150 }
    ],
    pieces: [
      { id: "p0", points: "0,0 150,0 150,150 0,150" },
      { id: "p1", points: "150,0 300,0 300,150 150,150" },
      { id: "p2", points: "0,150 150,150 150,300 0,300" },
      { id: "p3", points: "150,150 300,150 300,300 150,300" }
    ]
  },
  cross_4: {
    label: "4 Potongan Segitiga Silang",
    sizeClass: "size-medium",
    lines: [
      { x1: 0, y1: 0, x2: 300, y2: 300 },
      { x1: 300, y1: 0, x2: 0, y2: 300 }
    ],
    pieces: [
      { id: "p0", points: "0,0 300,0 150,150" },
      { id: "p1", points: "300,0 300,300 150,150" },
      { id: "p2", points: "300,300 0,300 150,150" },
      { id: "p3", points: "0,300 0,0 150,150" }
    ]
  },
  grid_6: {
    label: "6 Potongan Kotak (3×2)",
    sizeClass: "size-small",
    lines: [
      { x1: 100, y1: 0, x2: 100, y2: 300 },
      { x1: 200, y1: 0, x2: 200, y2: 300 },
      { x1: 0, y1: 150, x2: 300, y2: 150 }
    ],
    pieces: [
      { id: "p0", points: "0,0 100,0 100,150 0,150" },
      { id: "p1", points: "100,0 200,0 200,150 100,150" },
      { id: "p2", points: "200,0 300,0 300,150 200,150" },
      { id: "p3", points: "0,150 100,150 100,300 0,300" },
      { id: "p4", points: "100,150 200,150 200,300 100,300" },
      { id: "p5", points: "200,150 300,150 300,300 200,300" }
    ]
  }
};

// Dynamic Unlimited Level Generator (Level 1, 2, 3, ... Infinity!)
function getPuzzleLevelConfig(levelNum) {
  // Levels 1-6 preserve the exact 6 animals & cuts from the reference image
  const starterLevels = [
    { animal: "domba", cut: "vertical_2" },
    { animal: "singa", cut: "diag_bl_tr_2" },
    { animal: "jerapah", cut: "horizontal_2" },
    { animal: "walrus", cut: "vertical_2" },
    { animal: "unta", cut: "diag_tl_br_2" },
    { animal: "sapi", cut: "horizontal_2" }
  ];

  let animalKey;
  if (levelNum <= 6) {
    animalKey = starterLevels[levelNum - 1].animal;
  } else {
    // Deterministic variety across all 12 animals
    animalKey = ANIMAL_KEYS[(levelNum * 5 + 3) % ANIMAL_KEYS.length];
  }

  let tierName = "";
  let cutKey = "vertical_2";
  let guideOpacity = 0.24;
  let allowRotation = false;

  if (levelNum <= 6) {
    tierName = "Tahap 1: Pemula (2 Potongan)";
    cutKey = starterLevels[levelNum - 1].cut;
    guideOpacity = 0.25;
  } else if (levelNum <= 12) {
    tierName = "Tahap 2: Bayangan Tipis";
    const cuts2 = ["vertical_2", "horizontal_2", "diag_bl_tr_2", "diag_tl_br_2"];
    cutKey = cuts2[(levelNum - 7) % cuts2.length];
    guideOpacity = 0.12;
  } else if (levelNum <= 18) {
    tierName = "Tahap 3: 3 Potongan";
    cutKey = levelNum % 2 === 1 ? "vertical_3" : "horizontal_3";
    guideOpacity = 0.16;
  } else if (levelNum <= 24) {
    tierName = "Tahap 4: 4 Potongan Kotak";
    cutKey = "grid_4";
    guideOpacity = 0.14;
  } else if (levelNum <= 30) {
    tierName = "Tahap 5: 4 Potongan Diagonal";
    cutKey = levelNum % 2 === 1 ? "cross_4" : "grid_4";
    guideOpacity = 0.1;
  } else if (levelNum <= 38) {
    tierName = "Tahap 6: Putar Potongan ↻";
    const cuts4 = ["grid_4", "cross_4"];
    cutKey = cuts4[levelNum % cuts4.length];
    guideOpacity = 0.08;
    allowRotation = true;
  } else {
    tierName = "Tahap Master: 6 Potongan + Putar";
    const masterCuts = ["grid_6", "cross_4", "grid_6"];
    cutKey = masterCuts[levelNum % masterCuts.length];
    guideOpacity = levelNum >= 50 ? 0.0 : 0.05; // No silhouette guide at level 50+!
    allowRotation = true;
  }

  return {
    level: levelNum,
    animal: animalKey,
    cut: cutKey,
    tierName,
    guideOpacity,
    allowRotation
  };
}


/* =========================================================
   COLOR LEARNING & UNLIMITED PROGRESSIVE QUIZ MODULE
   9 Colors: ME-JI-KU-HI-BI-NI-U + HITAM + PUTIH
   ========================================================= */

const COLOR_ITEMS = [
  {
    id: "merah",
    name: "Merah",
    speech: "Ini warna merah",
    hex: "#EF4444",
    textColor: "#FFFFFF",
    emoji: "🍎",
    isLight: false
  },
  {
    id: "jingga",
    name: "Jingga",
    speech: "Ini warna jingga",
    hex: "#F97316",
    textColor: "#FFFFFF",
    emoji: "🍊",
    isLight: false
  },
  {
    id: "kuning",
    name: "Kuning",
    speech: "Ini warna kuning",
    hex: "#FACC15",
    textColor: "#1E293B",
    emoji: "🍌",
    isLight: true
  },
  {
    id: "hijau",
    name: "Hijau",
    speech: "Ini warna hijau",
    hex: "#22C55E",
    textColor: "#FFFFFF",
    emoji: "🐸",
    isLight: false
  },
  {
    id: "biru",
    name: "Biru",
    speech: "Ini warna biru",
    hex: "#3B82F6",
    textColor: "#FFFFFF",
    emoji: "🐳",
    isLight: false
  },
  {
    id: "nila",
    name: "Nila",
    speech: "Ini warna nila",
    hex: "#4338CA",
    textColor: "#FFFFFF",
    emoji: "🫐",
    isLight: false
  },
  {
    id: "ungu",
    name: "Ungu",
    speech: "Ini warna ungu",
    hex: "#A855F7",
    textColor: "#FFFFFF",
    emoji: "🍇",
    isLight: false
  },
  {
    id: "hitam",
    name: "Hitam",
    speech: "Ini warna hitam",
    hex: "#18181B",
    textColor: "#FFFFFF",
    emoji: "🐈‍⬛",
    isLight: false
  },
  {
    id: "putih",
    name: "Putih",
    speech: "Ini warna putih",
    hex: "#FFFFFF",
    textColor: "#1E293B",
    emoji: "🐇",
    isLight: true
  }
];

// Gradual difficulty scaling for unlimited Color Quiz levels
function getColorQuizConfig(quizLevelNum) {
  let optionCount = 2;
  let showLabel = true;
  let showEmoji = true;
  let tierLabel = "";

  if (quizLevelNum <= 5) {
    optionCount = 2;
    showLabel = true;
    showEmoji = true;
    tierLabel = `Level ${quizLevelNum} — 2 Pilihan Mudah`;
  } else if (quizLevelNum <= 10) {
    optionCount = 3;
    showLabel = true;
    showEmoji = true;
    tierLabel = `Level ${quizLevelNum} — 3 Pilihan`;
  } else if (quizLevelNum <= 16) {
    optionCount = 4;
    showLabel = true;
    showEmoji = false; // Without emoji hint
    tierLabel = `Level ${quizLevelNum} — 4 Pilihan (Tanpa Gambar)`;
  } else if (quizLevelNum <= 24) {
    optionCount = 4;
    showLabel = false; // Pure color recognition without text label!
    showEmoji = false;
    tierLabel = `Level ${quizLevelNum} — Tebak Warna Murni`;
  } else {
    optionCount = 6;
    showLabel = false;
    showEmoji = false;
    tierLabel = `Level ${quizLevelNum} — Tantangan 6 Warna`;
  }

  return {
    level: quizLevelNum,
    optionCount,
    showLabel,
    showEmoji,
    tierLabel
  };
}



const EXTRA_ANIMAL_SVGS = {
  anjing: {
    name: "Anjing",
    svg: `
      <rect width="300" height="300" fill="#93C5FD"/>
      <ellipse cx="150" cy="206" rx="54" ry="48" fill="#D97706"/>
      <ellipse cx="150" cy="212" rx="32" ry="34" fill="#FEF3C7"/>
      <ellipse cx="92" cy="126" rx="20" ry="42" transform="rotate(18 92 126)" fill="#92400E"/>
      <ellipse cx="208" cy="126" rx="20" ry="42" transform="rotate(-18 208 126)" fill="#92400E"/>
      <circle cx="150" cy="122" r="54" fill="#D97706"/>
      <ellipse cx="150" cy="142" rx="34" ry="26" fill="#FEF3C7"/>
      <circle cx="128" cy="112" r="10" fill="#1F2937"/>
      <circle cx="125" cy="108" r="3" fill="#FFFFFF"/>
      <circle cx="172" cy="112" r="10" fill="#1F2937"/>
      <circle cx="169" cy="108" r="3" fill="#FFFFFF"/>
      <ellipse cx="150" cy="134" rx="12" ry="9" fill="#1F2937"/>
      <path d="M138 148 Q150 160 162 148" stroke="#78350F" stroke-width="3.5" fill="none" stroke-linecap="round"/>
      <path d="M144 152 Q150 170 156 152" fill="#FB7185"/>
    `
  },
  ayam: {
    name: "Ayam Jantan",
    svg: `
      <rect width="300" height="300" fill="#FDE047"/>
      <path d="M110 56 Q126 32 142 54 Q156 30 170 54 Q184 36 190 64 L110 64 Z" fill="#EF4444"/>
      <ellipse cx="150" cy="204" rx="56" ry="48" fill="#F97316"/>
      <circle cx="150" cy="122" r="52" fill="#FFFFFF"/>
      <circle cx="130" cy="114" r="9" fill="#1F2937"/>
      <circle cx="127" cy="111" r="3" fill="#FFFFFF"/>
      <circle cx="170" cy="114" r="9" fill="#1F2937"/>
      <circle cx="167" cy="111" r="3" fill="#FFFFFF"/>
      <polygon points="136,128 164,128 150,148" fill="#F59E0B"/>
      <ellipse cx="150" cy="158" rx="12" ry="16" fill="#EF4444"/>
    `
  },
  bebek: {
    name: "Bebek",
    svg: `
      <rect width="300" height="300" fill="#7DD3FC"/>
      <ellipse cx="156" cy="204" rx="64" ry="46" fill="#FACC15"/>
      <circle cx="136" cy="118" r="46" fill="#FACC15"/>
      <circle cx="122" cy="110" r="9" fill="#1F2937"/>
      <circle cx="119" cy="107" r="3" fill="#FFFFFF"/>
      <ellipse cx="86" cy="128" rx="28" ry="14" fill="#F97316"/>
    `
  },
  kambing: {
    name: "Kambing",
    svg: `
      <rect width="300" height="300" fill="#A7F3D0"/>
      <path d="M114 78 Q98 44 118 42 Q126 62 128 78 Z" fill="#D6D3D1"/>
      <path d="M186 78 Q202 44 182 42 Q174 62 172 78 Z" fill="#D6D3D1"/>
      <ellipse cx="150" cy="204" rx="54" ry="46" fill="#F5F5F4"/>
      <ellipse cx="150" cy="126" rx="46" ry="50" fill="#E7E5E4"/>
      <circle cx="132" cy="118" r="9" fill="#1F2937"/>
      <circle cx="168" cy="118" r="9" fill="#1F2937"/>
      <path d="M142 174 L150 196 L158 174 Z" fill="#A8A29E"/>
    `
  },
  katak: {
    name: "Katak",
    svg: `
      <rect width="300" height="300" fill="#BAE6FD"/>
      <circle cx="114" cy="88" r="24" fill="#22C55E"/>
      <circle cx="186" cy="88" r="24" fill="#22C55E"/>
      <circle cx="114" cy="86" r="13" fill="#FFFFFF"/>
      <circle cx="186" cy="86" r="13" fill="#FFFFFF"/>
      <circle cx="114" cy="86" r="7" fill="#1F2937"/>
      <circle cx="186" cy="86" r="7" fill="#1F2937"/>
      <ellipse cx="150" cy="198" rx="64" ry="48" fill="#4ADE80"/>
      <ellipse cx="150" cy="134" rx="68" ry="44" fill="#22C55E"/>
      <path d="M108 142 Q150 168 192 142" stroke="#15803D" stroke-width="5" fill="none" stroke-linecap="round"/>
    `
  },
  burung: {
    name: "Burung",
    svg: `
      <rect width="300" height="300" fill="#E0F2FE"/>
      <ellipse cx="150" cy="156" rx="58" ry="54" fill="#38BDF8"/>
      <ellipse cx="150" cy="168" rx="38" ry="36" fill="#FEF08A"/>
      <ellipse cx="88" cy="154" rx="24" ry="14" transform="rotate(-20 88 154)" fill="#0284C7"/>
      <ellipse cx="212" cy="154" rx="24" ry="14" transform="rotate(20 212 154)" fill="#0284C7"/>
      <circle cx="132" cy="134" r="9" fill="#1F2937"/>
      <circle cx="168" cy="134" r="9" fill="#1F2937"/>
      <polygon points="140,144 160,144 150,160" fill="#F97316"/>
    `
  },
  kuda: {
    name: "Kuda",
    svg: `
      <rect width="300" height="300" fill="#BBF7D0"/>
      <rect x="134" y="54" width="32" height="44" rx="12" fill="#451A03"/>
      <ellipse cx="150" cy="204" rx="56" ry="48" fill="#92400E"/>
      <ellipse cx="150" cy="132" rx="42" ry="56" fill="#B45309"/>
      <ellipse cx="150" cy="164" rx="32" ry="24" fill="#FDE68A"/>
      <circle cx="132" cy="118" r="9" fill="#1F2937"/>
      <circle cx="168" cy="118" r="9" fill="#1F2937"/>
    `
  },
  lebah: {
    name: "Lebah",
    svg: `
      <rect width="300" height="300" fill="#FEF9C3"/>
      <ellipse cx="110" cy="114" rx="34" ry="22" transform="rotate(-25 110 114)" fill="#E0F2FE" stroke="#7DD3FC" stroke-width="4"/>
      <ellipse cx="190" cy="114" rx="34" ry="22" transform="rotate(25 190 114)" fill="#E0F2FE" stroke="#7DD3FC" stroke-width="4"/>
      <ellipse cx="150" cy="164" rx="56" ry="48" fill="#FACC15"/>
      <rect x="102" y="148" width="96" height="12" rx="6" fill="#1E293B"/>
      <rect x="102" y="172" width="96" height="12" rx="6" fill="#1E293B"/>
      <circle cx="132" cy="134" r="8" fill="#1E293B"/>
      <circle cx="168" cy="134" r="8" fill="#1E293B"/>
    `
  },
  kurakura: {
    name: "Kura-kura",
    svg: `
      <rect width="300" height="300" fill="#CCFBF1"/>
      <ellipse cx="92" cy="164" rx="28" ry="22" fill="#4ADE80"/>
      <circle cx="84" cy="158" r="7" fill="#1F2937"/>
      <path d="M104 188 C104 114 236 114 236 188 Z" fill="#15803D"/>
      <rect x="116" y="186" width="24" height="32" rx="10" fill="#4ADE80"/>
      <rect x="196" y="186" width="24" height="32" rx="10" fill="#4ADE80"/>
    `
  },
  ikan: {
    name: "Ikan",
    svg: `
      <rect width="300" height="300" fill="#0EA5E9"/>
      <polygon points="212,150 264,108 264,192" fill="#F97316"/>
      <ellipse cx="144" cy="150" rx="78" ry="52" fill="#FB923C"/>
      <circle cx="104" cy="138" r="11" fill="#FFFFFF"/>
      <circle cx="102" cy="138" r="6" fill="#1F2937"/>
      <path d="M144 122 Q162 150 144 178" stroke="#FDE047" stroke-width="6" fill="none"/>
    `
  },
  zebra: {
    name: "Zebra",
    svg: `
      <rect width="300" height="300" fill="#DCFCE7"/>
      <ellipse cx="150" cy="204" rx="54" ry="46" fill="#FFFFFF"/>
      <ellipse cx="150" cy="126" rx="44" ry="50" fill="#FFFFFF"/>
      <rect x="114" y="102" width="24" height="8" rx="4" fill="#1E293B"/>
      <rect x="162" y="102" width="24" height="8" rx="4" fill="#1E293B"/>
      <circle cx="132" cy="122" r="8" fill="#1E293B"/>
      <circle cx="168" cy="122" r="8" fill="#1E293B"/>
      <ellipse cx="150" cy="154" rx="28" ry="18" fill="#64748B"/>
    `
  },
  gurita: {
    name: "Gurita",
    svg: `
      <rect width="300" height="300" fill="#1D4ED8"/>
      <circle cx="150" cy="128" r="62" fill="#F43F5E"/>
      <path d="M94 172 Q76 224 98 238 M124 180 Q116 232 134 242 M176 180 Q184 232 166 242 M206 172 Q224 224 202 238" stroke="#F43F5E" stroke-width="18" fill="none" stroke-linecap="round"/>
      <circle cx="130" cy="128" r="11" fill="#FFFFFF"/>
      <circle cx="130" cy="128" r="6" fill="#1E293B"/>
      <circle cx="170" cy="128" r="11" fill="#FFFFFF"/>
      <circle cx="170" cy="128" r="6" fill="#1E293B"/>
    `
  },
  lumba: {
    name: "Lumba-lumba",
    svg: `
      <rect width="300" height="300" fill="#38BDF8"/>
      <path d="M64 176 Q116 96 206 124 Q246 138 256 168 Q216 164 186 176 Q132 198 64 176 Z" fill="#0284C7"/>
      <polygon points="146,114 168,78 182,118" fill="#0369A1"/>
      <circle cx="106" cy="148" r="8" fill="#1E293B"/>
      <circle cx="104" cy="146" r="2.5" fill="#FFFFFF"/>
    `
  },
  monyet: {
    name: "Monyet",
    svg: `
      <rect width="300" height="300" fill="#FEF08A"/>
      <circle cx="88" cy="132" r="24" fill="#92400E"/>
      <circle cx="212" cy="132" r="24" fill="#92400E"/>
      <circle cx="150" cy="136" r="54" fill="#78350F"/>
      <ellipse cx="150" cy="148" rx="40" ry="34" fill="#FDE68A"/>
      <circle cx="132" cy="126" r="9" fill="#1F2937"/>
      <circle cx="168" cy="126" r="9" fill="#1F2937"/>
      <path d="M132 158 Q150 174 168 158" stroke="#78350F" stroke-width="4" fill="none" stroke-linecap="round"/>
    `
  },
  ular: {
    name: "Ular",
    svg: `
      <rect width="300" height="300" fill="#ECFCCB"/>
      <path d="M76 218 C76 168 224 188 224 144 C224 108 112 128 112 92" stroke="#16A34A" stroke-width="28" fill="none" stroke-linecap="round"/>
      <circle cx="112" cy="88" r="22" fill="#22C55E"/>
      <circle cx="104" cy="82" r="5" fill="#1F2937"/>
      <circle cx="120" cy="82" r="5" fill="#1F2937"/>
      <path d="M92 92 L74 88 M92 92 L76 98" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
    `
  },
  kepiting: {
    name: "Kepiting",
    svg: `
      <rect width="300" height="300" fill="#FEF3C7"/>
      <circle cx="94" cy="108" r="22" fill="#EF4444"/>
      <circle cx="206" cy="108" r="22" fill="#EF4444"/>
      <ellipse cx="150" cy="176" rx="64" ry="44" fill="#DC2626"/>
      <circle cx="132" cy="144" r="9" fill="#1F2937"/>
      <circle cx="168" cy="144" r="9" fill="#1F2937"/>
    `
  },
  kanguru: {
    name: "Kanguru",
    svg: `
      <rect width="300" height="300" fill="#FED7AA"/>
      <ellipse cx="132" cy="68" rx="12" ry="34" fill="#B45309"/>
      <ellipse cx="168" cy="68" rx="12" ry="34" fill="#B45309"/>
      <ellipse cx="150" cy="196" rx="48" ry="56" fill="#D97706"/>
      <circle cx="150" cy="114" r="38" fill="#D97706"/>
      <circle cx="136" cy="108" r="8" fill="#1F2937"/>
      <circle cx="164" cy="108" r="8" fill="#1F2937"/>
    `
  },
  rusa: {
    name: "Rusa",
    svg: `
      <rect width="300" height="300" fill="#D9F99D"/>
      <path d="M122 84 L106 42 M114 62 L96 56 M178 84 L194 42 M186 62 L204 56" stroke="#78350F" stroke-width="6" stroke-linecap="round"/>
      <ellipse cx="150" cy="202" rx="52" ry="46" fill="#B45309"/>
      <circle cx="150" cy="122" r="44" fill="#D97706"/>
      <circle cx="132" cy="116" r="9" fill="#1F2937"/>
      <circle cx="168" cy="116" r="9" fill="#1F2937"/>
    `
  }
};

function getAnimalCardVisual(optionLabel) {
  const lower = optionLabel.toLowerCase();
  if (lower.includes('kucing')) return { species: 'kucing', svg: ANIMAL_ART.kucing.svg, soundLabel: 'Meong! Meong!' };
  if (lower.includes('anjing')) return { species: 'anjing', svg: EXTRA_ANIMAL_SVGS.anjing.svg, soundLabel: 'Guk! Guk!' };
  if (lower.includes('sapi')) return { species: 'sapi', svg: ANIMAL_ART.sapi.svg, soundLabel: 'Moooo~!' };
  if (lower.includes('ayam')) return { species: 'ayam', svg: EXTRA_ANIMAL_SVGS.ayam.svg, soundLabel: 'Kukuruyuk!' };
  if (lower.includes('bebek')) return { species: 'bebek', svg: EXTRA_ANIMAL_SVGS.bebek.svg, soundLabel: 'Kwek! Kwek!' };
  if (lower.includes('kambing')) return { species: 'kambing', svg: EXTRA_ANIMAL_SVGS.kambing.svg, soundLabel: 'Mbekkk!' };
  if (lower.includes('domba')) return { species: 'domba', svg: ANIMAL_ART.domba.svg, soundLabel: 'Mbekkk!' };
  if (lower.includes('singa')) return { species: 'singa', svg: ANIMAL_ART.singa.svg, soundLabel: 'Aauuumm!' };
  if (lower.includes('katak')) return { species: 'katak', svg: EXTRA_ANIMAL_SVGS.katak.svg, soundLabel: 'Kong! Kong!' };
  if (lower.includes('gajah')) return { species: 'gajah', svg: ANIMAL_ART.gajah.svg, soundLabel: 'Preettt! (Belalai Gajah)' };
  if (lower.includes('burung') || lower.includes('elang')) return { species: 'burung', svg: EXTRA_ANIMAL_SVGS.burung.svg, soundLabel: 'Cuit! Cuit!' };
  if (lower.includes('kuda')) return { species: 'kuda', svg: EXTRA_ANIMAL_SVGS.kuda.svg, soundLabel: 'Hihihihi!' };
  if (lower.includes('lebah')) return { species: 'lebah', svg: EXTRA_ANIMAL_SVGS.lebah.svg, soundLabel: 'Bzzzzzz!' };
  if (lower.includes('kura')) return { species: 'kurakura', svg: EXTRA_ANIMAL_SVGS.kurakura.svg, soundLabel: 'Suara Kura-kura' };
  if (lower.includes('ikan')) return { species: 'ikan', svg: EXTRA_ANIMAL_SVGS.ikan.svg, soundLabel: 'Blub! Blub!' };
  if (lower.includes('zebra')) return { species: 'zebra', svg: EXTRA_ANIMAL_SVGS.zebra.svg, soundLabel: 'Suara Zebra' };
  if (lower.includes('gurita')) return { species: 'gurita', svg: EXTRA_ANIMAL_SVGS.gurita.svg, soundLabel: 'Suara Laut Gurita' };
  if (lower.includes('lumba')) return { species: 'lumba', svg: EXTRA_ANIMAL_SVGS.lumba.svg, soundLabel: 'Klik-klik Siul Lumba-lumba' };
  if (lower.includes('monyet')) return { species: 'monyet', svg: EXTRA_ANIMAL_SVGS.monyet.svg, soundLabel: 'Uu-aa-aa!' };
  if (lower.includes('ular')) return { species: 'ular', svg: EXTRA_ANIMAL_SVGS.ular.svg, soundLabel: 'Sssssss!' };
  if (lower.includes('kepiting')) return { species: 'kepiting', svg: EXTRA_ANIMAL_SVGS.kepiting.svg, soundLabel: 'Klip-klip Capit!' };
  if (lower.includes('kanguru')) return { species: 'kanguru', svg: EXTRA_ANIMAL_SVGS.kanguru.svg, soundLabel: 'Boing! Boing!' };
  if (lower.includes('kelinci')) return { species: 'kelinci', svg: ANIMAL_ART.kelinci.svg, soundLabel: 'Suara Kelinci' };
  if (lower.includes('jerapah')) return { species: 'jerapah', svg: ANIMAL_ART.jerapah.svg, soundLabel: 'Suara Jerapah' };
  if (lower.includes('penguin')) return { species: 'penguin', svg: ANIMAL_ART.penguin.svg, soundLabel: 'Kwek Penguin!' };
  if (lower.includes('unta')) return { species: 'unta', svg: ANIMAL_ART.unta.svg, soundLabel: 'Suara Unta' };
  if (lower.includes('rusa')) return { species: 'rusa', svg: EXTRA_ANIMAL_SVGS.rusa.svg, soundLabel: 'Suara Rusa' };
  if (lower.includes('rubah')) return { species: 'rubah', svg: ANIMAL_ART.rubah.svg, soundLabel: 'Suara Rubah' };
  if (lower.includes('panda')) return { species: 'panda', svg: ANIMAL_ART.panda.svg, soundLabel: 'Suara Panda' };
  return { species: 'burung', svg: EXTRA_ANIMAL_SVGS.burung.svg, soundLabel: 'Suara Hewan' };
}
