import clean from './tasks/clean.js';
import favicons from './tasks/favicons.js';
import fonts from './tasks/fonts.js';
import gulp from 'gulp';
import images from './tasks/images.js';
import pages from './tasks/pages.js';
import pluginsCss from './tasks/pluginsCss.js';
import pluginsJs from './tasks/pluginsJs.js';
import scripts from './tasks/scripts.js';
import {server} from './tasks/server/server.js';
import styles from './tasks/styles.js';
import svg from './tasks/svg.js';
import watch from './tasks/watch.js';

/**
 * TASKS
 */
gulp.task('favicons', gulp.series(favicons));

gulp.task('svg', gulp.series(svg));

gulp.task('images', gulp.series(images));

gulp.task('fonts', gulp.series(fonts));

gulp.task('clean', gulp.series(clean));

gulp.task('plugins', gulp.parallel(pluginsCss, pluginsJs));

gulp.task('build', gulp.series(clean, gulp.parallel(pages, styles, scripts, svg, images, favicons, fonts, pluginsJs, pluginsCss)));

gulp.task('dev', gulp.series('build', server, watch));

gulp.task('production', gulp.series('build'));
