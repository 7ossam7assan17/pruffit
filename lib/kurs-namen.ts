// Two speakers need two names. Lessons that do not name their people get a
// pair from this list, picked by the lesson itself so the same lesson always
// shows the same two people — on screen and on the printed chapter.

const NAMEN_PAARE: { A: string; B: string }[] = [
  { A: "Lena", B: "Karim" },
  { A: "Sara", B: "Jonas" },
  { A: "Mia", B: "Omar" },
  { A: "Nour", B: "Felix" },
  { A: "Hana", B: "David" },
  { A: "Yara", B: "Tobias" },
  { A: "Mona", B: "Lukas" },
  { A: "Rania", B: "Jan" },
];

export function namenFuer(lektion: { slug: string; personen?: { A?: string; B?: string } }) {
  if (lektion.personen?.A && lektion.personen?.B) return { A: lektion.personen.A, B: lektion.personen.B };
  let h = 0;
  for (let i = 0; i < lektion.slug.length; i++) h = (h * 31 + lektion.slug.charCodeAt(i)) % 9973;
  return NAMEN_PAARE[h % NAMEN_PAARE.length];
}
