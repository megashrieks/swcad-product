// Shield: the shared chassis, drawn with the 'shield' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'shield');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
