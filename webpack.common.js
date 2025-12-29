const path = require("path");

module.exports = {
  entry: {
    app: "./js/app.js",
    style: "./css/style.scss",
  },
  output: {
    path: path.resolve(__dirname, "dist"),
    clean: true,
    filename: "./js/[name].js",
  },
};
