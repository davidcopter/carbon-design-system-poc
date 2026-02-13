module.exports = {
  source: ['src/tokens/**/*.json'],
  platforms: {
    // JavaScript module for direct imports
    js: {
      transformGroup: 'js',
      buildPath: 'build/js/',
      files: [{
        destination: 'index.js',
        format: 'javascript/es6'
      }]
    },
    // CSS Variables (optional)
    css: {
      transformGroup: 'css',
      buildPath: 'build/css/',
      files: [{
        destination: 'variables.css',
        format: 'css/variables'
      }]
    }
  }
};
