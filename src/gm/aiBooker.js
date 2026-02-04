import { STIPULATIONS } from "./stipulations";

export function aiBookShow(roster) {
  const healthy = roster.filter(w => !w.injury);

  return {
    opener: {
      a: healthy[0],
      b: healthy[1],
      stipulation: STIPULATIONS.normal,
    },
    mid: {
      a: healthy[2],
      b: healthy[3],
      stipulation: STIPULATIONS.extreme,
    },
    main: {
      a: healthy[4],
      b: healthy[5],
      stipulation: STIPULATIONS.title,
    },
  };
}
