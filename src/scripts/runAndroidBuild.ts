import { spawn } from 'child_process';
import * as fs from 'fs';
import * as path from 'path';

const ANDROID_DIR = path.join(process.cwd(), 'android');
const GRADLEW_PATH = path.join(ANDROID_DIR, 'gradlew');
const JDK_DIR = path.join(process.cwd(), 'jdk21');

async function runCommand(command: string, args: string[], cwd: string): Promise<void> {
  return new Promise((resolve, reject) => {
    console.log(`Executing in ${cwd}: ${command} ${args.join(' ')}`);
    
    // Set JAVA_HOME in child process environment
    const childEnv = {
      ...process.env,
      JAVA_HOME: JDK_DIR,
      PATH: `${path.join(JDK_DIR, 'bin')}:${process.env.PATH}`,
    };

    const proc = spawn(command, args, { cwd, env: childEnv });

    proc.stdout.on('data', (data) => {
      process.stdout.write(data);
    });

    proc.stderr.on('data', (data) => {
      process.stderr.write(data);
    });

    proc.on('close', (code) => {
      if (code === 0) {
        resolve();
      } else {
        reject(new Error(`Command failed with exit code ${code}`));
      }
    });

    proc.on('error', (err) => {
      reject(err);
    });
  });
}

function chmodExec(filePath: string) {
  try {
    fs.chmodSync(filePath, '755');
    console.log(`Successfully set executable permissions on ${filePath}`);
  } catch (err: any) {
    console.error(`Could not chmod ${filePath}:`, err.message);
  }
}

async function main() {
  chmodExec(GRADLEW_PATH);

  try {
    console.log('--- Syncing Web Assets to Android with Capacitor ---');
    await runCommand('npx', ['cap', 'copy'], process.cwd());
    console.log('--- Sync Succeeded! ---');

    console.log('--- Starting Android Gradle Build ---');
    await runCommand('./gradlew', ['assembleDebug', '--no-daemon'], ANDROID_DIR);
    console.log('--- Gradle Build Succeeded! ---');

    // Check where the build APK is
    const expectedApkPath = path.join(ANDROID_DIR, 'app', 'build', 'outputs', 'apk', 'debug', 'app-debug.apk');
    if (!fs.existsSync(expectedApkPath)) {
      throw new Error(`Build finished but APK was not found at expected path: ${expectedApkPath}`);
    }

    const stat = fs.statSync(expectedApkPath);
    console.log(`Successfully located built APK at: ${expectedApkPath}`);
    console.log(`APK Size: ${(stat.size / (1024 * 1024)).toFixed(2)} MB (${stat.size} bytes)`);

    // Target copy 1: .build-outputs/app-debug.apk
    const buildOutputsDir = path.join(process.cwd(), '.build-outputs');
    if (!fs.existsSync(buildOutputsDir)) {
      fs.mkdirSync(buildOutputsDir, { recursive: true });
    }
    const targetPath1 = path.join(buildOutputsDir, 'app-debug.apk');
    fs.copyFileSync(expectedApkPath, targetPath1);
    console.log(`Copied APK to target location 1: ${targetPath1}`);

    // Target copy 2: APK_DOWNLOAD/app-debug.apk
    const apkDownloadDir = path.join(process.cwd(), 'APK_DOWNLOAD');
    if (!fs.existsSync(apkDownloadDir)) {
      fs.mkdirSync(apkDownloadDir, { recursive: true });
    }
    const targetPath2 = path.join(apkDownloadDir, 'app-debug.apk');
    fs.copyFileSync(expectedApkPath, targetPath2);
    console.log(`Copied APK to target location 2: ${targetPath2}`);

    // Final verification
    const stat1 = fs.statSync(targetPath1);
    const stat2 = fs.statSync(targetPath2);
    console.log('Verification:');
    console.log(`- Copy 1 size: ${(stat1.size / (1024 * 1024)).toFixed(2)} MB`);
    console.log(`- Copy 2 size: ${(stat2.size / (1024 * 1024)).toFixed(2)} MB`);

    if (stat1.size > 1024 * 1024 && stat2.size > 1024 * 1024) {
      console.log('Both copies verified successfully and are larger than 1 MB!');
    } else {
      console.error('Warning: APK size is smaller than 1 MB, check build outputs.');
    }

  } catch (error: any) {
    console.error('Build failure:', error.message);
    process.exit(1);
  }
}

main();
