
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/leidymaryuri25-svg-leidymaryuri25-svg-rick-morty-angular-explorer/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/leidymaryuri25-svg-leidymaryuri25-svg-rick-morty-angular-explorer"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 5043, hash: 'c72281beb9a40a8834aee2da92d541bda2a2fff241c334773f2c00eed9df0276', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1016, hash: '418d4d36278861f58865f54c57c83648d56927dd1aa2184a60bc772573a4ceac', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 12972, hash: 'cd84513c117cf723a31697d7c71aa74cc21464ce5eb831c3e6fafa3ad8eeebba', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-JG7EAGFK.css': {size: 230853, hash: 'YlmivfEfBiI', text: () => import('./assets-chunks/styles-JG7EAGFK_css.mjs').then(m => m.default)}
  },
};
