/**
 * DEPENDENCIES
 */
import {dest, src} from 'gulp';
import config from './config.js';
// import notify from 'gulp-notify';

function pluginsCss() {
  return src(config.plugins.inputCss)
    .pipe(dest(config.plugins.outputCss));
}

pluginsCss.displayName = 'Копирование стилей плагинов';
pluginsCss.description = 'Plugins Css copy to www';

export default pluginsCss;
