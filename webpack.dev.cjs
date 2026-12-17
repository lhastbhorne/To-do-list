const common = require("./webpack.common.cjs");
const { merge } = require("webpack-merge");

module.exports = merge(common, {
  // environment-specific settings
  mode: "development",
  
  devServer: {
    static: "./dist",
    open: true,
  },
});
