// Tag: the shared chassis, drawn with the 'tag' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'tag');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
