// Template: the shared chassis, drawn with the 'template' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'template');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
