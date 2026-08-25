// Timer: the shared chassis, drawn with the 'timer' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'timer');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
