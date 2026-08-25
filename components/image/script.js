// Image: the shared chassis, drawn with the 'image' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'image');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
