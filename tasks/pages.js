import {dest, src} from 'gulp';
import config from './config.js';
import fileinclude from 'gulp-file-include';
import notify from 'gulp-notify';

// concat html
function html() {
  return src(config.pages.input)
    .pipe(fileinclude({
      prefix  : '@@',
      basepath: '@file'
    }).on('error', notify.onError({
      message: '<%= error.fileName %>' +
        '\nLine <%= error.lineNumber %>:' +
        '\n<%= error.message %>',
      title: '<%= error.plugin %>'
    })))
    .pipe(dest(config.pages.output));
}

html.displayName = 'Сборка html';
html.description = 'Компилирование html-файлов';

export default html;
