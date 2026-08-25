// Info: the shared chassis, drawn with the 'info' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'info');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
