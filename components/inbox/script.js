// Inbox: the shared chassis, drawn with the 'inbox' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'inbox');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
