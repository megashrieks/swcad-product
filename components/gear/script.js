// Settings: the shared chassis, drawn with the 'gear' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'gear');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
