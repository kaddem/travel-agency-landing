import {browserSync} from './server.js';

function reload(done) {
  browserSync.reload();
  done();
}

reload.displayName = 'Перезагрузка страницы в браузере';
reload.description = 'Reload server';

export default reload;
