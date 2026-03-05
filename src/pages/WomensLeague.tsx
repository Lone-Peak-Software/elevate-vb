import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { MapPin, Calendar, ExternalLink } from 'lucide-react';

const F = "'Barlow Condensed', sans-serif";

// Women's season hasn't started yet – no standings data available
const womensRules = [
  {
    section: 'Teams & Players',
    rules: [
      'A team consists of six players, but may start with a minimum of four.',
      'To receive a forfeit win, a team must have six (or minimum four) players on the court.',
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
      'Teams must have a final roster submitted prior to the 6th week of league play.',
      'Teams may not use substitute players after the 5th week of league play.',
    ],
  },
  {
    section: 'Pre-Game',
    rules: [
      "If a team doesn't have enough players five minutes after the scheduled start time, they forfeit the first game.",
      'After 15 minutes, if they still don\'t have enough players, they forfeit the match.',
      'Before each match, teams may play rock, paper, scissors. The winning team may choose: serve or receive first, or starting side.',
    ],
  },
  {
    section: 'Games & Matches',
    rules: [
      'Matches are played as a best two-out-of-three format.',
      'Games one and two are played to 25 points (cap at 30).',
      'Game three is played to 15 points (cap at 20).',
      'Teams must win by two points.',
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
      "Players (including their clothing) cannot touch the net during play. Exception: It is NOT a fault if the ball is driven into the net causes the net to touch the player.",
      'Players may not completely cross the centerline underneath the net, even if there is no interference with the opposing team.',
      'Players may not block or attack-hit a serve.',
      'Players may use their feet to keep the ball in play.',
      'If a foreign object enters the court during play, the ball is declared dead and the point should be replayed.',
      'A player may go outside the court to play the ball but may not enter another court to do so.',
      "Balls that contact the rafters are still in play if they remain over a team's own court, provided the team still has hits remaining. Balls may NOT be played off the side walls.",
    ],
  },
  {
    section: 'Rotations',
    rules: [
      'Rotation order must stay the same throughout each game but may be adjusted between games of the same match.',
      'Players must begin in their rotational positions but may switch after the serve is tossed.',
      'Players must rotate completely around the court.',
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
              ? 'text-white border-[#8B5CF6]'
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
  return (
    <div>
      <SectionLabel>Spring Women's League</SectionLabel>
      <h2 className="text-4xl md:text-5xl font-black uppercase mb-10" style={{ fontFamily: F }}>
        Standings — <span className="text-[#8B5CF6]">Coming Soon</span>
      </h2>
      <div className="border border-[#7C3AED]/20 bg-[#7C3AED]/5 p-8 text-center max-w-lg">
        <div className="text-5xl font-black text-[#7C3AED]/30 mb-4" style={{ fontFamily: F }}>TBD</div>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          The Spring Women's League hasn't started yet. Standings will be posted here once the
          season kicks off. Check back soon or follow{' '}
          <a
            href="https://www.instagram.com/elevate_vb"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#7C3AED] hover:text-white transition-colors"
          >
            @elevate_vb
          </a>{' '}
          for updates.
        </p>
        <a
          href="mailto:info@elevate-vb.com?subject=Women's League - Get Notified"
          className="inline-flex items-center gap-2 bg-[#8B5CF6] text-white px-6 py-3 text-sm font-black uppercase tracking-widest hover:bg-[#7C3AED] transition-colors"
          style={{ fontFamily: F }}
        >
          Get Notified When Season Starts
        </a>
      </div>
    </div>
  );
}

function ScheduleTab() {
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
        <div>
          <SectionLabel>Spring Women's League</SectionLabel>
          <h2 className="text-4xl md:text-5xl font-black uppercase" style={{ fontFamily: F }}>
            Match <span className="text-[#8B5CF6]">Schedule</span>
          </h2>
        </div>
        <div className="flex items-center gap-3">
          <MapPin size={14} className="text-[#16A34A] shrink-0" />
          <span className="text-sm text-gray-400">Petra Academy</span>
        </div>
      </div>

      <div className="border border-[#7C3AED]/20 bg-[#7C3AED]/5 p-8 max-w-xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-2 h-2 bg-[#8B5CF6] rounded-full" />
          <span className="text-[#8B5CF6] text-xs font-bold tracking-[0.3em] uppercase" style={{ fontFamily: F }}>
            Spring Season — Upcoming
          </span>
        </div>
        <p className="text-gray-400 text-sm leading-relaxed mb-6">
          The Women's League schedule hasn't been set yet. Games will be posted here once the
          season begins at Petra Academy, 4720 Classical Way, Bozeman, MT.
        </p>
        <div className="text-xs text-gray-600">Past games: None yet — season hasn't started.</div>
      </div>
    </div>
  );
}

function LocationTab() {
  return (
    <div>
      <SectionLabel>Where to Find Us</SectionLabel>
      <h2 className="text-4xl md:text-5xl font-black uppercase mb-10" style={{ fontFamily: F }}>
        Women's <span className="text-[#8B5CF6]">Location</span>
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
                  Petra Academy
                </div>
                <div className="text-[#16A34A] font-bold text-sm uppercase tracking-widest mb-2" style={{ fontFamily: F }}>
                  Women's League Venue
                </div>
                <p className="text-gray-400 text-sm">4720 Classical Way, Bozeman, MT 59718</p>
                <a
                  href="https://www.google.com/maps/search/4720+Classical+Way+Bozeman+MT"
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
            <div className="font-black uppercase text-white mb-3" style={{ fontFamily: F }}>
              Schedule
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-400">
              <Calendar size={14} className="text-[#16A34A]" />
              Spring season — dates TBD
            </div>
          </div>
        </div>

        <div className="bg-white/[0.02] border border-white/10 flex flex-col items-center justify-center p-8 min-h-[280px]">
          <MapPin size={40} className="text-[#7C3AED]/40 mb-4" />
          <p className="text-gray-600 text-sm text-center mb-4">Petra Academy<br />4720 Classical Way, Bozeman, MT 59718</p>
          <a
            href="https://www.google.com/maps/search/4720+Classical+Way+Bozeman+MT"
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
        Women's 6s <span className="text-[#8B5CF6]">Rules</span>
      </h2>
      <p className="text-gray-400 text-sm mb-10">
        Our indoor volleyball league follows USA Volleyball standard rules of play, unless noted below.
      </p>

      <div className="space-y-6">
        {womensRules.map((section) => (
          <div key={section.section} className="border border-white/10 bg-white/[0.02] p-6 hover:border-[#7C3AED]/20 transition-colors">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-[#16A34A] mb-4" style={{ fontFamily: F }}>
              {section.section}
            </h3>
            <ul className="space-y-2">
              {section.rules.map((rule, i) => (
                <li key={i} className="flex items-start gap-3 text-sm text-gray-400">
                  <span className="text-[#8B5CF6] mt-1 shrink-0">·</span>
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

export default function WomensLeague() {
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
              Spring Season — Coming Soon
            </span>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-black uppercase leading-none" style={{ fontFamily: F }}>
            Women's <span className="text-[#8B5CF6]">League</span>
          </h1>
          <p className="text-gray-400 mt-3">Women's only 6v6 indoor volleyball · Petra Academy · Bozeman, MT</p>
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
