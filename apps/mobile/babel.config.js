module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        '@tamagui/babel-plugin',
        {
          components: ['tamagui'],
          config: './tamagui.config.ts',
          logTimings: true,
          // Tokens are scaled via ms() at runtime (per device), so extraction
          // would freeze build-machine values into the bundle. Keep it off.
          disableExtraction: true,
        },
      ],
      // Reanimated v4 moved its worklets plugin to react-native-worklets. Must be last.
      'react-native-worklets/plugin',
    ],
  };
};
