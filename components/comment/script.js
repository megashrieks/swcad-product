// Comment: the shared chassis, drawn with the 'comment' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'comment');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
