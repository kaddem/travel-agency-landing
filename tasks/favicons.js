import {dest, src} from 'gulp';
import config from './config.js';

function favicons() {
  return src(config.favicons.input,
    {
      encoding  : false,
      allowEmpty: true
    })
    .pipe(dest(config.favicons.output));
}

favicons.displayName = 'Копирование фавиконок';
favicons.description = 'Копирование favicon-файлов без изменения оригиналов';

export default favicons;
