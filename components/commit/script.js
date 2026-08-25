// Commit: the shared chassis, drawn with the 'commit' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'commit');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
