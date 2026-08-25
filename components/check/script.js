// Success: the shared chassis, drawn with the 'check' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'check');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
