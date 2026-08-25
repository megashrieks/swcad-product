// Feature flag: the shared chassis, drawn with the 'feature-flag' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'feature-flag');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
