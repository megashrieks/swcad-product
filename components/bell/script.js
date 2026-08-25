// Notification: the shared chassis, drawn with the 'bell' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'bell');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
