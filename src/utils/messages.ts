const messages = {
  empty: [
    'Forgot something? Drop a link first!',
    "Nothing here... where's the link?",
    'You can’t continue without a link, buddy!',
    'Ghost input detected… it’s empty!',
    'Your input box is emptier than my fridge.',
    'Did you just try to submit air?',
    'Input field is out of battery… type something!',
    'Even your input box is bored. Give it a link!',
    'Road closed: no link provided.',
    'Magic trick? Because that input disappeared!',
    'Whoosh! The link just vanished… oh wait, you never typed it.',
  ],
  invalid: [
    'That link looks drunk... try again!',
    'Nope, that’s not a real link, buddy!',
    'Oops! That link doesn’t look right.',
    'Error 404: Link not found (in your brain).',
    'That’s not a link, that’s a disaster.',
    'This link just fell into the void…',
    'Invalid link detected. Abort mission!',
    'Looks like Clippy wouldn’t even accept that link.',
    'That link is so broken it’s on fire!',
    'Is that supposed to be a link or a secret code?',
    'That link is dead… like, really dead.',
  ],
};

export const getRandomMessage = (type: keyof typeof messages): string => {
  const options = messages[type];
  return options[Math.floor(Math.random() * options.length)];
};
