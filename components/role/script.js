// Role: the shared chassis, drawn with the 'role' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'role');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
