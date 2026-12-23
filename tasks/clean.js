import config from './config.js';
import {deleteAsync} from 'del';

function clean() {
  return deleteAsync([config.pages.clean, config.scripts.output, config.styles.output, config.fonts.output, config.images.output, config.svg.output, config.favicons.output]);
}

clean.displayName = 'Очистка';
clean.description = 'Clean page files';

export default clean;
