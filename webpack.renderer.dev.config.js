const { spawn } = require('child_process');
const { merge } = require('webpack-merge');
const base = require('./webpack.renderer.config');
module.exports = merge(base, {
 devServer: {
  host: '127.0.0.1', port: 2003, compress: true, hot: true,
  historyApiFallback: true,
  onListening() {
   if (process.env.START_HOT) {
    spawn('npm', ['run', 'start-main-dev'], {
     stdio: 'inherit',
     env: process.env,
     shell: process.platform === 'win32'
    })
     .on('error', error => {
      console.error('Failed to start the Electron main process:', error);
      process.exit(1);
     })
     .on('close', code => process.exit(code ?? 1));
   }
  }
 }
});
