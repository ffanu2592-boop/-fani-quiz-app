import { execSync } from 'child_process';

try {
  console.log('--- Active Node / Java Processes ---');
  const psOutput = execSync('ps -ef | grep -E "node|java|gradle" | grep -v grep', { encoding: 'utf-8' });
  console.log(psOutput);
} catch (e: any) {
  console.log('No matching processes found or ps failed:', e.message);
}
