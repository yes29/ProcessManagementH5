import legacyPlugin from '@vitejs/plugin-legacy';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import path from 'path'; //这个要引入
import compressDist, { CompressOptions } from 'rollup-plugin-compress-dist';
import { VantResolver } from 'unplugin-vue-components/resolvers';
import Components from 'unplugin-vue-components/vite';
import { defineConfig } from 'vite';
import requireTransform from 'vite-plugin-require-transform';
const compressOpts: CompressOptions<'zip'> = {
  type: 'zip',
  archiverName: 'ProcessManagementH5.zip',
  sourceName: 'ProcessManagementH5'
};
export default defineConfig({
  plugins: [
    vue(),
    vueJsx(),
    // ZipPlugin(),
    requireTransform({
      fileRegex: /.ts$|.tsx$|.vue$/,
      //prefix that would plugin into the requireSpecifier
      // importPrefix: ' _vite_plugin_require_transform_',
      //to deal with the requireSpecifier
      importPathHandler: Function
    }),
    compressDist(compressOpts),
    Components({
      resolvers: [VantResolver()]
    }),
    /* eslint-disable */
    legacyPlugin({
      targets: ['chrome 52'], // 需要兼容的目标列表，可以设置多个
      additionalLegacyPolyfills: ['regenerator-runtime/runtime'] // 面向IE11时需要此插件
      // ignoreBrowserslistConfig: true,
      // renderLegacyChunks: false,
      // modernPolyfills: true //['es/global-this']
    })
    // autoprefixer(),
    // pxtorem({
    //   rootValue: 37.5,
    //   propList: ['*']
    // })

    // autoprefixer(),
    // pxtorem({
    //   rootValue: 37.5,
    //   propList: ['*']
    // })
  ],
  build: {
    outDir: 'farmingH5_2.0',
    target: 'es2015' // 默认 "modules"
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components')
    }
  },
  server: {
    host: '0.0.0.0',
    port: 80,
    proxy: {
      '/api': {
        // target: 'http://192.168.31.82:9004', // 东
        target: 'http://192.168.31.191:9004', // 测试

        ws: true,
        changeOrigin: true,
        rewrite: path => path.replace(/^\/api/, '')
      }
    }
  }
});
