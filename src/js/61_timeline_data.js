// Dated events for the time ribbon. Years are calendar years: negative is BC, positive is AD.
// Every event carries a source with a link. Add events here as stops are written.
const TIMELINE = [
  {
    id: "giza", y: -2500, label: "Great Pyramid, Giza", sub: "Ancient Egypt", calendar: "about 2500 BC", color: "#17856b",
    icon: '<path d="M6 84L50 14L94 84Z" fill="#e8c26a"/><path d="M50 14L94 84H62Z" fill="#cfa44a"/><path d="M18 64H70M28 50H62M38 36H56" stroke="#b78a35" stroke-width="2"/>',
    sources: [
      { id: "WHE-GIZA", text: "World History Encyclopedia: the Great Pyramid of Giza was built about 2560 BCE as the tomb of Pharaoh Khufu (checked 21 Dec 2026).", url: "https://www.worldhistory.org/Great_Pyramid_of_Giza/" }
    ]
  },
  {
    id: "stonehenge", y: -2500, label: "Stonehenge stones raised", sub: "Britain", calendar: "about 2500 BC", color: "#8a4a9e",
    icon: '<rect x="14" y="44" width="16" height="40" fill="#b9bfc4"/><rect x="70" y="44" width="16" height="40" fill="#b9bfc4"/><rect x="8" y="30" width="84" height="14" fill="#a3a9ae"/><rect x="42" y="52" width="16" height="32" fill="#b9bfc4"/>',
    sources: [
      { id: "EH-STONEHENGE", text: "English Heritage, History of Stonehenge: the central stone settings, with the large sarsens and smaller bluestones, were set up in about 2500 BC (checked 21 Dec 2026).", url: "https://www.english-heritage.org.uk/visit/places/stonehenge/history-and-stories/history/" }
    ]
  },
  {
    id: "chichen", y: 900, label: "Chichén Itzá, Maya city", sub: "The Maya", calendar: "about AD 900", color: "#c8761f",
    icon: '<rect x="12" y="68" width="76" height="16" fill="#c9c2b2"/><rect x="24" y="52" width="52" height="16" fill="#b9b2a2"/><rect x="36" y="36" width="28" height="16" fill="#a9a292"/><rect x="42" y="22" width="16" height="14" fill="#8f8878"/>',
    sources: [
      { id: "NC-Y56-HIS", text: "National Curriculum in England, history: Mayan civilisation c. AD 900 is one of three non-European society options (checked 21 Dec 2026).", url: "https://www.gov.uk/government/publications/national-curriculum-in-england-history-programmes-of-study/national-curriculum-in-england-history-programmes-of-study" },
      { id: "UNESCO-483", text: "UNESCO World Heritage Centre: Chichén Itzá was one of the greatest Mayan centres of the Yucatán peninsula (checked 21 Dec 2026).", url: "https://whc.unesco.org/en/list/483/" }
    ]
  },
  {
    id: "today", y: 2026, label: "Today", sub: "You are here", calendar: "2026", color: "#2f5fd0",
    icon: '<rect x="34" y="12" width="32" height="76" rx="7" fill="#1d2b3a"/><rect x="38" y="20" width="24" height="56" rx="2" fill="#8ec9e8"/><circle cx="50" cy="82" r="3" fill="#fbfbf4"/>',
    sources: []
  }
];

function timelineEvent(id) {
  return TIMELINE.filter(function (e) { return e.id === id; })[0] || null;
}
