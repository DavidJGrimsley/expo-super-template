module.exports = function (api) {
  api.cache(true);
  return {
    presets: [
      [
        'babel-preset-expo',
        {
          unstable_transformImportMeta: true,
        },
      ],
    ],
    plugins: [
      [
        'module-resolver',
        {
          // Uniwind relies on CJS-compatible culori entrypoint in Metro.
          alias: {
            culori: 'culori/require',
          },
        },
      ],
    ],
  };
};
