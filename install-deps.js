const { execSync } = require('child_process');
console.log('Installing dependencies...');
try {
  execSync('npm.cmd install lucide-react@latest @tailwindcss/postcss', { stdio: 'inherit' });
  console.log('Installation complete.');
} catch (error) {
  console.error('Error installing dependencies:', error.message);
}
