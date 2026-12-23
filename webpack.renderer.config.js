const path = require('path');
const { merge } = require('webpack-merge');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const base = require('./webpack.base.config');
module.exports = merge(base, {
 target: 'electron-renderer', entry: { app: './src/app.tsx' },
 module: { rules: [
  { test: /\.tsx?$/, include: path.resolve(__dirname, 'src'), use: 'ts-loader' },
  { test: /\.s?css$/, use: ['style-loader', 'css-loader', 'sass-loader'] },
  { test: /\.(gif|png|jpe?g|svg)$/, type: 'asset/resource' }
 ] },
 plugins: [new HtmlWebpackPlugin({ title: 'electron-react-typescript-webpack' })]
});
