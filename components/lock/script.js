// Lock: the shared chassis, drawn with the 'lock' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'lock');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
