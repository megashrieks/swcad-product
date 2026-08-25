// Chart: the shared chassis, drawn with the 'chart' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'chart');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
