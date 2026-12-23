import {dest, src} from 'gulp';
import config from './config.js';
import svgo from 'gulp-svgo';

function svg() {
  console.log('svg input:', config.svg?.input);
  console.log('svg output:', config.svg?.output);
  return src(config.svg.input)
    // .pipe(svgo({plugins: [{removeStyleElement: true}]}))
    .pipe(dest(config.svg.output));
}

svg.displayName = 'Подготовка svg файлов';
svg.description = 'Svg files moved to www folder';

export default svg;
