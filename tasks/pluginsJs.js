import {dest, src} from 'gulp';
import config from './config.js';
// import notify from 'gulp-notify';

function pluginsJs() {
  return src(config.plugins.inputJs)
    .pipe(dest(config.plugins.outputJs));
}

pluginsJs.displayName = 'Копирование скриптов плагинов';
pluginsJs.description = 'Plugins js copy to www';

export default pluginsJs;
