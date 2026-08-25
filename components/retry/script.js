// Retry: the shared chassis, drawn with the 'retry' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'retry');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
