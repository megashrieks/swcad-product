// Form: the shared chassis, drawn with the 'form' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'form');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
