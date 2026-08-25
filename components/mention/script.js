// Mention: the shared chassis, drawn with the 'mention' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'mention');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
