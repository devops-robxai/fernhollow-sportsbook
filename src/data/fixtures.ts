// Sample fixtures for the prototype. Fictional teams and leagues, fixed odds.
// There is no odds feed: everything here is local, static sample data.

export interface Selection {
  id: string;
  label: string;
  odds: number; // decimal odds
}

export interface Fixture {
  id: string;
  league: string;
  home: string;
  away: string;
  kickoff: string;
  market: { id: string; name: string; selections: Selection[] };
}

function fixture(id: string, league: string, home: string, away: string, kickoff: string, odds: [number, number, number]): Fixture {
  return {
    id,
    league,
    home,
    away,
    kickoff,
    market: {
      id: id + '-mr',
      name: 'Match Result',
      selections: [
        { id: id + '-h', label: home, odds: odds[0] },
        { id: id + '-d', label: 'Draw', odds: odds[1] },
        { id: id + '-a', label: away, odds: odds[2] },
      ],
    },
  };
}

export const fixtures: Fixture[] = [
  fixture('f1', 'Northern Premier', 'Brackenford Rovers', 'Ostmere United', 'Thu 19:45', [2.3, 3.4, 2.9]),
  fixture('f2', 'Northern Premier', 'Harrowgate Athletic', 'Kelvale Town', 'Fri 20:00', [1.5, 4.2, 6.5]),
  fixture('f3', 'Coastal League, Division One', 'Saltmarsh FC', 'Duncliffe City', 'Sat 12:30', [2.0, 3.25, 3.75]),
  fixture('f4', 'Coastal League, Division One', 'Ashby Wanderers', 'Pellingham Albion', 'Sat 15:00', [2.5, 3.2, 2.75]),
  fixture('f5', 'Valemark Cup', 'Morrow Bay', 'Thornwick Rangers', 'Sat 17:30', [4.0, 3.8, 1.8]),
  fixture('f6', 'Valemark Cup', 'Eastwold Harriers', 'Glenrock Celtic', 'Sun 14:00', [2.1, 3.3, 3.5]),
];
