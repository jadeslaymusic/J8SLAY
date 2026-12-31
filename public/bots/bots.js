// Everything the bots say lives here. Never put a password or API key in this file.
// The pages speak to Jade. "Den" is the private workspace, "Lotus" is the public home for finished work.
const OFF = 'Preview only. This page explains the job; the bot isn’t switched on yet.';

export const bots = {
  bam: {
    name: 'BAM', color: '#ff4fbd', line: 'Registers your work and announces your hits.',
    status: OFF,
    start: 'hello',
    says: {
      hello: { text: 'I’m BAM. I put your name on your work, then tell people when it hits. What do you want to see?', choices: [['Register my work', 'register'], ['Announce a hit', 'hit'], ['Where do you post?', 'where']] },
      register: { text: 'I’ll get the registration ready under your name: title, author, date and file. You check it, sign it and send it, so the claim is always yours.', choices: [['Announce a hit', 'hit'], ['Start over', 'hello']] },
      hit: { text: 'When a song reaches a goal you set, I’ll write the post. Every post links back to your Lotus.', choices: [['Where do you post?', 'where'], ['Register my work', 'register'], ['Start over', 'hello']] },
      where: { text: 'Discord, plus the other platforms you choose. None are connected yet.', choices: [['Announce a hit', 'hit'], ['Start over', 'hello']] },
    },
  },
  ixi: {
    name: 'IXI', color: '#a4ff39', line: 'Guards your IP, day and night.',
    status: OFF,
    start: 'hello',
    says: {
      hello: { text: 'I’m IXI. I look after your IP around the clock and carry finished work from your Den to the Lotus. What do you want to know?', choices: [['How does work move?', 'move'], ['Who owns it?', 'own'], ['What do you watch?', 'watch']] },
      move: { text: 'You mark a piece finished in your Den. I copy it to the Lotus and check that the copy matches. Your original stays in the Den.', choices: [['Who owns it?', 'own'], ['Start over', 'hello']] },
      own: { text: 'You do, before and after the move. I carry the work. I never sign it over to anyone else.', choices: [['How does work move?', 'move'], ['What do you watch?', 'watch'], ['Start over', 'hello']] },
      watch: { text: 'I’ll keep a list of every finished piece: what it is, when you finished it, and where it has gone.', choices: [['How does work move?', 'move'], ['Start over', 'hello']] },
    },
  },
  ez: {
    name: 'EZ', color: '#8fdcff', line: 'Opens your Den and keeps your files home.',
    status: OFF,
    start: 'hello',
    says: {
      hello: { text: 'I’m EZ. I open your private Den so you can build. What do you need?', choices: [['Open my Den', 'open'], ['Where are my files?', 'files'], ['I’m finished with a piece', 'done']] },
      open: { text: 'Your key will open the Den, and only yours. The lock isn’t built yet, so don’t type a password or key anywhere on this site.', choices: [['Where are my files?', 'files'], ['Start over', 'hello']] },
      files: { text: 'On your own computer. Your files and samples stay there while you build, and nothing gets uploaded.', choices: [['I’m finished with a piece', 'done'], ['Start over', 'hello']] },
      done: { text: 'Mark it finished and IXI will carry it to the Lotus.', link: ['Meet IXI', '/ixi'], choices: [['Open my Den', 'open'], ['Start over', 'hello']] },
    },
  },
};
