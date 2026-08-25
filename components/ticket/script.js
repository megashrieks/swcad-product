// Ticket: the shared chassis, drawn with the 'ticket' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'ticket');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
