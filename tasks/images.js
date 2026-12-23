import {dest, src} from 'gulp';
import config from './config.js';
// const imagemin = require('gulp-imagemin');

function images() {
  return src(config.images.input, {encoding: false})
    // .pipe(imagemin({},
    //     {progressive: true}
    //     )
    // )
    .pipe(dest(config.images.output));
}

images.displayName = 'Подготовка картинок';
images.description = 'Images is done';

export default images;
