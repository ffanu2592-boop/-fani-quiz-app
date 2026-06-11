import * as fs from 'fs';
import * as path from 'path';

const SDK_DIR = path.join(process.cwd(), 'android-sdk');
const LICENSES_DIR = path.join(SDK_DIR, 'licenses');

const LICENSES = {
  'android-sdk-license': [
    '8933bad161ad5c7265a4478d0322673d6e357219',
    '24333f8a63b6825ea9c5514f83d2829b004d1fee',
    '315008273ba12e7fe06d6e29786a9fae9d4a8e23',
    '601085b96cd2892b1e17af9662c457a2df37c30e',
    '854f34f5983e0ec05ff32e2c95e96c3214554cad',
    '32d2121421351116573c0b0a1d48c0362f0685ff',
  ],
  'android-sdk-preview-license': [
    '84831b9409646a54c50e22dba77c8855e721bbaa',
  ],
  'android-googletv-license': [
    '601085b96cd2892b1e17af9662c457a2df37c30e',
  ],
};

function setup() {
  console.log('Setting up Android SDK directory and licenses...');
  
  if (!fs.existsSync(LICENSES_DIR)) {
    fs.mkdirSync(LICENSES_DIR, { recursive: true });
  }

  // Write license files
  for (const [name, hashes] of Object.entries(LICENSES)) {
    const filePath = path.join(LICENSES_DIR, name);
    fs.writeFileSync(filePath, hashes.join('\n') + '\n');
    console.log(`Created license file: ${filePath}`);
  }

  // Create or overwrite local.properties
  const localPropsPath = path.join(process.cwd(), 'android', 'local.properties');
  const localPropsContent = `sdk.dir=${SDK_DIR}\n`;
  fs.writeFileSync(localPropsPath, localPropsContent);
  console.log(`Created/updated local.properties at: ${localPropsPath}`);
}

setup();
