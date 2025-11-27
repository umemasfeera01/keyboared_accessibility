const { defineConfig } = require('cypress');
const { table } = require('table');

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on('task', {
        log(message) {
          console.log(message);
          return null;
        },
        table(violations) {
          const data = violations.map(v => [
            v.id,
            v.description,
            v.impact,
            v.nodes.map(n => n.target).join(', ')
          ]);
          console.log(
            table([['ID', 'Description', 'Impact', 'Nodes'], ...data])
          );
          return null;
        },
      });

      return config;
    },
    baseUrl: 'https://urbangents2.yeetonline.com',
  },
});
