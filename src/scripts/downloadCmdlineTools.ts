import * as fs from 'fs';
import * as path from 'path';
import * as https from 'https';
import { execSync } from 'child_process';

const TOOLS_URL = 'https://dl.google.com/android/repository/commandlinetools-linux-11076708_latest.zip';
const SDK_DIR = path.join(process.cwd(), 'android-sdk');
const TEMP_DIR = path.join(SDK_DIR, 'temp-cmdline-tools');
const LATEST_DIR = path.join(SDK_DIR, 'cmdline-tools', 'latest');
const JDK_DIR = path.join(process.cwd(), 'jdk21');

function downloadFile(url: string, dest: string): Promise<void> {
  return new Promise((resolve, reject) => {
    console.log(`Downloading command line tools: ${url} -> ${dest}`);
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
  if (!fs.existsSync(SDK_DIR)) {
    fs.mkdirSync(SDK_DIR, { recursive: true });
  }

  const zipPath = path.join(SDK_DIR, 'cmdline-tools.zip');
  try {
    // 1. Download
    await downloadFile(TOOLS_URL, zipPath);

    // 2. Unzip and reposition
    if (fs.existsSync(TEMP_DIR)) {
      fs.rmSync(TEMP_DIR, { recursive: true, force: true });
    }
    fs.mkdirSync(TEMP_DIR, { recursive: true });

    console.log('Unzipping command line tools...');
    execSync(`unzip -q "${zipPath}" -d "${TEMP_DIR}"`, { stdio: 'inherit' });

    // Move to cmdline-tools/latest
    const finalCmdlineToolsDir = path.dirname(LATEST_DIR); // android-sdk/cmdline-tools
    if (fs.existsSync(finalCmdlineToolsDir)) {
      fs.rmSync(finalCmdlineToolsDir, { recursive: true, force: true });
    }
    fs.mkdirSync(finalCmdlineToolsDir, { recursive: true });

    fs.renameSync(path.join(TEMP_DIR, 'cmdline-tools'), LATEST_DIR);
    console.log('Successfully installed cmdline-tools to:', LATEST_DIR);

    // Clean up
    fs.unlinkSync(zipPath);
    fs.rmSync(TEMP_DIR, { recursive: true, force: true });
    console.log('Cleaned up zip and temporary folders.');

    // 3. Run sdkmanager --licenses to auto-accept
    console.log('Accepting Licenses via sdkmanager...');
    const sdkManagerBin = path.join(LATEST_DIR, 'bin', 'sdkmanager');
    fs.chmodSync(sdkManagerBin, '755');

    // Run automatically with yes piped
    execSync(`yes | "${sdkManagerBin}" --sdk_root="${SDK_DIR}" --licenses`, {
      env: {
        ...process.env,
        JAVA_HOME: JDK_DIR,
        PATH: `${path.join(JDK_DIR, 'bin')}:${process.env.PATH}`
      },
      stdio: 'inherit'
    });

    console.log('Licenses successfully accepted and stored!');

  } catch (err: any) {
    console.error('Failed to configure cmdline-tools:', err.message);
    process.exit(1);
  }
}

main();
