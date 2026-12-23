import {dest, src} from 'gulp';
// const babel         = require('gulp-babel');
import config from './config.js';

function scripts() {
  return src(config.scripts.input)
    // .pipe(babel({
    //     presets: ['@babel/env']
    // }))
    .pipe(dest(config.scripts.output));
}

scripts.displayName = 'Подготовка скриптов';
scripts.description = 'Scripts compiled ES5';

export default scripts;
