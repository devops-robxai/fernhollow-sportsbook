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
  fixture('f7', 'English Premier League', 'Arsenal', 'Liverpool', 'Sat 12:30', [2.4, 3.3, 2.9]),
  fixture('f8', 'English Premier League', 'Manchester City', 'Chelsea', 'Sat 17:30', [1.65, 4.0, 5.0]),
  fixture('f9', 'English Premier League', 'Aston Villa', 'Newcastle United', 'Sun 16:30', [2.35, 3.4, 2.95]),
  fixture('f10', 'La Liga', 'Real Madrid', 'Barcelona', 'Sat 20:00', [2.1, 3.6, 3.2]),
  fixture('f11', 'La Liga', 'Atlético Madrid', 'Sevilla', 'Sun 15:15', [1.75, 3.6, 4.8]),
  fixture('f12', 'La Liga', 'Real Sociedad', 'Athletic Bilbao', 'Sun 17:30', [2.45, 3.2, 2.95]),
  fixture('f13', 'Ligue 1', 'Paris Saint-Germain', 'Olympique de Marseille', 'Sun 19:45', [1.55, 4.3, 5.5]),
  fixture('f14', 'Ligue 1', 'AS Monaco', 'Olympique Lyonnais', 'Sat 16:00', [2.05, 3.5, 3.4]),
  fixture('f15', 'Ligue 1', 'Lille OSC', 'RC Lens', 'Sat 18:00', [2.25, 3.3, 3.2]),
];
