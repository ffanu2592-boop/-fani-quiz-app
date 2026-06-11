import * as fs from 'fs';
import * as path from 'path';
import * as https from 'https';
import { execSync } from 'child_process';

const JDK_URL = 'https://api.adoptium.net/v3/binary/latest/21/ga/linux/x64/jdk/hotspot/normal/adoptium?project=jdk';
const JDK_DIR = path.join(process.cwd(), 'jdk21');

function downloadFile(url: string, dest: string): Promise<void> {
  return new Promise((resolve, reject) => {
    console.log(`Downloading JDK 21: ${url} -> ${dest}`);
    const file = fs.createWriteStream(dest);
    
    const request = (currentUrl: string) => {
      https.get(currentUrl, (response) => {
        if (response.statusCode === 301 || response.statusCode === 302 || response.statusCode === 307) {
          const redirectUrl = response.headers.location;
          if (!redirectUrl) {
            reject(new Error(`Redirect response without Location header`));
            return;
          }
          request(redirectUrl);
          return;
        }

        if (response.statusCode !== 200) {
          reject(new Error(`Server returned status code ${response.statusCode}`));
          return;
        }

        response.pipe(file);

        file.on('finish', () => {
          file.close();
          console.log('Download complete.');
          resolve();
        });
      }).on('error', (err) => {
        fs.unlink(dest, () => {});
        reject(err);
      });
    };

    request(url);
  });
}

async function main() {
  if (fs.existsSync(JDK_DIR)) {
    fs.rmSync(JDK_DIR, { recursive: true, force: true });
  }
  fs.mkdirSync(JDK_DIR, { recursive: true });

  const tarPath = path.join(JDK_DIR, 'jdk.tar.gz');
  try {
    console.log('Downloading JDK 21...');
    await downloadFile(JDK_URL, tarPath);

    console.log('Extracting JDK 21...');
    execSync(`tar -xzf "${tarPath}" -C "${JDK_DIR}" --strip-components=1`, { stdio: 'inherit' });
    console.log('Successfully extracted JDK 21 to:', JDK_DIR);

    fs.unlinkSync(tarPath);
    console.log('Cleaned up tar archive.');
  } catch (error) {
    console.error('Failure in setup:', error);
    process.exit(1);
  }
}

main();
