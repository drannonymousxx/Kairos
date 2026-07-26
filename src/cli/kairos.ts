import figlet from 'figlet';
import gradient from 'gradient-string';

function center(text: string): string {
  const width = process.stdout.columns || 80;
  return text
    .split('\n')
    .map((line) => {
      const pad = Math.max(0, Math.floor((width - line.length) / 2));
      return ' '.repeat(pad) + line;
    })
    .join('\n');
}

const rawBanner = figlet.textSync('KAIROS', { font: 'ANSI Shadow' });
const centeredBanner = center(rawBanner);          // center BEFORE coloring
const coloredBanner = gradient(['#ff5353', '#da1f1f']).multiline(centeredBanner);

console.log('\n' + coloredBanner + '\n');