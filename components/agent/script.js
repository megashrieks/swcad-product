// Agent: the shared chassis, drawn with the 'agent' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'agent');
  },
});
