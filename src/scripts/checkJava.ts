import * as fs from 'fs';
import * as path from 'path';
import { execSync } from 'child_process';

console.log('Environment process.env:', JSON.stringify(process.env, null, 2));

function searchForJava(dir: string, depth = 0) {
  if (depth > 4) return;
  try {
    const files = fs.readdirSync(dir);
    for (const file of files) {
      const fullPath = path.join(dir, file);
      let stat;
      try {
        stat = fs.statSync(fullPath);
      } catch (e) {
        continue;
      }
      if (stat.isDirectory()) {
        if (file === 'jvm' || file === 'java' || file === 'jdk' || file === 'sdk') {
          console.log(`Found interesting directory: ${fullPath}`);
        }
        searchForJava(fullPath, depth + 1);
      } else if (file === 'java' || file === 'javac') {
        console.log(`Found java binary: ${fullPath}`);
      }
    }
  } catch (e) {
    // ignore
  }
}

console.log('Searching in /usr...');
searchForJava('/usr');
console.log('Searching in /opt...');
searchForJava('/opt');
console.log('Searching in /var...');
searchForJava('/var');
console.log('Searching in /etc...');
searchForJava('/etc');

try {
  const result = execSync('which java || find / -name java 2>/dev/null', { encoding: 'utf-8' });
  console.log('Find java output:', result);
} catch (e: any) {
  console.log('Find java failed:', e.message);
}
