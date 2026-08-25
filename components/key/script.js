// Key: the shared chassis, drawn with the 'key' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'key');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
