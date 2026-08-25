// Marketplace: the shared chassis, drawn with the 'marketplace' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'marketplace');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
