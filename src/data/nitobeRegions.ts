export type NitobeRegion = {
  id: number;
  key: string;
  name: string;
  xRange: [number, number];
  yRange: [number, number];
  img: string;
  description: string;
};

export const nitobeRegions: NitobeRegion[] = [
  {
    id: 1,
    key: "nitobeMemorialGate",
    name: "Nitobe Memorial Gate",
    xRange: [0.52, 0.587],
    yRange: [0.86, 0.95],
    img: "1.jpg",
    description: "Before even passing through the gate, the uneven sensory stones beneath your feet heighten your awareness, marking the beginning of a more mindful experience."
  },
  {
    id: 2,
    key: "drNitobeStatue",
    name: "Dr. Nitobe Memorial Statue",
    xRange: [0.47, 0.54],
    yRange: [0.90, 0.96],
    img: "1.jpg",
    description: "A memorial statue dedicated to Dr. Nitobe, representing his legacy of cultural diplomacy and intellectual contribution."
  },
  {
    id: 3,
    key: "alarmRock",
    name: "Alarm Rock",
    xRange: [0.466, 0.52],
    yRange: [0.785, 0.86],
    img: "2.gif",
    description: "Moving through the native BC forest, the soft moss and low stones create a nurturing stillness. Rising from this calm, the upright 'alarm rock' signals that something meaningful lies ahead."
  },
  {
    id: 4,
    key: "fatherLantern",
    name: "Nitobe Lantern (Father Figure)",
    xRange: [0.386, 0.453],
    yRange: [0.785, 0.86],
    img: "Waterfall.gif",
    description: "This Kasuga-style lantern, dedicated to Dr. Nitobe, bears a lotus blossom at its base and zodiac symbols around its crown. It is seen as the symbolic Father, with two diverging paths ahead representing life's early choices."
  },
  {
    id: 5,
    key: "steppingStonesWaterfall",
    name: "Stepping Stones & Waterfall",
    xRange: [0.628, 0.722],
    yRange: [0.425, 0.545],
    img: "Waterfall.gif",
    description: "One path is short and easy, the other steeper and more uncertain—mirroring the fragility of infancy. Crossing the stepping stones, you can hear the waterfall's steady flow as you look upstream."
  },
  {
    id: 6,
    key: "snowViewingLantern",
    name: "Snow-Viewing Lantern (Mother Figure)",
    xRange: [0.587, 0.681],
    yRange: [0.575, 0.68],
    img: "SnowViewingLantern.gif",
    description: "Where the paths reunite beside the lake, the snow-viewing lantern on the island comes into view, often interpreted as the Mother figure of the symbolic family."
  },
  {
    id: 7,
    key: "nitobeIsland",
    name: "Nitobe Island (Turtle Island)",
    xRange: [0.46, 0.58],
    yRange: [0.55, 0.70],
    img: "SnowViewingLantern.gif",
    description: "The island resembles a turtle—an ancient symbol of longevity. Rocks mark the shape of its head, flippers, and tail."
  },
  {
    id: 8,
    key: "memorialStone",
    name: "Memorial Stone",
    xRange: [0.117, 0.198],
    yRange: [0.65, 0.77],
    img: "MemorialStone.gif",
    description: "The memorial stone expresses Dr. Nitobe's wish to be 'a bridge across the ocean,' symbolizing his lifelong commitment to connecting cultures."
  },
  {
    id: 9,
    key: "77LogBridge",
    name: "77-Log Bridge",
    xRange: [0.735, 0.829],
    yRange: [0.29, 0.365],
    img: "Waterfall.gif",
    description: "This traditional curved bridge is built from 77 logs, packed with soil and stones. It has a grounded, earthy feel as you cross."
  },
  {
    id: 10,
    key: "pagoda",
    name: "7-Storey Pagoda",
    xRange: [0.829, 0.95],
    yRange: [0.155, 0.26],
    img: "Pagoda.gif",
    description: "The seven-tiered pagoda adds quiet beauty and encourages reflection. Its Buddha carving evokes the inner searching typical of adolescence."
  },
  {
    id: 11,
    key: "maidenLantern",
    name: "Maiden Lantern",
    xRange: [0.681, 0.775],
    yRange: [0.26, 0.365],
    img: "Lantern.gif",
    description: "Nestled beneath the maple trees, this small lantern echoes the form of the island's snow-viewing lantern—delicate and youthful."
  },
  {
    id: 12,
    key: "11PlankBridge",
    name: "11-Plank Bridge (Early Marriage)",
    xRange: [0.708, 0.789],
    yRange: [0.185, 0.275],
    img: "2.gif",
    description: "The flat eleven-plank bridge allows for a quick crossing straight toward the marriage lantern, symbolizing an early entry into marriage."
  },
  {
    id: 13,
    key: "crestLantern",
    name: "Nitobe Family Crest Lantern",
    xRange: [0.171, 0.251],
    yRange: [0.44, 0.53],
    img: "Tsukubai.gif",
    description: "Carved from Morioka stone—Dr. Nitobe's birthplace—this lantern bears the moon-and-stars crest associated with the Nitobe family."
  },
  {
    id: 14,
    key: "teenageRebellion",
    name: "Way of Teenage Rebellion",
    xRange: [0.332, 0.426],
    yRange: [0.26, 0.365],
    img: "SwordFern.gif",
    description: "At the junction, the right path leads to a symbolic dead end representing teenage rebellion. Though the area appears disorderly, the bench offers a clear perspective on the journey so far."
  },
  {
    id: 15,
    key: "yatsuHashi",
    name: "Yatsu-Hashi Bridge & Iris Bed",
    xRange: [0.265, 0.372],
    yRange: [0.155, 0.26],
    img: "JapaneseMaple.gif",
    description: "Returning to the main junction, the Yatsu-Hashi bridge offers a view of the iris bed, which is flooded every July to create the illusion of flowers growing on water."
  },
  {
    id: 16,
    key: "marriageLantern",
    name: "Marriage Lantern",
    xRange: [0.104, 0.211],
    yRange: [0.29, 0.395],
    img: "Lantern.gif",
    description: "This lantern features lotus blossoms and zodiac symbols, echoing those of the main Nitobe lantern and symbolizing a new stage in life."
  },
  {
    id: 17,
    key: "familyViewingPavilion",
    name: "Family Viewing Pavilion",
    xRange: [0.05, 0.144],
    yRange: [0.14, 0.245],
    img: "YellowCypress.gif",
    description: "Built from Japanese cypress, the pavilion's inverted rice-bowl roof symbolizes nourishment and the act of feeding one's family."
  },
  {
    id: 18,
    key: "teaHouseZenGarden",
    name: "Tea House & Zen Garden",
    xRange: [0.05, 0.171],
    yRange: [0.74, 0.875],
    img: "TeaHouse.gif",
    description: "The leaning cherry tree invites you into the tea house and Zen garden. Sensory stones slow your steps, preparing you for the tea ceremony—a disciplined practice still carried out by the Urasenke School of Tea."
  },
  {
    id: 19,
    key: "rememberingLantern",
    name: "Remembering Lantern & Waiting Pavilion",
    xRange: [0.641, 0.735],
    yRange: [0.785, 0.89],
    img: "DouglasFir.gif",
    description: "Near these structures sits a tsukubai, a low stone basin used for purification rituals before entering the tea house."
  }
];



