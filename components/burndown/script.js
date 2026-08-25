// Burndown: the shared chassis, drawn with the 'burndown' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'burndown');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
