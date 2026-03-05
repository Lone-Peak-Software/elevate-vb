import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Trophy, MapPin, Calendar, ChevronDown, ChevronUp, ExternalLink } from 'lucide-react';

const F = "'Barlow Condensed', sans-serif";

// ── DATA ─────────────────────────────────────────────────────────────────────

const standings = [
  {
    rank: 1, team: 'Big dawgz', points: 13,
    players: 'Payton Scherber, Abby Crisp, Sami Willets, Tyler F, Ty Torbert, Corbin Mac, Dan Gallagher, Sam Hunt',
  },
  {
    rank: 2, team: 'Setting Ducks', points: 7,
    players: 'Daniel Campbell, Becca Skirvin, Adam Kent, Matt Hines, Morgan Schaap, George Bumann',
  },
  {
    rank: 3, team: 'Quarter Black', points: 5,
    players: 'Ifereimi Koroiyale, Cayden Flemming, Lauren Anczak, Beth Koroiyale, Linsey Laubach',
  },
  {
    rank: 4, team: 'Diggalicious Divas', points: 3,
    players: 'Ashley Burkardt, Ryan Burke, Aj Flores, Tate Battistini',
  },
  {
    rank: 5, team: 'Frog Hops', points: -2,
    players: 'Jason Brown, Logan Johnson, Taylor Burt, Lea Baker, Josiah Baker',
  },
  {
    rank: 6, team: 'Cheeky Geese', points: -3,
    players: 'Mj Pearce, Ashley Van H., Rommel Miller, Dan O., Aubrey T., Colin F., Charlie McDaniel',
  },
  {
    rank: 7, team: 'Calm Yo Tips', points: -9,
    players: 'David Nidever, Adrianna Moss, Dakota Schlichenmayer, Kylee Schilchenmayer, Tom Laddusaw, Araz Lit',
  },
  {
    rank: 8, team: 'Please Dink Responsibly', points: -14,
    players: 'Kerri Strasheim, Meg Segal, Amy Schaff, Charlie McLaughlin, Shawn Martin, David Limon, Mitch Brady, Patrick Shank',
  },
];

const upcomingMatches = [
  { date: '3/4/2026', time: '7:00 PM', court: 1, teamA: 'Big dawgz', teamB: 'Diggalicious Divas' },
  { date: '3/4/2026', time: '7:00 PM', court: 2, teamA: 'Setting Ducks', teamB: 'Quarter Black' },
  { date: '3/4/2026', time: '8:00 PM', court: 1, teamA: 'Court 1 Winner', teamB: 'Court 2 Winner' },
  { date: '3/4/2026', time: '8:00 PM', court: 2, teamA: 'Court 1 Loser', teamB: 'Court 2 Loser' },
];

