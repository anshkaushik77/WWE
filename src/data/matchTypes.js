export const matchTypes = {
  singles: {
    name: "Singles Match",
    modifiers: {},
  },
  nodq: {
    name: "No Disqualification",
    modifiers: {
      dominance: 1.2,
      adaptability: 1.1,
    },
  },
  wrestlemania: {
    name: "WrestleMania Main Event",
    modifiers: {
      crowd: 1.3,
      longevity: 1.2,
    },
  },
  ironman: {
    name: "Iron Man Match",
    modifiers: {
      longevity: 1.4,
      adaptability: 1.2,
    },
  },
};
