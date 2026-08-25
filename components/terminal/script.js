// Terminal: the shared chassis, drawn with the 'terminal' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'terminal');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
