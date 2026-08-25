// Organisation: the shared chassis, drawn with the 'org' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'org');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
