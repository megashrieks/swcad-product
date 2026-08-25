// Pull request: the shared chassis, drawn with the 'pull-request' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'pull-request');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
