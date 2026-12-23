const path = require('path');
const { merge } = require('webpack-merge');
const base = require('./webpack.base.config');
module.exports = merge(base, {
 target: 'electron-main', entry: { main: './src/main.ts' },
 module: { rules: [{ test: /\.tsx?$/, include: path.resolve(__dirname, 'src'), use: 'ts-loader' }] }
});
