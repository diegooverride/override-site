// next.config.js (CommonJS)
module.exports = {
  reactStrictMode: true,
  webpack(config) {
    // remove o file-loader padrão para .svg
    const fileLoaderRule = config.module.rules.find((rule) => rule.test?.test?.(".svg"));
    if (fileLoaderRule) fileLoaderRule.exclude = /\.svg$/;

    // adiciona o svgr
    config.module.rules.push({
      test: /\.svg$/i,
      issuer: /\.[jt]sx?$/,
      use: [{ loader: "@svgr/webpack", options: { svgo: true } }],
    });
    return config;
  },
};
