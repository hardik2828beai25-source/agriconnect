// `import.meta.env` exists only in Vite. For tests, replace `import.meta` with
// an object whose `env` is process.env, so VITE_ variables can be set like this:
//   process.env.VITE_PERF_LOG = 'true'
module.exports = function viteEnvPlugin({ template }) {
  const buildMeta = template.expression('({ env: process.env })');
  return {
    name: 'vite-env-for-jest',
    visitor: {
      MetaProperty(path) {
        if (path.node.meta.name === 'import' && path.node.property.name === 'meta') {
          path.replaceWith(buildMeta());
        }
      },
    },
  };
};
