export const climatePeriods: Readonly<Record<string, { readonly name: string; readonly note: string }>> = {
  "roman-warm-period": {
    name: "Optimum climatique romain",
    note: "Une phase relativement douce et stable en Méditerranée et en Europe ; son extension et sa chronologie varient selon les régions.",
  },
  "late-antique-little-ice-age": {
    name: "Petit âge glaciaire de l’Antiquité tardive",
    note: "Les éruptions volcaniques de 536, 540 et 547 ont refroidi l’hémisphère Nord, au moment même où sévissaient la famine et la peste de Justinien.",
  },
  "medieval-climate-anomaly": {
    name: "Anomalie climatique médiévale",
    note: "Un Atlantique Nord plus clément a favorisé les navigations scandinaves ; ailleurs, la période a apporté de graves sécheresses.",
  },
  "little-ice-age": {
    name: "Petit âge glaciaire",
    note: "Des siècles plus froids, marqués par l’avancée des glaciers, les fleuves pris par les glaces et les mauvaises récoltes, avec un paroxysme au XVIIe siècle.",
  },
};

export const flowKindLabels: Readonly<Record<string, string>> = {
  "warm-current": "Courant chaud",
  "cold-current": "Courant froid",
  wind: "Vent dominant",
  monsoon: "Mousson",
};
