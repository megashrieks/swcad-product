// Epic: the shared chassis, drawn with the 'epic' glyph.
var chassis = require('lib:chassis');

defineComponent({
  render: function (ctx) {
    return chassis.render(ctx, 'epic');
  },
});
