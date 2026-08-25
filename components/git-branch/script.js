// Branch: the shared chassis, drawn with the 'git-branch' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'git-branch');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
