import readline from 'node:readline';

export function ask(question: string): Promise<string> {
  if (process.stdin.isTTY) process.stdin.setRawMode(false);

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer.trim());
    });
  });
}