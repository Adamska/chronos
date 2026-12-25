export interface AboutSection {
  readonly title: string;
  readonly paragraphs: readonly string[];
}

export interface AboutSource {
  readonly name: string;
  readonly use: string;
  readonly license: string;
  readonly url: string;
}

export interface AboutPlate {
  readonly id: "monuments" | "ships" | "peoples";
  readonly title: string;
  readonly names: string;
}

export interface AboutContent {
  readonly title: string;
  readonly lede: string;
  readonly sections: readonly AboutSection[];
  readonly sourcesTitle: string;
  readonly sources: readonly AboutSource[];
  readonly platesTitle: string;
  readonly plates: readonly AboutPlate[];
  readonly oldMapsTitle: string;
  readonly coversTitle: string;
  readonly coversNote: string;
  readonly back: string;
}
