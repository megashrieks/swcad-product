// Workflow: the shared chassis, drawn with the 'workflow' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'workflow');
  },
  ports: function (ctx) {
    return chassis.ports(ctx);
  },
});