const pastGames = [
  { date: '1/14/2026', teamA: 'Calm Yo Tips', teamB: 'Please Dink Responsibly', winner: 'Calm Yo Tips', sets: 2 },
  { date: '1/14/2026', teamA: 'Diggalicious Divas', teamB: 'Cheeky Geese', winner: 'Diggalicious Divas', sets: 2 },
  { date: '1/14/2026', teamA: 'Big dawgz', teamB: 'Setting Ducks', winner: 'Big dawgz', sets: 2 },
  { date: '1/14/2026', teamA: 'Quarter Black', teamB: 'Frog Hops', winner: 'Quarter Black', sets: 2 },
  { date: '1/21/2026', teamA: 'Setting Ducks', teamB: 'Frog Hops', winner: 'Setting Ducks', sets: 3 },
  { date: '1/21/2026', teamA: 'Big dawgz', teamB: 'Quarter Black', winner: 'Big dawgz', sets: 3 },
  { date: '1/21/2026', teamA: 'Please Dink Responsibly', teamB: 'Cheeky Geese', winner: 'Cheeky Geese', sets: 2 },
  { date: '1/21/2026', teamA: 'Calm Yo Tips', teamB: 'Diggalicious Divas', winner: 'Diggalicious Divas', sets: 2 },
  { date: '1/28/2026', teamA: 'Big dawgz', teamB: 'Cheeky Geese', winner: 'Big dawgz', sets: 2 },
  { date: '1/28/2026', teamA: 'Calm Yo Tips', teamB: 'Frog Hops', winner: 'Frog Hops', sets: 2 },
  { date: '1/28/2026', teamA: 'Quarter Black', teamB: 'Diggalicious Divas', winner: 'Quarter Black', sets: 2 },
  { date: '1/28/2026', teamA: 'Please Dink Responsibly', teamB: 'Setting Ducks', winner: 'Setting Ducks', sets: 2 },
  { date: '2/4/2026', teamA: 'Diggalicious Divas', teamB: 'Setting Ducks', winner: 'Setting Ducks', sets: 3 },
  { date: '2/4/2026', teamA: 'Quarter Black', teamB: 'Please Dink Responsibly', winner: 'Quarter Black', sets: 2 },
  { date: '2/4/2026', teamA: 'Calm Yo Tips', teamB: 'Big dawgz', winner: 'Big dawgz', sets: 2 },
  { date: '2/4/2026', teamA: 'Frog Hops', teamB: 'Cheeky Geese', winner: 'Frog Hops', sets: 3 },
  { date: '2/11/2026', teamA: 'Frog Hops', teamB: 'Diggalicious Divas', winner: 'Diggalicious Divas', sets: 2 },
  { date: '2/11/2026', teamA: 'Cheeky Geese', teamB: 'Setting Ducks', winner: 'Setting Ducks', sets: 2 },
  { date: '2/11/2026', teamA: 'Quarter Black', teamB: 'Calm Yo Tips', winner: 'Quarter Black', sets: 2 },
  { date: '2/11/2026', teamA: 'Big dawgz', teamB: 'Please Dink Responsibly', winner: 'Big dawgz', sets: 2 },
  { date: '2/18/2026', teamA: 'Cheeky Geese', teamB: 'Quarter Black', winner: 'Cheeky Geese', sets: 3 },
  { date: '2/18/2026', teamA: 'Setting Ducks', teamB: 'Calm Yo Tips', winner: 'Setting Ducks', sets: 2 },
  { date: '2/18/2026', teamA: 'Frog Hops', teamB: 'Please Dink Responsibly', winner: 'Frog Hops', sets: 2 },
  { date: '2/18/2026', teamA: 'Diggalicious Divas', teamB: 'Big dawgz', winner: 'Big dawgz', sets: 2 },
  { date: '2/25/2026', teamA: 'Big dawgz', teamB: 'Frog Hops', winner: 'Big dawgz', sets: 2 },
  { date: '2/25/2026', teamA: 'Diggalicious Divas', teamB: 'Please Dink Responsibly', winner: 'Diggalicious Divas', sets: 2 },
  { date: '2/25/2026', teamA: 'Cheeky Geese', teamB: 'Calm Yo Tips', winner: 'Cheeky Geese', sets: 3 },
  { date: '2/25/2026', teamA: 'Setting Ducks', teamB: 'Quarter Black', winner: 'Setting Ducks', sets: 3 },
];

