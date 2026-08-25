// Upload: the shared chassis, drawn with the 'upload' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'upload');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
