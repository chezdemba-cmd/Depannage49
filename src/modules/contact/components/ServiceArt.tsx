// Petites illustrations des métiers, dans le bleu et l’orange du site.
const blue = "#b8dcf4";
const orange = "#ff932f";
const art = {
  "Plomberie": <><path d="M25 21v-9m-9 0h18" strokeWidth="4"/><circle cx="25" cy="12" r="4" fill={orange}/>
    <path d="M8 26h10v-4h14v4h8q13 0 13 13v3H42v-4q0-3-4-3h-6q-7 9-14 0H8Z" fill={blue}/>
    <rect x="5" y="21" width="7" height="19" rx="2" fill="white"/><rect x="40" y="39" width="15" height="5" rx="1.5" fill="white"/>
    <path d="M48 48q-9 11 0 12 9-1 0-12Z" fill="#50b5ed"/><path d="M21 25h8" stroke={orange} strokeWidth="4"/></>,
  "Électricité": <><path d="M33 5 13 35h15l-4 23 27-34H36l6-19Z" fill={orange}/>
    <path d="m31 16-9 14h10" stroke="#fff4cc"/><path d="M9 10l5 6M4 23l6 1M49 46l5 6M54 38l6 1" stroke="#5487ba"/></>,
  "Montage et fixations": <g transform="rotate(-12 32 32)"><path d="m17 29-5 20h15l3-14 6-5" fill={blue}/><path d="M14 13h25v18H12q-5 0-5-8v-3q0-7 7-7Z" fill={orange}/>
    <path d="M39 16h8v12h-8zm8 3h6v6h-6z" fill="#ddefff"/><path d="M53 22h7M12 19h8m-8 5h8M23 35l-2 7"/><path d="M11 47h17l3 4v5H7v-5Z" fill={orange}/><path d="M29 32v5h5v-6" fill="white"/></g>,
  "Réparation de mobilier": <><path d="M12 37V21q0-11 11-11h18q11 0 11 11v16" fill={blue}/>
    <rect x="15" y="33" width="34" height="14" rx="5" fill="#f3faff"/>
    <path d="M18 42v-9a6 6 0 0 0-12 0v11q0 7 7 7h38q7 0 7-7V33a6 6 0 0 0-12 0v9Z" fill={orange}/>
    <path d="M15 52v5m34-5v5M27 21v3m10-3v3" strokeWidth="3.3"/></>,
  "Maintenance locative": <><path d="M7 55h51M11 55V16h23v39m0-31h18v31" fill={blue}/>
    <path d="M8 10h29v7H8zm26 10h21v6H34Z" fill={orange}/><path d="M18 24v4m9-4v4m-9 6v4m9-4v4m16-5v4m-25 18V45h9v10"/>
    <circle cx="49" cy="46" r="11" fill="white"/><path d="m44 46 3 3 6-7" stroke="#147562" strokeWidth="3"/></>,
  "Chauffage / Climatisation": <><rect x="6" y="12" width="52" height="24" rx="5" fill="white"/><path d="M12 36v-9h40v9Z" fill={blue}/><path d="M43 19h7" stroke={orange} strokeWidth="4"/>
    <path d="M17 42v5q0 9-8 5M32 43v14m15-15v5q0 9 8 5" stroke="#397db1" strokeWidth="3"/></>,
  "Serrurerie": <g transform="rotate(42 32 32)"><circle cx="32" cy="20" r="15" fill={orange}/><path d="M26 33v24h7l5-5-4-5 4-4-1-10" fill="#ffd080"/><circle cx="32" cy="16" r="5" fill="white"/><path d="M30 41v11"/></g>,
  "Vitrerie": <><path d="M10 8h44v46H10Z" fill="white"/><path d="M15 13h14v36H15zm20 0h14v36H35Z" fill={blue}/><path d="m19 26 6-7m14 21 6-7" stroke="white" strokeWidth="3"/><path d="M6 54h52v5H6Z" fill={orange}/></>,
  "Autre": <><path d="M21 22v-8q0-4 4-4h14q4 0 4 4v8h-6v-6H27v6Z" fill={blue}/>
    <rect x="6" y="21" width="52" height="33" rx="5" fill={orange}/><path d="M6 35h52M14 46h13"/><path d="M16 31h7v10h-7zm25 0h7v10h-7z" fill="white"/></>,
};

export function ServiceArt({ name }: { name: string }) {
  return (
    <svg aria-hidden="true" width="50" height="50" viewBox="0 0 64 64" fill="none" stroke="#102d4c" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      {art[name as keyof typeof art] ?? art.Autre}
    </svg>
  );
}