const coedRules = [
  {
    section: 'Teams & Players',
    rules: [
      'A team consists of six players, but may start with a minimum of four.',
      'A team must have at least two women on the court at all times.',
      'There is no maximum number of females allowed on the court.',
      'To receive a forfeit win, a team must have six (or minimum four, including two females) players on court.',
      'If neither team can field enough players, it is a double forfeit.',
      'All players must fill out a league waiver to be eligible to play.',
      'Players must wear athletic shoes.',
    ],
  },
  {
    section: 'Roster Changes',
    rules: [
      'Roster changes will be accepted via email at info@elevate-vb.com.',
      'All roster changes must be approved by the coordinator.',
      'Team captains must submit roster changes and include: team name and new player name.',
      'Teams must have a final roster submitted by the last week of league play.',
      'Teams may not use substitute players during the playoff tournament.',
    ],
  },
  {
    section: 'Pre-Game',
    rules: [
      'If a team doesn\'t have enough players fifteen minutes after the scheduled start time, they forfeit the first game.',
      'Before each match, teams may play rock, paper, scissors. The winning team may choose: first to serve or receive, or starting side.',
    ],
  },
  {
    section: 'Games & Matches',
    rules: [
      'Matches are played as a best two-out-of-three format.',
      'Games one and two are played to 25 points (cap at 27).',
      'Game three is played to 15 points (cap at 17).',
      'Teams must win by two points unless the cap is met first.',
      'If a team wins the first two games, a third game may be played for fun if time allows.',
      'Rally scoring is used for all games.',
      'Each team is allowed one 30-second time out per game.',
      'Intermissions between games are to be a maximum of three minutes.',
    ],
  },
  {
    section: 'Faults',
    rules: [
      'Four hits: When a team contacts the ball four times before returning it.',
      'Double contact: When a player hits the ball twice in succession or the ball touches two parts of their body in one attempt. Double contacts will not be called on the second touch (e.g., a set) as long as the ball does not cross over the net.',
      'Back-row violation: back row players may not spike or block in front of the attack line.',
    ],
  },
  {
    section: 'Other Playing Rules',
    rules: [
      'A block does NOT count as a team contact. After a block, the team still has three contacts available.',
      'Players (including their clothing) cannot touch the net during play. Exception: It is NOT a fault if the ball is driven into the net causing the net to touch the player.',
      'Hair is allowed to touch the net without a violation being committed.',
      'Players may cross the centerline underneath the net if there is no interference with the opposing team.',
      'Players may not block or attack-hit a serve.',
      'Players may use their feet to keep the ball in play.',
      'If a foreign object enters the court during play, the ball is declared dead and the point should be replayed.',
      'A player may go outside the court to play the ball but may not enter another court to do so.',
      'Balls that contact the rafters or basketball hoops are still in play if they remain over a team\'s own court, provided the team still has hits remaining. Balls may NOT be played off the side walls.',
    ],
  },
  {
    section: 'Rotations',
    rules: [
      'Rotation order must stay the same throughout each game but may be adjusted between games of the same match.',
      'Players must begin in their rotational positions but may switch after the serve is tossed.',
      'Players must rotate completely around the court.',
      'Players must rotate on each change of possession.',
      'Teams are NOT allowed to "Stay for One Rotation" on the first change of possession.',
      'Typewriting is NOT allowed. (A rotation pattern where one player only plays front row and another only plays back row, without completing full rotations.)',
    ],
  },
  {
    section: 'Miscellaneous',
    rules: [
      'Profanity and unsportsmanlike conduct may result in ejection and/or disqualification from future matches.',
      'Refunds will NOT be issued for ejections or suspensions for unsportsmanlike conduct.',
    ],
  },
];

// ── COMPONENTS ────────────────────────────────────────────────────────────────

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-4 mb-4">
      <div className="h-px w-8 bg-[#16A34A]" />
      <span className="text-[#16A34A] text-xs font-bold tracking-[0.3em] uppercase" style={{ fontFamily: F }}>
        {children}
      </span>
    </div>
  );
}

