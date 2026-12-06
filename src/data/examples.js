// The examples catalog. Every example is plain data: candidates, ballot groups, and
// the story that goes with it. Real elections cite their sources; where a published
// count gives only totals, the note says how ballots were rebuilt from them.

const g = (count, ...ranking) => ({ count, ranking });

export const examples = [
  // ---------------------------------------------------------------- real elections
  {
    id: 'maine-2nd-district-2018',
    kind: 'real',
    title: 'Maine 2nd District, 2018',
    lesson: 'The first-round leader lost once backup choices were counted.',
    tags: ['Came from behind', 'Real election'],
    candidates: [
      { id: 'poliquin', name: 'Bruce Poliquin', note: 'Republican, incumbent' },
      { id: 'golden', name: 'Jared Golden', note: 'Democrat' },
      { id: 'bond', name: 'Tiffany Bond', note: 'Independent' },
      { id: 'hoar', name: 'Will Hoar', note: 'Independent' },
    ],
    ballots: [
      g(134184, 'poliquin'),
      g(132013, 'golden'),
      g(7367, 'bond', 'golden'),
      g(3354, 'bond', 'poliquin'),
      g(5831, 'bond'),
      g(3060, 'hoar', 'golden'),
      g(1393, 'hoar', 'poliquin'),
      g(2422, 'hoar'),
    ],
    story: [
      'Maine was the first state to use ranked choice voting for Congress. In 2018 the incumbent, Bruce Poliquin, led the first count by about 2,000 votes but had only 46% of the ballots.',
      'Both independents were eliminated together. Their voters preferred Jared Golden by more than two to one, and Golden won the final round with 50.6%.',
      'Under the old plurality rule, Poliquin would have kept the seat.',
    ],
    method:
      'Round totals are the official ones. The official count reports only the combined transfer from Bond and Hoar (4,747 to Poliquin, 10,427 to Golden, 8,253 with no further choice), so it is shared between their voters in proportion to their first-choice votes.',
    sources: [
      {
        label: 'Wikipedia: 2018 U.S. House elections in Maine',
        url: 'https://en.wikipedia.org/wiki/2018_United_States_House_of_Representatives_elections_in_Maine',
      },
    ],
  },
  {
    id: 'alaska-special-2022',
    kind: 'real',
    title: 'Alaska special election, 2022',
    lesson: 'A candidate who beat both rivals one-on-one was eliminated first.',
    tags: ['Center squeeze', 'Real election'],
    candidates: [
      { id: 'peltola', name: 'Mary Peltola', note: 'Democrat' },
      { id: 'palin', name: 'Sarah Palin', note: 'Republican' },
      { id: 'begich', name: 'Nick Begich III', note: 'Republican' },
    ],
    ballots: [
      g(75799, 'peltola'),
      g(58973, 'palin'),
      g(27053, 'begich', 'palin'),
      g(15467, 'begich', 'peltola'),
      g(11290, 'begich'),
      g(3707),
    ],
    story: [
      "Alaska's first ranked choice election for Congress filled the seat left by Don Young. Mary Peltola led the first count with 40%.",
      'Nick Begich finished third and was eliminated. Palin picked up 27,053 of his ballots and Peltola 15,467, while 11,290 ranked neither. That was not enough for Palin to catch up, and Peltola won the final round with 51.5%.',
      'Analyses of the full ballot records found that Begich would have beaten either finalist one-on-one. That is the "center squeeze": a broadly acceptable candidate with few first choices goes out first. Ranked choice voting fixes spoilers, but not this.',
    ],
    method:
      'Round totals are the official ones, starting after write-ins were redistributed. Peltola and Palin voters are shown by first choice only, because their later rankings were never counted. 3,707 ballots had no valid first choice.',
    sources: [
      {
        label: "Wikipedia: 2022 Alaska's at-large congressional district special election",
        url: 'https://en.wikipedia.org/wiki/2022_Alaska%27s_at-large_congressional_district_special_election',
      },
    ],
  },
  {
    id: 'burlington-mayor-2009',
    kind: 'real',
    title: 'Burlington, Vermont, mayor, 2009',
    lesson: 'The candidate most voters preferred to every rival finished third.',
    tags: ['Center squeeze', 'Real election'],
    candidates: [
      { id: 'kiss', name: 'Bob Kiss', note: 'Progressive, incumbent' },
      { id: 'wright', name: 'Kurt Wright', note: 'Republican' },
      { id: 'montroll', name: 'Andy Montroll', note: 'Democrat' },
      { id: 'smith', name: 'Dan Smith', note: 'Independent' },
      { id: 'others', name: 'Others', note: 'Green candidate and write-ins' },
    ],
    ballots: [
      g(2951, 'wright'),
      g(2585, 'kiss'),
      g(1076, 'montroll', 'kiss'),
      g(620, 'montroll', 'wright'),
      g(367, 'montroll'),
      g(376, 'smith', 'kiss'),
      g(325, 'smith', 'wright'),
      g(243, 'smith', 'montroll', 'kiss'),
      g(140, 'smith', 'montroll', 'wright'),
      g(83, 'smith', 'montroll'),
      g(139, 'smith'),
      g(20, 'others', 'kiss'),
      g(18, 'others', 'wright'),
      g(13, 'others', 'montroll', 'kiss'),
      g(7, 'others', 'montroll', 'wright'),
      g(5, 'others', 'montroll'),
      g(8, 'others'),
    ],
    story: [
      'Kurt Wright led the first count. After Dan Smith and the minor candidates were eliminated, Andy Montroll was third and went out, and Bob Kiss won the final round 4,313 to 4,061.',
      'Yet Montroll beat every other candidate one-on-one: Kiss 4,064 to 3,476, and Wright 4,597 to 3,664. A year later, Burlington voters repealed ranked choice voting. They brought it back in 2021.',
    ],
    method:
      'Round totals are the official ones. The published count gives totals per round, not where each eliminated candidate’s voters went, so transfers are shared in proportion. The head-to-head numbers come from the full ballot records, not from the ballots shown here.',
    sources: [
      { label: 'Wikipedia: 2009 Burlington mayoral election', url: 'https://en.wikipedia.org/wiki/2009_Burlington_mayoral_election' },
    ],
  },
  {
    id: 'florida-president-2000-what-if',
    kind: 'what-if',
    title: 'Florida, president, 2000: what if?',
    lesson: 'A 537-vote plurality win, replayed with ranked ballots.',
    tags: ['Spoiler', 'What-if'],
    candidates: [
      { id: 'bush', name: 'George W. Bush', note: 'Republican' },
      { id: 'gore', name: 'Al Gore', note: 'Democrat' },
      { id: 'nader', name: 'Ralph Nader', note: 'Green' },
      { id: 'others', name: 'Others', note: 'Buchanan, Browne, and five more' },
    ],
    ballots: [
      g(2912790, 'bush'),
      g(2912253, 'gore'),
      g(43870, 'nader', 'gore'),
      g(26322, 'nader', 'bush'),
      g(27296, 'nader'),
      g(40539, 'others'),
    ],
    story: [
      "Florida's 25 electoral votes, and the presidency, went to George W. Bush by 537 votes out of almost 6 million. Ralph Nader received 97,488.",
      'Florida did not use ranked ballots, so nobody recorded second choices. This replay borrows the national exit poll: asked what they would have done without Nader, 45% of his voters said Gore, 27% said Bush, and the rest would not have voted.',
      'With that assumption, Gore wins by about 17,000. The other minor-party voters are shown with no second choice. If they had leaned strongly to Bush, the replay could tip back. That is the point: plurality throws away exactly the information that would settle it.',
    ],
    method:
      'First choices are the certified Florida totals. Nader voters’ later choices are assumed from the 2000 Voter News Service national exit poll; other minor-party voters are assumed to rank no one else.',
    sources: [
      {
        label: 'Wikipedia: 2000 presidential election in Florida',
        url: 'https://en.wikipedia.org/wiki/2000_United_States_presidential_election_in_Florida',
      },
      { label: 'History News Network on the exit poll (via The New York Times, 2004)', url: 'https://www.historynewsnetwork.org/blog/3737' },
    ],
  },

  // ---------------------------------------------------------------- made-up scenarios
  {
    id: 'spoiler',
    kind: 'scenario',
    title: 'The spoiler',
    lesson: 'Two similar candidates split a majority; ranked ballots reunite it.',
    tags: ['Spoiler', 'Made up'],
    candidates: [
      { id: 'ana', name: 'Ana' },
      { id: 'ben', name: 'Ben' },
      { id: 'cy', name: 'Cy' },
    ],
    ballots: [g(10, 'cy'), g(8, 'ana', 'ben'), g(7, 'ben', 'ana')],
    story: [
      'Ana and Ben want much the same things, and 15 of 25 voters like one of them best. Cy has a loyal 10.',
      'Plurality hands the win to Cy. With ranked ballots, Ben is eliminated, his voters move to Ana, and Ana wins 15 to 10.',
    ],
  },
  {
    id: 'vote-your-heart',
    kind: 'scenario',
    title: 'Vote your heart with a safe backup',
    lesson: 'Ranking a long shot first costs you nothing.',
    tags: ['No wasted vote', 'Made up'],
    candidates: [
      { id: 'rosa', name: 'Rosa' },
      { id: 'hal', name: 'Hal' },
      { id: 'tam', name: 'Tam' },
    ],
    ballots: [g(3, 'rosa', 'hal', 'tam'), g(3, 'hal', 'tam', 'rosa'), g(2, 'tam', 'hal', 'rosa')],
    story: [
      'Two voters love Tam, a long shot, but would much rather have Hal than Rosa. Under plurality they face a choice: vote for Tam and risk handing it to Rosa, or hold their nose for Hal.',
      'With ranked ballots they rank Tam first and Hal second. Tam is eliminated, their votes move to Hal, and Hal wins 5 to 3.',
    ],
  },
  {
    id: 'third-party-upset',
    kind: 'scenario',
    title: 'Third party upset',
    lesson: "Everyone's second choice can win.",
    tags: ['Came from behind', 'Made up'],
    candidates: [
      { id: 'rosa', name: 'Rosa' },
      { id: 'hal', name: 'Hal' },
      { id: 'tam', name: 'Tam' },
    ],
    ballots: [g(4, 'rosa', 'tam', 'hal'), g(3, 'tam', 'hal', 'rosa'), g(2, 'hal', 'tam', 'rosa')],
    story: [
      "Rosa leads with 4 of 9 first choices, but she is nobody else's backup. Tam is the second choice of every voter who doesn't pick Tam first.",
      'Hal is eliminated, his voters move to Tam, and Tam wins 5 to 4 from second place.',
    ],
  },
  {
    id: 'center-squeeze',
    kind: 'scenario',
    title: 'The center squeeze',
    lesson: "The compromise everyone could live with goes out first. Ranked choice voting's known weak spot.",
    tags: ['Center squeeze', 'Made up'],
    candidates: [
      { id: 'lee', name: 'Lee' },
      { id: 'mo', name: 'Mo' },
      { id: 'nia', name: 'Nia' },
    ],
    ballots: [g(9, 'lee', 'mo', 'nia'), g(8, 'nia', 'mo', 'lee'), g(3, 'mo', 'lee', 'nia'), g(3, 'mo', 'nia', 'lee')],
    story: [
      'Lee and Nia sit at opposite ends; Mo sits in the middle and is the second choice of all 17 of their voters.',
      'One-on-one, Mo beats Lee 14 to 9 and beats Nia 15 to 8. But Mo has the fewest first choices, so Mo is eliminated first and Lee wins 12 to 11.',
      'Real elections show this too: see Burlington 2009 and Alaska 2022.',
    ],
  },
  {
    id: 'first-round-majority',
    kind: 'scenario',
    title: 'Majority on the first count',
    lesson: 'When someone has more than half, nothing changes.',
    tags: ['No runoff', 'Made up'],
    candidates: [
      { id: 'ivy', name: 'Ivy' },
      { id: 'jo', name: 'Jo' },
      { id: 'kai', name: 'Kai' },
    ],
    ballots: [g(13, 'ivy', 'jo'), g(7, 'jo', 'kai'), g(5, 'kai', 'jo')],
    story: [
      'Ivy is the first choice of 13 of 25 voters. That is a majority, so Ivy wins on the first count and nobody’s backup choices are ever looked at.',
      'Most ranked choice elections end this way.',
    ],
  },
  {
    id: 'ballots-run-out',
    kind: 'scenario',
    title: 'When ballots run out',
    lesson: 'A winner can have a majority of the final round but not of all ballots.',
    tags: ['Exhausted ballots', 'Made up'],
    candidates: [
      { id: 'pat', name: 'Pat' },
      { id: 'quinn', name: 'Quinn' },
      { id: 'ravi', name: 'Ravi' },
    ],
    ballots: [g(7, 'pat'), g(6, 'quinn'), g(4, 'ravi'), g(1, 'ravi', 'pat')],
    story: [
      "Four of Ravi's five voters ranked only Ravi. When Ravi is eliminated, those ballots have no one left to count for.",
      'Pat wins the final round 8 to 6, a majority of the 14 ballots still in play, but only 8 of all 18. Ranking more candidates keeps your ballot in the count.',
    ],
  },
];

export const exampleById = (id) => examples.find((e) => e.id === id);
