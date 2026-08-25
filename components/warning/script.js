// Warning: the shared chassis, drawn with the 'warning' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'warning');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
