// Chat: the shared chassis, drawn with the 'chat' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'chat');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
