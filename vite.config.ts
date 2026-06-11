import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';
import fs from 'fs';
import {spawn} from 'child_process';

// Check for build trigger in development
const triggerFile = path.resolve(process.cwd(), 'start-build.txt');
if (fs.existsSync(triggerFile)) {
  try {
    fs.unlinkSync(triggerFile);
    const logFile = path.resolve(process.cwd(), 'build.log');
    fs.writeFileSync(logFile, 'Build triggered from dev server restart.\n');
    console.log('** TRIGGERING DETACHED ANDROID GRADLE BUILD **');
    
    const out = fs.openSync(logFile, 'a');
    const err = fs.openSync(logFile, 'a');
    
    const child = spawn('npx', ['tsx', path.resolve(process.cwd(), 'src/scripts/runAndroidBuild.ts')], {
      detached: true,
      stdio: ['ignore', out, err],
      cwd: process.cwd()
    });
    child.unref();
    console.log('** ANDROID BUILD DETACHED SUCCESSFULLY **');
  } catch (e: any) {
    console.error('Failed to trigger background build:', e);
  }
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
