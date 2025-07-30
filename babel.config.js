module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // 路径别名插件
      [
        'module-resolver',
        {
          root: ['./src'],
          alias: {
            '@': './src',
            '@/components': './src/components',
            '@/screens': './src/screens',
            '@/services': './src/services',
            '@/types': './src/types',
            '@/utils': './src/utils',
            '@/store': './src/store',
            '@/assets': './assets',
          },
        },
      ],
      // React Native Reanimated插件
      'react-native-reanimated/plugin',
    ],
  };
}; 