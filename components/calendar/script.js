// Calendar: the shared chassis, drawn with the 'calendar' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'calendar');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
