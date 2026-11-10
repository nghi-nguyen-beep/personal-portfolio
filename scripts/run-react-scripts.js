const { execFileSync, spawn } = require('child_process');

const command = process.argv[2];

if (command !== 'start' && command !== 'build') {
  console.error('Usage: node scripts/run-react-scripts.js <start|build>');
  process.exit(1);
}

let lastUpdated;

try {
  lastUpdated = execFileSync('git', ['log', '-1', '--format=%cs'], {
    encoding: 'utf8',
  }).trim();
} catch (error) {
  console.error(`Unable to determine the last updated date from Git: ${error.message}`);
  process.exit(1);
}

if (!/^\d{4}-\d{2}-\d{2}$/.test(lastUpdated)) {
  console.error(`Git returned an invalid last updated date: "${lastUpdated}"`);
  process.exit(1);
}

const reactScripts = spawn(
  process.execPath,
  [require.resolve(`react-scripts/scripts/${command}`)],
  {
    env: { ...process.env, REACT_APP_LAST_UPDATED: lastUpdated },
    stdio: 'inherit',
  }
);

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => reactScripts.kill(signal));
}

reactScripts.on('error', (error) => {
  console.error(`Unable to run react-scripts ${command}: ${error.message}`);
  process.exitCode = 1;
});

reactScripts.on('exit', (code, signal) => {
  process.exitCode = signal ? 1 : code ?? 1;
});
