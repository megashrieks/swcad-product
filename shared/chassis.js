/*
 * This library's frame.
 *
 * The drawing is not this library's own: an icon with a caption under it and a
 * ring for connectors is the same object whatever the icon means, and it is
 * written once in `base:chassis`. This binds it to the shared glyph table, so a
 * component here is the same one-line script a software component is -
 * `chassis.render(ctx, 'ticket')` - and the two libraries cannot drift apart in
 * how they lay a symbol out.
 *
 * The glyphs live in `base` too, because `flow` draws with them as well and
 * `flow` ships with the app. `base` is always loaded, so both reaches are
 * satisfied however this library was installed.
 */

var frame = require('base:chassis');
var icons = require('base:icons');

defineComponent({
  render: function (ctx, iconName) {
    return frame.render(ctx, iconName, icons);
  },
  ports: function (ctx) {
    return frame.ports(ctx);
  },
});
