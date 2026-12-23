import browserSyncPkg from 'browser-sync';
import config from '../config.js';

const browserSync = browserSyncPkg.create();
const browserConfig = {
  server: {baseDir: config.server.watch},
  port  : 8080,
  cors  : true,
  open  : false,
  notify: false
};

function server(done) {
  browserSync.init(browserConfig);
  done();
}

server.displayName = 'Процесс запуска сервера';
server.description = 'Create local server localhost:8080';

export {server, browserSync};
