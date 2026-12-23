import * as dartSass from 'sass';
import {dest, src} from 'gulp';
import config from './config.js';
import gulpSass from 'gulp-sass';
import notify from 'gulp-notify';
import postcss from 'gulp-postcss';
import sortMedia from 'postcss-sort-media-queries';
import sourcemaps from 'gulp-sourcemaps';

const sass = gulpSass(dartSass);


// Compilation less
function styles() {
  return src(config.styles.input)
    .pipe(sourcemaps.init())
    .pipe(sass()
      .on('error', notify.onError({
        message: '<%= error.fileName %>' +
          '\nLine <%= error.lineNumber %>:' +
          '\n<%= error.message %>',
        title: '<%= error.plugin %>'
      })))
    .pipe(postcss([sortMedia({sort: 'mobile-first'})]))
    .pipe(sourcemaps.write())
    .pipe(dest(config.styles.output));
}

styles.displayName = 'Компиляция стилей';
styles.description = 'Convert less to css';

export default styles;
