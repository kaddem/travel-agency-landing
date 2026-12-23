import config from './config.js';
import fonts from './fonts.js';
import gulp from 'gulp';
import images from './images.js';
import pages from './pages.js';
import reload from './server/reload.js';
import scripts from './scripts.js';
import styles from './styles.js';
import svg from './svg.js';

/**
 * WATCH
 */
function watch() {
  gulp.watch(config.pages.watch, gulp.series(pages, reload));
  gulp.watch(config.styles.watch, gulp.series(styles, reload));
  gulp.watch(config.scripts.watch, gulp.series(scripts, reload));
  gulp.watch(config.images.watch, gulp.series(images, reload));
  gulp.watch(config.svg.watch, gulp.series(svg, reload));
  gulp.watch(config.fonts.watch, gulp.series(fonts, reload));
}

watch.displayName = 'Слежение за файлами проекта';
watch.description = 'Watch dev files';

export default watch;
