// Educational JavaScript JSON parser probe. No dependencies or network.
// Copyright 2026 SOLARA Learning & Giving Lab. MIT.
let data = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => data += chunk);
process.stdin.on('end', () => {
  try { process.stdout.write(JSON.stringify(JSON.parse(data)) + '\n'); }
  catch (error) { process.stderr.write(String(error) + '\n'); process.exitCode = 1; }
});
