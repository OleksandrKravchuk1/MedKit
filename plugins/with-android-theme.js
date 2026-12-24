const {
  AndroidConfig,
  withAndroidColors,
  withAndroidColorsNight,
  withAndroidStyles,
} = require("expo/config-plugins");

const { assignColorValue } = AndroidConfig.Colors;
const { assignStylesValue, getAppThemeGroup } = AndroidConfig.Styles;

const DIALOG_THEME = {
  name: "MedKit.AlertDialog",
  parent: "ThemeOverlay.AppCompat.Dialog.Alert",
};
const DIALOG_BUTTON = {
  name: "MedKit.AlertDialog.Button",
  parent: "Widget.AppCompat.Button.ButtonBar.AlertDialog",
};

const setColors = (xml, { accent, dialog }) => {
  assignColorValue(xml, { name: "medkit_accent", value: accent });
  assignColorValue(xml, { name: "medkit_dialog", value: dialog });
  return xml;
};

/**
 * Colours of the system parts React Native draws itself on Android: text
 * cursor, Switch and Alert dialogs. Without it they are teal and square.
 * Values come from app.json; keep in sync with src/constants/theme.ts.
 *
 * @param {{ light: { accent: string, dialog: string }, dark: { accent: string, dialog: string } }} colors
 */
module.exports = function withAndroidTheme(config, colors) {
  config = withAndroidColors(config, (c) => {
    c.modResults = setColors(c.modResults, colors.light);
    return c;
  });
  config = withAndroidColorsNight(config, (c) => {
    c.modResults = setColors(c.modResults, colors.dark);
    return c;
  });
  return withAndroidStyles(config, (c) => {
    const set = (parent, name, value) => {
      c.modResults = assignStylesValue(c.modResults, {
        add: true,
        parent,
        name,
        value,
      });
    };
    set(getAppThemeGroup(), "colorAccent", "@color/medkit_accent");
    set(getAppThemeGroup(), "alertDialogTheme", `@style/${DIALOG_THEME.name}`);
    set(DIALOG_THEME, "colorAccent", "@color/medkit_accent");
    set(DIALOG_THEME, "colorBackgroundFloating", "@color/medkit_dialog");
    set(DIALOG_THEME, "dialogCornerRadius", "28dp");
    for (const button of ["Positive", "Negative", "Neutral"]) {
      set(
        DIALOG_THEME,
        `buttonBar${button}ButtonStyle`,
        `@style/${DIALOG_BUTTON.name}`,
      );
    }
    set(DIALOG_BUTTON, "android:textAllCaps", "false");
    return c;
  });
};
