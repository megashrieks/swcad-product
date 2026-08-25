// Link: the shared chassis, drawn with the 'link' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'link');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
