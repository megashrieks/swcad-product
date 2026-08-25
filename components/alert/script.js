// Alert: the shared chassis, drawn with the 'alert' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'alert');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
