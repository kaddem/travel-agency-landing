import {dest, src} from 'gulp';
import config from './config.js';

function fonts() {
  return src(config.fonts.input)
    .pipe(dest(config.fonts.output));
}

fonts.displayName = 'Перемещение шрифтов';
fonts.description = 'Fonts move';

export default fonts;