function TabNav({ active, onChange }: { active: string; onChange: (t: string) => void }) {
  const tabs = ['Standings', 'Schedule', 'Location', 'Rules'];
  return (
    <div className="flex flex-wrap gap-0 border-b border-[#7C3AED]/20 mb-12">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => onChange(tab)}
          className={`px-6 py-3 text-sm font-black uppercase tracking-widest transition-all border-b-2 -mb-px ${
            active === tab
              ? 'text-white border-[#7C3AED]'
              : 'text-gray-500 border-transparent hover:text-gray-300 hover:border-[#7C3AED]/30'
          }`}
          style={{ fontFamily: F }}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

function StandingsTab() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [filter, setFilter] = useState('');

  const filtered = standings.filter(
    (s) =>
      s.team.toLowerCase().includes(filter.toLowerCase()) ||
      s.players.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <SectionLabel>Winter COED League</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-black uppercase" style={{ fontFamily: F }}>
            Current <span className="text-[#7C3AED]">Standings</span>
          </h2>
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-gray-500 text-xs">W2 = +2 · W3 = +1 · L3 = −1 · L2 = −2</p>
          <input
            type="text"
            placeholder="Search team or player…"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-white/5 border border-white/10 text-white text-sm px-3 py-2 placeholder-gray-600 focus:outline-none focus:border-[#7C3AED]/50 w-full sm:w-56"
          />
        </div>
      </div>

      <div className="space-y-2">
        {filtered.map((team, i) => {
          const isFirst = team.rank === 1;
          const open = expanded === team.rank;
          return (
            <div
              key={team.team}
              className={`border transition-all ${
                isFirst
                  ? 'border-[#7C3AED] bg-[#7C3AED]/10'
                  : 'border-white/10 bg-white/[0.02] hover:border-white/20'
              }`}
            >
              <button
                className="w-full flex items-center gap-4 px-5 py-4 text-left"
                onClick={() => setExpanded(open ? null : team.rank)}
              >
                <div
                  className={`text-2xl font-black w-7 shrink-0 ${isFirst ? 'text-[#7C3AED]' : 'text-gray-600'}`}
                  style={{ fontFamily: F }}
                >
                  {team.rank}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-black uppercase tracking-wide text-white text-lg" style={{ fontFamily: F }}>
                    {team.team}
                  </div>
                  <div className="text-xs text-gray-600 truncate">{team.players}</div>
                </div>
                {isFirst && <Trophy size={15} className="text-[#16A34A] shrink-0" />}
                <div
                  className={`text-2xl font-black shrink-0 ${
                    team.points > 0 ? (isFirst ? 'text-[#16A34A]' : 'text-white') : 'text-[#8B5CF6]'
                  }`}
                  style={{ fontFamily: F }}
                >
                  {team.points > 0 ? '+' : ''}{team.points}
                </div>
                <div className="text-gray-600 shrink-0">
                  {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </div>
              </button>
              {open && (
                <div className="px-5 pb-4 border-t border-white/5 pt-3">
                  <div className="text-xs font-bold tracking-[0.2em] uppercase text-[#16A34A] mb-2" style={{ fontFamily: F }}>
                    Roster
                  </div>
                  <div className="text-sm text-gray-400">{team.players}</div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ScheduleTab() {
  const [filter, setFilter] = useState('');

  const filteredPast = pastGames.filter(
    (g) =>
      g.teamA.toLowerCase().includes(filter.toLowerCase()) ||
      g.teamB.toLowerCase().includes(filter.toLowerCase())
  );
  const filteredUpcoming = upcomingMatches.filter(
    (m) =>
      m.teamA.toLowerCase().includes(filter.toLowerCase()) ||
      m.teamB.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <SectionLabel>Winter COED League</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-black uppercase" style={{ fontFamily: F }}>
            Match <span className="text-[#7C3AED]">Schedule</span>
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <MapPin size={14} className="text-[#16A34A] shrink-0" />
          <span className="text-sm text-gray-400">Bozeman High School – North Gym</span>
        </div>
      </div>

      {/* Search */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Find your team…"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="bg-white/5 border border-white/10 text-white text-sm px-4 py-2.5 placeholder-gray-600 focus:outline-none focus:border-[#7C3AED]/50 w-full sm:w-64"
        />
      </div>

      {/* Upcoming */}
      <div className="mb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-2 h-2 bg-[#16A34A] rounded-full animate-pulse" />
          <span className="text-[#16A34A] text-xs font-bold tracking-[0.3em] uppercase" style={{ fontFamily: F }}>
            Upcoming Matches
          </span>
        </div>
        <div className="space-y-2">
          {(filter ? filteredUpcoming : upcomingMatches).map((m, i) => (
            <div
              key={i}
              className="grid grid-cols-[auto_1fr_auto] sm:grid-cols-[120px_1fr_auto] gap-3 items-center bg-white/[0.03] border border-[#7C3AED]/20 px-4 py-3 hover:border-[#7C3AED]/50 transition-all"
            >
              <div className="text-center pr-3 border-r border-white/10">
                <div className="text-[#7C3AED] font-black text-xs tracking-wider" style={{ fontFamily: F }}>{m.date}</div>
                <div className="text-white text-base font-black" style={{ fontFamily: F }}>{m.time}</div>
                <div className="text-gray-600 text-xs uppercase tracking-wider">Court {m.court}</div>
              </div>
              <div className="text-center flex items-center justify-center flex-wrap gap-2">
                <span className="text-white font-black uppercase text-sm sm:text-base" style={{ fontFamily: F }}>{m.teamA}</span>
                <span className="text-[#16A34A] font-black text-xs" style={{ fontFamily: F }}>VS</span>
                <span className="text-white font-black uppercase text-sm sm:text-base" style={{ fontFamily: F }}>{m.teamB}</span>
              </div>
              <div className="text-[#7C3AED] text-xs font-black uppercase tracking-widest" style={{ fontFamily: F }}>COED</div>
            </div>
          ))}
        </div>
      </div>

      {/* Past Games */}
      <div>
        <div className="text-gray-500 text-xs font-bold tracking-[0.3em] uppercase mb-4" style={{ fontFamily: F }}>
          Past Games
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-gray-500 text-xs uppercase tracking-widest" style={{ fontFamily: F }}>
                <th className="text-left py-2 pr-4">Date</th>
                <th className="text-left py-2 pr-4">Team A</th>
                <th className="text-left py-2 pr-4">Team B</th>
                <th className="text-left py-2 pr-4">Winner</th>
                <th className="text-left py-2">Sets</th>
              </tr>
            </thead>
            <tbody>
              {(filter ? filteredPast : pastGames).map((g, i) => (
                <tr
                  key={i}
                  className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                >
                  <td className="py-2.5 pr-4 text-gray-500 text-xs whitespace-nowrap">{g.date}</td>
                  <td className={`py-2.5 pr-4 font-medium ${g.winner === g.teamA ? 'text-white' : 'text-gray-500'}`}>
                    {g.teamA}
                  </td>
                  <td className={`py-2.5 pr-4 font-medium ${g.winner === g.teamB ? 'text-white' : 'text-gray-500'}`}>
                    {g.teamB}
                  </td>
                  <td className="py-2.5 pr-4 text-[#16A34A] font-bold text-xs uppercase" style={{ fontFamily: F }}>
                    {g.winner}
                  </td>
                  <td className="py-2.5 text-gray-500 text-xs">{g.sets} sets</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function LocationTab() {
  return (
    <div>
      <SectionLabel>Where to Find Us</SectionLabel>
      <h2 className="text-4xl md:text-5xl font-black uppercase mb-10" style={{ fontFamily: F }}>
        COED <span className="text-[#7C3AED]">Location</span>
      </h2>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-6">
          <div className="border border-[#7C3AED]/30 p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 bg-[#7C3AED]/20 rounded flex items-center justify-center shrink-0">
                <MapPin size={18} className="text-[#7C3AED]" />
              </div>
              <div>
                <div className="font-black uppercase text-white text-lg mb-1" style={{ fontFamily: F }}>
                  Bozeman High School
                </div>
                <div className="text-[#16A34A] font-bold text-sm uppercase tracking-widest mb-2" style={{ fontFamily: F }}>
                  Hawks Gym — North Gym
                </div>
                <p className="text-gray-400 text-sm">205 N 11th Ave, Bozeman, MT 59715</p>
                <a
                  href="https://www.google.com/maps/place/45%C2%B040%2756.9%22N+111%C2%B003%2712.3%22W"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 mt-3 text-[#7C3AED] text-sm font-bold hover:text-white transition-colors"
                  style={{ fontFamily: F }}
                >
                  Open in Google Maps <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>

          <div className="border border-white/10 bg-white/[0.02] p-6">
            <div className="font-black uppercase text-white mb-4" style={{ fontFamily: F }}>
              Entry Instructions
            </div>
            <ol className="space-y-3 text-sm text-gray-400">
              {[
                'Enter through the door with the W1 sign above it.',
                'Take the stairs to the second floor.',
                'The gym will be on the right-hand side.',
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div
                    className="w-6 h-6 bg-[#7C3AED]/20 rounded text-[#7C3AED] text-xs font-black flex items-center justify-center shrink-0 mt-0.5"
                    style={{ fontFamily: F }}
                  >
                    {i + 1}
                  </div>
                  {step}
                </li>
              ))}
            </ol>
          </div>

          <div className="border border-white/10 bg-white/[0.02] p-6">
            <div className="font-black uppercase text-white mb-3" style={{ fontFamily: F }}>
              Schedule
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <Calendar size={14} className="text-[#16A34A]" />
              Tuesdays · 7:00 PM – 9:00 PM (two rounds of matches)
            </div>
          </div>
        </div>

        {/* Map embed placeholder */}
        <div className="bg-white/[0.02] border border-white/10 flex flex-col items-center justify-center p-8 min-h-[300px]">
          <MapPin size={40} className="text-[#7C3AED]/40 mb-4" />
          <p className="text-gray-600 text-sm text-center mb-4">Bozeman High School – Hawks Gym</p>
          <a
            href="https://www.google.com/maps/place/Bozeman+High+School/@45.682463,-111.0534166"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#7C3AED] text-white px-5 py-2.5 text-sm font-black uppercase tracking-widest hover:bg-[#6D28D9] transition-colors"
            style={{ fontFamily: F }}
          >
            View on Google Maps <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
}

function RulesTab() {
  return (
    <div>
      <SectionLabel>USA Volleyball Standard Rules Apply</SectionLabel>
      <h2 className="text-4xl md:text-5xl font-black uppercase mb-4" style={{ fontFamily: F }}>
        COED 6s <span className="text-[#7C3AED]">Rules</span>
      </h2>
      <p className="text-gray-400 text-sm mb-10">
        Our indoor volleyball league follows USA Volleyball standard rules of play, unless noted below.
      </p>

      <div className="space-y-6">
        {coedRules.map((section) => (
          <div key={section.section} className="border border-white/10 bg-white/[0.02] p-6 hover:border-[#7C3AED]/20 transition-colors">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[#16A34A] mb-4" style={{ fontFamily: F }}>
              {section.section}
            </h3>
            <ul className="space-y-2">
              {section.rules.map((rule, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-400">
                  <span className="text-[#7C3AED] mt-1 shrink-0">·</span>
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-8 border border-[#7C3AED]/20 bg-[#7C3AED]/5 p-5 text-sm text-gray-400">
        Questions about rules or roster changes? Email{' '}
        <a href="mailto:info@elevate-vb.com" className="text-[#7C3AED] hover:text-white transition-colors">
          info@elevate-vb.com
        </a>
      </div>
    </div>
  );
}

// ── PAGE ─────────────────────────────────────────────────────────────────────

export default function CoedLeague() {
  const location = useLocation();
  const hash = location.hash.replace('#', '');

  const hashToTab: Record<string, string> = {
    standings: 'Standings',
    schedule: 'Schedule',
    location: 'Location',
    rules: 'Rules',
  };

  const [activeTab, setActiveTab] = useState(hashToTab[hash] || 'Standings');

  useEffect(() => {
    if (hashToTab[hash]) setActiveTab(hashToTab[hash]);
    window.scrollTo({ top: 0 });
  }, [hash]);

  return (
    <div className="bg-[#0d0618] pt-20">
      {/* Header */}
      <section className="py-12 bg-[#08030f] relative overflow-hidden">
        <div className="court-lines absolute inset-0 pointer-events-none opacity-30" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center gap-4 mb-3">
            <div className="h-px w-8 bg-[#16A34A]" />
            <span className="text-[#16A34A] text-xs font-bold tracking-[0.3em] uppercase" style={{ fontFamily: F }}>
              Winter Season Active
            </span>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black uppercase leading-none" style={{ fontFamily: F }}>
            COED <span className="text-[#7C3AED]">League</span>
          </h1>
          <p className="text-gray-400 mt-3">Mixed gender 6v6 indoor volleyball · Tuesdays · Bozeman High School</p>
        </div>
      </section>

      {/* Tabbed Content */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6">
        <TabNav active={activeTab} onChange={setActiveTab} />
        {activeTab === 'Standings' && <StandingsTab />}
        {activeTab === 'Schedule' && <ScheduleTab />}
        {activeTab === 'Location' && <LocationTab />}
        {activeTab === 'Rules' && <RulesTab />}
      </section>
    </div>
  );
}
