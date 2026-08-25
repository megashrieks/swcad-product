// Backlog: the shared chassis, drawn with the 'backlog' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'backlog');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
