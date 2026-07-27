/* @ds-bundle: {"format":4,"namespace":"QuizletAssemblyDesignSystem_9b0bbe","components":[{"name":"Button","sourcePath":"components/buttons/Button.jsx"},{"name":"IconButton","sourcePath":"components/buttons/IconButton.jsx"},{"name":"StudyModeButton","sourcePath":"components/buttons/StudyModeButton.jsx"},{"name":"ActionCard","sourcePath":"components/display/ActionCard.jsx"},{"name":"AVATAR_ANIMALS","sourcePath":"components/display/Avatar.jsx"},{"name":"Avatar","sourcePath":"components/display/Avatar.jsx"},{"name":"BRAND_ICONS","sourcePath":"components/display/BrandIcon.jsx"},{"name":"BrandIcon","sourcePath":"components/display/BrandIcon.jsx"},{"name":"Card","sourcePath":"components/display/Card.jsx"},{"name":"ContentCard","sourcePath":"components/display/ContentCard.jsx"},{"name":"ContentListItem","sourcePath":"components/display/ContentListItem.jsx"},{"name":"Pill","sourcePath":"components/display/Pill.jsx"},{"name":"ProgressCard","sourcePath":"components/display/ProgressCard.jsx"},{"name":"Notice","sourcePath":"components/feedback/Notice.jsx"},{"name":"ProgressBar","sourcePath":"components/feedback/ProgressBar.jsx"},{"name":"Shimmer","sourcePath":"components/feedback/Shimmer.jsx"},{"name":"Spinner","sourcePath":"components/feedback/Spinner.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"PageIndicator","sourcePath":"components/navigation/PageIndicator.jsx"},{"name":"StudyHeader","sourcePath":"components/navigation/StudyHeader.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"TopNav","sourcePath":"components/navigation/TopNav.jsx"}],"sourceHashes":{"components/buttons/Button.jsx":"3463450f8563","components/buttons/IconButton.jsx":"aec22f8ee502","components/buttons/StudyModeButton.jsx":"7d24e14a009c","components/display/ActionCard.jsx":"85fe42acb071","components/display/Avatar.jsx":"e89582a68151","components/display/BrandIcon.jsx":"fac7fa21fc82","components/display/Card.jsx":"87d0598354ce","components/display/ContentCard.jsx":"6a572928e799","components/display/ContentListItem.jsx":"1fb07db3ce50","components/display/Pill.jsx":"1c29fcc9afc5","components/display/ProgressCard.jsx":"f60a5f7eeb5d","components/feedback/Notice.jsx":"059dd0721773","components/feedback/ProgressBar.jsx":"fda037eeb412","components/feedback/Shimmer.jsx":"e5b9e0837e32","components/feedback/Spinner.jsx":"62b4ce724afd","components/feedback/Toast.jsx":"127396a47776","components/forms/Checkbox.jsx":"3ef2afd0ac4c","components/forms/Input.jsx":"9529a244bf8a","components/forms/Radio.jsx":"fa39d4a43ada","components/forms/Switch.jsx":"bfff2a489399","components/navigation/PageIndicator.jsx":"e79a6ecda388","components/navigation/StudyHeader.jsx":"569f34fa9cf3","components/navigation/Tabs.jsx":"9315f91a9817","components/navigation/TopNav.jsx":"c26f017e77a2","ui_kits/quizlet_web/HomeScreen.js":"b7782ec38245","ui_kits/quizlet_web/LearnScreen.js":"bbb5861f492d","ui_kits/quizlet_web/SetScreen.js":"3c27d27b3993"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.QuizletAssemblyDesignSystem_9b0bbe = window.QuizletAssemblyDesignSystem_9b0bbe || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/buttons/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsButtonCss = `
.qds-btn {
  position: relative;
  display: inline-flex; align-items: center; justify-content: center; gap: var(--spacing-x-small);
  border: var(--stroke-regular) solid transparent; outline: none;
  border-radius: var(--radius-full);
  font-family: var(--font-family); font-weight: var(--font-weight-subheader); letter-spacing: 0;
  cursor: pointer; box-sizing: border-box; text-decoration: none;
  transition: var(--transition-base);
}
.qds-btn:disabled { cursor: default; }
.qds-btn:focus-visible { border-color: var(--twilight-300); }
.qds-btn--full { width: 100%; }

/* Sizes — buttons/styles.ts ButtonSizes */
.qds-btn--xsmall { height: 24px; padding: 4px 12px;  font-size: var(--type-s5-size); line-height: calc(16 / 12); }
.qds-btn--small  { height: 32px; padding: 6px 12px;  font-size: var(--type-s4-size); line-height: calc(20 / 14); }
.qds-btn--medium { height: 40px; padding: 10px 16px; font-size: var(--type-s4-size); line-height: calc(20 / 14); }
.qds-btn--large  { height: 48px; padding: 12px 24px; font-size: var(--type-s3-size); line-height: calc(24 / 16); }
.qds-btn--xlarge { height: 56px; padding: 16px 32px; font-size: var(--type-s3-size); line-height: calc(24 / 16); }

/* Variants — sys-interactive tokens */
.qds-btn--primary { background: var(--interactive-bg-primary); color: var(--interactive-fg-primary); }
.qds-btn--primary:hover:not(:disabled)  { background: var(--interactive-bg-primary-hover); }
.qds-btn--primary:active:not(:disabled) { background: var(--interactive-bg-primary-press); }
.qds-btn--primary:disabled { background: var(--interactive-bg-primary-disabled); color: var(--interactive-fg-primary-disabled); }

.qds-btn--secondary { background: var(--interactive-bg-secondary); color: var(--interactive-fg-secondary); }
.qds-btn--secondary:hover:not(:disabled)  { background: var(--interactive-bg-secondary-hover); }
.qds-btn--secondary:active:not(:disabled) { background: var(--interactive-bg-secondary-press); }
.qds-btn--secondary:disabled { background: var(--interactive-bg-secondary-disabled); color: var(--interactive-fg-disabled); }

.qds-btn--tertiary { background: var(--interactive-bg-tertiary); color: var(--interactive-fg-tertiary); }
.qds-btn--tertiary:hover:not(:disabled)  { background: var(--interactive-bg-tertiary-hover); }
.qds-btn--tertiary:active:not(:disabled) { background: var(--interactive-bg-tertiary-press); }
.qds-btn--tertiary:disabled { background: var(--interactive-bg-tertiary-disabled); color: var(--interactive-fg-disabled); }

.qds-btn--upgrade { background: var(--interactive-bg-upgrade); color: var(--interactive-fg-upgrade); }
.qds-btn--upgrade:hover:not(:disabled)  { background: var(--interactive-bg-upgrade-hover); }
.qds-btn--upgrade:active:not(:disabled) { background: var(--interactive-bg-upgrade-press); }
.qds-btn--upgrade:disabled { background: var(--interactive-bg-primary-disabled); color: var(--interactive-fg-disabled); }

.qds-btn--danger { background: var(--interactive-bg-danger); color: var(--interactive-fg-danger); }
.qds-btn--danger:hover:not(:disabled)  { background: var(--interactive-bg-danger-hover); }
.qds-btn--danger:active:not(:disabled) { background: var(--interactive-bg-danger-press); }
.qds-btn--danger:disabled { background: var(--interactive-bg-primary-disabled); color: var(--interactive-fg-disabled); }

/* Text variants — padding 0, wash background on hover (after size classes for specificity) */
.qds-btn--text-primary { background: transparent; color: var(--interactive-text-fg); padding: 0; height: auto; }
.qds-btn--text-primary:hover:not(:disabled)  { color: var(--interactive-text-fg-hover); background: var(--interactive-text-bg-hover); }
.qds-btn--text-primary:active:not(:disabled) { color: var(--interactive-text-fg-press); background: var(--interactive-text-bg-press); }
.qds-btn--text-primary:disabled { color: var(--interactive-fg-disabled); background: transparent; }

.qds-btn--text-secondary { background: transparent; color: var(--interactive-text-fg-secondary); padding: 0; height: auto; }
.qds-btn--text-secondary:hover:not(:disabled)  { color: var(--interactive-text-fg-secondary-hover); background: var(--gray-300); }
.qds-btn--text-secondary:active:not(:disabled) { color: var(--gray-900); background: var(--gray-400); }
.qds-btn--text-secondary:disabled { color: var(--interactive-fg-disabled); background: transparent; }

/* Shapes */
.qds-btn--circle { border-radius: 50%; padding: 0; aspect-ratio: 1; height: var(--qds-btn-h, 40px); width: auto; min-width: var(--qds-btn-h, 40px); }
.qds-btn--circle.qds-btn--xsmall { --qds-btn-h: 24px; }
.qds-btn--circle.qds-btn--small  { --qds-btn-h: 32px; }
.qds-btn--circle.qds-btn--medium { --qds-btn-h: 40px; }
.qds-btn--circle.qds-btn--large  { --qds-btn-h: 48px; }
.qds-btn--circle.qds-btn--xlarge { --qds-btn-h: 56px; }

/* Icon-only padding overrides — OnlyIconButtonSizesOverride */
.qds-btn--only-icon.qds-btn--xsmall { padding: 4px; height: auto; }
.qds-btn--only-icon.qds-btn--small  { padding: 8px; height: auto; }
.qds-btn--only-icon.qds-btn--medium { padding: 12px; height: auto; }
.qds-btn--only-icon.qds-btn--large  { padding: 12px; height: auto; }
.qds-btn--only-icon.qds-btn--xlarge { padding: 16px; height: auto; }
.qds-btn--circle.qds-btn--only-icon { padding: 0; height: var(--qds-btn-h, 40px); }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-button-css")) {
  const s = document.createElement("style");
  s.id = "qds-button-css";
  s.textContent = qdsButtonCss;
  document.head.appendChild(s);
}
const QDS_BUTTON_VARIANT_ALIASES = {
  text: "text-primary",
  outline: "tertiary"
};
function Button({
  variant = "primary",
  size = "medium",
  shape = "pill",
  onlyIcon = false,
  disabled = false,
  fullWidth = false,
  icon = null,
  children,
  onClick,
  type = "button",
  className = "",
  ...rest
}) {
  const v = QDS_BUTTON_VARIANT_ALIASES[variant] || variant;
  const cls = ["qds-btn", `qds-btn--${v}`, `qds-btn--${size}`, shape === "circle" ? "qds-btn--circle" : "", onlyIcon ? "qds-btn--only-icon" : "", fullWidth ? "qds-btn--full" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    className: cls,
    disabled: disabled,
    onClick: onClick
  }, rest), icon, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/Button.jsx", error: String((e && e.message) || e) }); }

// components/buttons/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const QDS_ICONBTN_VARIANT_MAP = {
  ghost: "text-secondary",
  outline: "tertiary"
};
function IconButton({
  variant = "ghost",
  size = "medium",
  label,
  disabled = false,
  children,
  onClick,
  className = "",
  ...rest
}) {
  const v = QDS_ICONBTN_VARIANT_MAP[variant] || variant;
  return /*#__PURE__*/React.createElement(__ds_scope.Button, _extends({
    variant: v,
    size: size,
    shape: "circle",
    onlyIcon: true,
    disabled: disabled,
    onClick: onClick,
    "aria-label": label,
    title: label,
    className: className
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/buttons/StudyModeButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsStudyModeButtonCss = `
.qds-modebtn {
  display: inline-flex; align-items: center; justify-content: center; gap: var(--spacing-x-small);
  height: 48px; min-width: 156px; padding: var(--spacing-x-small);
  background: var(--study-mode-button-bg); color: var(--study-mode-button-fg);
  border: var(--stroke-regular) solid transparent; border-radius: var(--radius-medium);
  font-family: var(--font-family); font-weight: var(--font-weight-subheader);
  font-size: var(--type-s3-size); line-height: var(--type-s3-line); letter-spacing: 0;
  cursor: pointer; box-sizing: border-box;
  transition: var(--transition-base);
}
.qds-modebtn:hover:not(:disabled):not(.qds-modebtn--selected) { border-color: var(--study-mode-button-border); }
.qds-modebtn:active:not(:disabled) { border-color: var(--study-mode-button-border); }
.qds-modebtn--selected { background: var(--study-mode-button-bg-press); border-color: var(--study-mode-button-border); }
.qds-modebtn:focus-visible { outline: none; border-color: var(--twilight-300); }
.qds-modebtn:disabled { color: var(--interactive-fg-disabled); cursor: default; }
.qds-modebtn:disabled .qds-modebtn__icon { opacity: 0.5; }
.qds-modebtn__icon { display: inline-flex; color: var(--twilight-500); font-size: 32px; width: 32px; height: 32px; align-items: center; justify-content: center; }
.qds-modebtn__icon .material-symbols-rounded { font-size: 32px; }
[data-theme="dark"] .qds-modebtn__icon { color: var(--twilight-300); }
.qds-modebtn--vertical { height: 96px; padding: var(--spacing-small); flex-direction: column; }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-modebtn-css")) {
  const s = document.createElement("style");
  s.id = "qds-modebtn-css";
  s.textContent = qdsStudyModeButtonCss;
  document.head.appendChild(s);
}
function StudyModeButton({
  icon = null,
  selected = false,
  orientation = "horizontal",
  disabled = false,
  children,
  onClick,
  className = "",
  ...rest
}) {
  const cls = ["qds-modebtn", selected ? "qds-modebtn--selected" : "", orientation === "vertical" ? "qds-modebtn--vertical" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    className: cls,
    "aria-pressed": selected,
    disabled: disabled,
    onClick: onClick
  }, rest), icon ? /*#__PURE__*/React.createElement("span", {
    className: "qds-modebtn__icon"
  }, icon) : null, children);
}
Object.assign(__ds_scope, { StudyModeButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/buttons/StudyModeButton.jsx", error: String((e && e.message) || e) }); }

// components/display/ActionCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsActionCardCss = `
.qds-actioncard {
  box-sizing: border-box; position: relative; width: 100%;
  background: var(--surface-raised);
  border: var(--stroke-regular) solid var(--border-primary);
  border-radius: var(--radius-x-large);
  padding: var(--spacing-medium);
  font-family: var(--font-family);
  display: flex; flex-direction: column; gap: var(--spacing-medium);
}
.qds-actioncard__head { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--spacing-small); }
.qds-actioncard__logo { display: inline-flex; align-items: center; flex: none; }
.qds-actioncard__logo img { height: var(--size-large); display: block; }
.qds-actioncard__logo--dark { display: none; }
[data-theme="dark"] .qds-actioncard__logo--light { display: none; }
[data-theme="dark"] .qds-actioncard__logo--dark { display: inline-flex; }
.qds-actioncard__body { display: flex; flex-direction: column; gap: var(--spacing-small); }
.qds-actioncard__title {
  font-size: var(--type-s2-size); line-height: var(--type-s2-line);
  font-weight: var(--font-weight-subheader); color: var(--text-primary);
  margin: 0;
}
.qds-actioncard__subtitle {
  font-size: var(--type-b3-size); line-height: var(--type-b3-line);
  color: var(--text-secondary); margin: 0;
}
.qds-actioncard__actions { display: flex; flex-wrap: wrap; gap: var(--spacing-x-small); }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-actioncard-css")) {
  const s = document.createElement("style");
  s.id = "qds-actioncard-css";
  s.textContent = qdsActionCardCss;
  document.head.appendChild(s);
}

// Resolve the DS base URL from the loaded bundle so the logo works from any page.
const QDS_AC_BASE = (() => {
  try {
    const el = [...document.querySelectorAll("script[src]")].find(s => /_ds_bundle\.js/.test(s.src));
    if (el) return el.src.replace(/_ds_bundle\.js.*$/, "");
  } catch (e) {}
  return "";
})();
const Sym = ({
  n
}) => /*#__PURE__*/React.createElement("span", {
  className: "material-symbols-rounded"
}, n);
function ActionCard({
  title,
  subtitle = "",
  actions = [],
  icon,
  showLogo = true,
  showMenu = true,
  onMenu,
  className = "",
  ...rest
}) {
  const cls = ["qds-actioncard", className].filter(Boolean).join(" ");
  const acts = Array.isArray(actions) ? actions : [];
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "qds-actioncard__head"
  }, icon !== undefined ? /*#__PURE__*/React.createElement("span", {
    className: "qds-actioncard__logo"
  }, icon) : showLogo ? /*#__PURE__*/React.createElement("span", {
    className: "qds-actioncard__logo"
  }, /*#__PURE__*/React.createElement("img", {
    className: "qds-actioncard__logo--light",
    src: `${QDS_AC_BASE}assets/logos/q-twilight500.svg`,
    alt: "Quizlet"
  }), /*#__PURE__*/React.createElement("img", {
    className: "qds-actioncard__logo--dark",
    src: `${QDS_AC_BASE}assets/logos/q-white.svg`,
    alt: "",
    "aria-hidden": "true"
  })) : /*#__PURE__*/React.createElement("span", null), showMenu ? /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    variant: "ghost",
    size: "small",
    label: "More options",
    onClick: onMenu
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "more_vert"
  })) : null), /*#__PURE__*/React.createElement("div", {
    className: "qds-actioncard__body"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "qds-actioncard__title"
  }, title), subtitle ? /*#__PURE__*/React.createElement("p", {
    className: "qds-actioncard__subtitle"
  }, subtitle) : null), acts.length ? /*#__PURE__*/React.createElement("div", {
    className: "qds-actioncard__actions"
  }, acts.map((a, i) => /*#__PURE__*/React.createElement(__ds_scope.Button, {
    key: a.key || a.label || i,
    variant: a.variant || "secondary",
    size: a.size || "medium",
    icon: a.icon,
    onClick: a.onClick
  }, a.label))) : null);
}
Object.assign(__ds_scope, { ActionCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/ActionCard.jsx", error: String((e && e.message) || e) }); }

// components/display/Avatar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsAvatarCss = `
.qds-avatar {
  display: inline-flex; align-items: center; justify-content: center; flex: none;
  border-radius: var(--radius-full); overflow: hidden; vertical-align: middle;
  border: var(--stroke-thin) solid var(--border-primary);
  background: var(--twilight-100); color: var(--twilight-600);
  font-family: var(--font-family); font-weight: var(--font-weight-header); text-transform: uppercase;
}
.qds-avatar img { width: 100%; height: 100%; object-fit: cover; display: block; }
.qds-avatar--16 { width: var(--size-small);       height: var(--size-small);       font-size: var(--type-s5-size); }
.qds-avatar--24 { width: var(--size-medium);      height: var(--size-medium);      font-size: var(--type-s5-size); }
.qds-avatar--32 { width: var(--size-large);       height: var(--size-large);       font-size: var(--type-s4-size); }
.qds-avatar--40 { width: var(--size-avatar-medium); height: var(--size-avatar-medium); font-size: var(--type-s3-size); }
.qds-avatar--48 { width: var(--size-x-large);     height: var(--size-x-large);     font-size: var(--type-s3-size); }
.qds-avatar--64 { width: var(--size-xx-large);    height: var(--size-xx-large);    font-size: var(--type-s2-size); }
.qds-avatar--96 { width: var(--size-xxxx-large);  height: var(--size-xxxx-large);  font-size: var(--type-s1-size); }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-avatar-css")) {
  const s = document.createElement("style");
  s.id = "qds-avatar-css";
  s.textContent = qdsAvatarCss;
  document.head.appendChild(s);
}

// The 20 built-in Quizlet animal avatars.
const AVATAR_ANIMALS = ["bear", "cardinal", "cat", "deer", "dog", "duck", "eagle", "fish", "flamingo", "giraffe", "gorilla", "koala", "octopus", "owl", "panda", "penguin", "porcupine", "rabbit", "raccoon", "walrus"];

// Resolve the design-system base URL from the loaded bundle so avatar images
// work from any consuming page, wherever it sits relative to the DS.
const QDS_BASE = (() => {
  try {
    const el = [...document.querySelectorAll("script[src]")].find(s => /_ds_bundle\.js/.test(s.src));
    if (el) return el.src.replace(/_ds_bundle\.js.*$/, "");
  } catch (e) {}
  return "";
})();
function hashPick(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = h * 31 + name.charCodeAt(i) >>> 0;
  return AVATAR_ANIMALS[h % AVATAR_ANIMALS.length];
}
const QDS_AVATAR_HUES = [["var(--twilight-100)", "var(--twilight-600)"], ["var(--mint-100)", "var(--mint-600)"], ["var(--lilac-100)", "var(--lilac-500)"], ["var(--skyblue-100)", "var(--skyblue-500)"], ["var(--sherbert-100)", "var(--sherbert-500)"]];
function Avatar({
  name = "",
  animal,
  src = "",
  size = "40",
  className = "",
  ...rest
}) {
  const cls = ["qds-avatar", `qds-avatar--${size}`, className].filter(Boolean).join(" ");

  // Priority: explicit src → explicit animal → animal picked from name.
  const picked = animal || (name ? hashPick(name) : "");
  const imgSrc = src || (picked ? `${QDS_BASE}assets/avatars/${picked}.png` : "");
  if (imgSrc) {
    return /*#__PURE__*/React.createElement("span", _extends({
      className: cls,
      title: name || picked
    }, rest), /*#__PURE__*/React.createElement("img", {
      src: imgSrc,
      alt: name || picked
    }));
  }

  // Fallback: tinted initial (only when there is no name and no animal).
  const initial = (name || "?").trim().charAt(0);
  const hue = QDS_AVATAR_HUES[(name.charCodeAt(0) || 0) % QDS_AVATAR_HUES.length];
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls,
    style: {
      background: hue[0],
      color: hue[1]
    },
    title: name
  }, rest), initial);
}
Object.assign(__ds_scope, { AVATAR_ANIMALS, Avatar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Avatar.jsx", error: String((e && e.message) || e) }); }

// components/display/BrandIcon.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsBrandIconCss = `
.qds-brandicon { display: inline-flex; align-items: center; justify-content: center; flex: none; line-height: 0; }
.qds-brandicon svg { width: 100%; height: 100%; display: block; }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-brandicon-css")) {
  const s = document.createElement("style");
  s.id = "qds-brandicon-css";
  s.textContent = qdsBrandIconCss;
  document.head.appendChild(s);
}

// Two-tone Quizlet brand study-mode icons. Fixed brand colors (they do not recolor by theme).
const QDS_BRAND_ICON_SVG = {
  blast: `<svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg"><g><path d="M42.3122 63.9755C42.1119 62.819 42.4865 61.6373 43.3164 60.8074L58.2451 45.8787C60.3137 43.8101 63.8548 44.9326 64.354 47.8151L66.6066 60.8234C66.8068 61.9799 66.4323 63.1616 65.6023 63.9916L50.6737 78.9202C48.605 80.9888 45.0639 79.8664 44.5648 76.9838L42.3122 63.9755Z" fill="#51CFFF"></path><path d="M23.9451 45.6083C25.1016 45.8085 26.2833 45.4339 27.1133 44.604L42.0419 29.6753C44.1106 27.6067 42.9881 24.0656 40.1055 23.5664L27.0973 21.3138C25.9407 21.1136 24.759 21.4881 23.9291 22.3181L9.00044 37.2468C6.93183 39.3154 8.0543 42.8565 10.9369 43.3556L23.9451 45.6083Z" fill="#51CFFF"></path><path d="M20.2241 54.5417L33.1877 67.5054L30.4943 70.1988C29.118 71.5751 26.8866 71.5751 25.5103 70.1988L17.5307 62.2192C16.1544 60.8429 16.1544 58.6115 17.5307 57.2352L20.2241 54.5417Z" fill="#51CFFF"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M74.436 13.4842C66.3722 10.9261 46.5914 9.46329 31.9769 24.0777C19.0052 37.0495 17.4266 47.2985 18.4596 52.0627C18.6877 53.1147 19.3493 53.9927 20.1105 54.7539L26.6381 61.2815L33.1659 67.8097C33.9271 68.5709 34.8051 69.2325 35.8571 69.4606C40.6213 70.4936 50.8703 68.915 63.8421 55.9432C78.4564 41.3289 76.9941 21.5481 74.436 13.4842Z" fill="#4255FF"></path><path d="M74.4363 13.4844C75.6642 17.3555 76.6378 23.9264 75.7034 31.3299C71.2114 30.2631 66.9494 27.9798 63.4451 24.4756C59.9402 20.9708 57.6553 16.708 56.5888 12.2152C63.993 11.2806 70.565 12.2563 74.4363 13.4844Z" fill="#51CFFF"></path><path d="M56.245 44.8407C52.6652 48.4205 46.8612 48.4205 43.2814 44.8407C39.7016 41.2609 39.7016 35.4569 43.2814 31.8771C46.8612 28.2973 52.6652 28.2973 56.245 31.8771C59.8248 35.4569 59.8248 41.2609 56.245 44.8407Z" fill="white"></path></g><defs><clipPath id="clip0_13402_6978"><rect width="88" height="88" rx="8" fill="white"></rect></clipPath></defs></svg>`,
  blocks: `<svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="11" y="11" width="19.8" height="19.8" rx="3" fill="#4255FF"></rect><rect x="34.1001" y="11" width="19.8" height="19.8" rx="3" fill="#51CFFF"></rect><rect x="57.2002" y="11" width="19.8" height="19.8" rx="3" fill="white"></rect><rect x="11" y="34.1001" width="19.8" height="19.8" rx="3" fill="#4255FF"></rect><rect x="34.1001" y="34.1001" width="19.8" height="19.8" rx="3" fill="#51CFFF"></rect><rect x="57.2002" y="34.1001" width="19.8" height="19.8" rx="3" fill="#51CFFF"></rect><rect x="11" y="57.2002" width="19.8" height="19.8" rx="3" fill="#4255FF"></rect><rect x="34.1001" y="57.2002" width="19.8" height="19.8" rx="3" fill="#4255FF"></rect><rect x="57.2002" y="57.2002" width="19.8" height="19.8" rx="3" fill="#4255FF"></rect></svg>`,
  categories: `<svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M59.3998 64.35V29.3022H68.1996C72.3892 29.3022 75.7856 32.6986 75.7856 36.8883V73.0808C75.7856 77.2705 72.3892 80.6669 68.1995 80.6669H41.2218C37.0321 80.6669 33.6357 77.2705 33.6357 73.0808V64.35H59.3998Z" fill="#4255FF"></path><path d="M49.5002 52.2499C49.5002 48.0603 49.5002 18.3674 49.5002 18.3674H57.2655C61.4551 18.3674 64.8515 21.7638 64.8515 25.9535V62.146C64.8515 66.3357 61.4551 69.732 57.2655 69.732H30.2877C26.098 69.732 22.7017 66.3357 22.7017 62.146V52.2499H49.5002Z" fill="#51CFFF"></path><path d="M11.8125 15.0052C11.8125 10.8156 15.2089 7.41919 19.3985 7.41919H46.3763C50.566 7.41919 53.9623 10.8156 53.9623 15.0052V51.1978C53.9623 55.3874 50.5659 58.7838 46.3763 58.7838H19.3985C15.2089 58.7838 11.8125 55.3874 11.8125 51.1978V15.0052Z" fill="#4255FF"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M30.1699 36.1776C30.1699 37.6086 31.3299 38.7687 32.7609 38.7687H33.04C34.3169 38.7687 35.352 37.7336 35.352 36.4567C35.352 34.3498 36.514 33.3829 37.7698 32.3379C39.2465 31.1092 40.8531 29.7724 40.8531 26.3472C40.8531 22.2015 37.5046 18.853 32.7609 18.853C28.6054 18.853 25.8142 21.4998 24.9743 25.3485C24.6715 26.7358 25.8598 27.9019 27.2798 27.9019C28.6998 27.9019 29.735 26.6898 30.3032 25.3884C30.7636 24.3339 31.5944 23.6366 32.8805 23.6366C34.5149 23.6366 35.6709 24.7527 35.6709 26.7458C35.6709 28.5116 34.5697 29.3485 33.3526 30.2733C31.8496 31.4156 30.1699 32.6921 30.1699 36.0182V36.1776ZM32.8881 46.7714C34.5482 46.7714 35.8939 45.4257 35.8939 43.7657C35.8939 42.1057 34.5482 40.7599 32.8881 40.7599C31.2281 40.7599 29.8824 42.1057 29.8824 43.7657C29.8824 45.4257 31.2281 46.7714 32.8881 46.7714Z" fill="white"></path></svg>`,
  checkpoint: `<svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M55.2198 17.6402C51.1277 17.3748 47.0316 18.09 43.252 19.7297C39.4724 21.3694 36.1118 23.8892 33.4331 27.092C30.7543 30.2947 28.8302 34.0935 27.8111 38.1912C26.792 42.2889 26.7056 46.5743 27.5587 50.7122C28.4118 54.85 30.1813 58.7281 32.7286 62.043C35.276 65.3579 38.5322 68.0197 42.2424 69.8201C45.9527 71.6206 50.0164 72.5108 54.1156 72.4213C58.2147 72.3317 62.2382 71.2647 65.8712 69.3038C65.9904 69.2389 66.1244 69.2085 66.259 69.2161C66.3917 69.2265 66.5196 69.2718 66.6306 69.3476C70.0977 71.7307 74.1838 72.9725 78.3494 72.9087C78.4477 72.9124 78.5456 72.8937 78.6361 72.8539C78.7714 72.7953 78.8872 72.6972 78.9693 72.5717C79.0513 72.4461 79.0961 72.2986 79.0981 72.1472V62.8609C79.0993 62.6811 79.0391 62.5065 78.9282 62.3678C78.8128 62.2304 78.6554 62.1376 78.4821 62.1048C77.6236 61.9696 76.7851 61.723 75.9865 61.3707C75.8891 61.3266 75.8021 61.2612 75.7316 61.1789C75.6572 61.0973 75.6041 60.9973 75.5776 60.8886C75.5537 60.7804 75.5537 60.668 75.5776 60.5598C75.5931 60.4505 75.6311 60.3459 75.6891 60.253C78.8994 55.3308 80.4638 49.4615 80.1442 43.5377C79.7689 36.8261 77.0274 30.488 72.4363 25.7176C67.8453 20.9473 61.7218 18.0743 55.2198 17.6402Z" fill="#51CFFF"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M23.849 76.339C22.855 76.339 22.0536 75.5329 22.0044 74.5401C21.6551 67.4934 19.2614 60.2534 14.8628 54.8629C11.9206 51.2579 9.19336 45.4698 9.19336 36.4003C9.19336 6.80456 50.9822 1.99831 57.5114 29.7776C59.0763 36.4336 61.2709 42.9216 64.5157 48.9221L64.9004 49.6345C65.3563 50.4774 64.9825 51.5356 64.1036 51.8953L59.3295 53.8492V64.0435C59.3295 64.9323 58.6998 65.6905 57.8359 65.8405L51.8557 66.882C50.2319 67.1667 49.0449 68.5943 49.0449 70.2649V74.5391C49.0449 75.5332 48.2391 76.339 47.245 76.339H23.849Z" fill="#4255FF"></path></svg>`,
  flashcards: `<svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22.3333 36.2377C22.3333 32.4245 25.5978 29.3333 29.6248 29.3333H73.3751C77.4021 29.3333 80.6666 32.4245 80.6666 36.2377V66.4288C80.6666 70.242 77.4021 73.3333 73.3751 73.3333H29.6248C25.5978 73.3333 22.3333 70.242 22.3333 66.4288V36.2377Z" fill="#51CFFF"></path><path d="M7.33325 21.5712C7.33325 17.758 10.6164 14.6667 14.6665 14.6667H58.6669C62.717 14.6667 66.0001 17.758 66.0001 21.5712V51.7623C66.0001 55.5755 62.7169 58.6667 58.6669 58.6667H14.6665C10.6164 58.6667 7.33325 55.5755 7.33325 51.7623V21.5712Z" fill="#4255FF"></path></svg>`,
  games: `<svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.0815 22.0542C11.0815 15.994 15.9943 11.0813 22.0545 11.0813H44.0003V44.0001H11.0815V22.0542Z" fill="#4255FF"></path><path d="M44 11.0813H65.9458C72.006 11.0813 76.9188 15.994 76.9188 22.0542V44.0001H44V11.0813Z" fill="#51CFFF"></path><path d="M44 44H76.9188V65.9458C76.9188 72.006 72.006 76.9188 65.9458 76.9188H44V44Z" fill="#4255FF"></path><path d="M11.0815 44H44.0003V76.9188H22.0545C15.9943 76.9188 11.0815 72.006 11.0815 65.9458V44Z" fill="#51CFFF"></path><path d="M35.7699 27.5407C35.7699 32.0859 32.0854 35.7704 27.5402 35.7704C22.9951 35.7704 19.3105 32.0859 19.3105 27.5407C19.3105 22.9956 22.9951 19.311 27.5402 19.311C32.0854 19.311 35.7699 22.9956 35.7699 27.5407Z" fill="white"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M52.8326 52.8323C53.6361 52.0289 54.9387 52.0289 55.7422 52.8323L68.0868 65.1769C68.8902 65.9804 68.8902 67.283 68.0868 68.0865C67.2833 68.89 65.9806 68.89 65.1771 68.0865L52.8326 55.742C52.0291 54.9385 52.0291 53.6358 52.8326 52.8323Z" fill="white"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M68.0868 52.8323C68.8902 53.6358 68.8902 54.9385 68.0868 55.742L55.7422 68.0865C54.9387 68.89 53.6361 68.89 52.8326 68.0865C52.0291 67.283 52.0291 65.9804 52.8326 65.1769L65.1771 52.8323C65.9806 52.0289 67.2833 52.0289 68.0868 52.8323Z" fill="white"></path></svg>`,
  gravity: `<svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M36.8839 64.7163C35.1422 63.3229 34.3219 61.0868 34.7535 58.9086L38.1479 41.7765C38.5551 39.7216 40.0162 38.0279 41.9997 37.3116L58.8808 31.2154C60.8643 30.4991 63.0809 30.8647 64.724 32.1792L78.4234 43.1383C80.0289 44.4227 80.8609 46.4326 80.6287 48.4659L78.7338 65.0564C78.4764 67.3104 76.9556 69.2256 74.8072 70.0015L56.4265 76.6392C54.4431 77.3555 52.2265 76.9899 50.5833 75.6754L36.8839 64.7163Z" fill="#4255FF"></path><path d="M9.18284 31.9818C7.57011 30.4431 6.94937 28.1446 7.57064 26.012L10.0139 17.6253C10.6 15.6134 12.2043 14.0525 14.2432 13.5105L22.9194 11.2038C24.9582 10.6618 27.1342 11.2177 28.6557 12.6693L34.998 18.7203C36.4846 20.1387 37.1368 22.2129 36.7269 24.2183L35.0544 32.4001C34.5999 34.6232 32.9167 36.3997 30.7084 36.9868L21.2614 39.4983C19.2226 40.0403 17.0466 39.4844 15.5251 38.0328L9.18284 31.9818Z" fill="#51CFFF"></path></svg>`,
  learn: `<svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M36.9615 14.751C33.8043 10.6715 27.7599 9.79705 23.4558 12.7327C20.2686 14.9065 18.874 18.5958 19.6302 22.0473C9.36149 31.7477 6.78769 47.1072 14.4287 59.5313C21.9767 71.8042 37.1218 77.3632 51.0205 74.0999C54.316 77.436 59.794 77.9867 63.7809 75.2675C68.1255 72.3042 69.1292 66.5285 65.9385 62.4059C62.7812 58.3264 56.7369 57.4519 52.4328 60.3875C50.1505 61.9442 48.7851 64.2795 48.4743 66.7519C38.0664 68.9307 26.9387 64.6594 21.3827 55.6255C15.861 46.6473 17.4542 35.5913 24.5557 28.2664C27.7192 29.8587 31.7028 29.7277 34.8039 27.6126C39.1485 24.6494 40.1522 18.8737 36.9615 14.751ZM28.4166 19.36C28.9656 18.9855 29.7357 19.1226 30.0988 19.5918C30.4284 20.0176 30.3514 20.6386 29.8427 20.9856C29.2943 21.3596 28.5241 21.2228 28.1609 20.7534C27.8312 20.3275 27.9085 19.7065 28.4166 19.36ZM57.3933 67.0148C57.9424 66.6403 58.7125 66.7774 59.0756 67.2466C59.4051 67.6724 59.3282 68.2934 58.8195 68.6403C58.2711 69.0144 57.5009 68.8775 57.1377 68.4082C56.808 67.9822 56.8853 67.3613 57.3933 67.0148Z" fill="#4255FF"></path><path d="M45.9363 12.8701C43.8484 12.7167 41.9373 14.185 41.764 16.264C41.5901 18.3503 43.2449 20.0893 45.3379 20.243C46.6854 20.342 48.0232 20.5422 49.3373 20.8412C51.3735 21.3046 53.4941 20.1418 54.0142 18.1278C54.5394 16.0934 53.1966 14.116 51.145 13.6492C49.4337 13.2598 47.6915 12.9991 45.9363 12.8701Z" fill="#51CFFF"></path><path d="M63.8865 19.4888C62.2224 18.2467 59.8037 18.4951 58.4634 20.0777C57.0968 21.6913 57.396 24.0428 59.0905 25.3076C60.1421 26.0924 61.1247 26.9564 62.0296 27.8933C63.4706 29.3854 65.9001 29.4924 67.4806 28.1472C69.0913 26.7763 69.2204 24.4103 67.751 22.8889C66.56 21.6556 65.2676 20.5196 63.8865 19.4888Z" fill="#51CFFF"></path><path d="M74.8105 34.5147C74.1605 32.5409 71.973 31.5028 69.9693 32.0843C67.9468 32.6713 66.7376 34.7287 67.3957 36.7271C67.7925 37.9319 68.0829 39.1617 68.2661 40.4061C68.5695 42.4676 70.5645 43.8256 72.6386 43.5566C74.7219 43.2864 76.2667 41.454 75.9614 39.38C75.7192 37.7342 75.3351 36.1076 74.8105 34.5147Z" fill="#51CFFF"></path><path d="M72.2459 47.984C70.2386 47.4144 68.0575 48.4653 67.4206 50.4435C67.0315 51.6517 66.5403 52.8295 65.9515 53.9643C64.9798 55.837 65.8329 58.0568 67.7521 58.9343C69.6454 59.8 71.9633 59.0808 72.9188 57.2391C73.6927 55.7477 74.3385 54.1996 74.85 52.6109C75.4948 50.6084 74.2717 48.5588 72.2459 47.984Z" fill="#51CFFF"></path></svg>`,
  match: `<svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M14.3174 14.6667C10.4602 14.6667 7.33325 17.7569 7.33325 21.5687V42.2746C7.33325 46.0864 10.4602 49.1766 14.3174 49.1766H63.2063C67.0635 49.1766 70.1904 46.0864 70.1904 42.2746V21.5687C70.1904 17.7569 67.0635 14.6667 63.2063 14.6667H14.3174ZM24.7938 28.4706C22.8652 28.4706 21.3017 30.0157 21.3017 31.9216C21.3017 33.8275 22.8652 35.3726 24.7938 35.3726H52.7303C54.6589 35.3726 56.2223 33.8275 56.2223 31.9216C56.2223 30.0157 54.6589 28.4706 52.7303 28.4706H24.7938Z" fill="#4255FF"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M45.7458 42.2747C41.8886 42.2747 38.7617 45.3648 38.7617 49.1766V66.4315C38.7617 70.2434 41.8886 73.3335 45.7458 73.3335H73.6824C77.5396 73.3335 80.6665 70.2434 80.6665 66.4315V49.1766C80.6665 45.3648 77.5396 42.2747 73.6824 42.2747H45.7458ZM52.7302 54.3531C50.8016 54.3531 49.2381 55.8982 49.2381 57.8041C49.2381 59.71 50.8016 61.2551 52.7302 61.2551H66.6985C68.6271 61.2551 70.1905 59.71 70.1905 57.8041C70.1905 55.8982 68.6271 54.3531 66.6985 54.3531H52.7302Z" fill="#51CFFF"></path><path d="M21.3018 31.9214C21.3018 30.0155 22.8652 28.4705 24.7938 28.4705H52.7303C54.6589 28.4705 56.2224 30.0155 56.2224 31.9214C56.2224 33.8274 54.6589 35.3724 52.7303 35.3724H24.7938C22.8652 35.3724 21.3018 33.8274 21.3018 31.9214Z" fill="white"></path><path d="M49.2375 57.8038C49.2375 55.8978 50.801 54.3528 52.7296 54.3528H66.6979C68.6265 54.3528 70.1899 55.8978 70.1899 57.8038C70.1899 59.7097 68.6265 61.2547 66.6979 61.2547H52.7296C50.801 61.2547 49.2375 59.7097 49.2375 57.8038Z" fill="white"></path></svg>`,
  qchat: `<svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M26.7169 43.0159L21.0813 45.1022C20.943 45.1558 20.8178 45.2371 20.7138 45.3408C20.6098 45.4445 20.5293 45.5683 20.4775 45.7042L18.2922 51.1228C18.2048 51.2973 18.0688 51.4443 17.8998 51.5471C17.7308 51.6499 17.5355 51.7045 17.3362 51.7045C17.1369 51.7045 16.9416 51.6499 16.7726 51.5471C16.6035 51.4443 16.4676 51.2973 16.3801 51.1228L14.238 45.6342C14.183 45.4995 14.0995 45.3776 13.993 45.2763C13.8865 45.175 13.7594 45.0966 13.6198 45.0462L8.01295 42.9179C7.81286 42.8424 7.6409 42.7097 7.51964 42.5373C7.39838 42.3649 7.3335 42.1608 7.3335 41.9518C7.3335 41.7428 7.39838 41.5387 7.51964 41.3663C7.6409 41.1939 7.81286 41.0612 8.01295 40.9857L13.6342 38.8854C13.7751 38.8374 13.9035 38.7599 14.0104 38.6583C14.1172 38.5567 14.1998 38.4335 14.2524 38.2974L16.3801 32.9208C16.4577 32.7259 16.5939 32.5584 16.7709 32.4403C16.948 32.3222 17.1575 32.259 17.3721 32.259C17.5867 32.259 17.7963 32.3222 17.9733 32.4403C18.1503 32.5584 18.2866 32.7259 18.3641 32.9208L20.5062 38.3954C20.5612 38.5318 20.6444 38.6557 20.7508 38.7593C20.8572 38.8629 20.9844 38.944 21.1244 38.9975L26.7313 41.1257C26.9178 41.2089 27.0755 41.3428 27.1857 41.5113C27.2958 41.6797 27.3536 41.8756 27.352 42.0753C27.3505 42.2751 27.2898 42.4701 27.1771 42.637C27.0644 42.8038 26.9046 42.9354 26.7169 43.0159Z" fill="#4255FF"></path><path d="M44.8883 21.7569L39.2527 23.8431C39.1144 23.8968 38.9892 23.9781 38.8852 24.0818C38.7812 24.1855 38.7007 24.3093 38.6489 24.4452L36.4636 29.8638C36.3762 30.0382 36.2402 30.1852 36.0712 30.2881C35.9022 30.3909 35.7069 30.4454 35.5076 30.4454C35.3083 30.4454 35.113 30.3909 34.944 30.2881C34.7749 30.1852 34.639 30.0382 34.5515 29.8638L32.4094 24.3752C32.3543 24.2405 32.2709 24.1186 32.1644 24.0173C32.0579 23.916 31.9308 23.8376 31.7912 23.7871L26.1843 21.6589C25.9842 21.5834 25.8123 21.4507 25.691 21.2783C25.5698 21.1058 25.5049 20.9017 25.5049 20.6928C25.5049 20.4838 25.5698 20.2797 25.691 20.1073C25.8123 19.9348 25.9842 19.8022 26.1843 19.7266L31.8056 17.6264C31.9465 17.5784 32.0749 17.5008 32.1817 17.3992C32.2886 17.2976 32.3712 17.1744 32.4238 17.0383L34.5515 11.6617C34.6291 11.4669 34.7653 11.2994 34.9423 11.1813C35.1194 11.0632 35.3289 11 35.5435 11C35.7581 11 35.9677 11.0632 36.1447 11.1813C36.3217 11.2994 36.458 11.4669 36.5355 11.6617L38.6776 17.1364C38.7326 17.2728 38.8158 17.3966 38.9222 17.5002C39.0286 17.6038 39.1558 17.6849 39.2958 17.7384L44.9027 19.8667C45.0891 19.9499 45.2469 20.0837 45.357 20.2522C45.4672 20.4207 45.5249 20.6166 45.5234 20.8163C45.5219 21.016 45.4611 21.2111 45.3485 21.3779C45.2358 21.5448 45.076 21.6764 44.8883 21.7569Z" fill="#4255FF"></path><path d="M77.7834 57.1885L72.1477 59.2748C72.0094 59.3284 71.8842 59.4097 71.7802 59.5134C71.6762 59.6171 71.5957 59.7409 71.5439 59.8768L69.3586 65.2955C69.2712 65.4699 69.1352 65.6169 68.9662 65.7197C68.7972 65.8225 68.6019 65.8771 68.4026 65.8771C68.2033 65.8771 68.008 65.8225 67.839 65.7197C67.67 65.6169 67.534 65.4699 67.4466 65.2955L65.3044 59.8068C65.2494 59.6721 65.1659 59.5502 65.0594 59.4489C64.9529 59.3476 64.8258 59.2692 64.6862 59.2188L59.0794 57.0905C58.8793 57.015 58.7073 56.8823 58.586 56.7099C58.4648 56.5375 58.3999 56.3334 58.3999 56.1244C58.3999 55.9154 58.4648 55.7113 58.586 55.5389C58.7073 55.3665 58.8793 55.2338 59.0794 55.1583L64.7006 53.058C64.8415 53.01 64.9699 52.9325 65.0768 52.8309C65.1836 52.7293 65.2662 52.6061 65.3188 52.47L67.4466 47.0934C67.5241 46.8985 67.6603 46.731 67.8374 46.6129C68.0144 46.4948 68.224 46.4316 68.4385 46.4316C68.6531 46.4316 68.8627 46.4948 69.0397 46.6129C69.2168 46.731 69.353 46.8985 69.4305 47.0934L71.5726 52.568C71.6276 52.7044 71.7108 52.8283 71.8172 52.9319C71.9236 53.0355 72.0508 53.1166 72.1908 53.1701L77.7977 55.2983C77.9842 55.3815 78.1419 55.5154 78.2521 55.6839C78.3622 55.8523 78.42 56.0482 78.4184 56.248C78.4169 56.4477 78.3562 56.6427 78.2435 56.8096C78.1308 56.9764 77.971 57.108 77.7834 57.1885Z" fill="#4255FF"></path><path d="M67.3702 12.9161C68.4596 11.8579 70.2259 11.8579 71.3153 12.9161L78.6944 20.0839C79.7838 21.1421 79.7838 22.8579 78.6944 23.9161L69.3428 33L58.0186 22L67.3702 12.9161Z" fill="#51CFFF"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M71.3153 12.9161C70.2259 11.8579 68.4596 11.8579 67.3702 12.9161L14.6943 64.0839C13.6049 65.1421 13.6049 66.8579 14.6943 67.9161L22.0733 75.0839C23.1628 76.1421 24.9291 76.1421 26.0185 75.0839L64.3432 37.8565L53.0191 26.8566L58.0188 22L69.3429 32.9999L78.6944 23.9161C79.7838 22.8579 79.7838 21.1421 78.6944 20.0839L71.3153 12.9161Z" fill="#4255FF"></path><path d="M67.3702 12.9161C68.4596 11.8579 70.2259 11.8579 71.3153 12.9161L78.6944 20.0839C79.7838 21.1421 79.7838 22.8579 78.6944 23.9161L69.3428 33L58.0186 22L67.3702 12.9161Z" fill="#51CFFF"></path></svg>`,
  spell: `<svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M13.8504 56.4856H20.0813L36.7281 69.0797C37.5301 69.4728 38.4095 69.6666 39.2996 69.6666C40.5292 69.6666 41.7802 69.2959 42.8681 68.5686C44.619 67.3976 45.6668 65.474 45.6668 63.4297V24.5715C45.6668 22.5243 44.619 20.6035 42.8681 19.4325C40.9943 18.1773 38.642 17.9807 36.7121 18.9271L20.0946 31.2122H13.8504C10.1349 31.2122 7.3335 34.1495 7.3335 38.0445V49.9567C7.3335 53.7421 10.0734 56.4856 13.8504 56.4856Z" fill="#4255FF"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M69.1266 65.8275C69.7799 66.2519 70.5154 66.4582 71.243 66.4582C72.5261 66.4582 73.7857 65.8156 74.5329 64.6377C78.5466 58.3194 80.6668 51.1881 80.6668 43.9973C80.6668 36.8105 78.5466 29.6713 74.5329 23.357C73.3633 21.5127 70.9457 20.9931 69.1266 22.1711C67.3115 23.361 66.7873 25.8121 67.957 27.6564C71.153 32.6856 72.843 38.3335 72.843 43.9973C72.843 49.6572 71.153 55.313 67.957 60.3462C66.7873 62.1865 67.3115 64.6416 69.1266 65.8275" fill="#51CFFF"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M54.6689 59.4462C55.434 59.8516 56.2803 60.0416 57.1123 60.0416C58.7429 60.0416 60.3304 59.3068 61.2246 57.9767C64.1749 53.6062 65.6668 48.9021 65.6668 43.9996C65.6668 39.0928 64.1702 34.3888 61.2246 30.0225C59.8666 28.0167 56.9354 27.358 54.6689 28.5572C52.3976 29.7522 51.6564 32.345 53.0096 34.3465C55.0658 37.3869 56.1034 40.6383 56.1034 43.9996C56.1034 47.3609 55.0658 50.6081 53.0096 53.6569C51.6564 55.6627 52.3976 58.2512 54.6689 59.4462" fill="#51CFFF"></path></svg>`,
  test: `<svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M23.8574 17.518C23.8574 13.918 26.9218 10.9995 30.7019 10.9995H54.0187C55.8842 10.9995 57.6688 11.7247 58.9597 13.0072L73.2872 27.2417C74.5088 28.4553 75.1908 30.0714 75.1908 31.7526V63.1477C75.1908 66.7477 72.1264 69.6662 68.3463 69.6662H30.7019C26.9218 69.6662 23.8574 66.7477 23.8574 63.1477V17.518Z" fill="#51CFFF"></path><path d="M12.9917 24.8613C12.9917 21.2612 16.0561 18.3428 19.8361 18.3428H43.153C45.0184 18.3428 46.8031 19.0679 48.094 20.3504L62.4215 34.585C63.6431 35.7986 64.325 37.4147 64.325 39.0958V70.4909C64.325 74.091 61.2607 77.0094 57.4806 77.0094H19.8361C16.0561 77.0094 12.9917 74.091 12.9917 70.4909V24.8613Z" fill="#4255FF"></path><rect x="19.8354" y="44.4167" width="27.3778" height="6.51852" rx="3.25926" fill="white"></rect><rect x="19.8354" y="57.4539" width="20.5333" height="6.51852" rx="3.25926" fill="white"></rect></svg>`,
  write: `<svg viewBox="0 0 88 88" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M53.8602 12.4892C55.8526 14.4748 55.8526 17.6942 53.8602 19.6798L34.3094 39.164L48.7397 53.5454L68.2905 34.0612C70.2829 32.0755 73.5133 32.0755 75.5057 34.0612C77.4981 36.0468 77.4981 39.2661 75.5057 41.2518L52.3475 64.3311C52.2399 64.4383 52.1287 64.5398 52.0143 64.6354C51.3417 65.4251 50.4451 66.0579 49.3494 66.4274L18.9755 76.6721C14.2658 78.2606 9.75968 73.8095 11.3119 69.1019L21.3668 38.6071C21.7341 37.4932 22.3759 36.5825 23.1805 35.9018C23.2768 35.7874 23.3789 35.6762 23.4868 35.5686L46.645 12.4892C48.6375 10.5036 51.8678 10.5036 53.8602 12.4892Z" fill="#4255FF"></path><path fill-rule="evenodd" clip-rule="evenodd" d="M23.2816 66.5529C22.1191 66.9449 21.0064 65.8458 21.3894 64.6838L27.485 46.1934C27.8314 45.1428 29.1679 44.8254 29.9526 45.6075L42.2741 57.8872C43.0548 58.6653 42.7444 59.9896 41.6986 60.3423L23.2816 66.5529Z" fill="#51CFFF"></path></svg>`
};
const BRAND_ICONS = ["blast", "blocks", "categories", "checkpoint", "flashcards", "games", "gravity", "learn", "match", "qchat", "spell", "test", "write"];
function BrandIcon({
  name,
  size = 32,
  className = "",
  ...rest
}) {
  const svg = QDS_BRAND_ICON_SVG[name] || "";
  const px = typeof size === "number" ? size + "px" : size;
  return /*#__PURE__*/React.createElement("span", _extends({
    className: ["qds-brandicon", className].filter(Boolean).join(" "),
    style: {
      width: px,
      height: px
    },
    role: "img",
    "aria-label": name,
    dangerouslySetInnerHTML: {
      __html: svg
    }
  }, rest));
}
Object.assign(__ds_scope, { BRAND_ICONS, BrandIcon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/BrandIcon.jsx", error: String((e && e.message) || e) }); }

// components/display/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsCardCss = `
.qds-card {
  box-sizing: border-box; display: inline-block; width: 100%; position: relative; overflow: hidden;
  background: var(--surface-raised); outline: none;
  border: var(--stroke-regular) solid var(--gray-300); border-radius: var(--radius-medium);
  font-family: var(--font-family);
}
.qds-card::after {
  content: " "; position: absolute; left: 0; bottom: 0; width: 100%;
  height: var(--spacing-xx-small);
}
.qds-card--medium::after { height: var(--spacing-x-small); }
.qds-card--hover { cursor: pointer; }
.qds-card--hover:hover::after { background: var(--twilight-300); }
.qds-card--active::after { background: var(--twilight-500); }
.qds-card--hover:not(.qds-card--active):focus-within { border-color: var(--twilight-300); }
.qds-card--hover:not(.qds-card--active):active { border-color: var(--twilight-500); }
[data-theme="dark"] .qds-card { border-color: var(--gray-700); }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-card-css")) {
  const s = document.createElement("style");
  s.id = "qds-card-css";
  s.textContent = qdsCardCss;
  document.head.appendChild(s);
}
function Card({
  size = "small",
  interactive = false,
  active = false,
  onClick,
  children,
  className = "",
  style,
  ...rest
}) {
  const cls = ["qds-card", size === "medium" ? "qds-card--medium" : "", interactive ? "qds-card--hover" : "", active ? "qds-card--active" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls,
    onClick: onClick,
    style: style
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Card.jsx", error: String((e && e.message) || e) }); }

// components/display/ContentListItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsContentListItemCss = `
.qds-cli {
  display: flex; align-items: center; gap: var(--spacing-small);
  width: 100%; box-sizing: border-box; text-align: left;
  padding: var(--spacing-x-small); border: none; background: none;
  border-radius: var(--radius-medium); font-family: var(--font-family);
}
button.qds-cli { cursor: pointer; }
button.qds-cli:hover { background: var(--list-item-bg-hover); }
button.qds-cli:active { background: var(--list-item-bg-press); }
.qds-cli__thumb {
  display: flex; align-items: center; justify-content: center; flex: none;
  width: 48px; height: 48px; box-sizing: border-box;
  border-radius: var(--radius-medium);
  background: var(--thumb-draft-bg); color: var(--thumb-draft-fg);
}
.qds-cli__thumb--flashcardSet { background: var(--thumb-flashcard-bg); color: var(--thumb-flashcard-fg); }
.qds-cli__thumb--studyGuide { background: var(--thumb-study-guide-bg); color: var(--thumb-study-guide-fg); }
.qds-cli__thumb--practiceTest { background: var(--thumb-practice-test-bg); color: var(--thumb-practice-test-fg); }
.qds-cli__thumb .material-symbols-rounded { font-size: 28px; }
.qds-cli__thumbsvg { display: inline-flex; }
.qds-cli__thumbsvg svg { width: 28px; height: 28px; display: block; }
.qds-cli__body { display: flex; flex-direction: column; gap: 0; min-width: 0; }
.qds-cli__title {
  color: var(--text-primary);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.qds-cli__meta {
  font-size: var(--type-b4-size); line-height: var(--type-b4-line);
  font-weight: var(--font-weight-subheader); color: var(--text-secondary);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
`;
if (typeof document !== "undefined" && !document.getElementById("qds-contentlistitem-css")) {
  const s = document.createElement("style");
  s.id = "qds-contentlistitem-css";
  s.textContent = qdsContentListItemCss;
  document.head.appendChild(s);
}
const Sym = ({
  n
}) => /*#__PURE__*/React.createElement("span", {
  className: "material-symbols-rounded"
}, n);

// Content type → system (Material) icon; study guide uses a custom brand SVG.
const CLI_THUMB_ICON = {
  flashcardSet: "style",
  studyGuide: "description",
  practiceTest: "checklist"
};
const CLI_SG_ICON = '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 3.99927C5.79086 3.99927 4 5.79013 4 7.99927L4 23.9993C4 26.2084 5.79086 27.9993 8 27.9993L24 27.9993C26.2091 27.9993 28 26.2084 28 23.9993L28 17.3326C28 16.5962 27.403 15.9993 26.6667 15.9993C25.9303 15.9993 25.3333 16.5962 25.3333 17.3326L25.3333 23.9993C25.3333 24.7356 24.7364 25.3326 24 25.3326L8 25.3326C7.26362 25.3326 6.66667 24.7356 6.66667 23.9993L6.66667 7.99927C6.66667 7.26289 7.26362 6.66593 8 6.66593L14.6667 6.66594C15.403 6.66594 16 6.06898 16 5.3326C16 4.59622 15.403 3.99927 14.6667 3.99927L8 3.99927Z" fill="currentColor"></path><path d="M17.7211 10.0114L20.635 11.3642L21.9878 14.2781C22.1171 14.5366 22.3444 14.6659 22.6697 14.6659C22.995 14.6659 23.2203 14.5366 23.3454 14.2781L24.6982 11.3642L27.612 10.0114C27.8706 9.8821 27.9999 9.65478 27.9999 9.32945C27.9999 9.00415 27.8706 8.77894 27.612 8.65382L24.6982 7.30099L23.3454 4.38715C23.2161 4.12856 22.9888 3.99927 22.6634 3.99927C22.3381 3.99927 22.1129 4.12856 21.9878 4.38715L20.635 7.30099L17.7211 8.65382C17.4625 8.78311 17.3333 9.01042 17.3333 9.33575C17.3333 9.66105 17.4625 9.88627 17.7211 10.0114Z" fill="currentColor"></path><path d="M10.6666 13.3323C9.93021 13.3323 9.33325 13.9292 9.33325 14.6656C9.33325 15.402 9.93021 15.9989 10.6666 15.9989L14.6666 15.9989C15.403 15.9989 15.9999 15.402 15.9999 14.6656C15.9999 13.9292 15.403 13.3323 14.6666 13.3323L10.6666 13.3323Z" fill="currentColor"></path><path d="M10.6666 18.6663C9.93021 18.6663 9.33325 19.2632 9.33325 19.9996C9.33325 20.736 9.93021 21.3329 10.6666 21.3329L21.3333 21.3329C22.0696 21.3329 22.6666 20.736 22.6666 19.9996C22.6666 19.2632 22.0696 18.6663 21.3333 18.6663L10.6666 18.6663Z" fill="currentColor"></path></svg>';
const CLI_META = {
  flashcardSet: p => `${p.cardCount} cards \u00b7 by ${p.author}`,
  studyGuide: p => `Study guide \u00b7 by ${p.author}`,
  practiceTest: p => `Practice test \u00b7 by ${p.author}`
};
function ContentListItem({
  type = "flashcardSet",
  title,
  author,
  cardCount,
  meta,
  onClick,
  className = "",
  ...rest
}) {
  const cls = ["qds-cli", className].filter(Boolean).join(" ");
  const label = meta != null ? meta : (CLI_META[type] || CLI_META.flashcardSet)({
    cardCount,
    author
  });
  const Tag = onClick ? "button" : "div";
  return /*#__PURE__*/React.createElement(Tag, _extends({
    className: cls,
    type: onClick ? "button" : undefined,
    onClick: onClick
  }, rest), /*#__PURE__*/React.createElement("span", {
    className: `qds-cli__thumb qds-cli__thumb--${type}`
  }, type === "studyGuide" ? /*#__PURE__*/React.createElement("span", {
    className: "qds-cli__thumbsvg",
    dangerouslySetInnerHTML: {
      __html: CLI_SG_ICON
    }
  }) : /*#__PURE__*/React.createElement(Sym, {
    n: CLI_THUMB_ICON[type] || "style"
  })), /*#__PURE__*/React.createElement("span", {
    className: "qds-cli__body"
  }, /*#__PURE__*/React.createElement("span", {
    className: "qds-cli__title type-s3"
  }, title), label ? /*#__PURE__*/React.createElement("span", {
    className: "qds-cli__meta"
  }, label) : null));
}
Object.assign(__ds_scope, { ContentListItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/ContentListItem.jsx", error: String((e && e.message) || e) }); }

// components/display/Pill.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsPillCss = `
.qds-pill {
  display: inline-flex; align-items: center; gap: var(--spacing-xx-small);
  height: 20px; padding: 0 var(--spacing-x-small); width: fit-content;
  border-radius: var(--radius-full);
  font-family: var(--font-family); font-size: var(--type-s5-size); line-height: var(--type-s5-line);
  font-weight: var(--font-weight-subheader); letter-spacing: 0; white-space: nowrap;
  color: var(--gray-700); cursor: inherit;
}
.qds-pill__text { display: inline-flex; align-items: center; padding: 2px 0; }
.qds-pill__icon { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 16px; height: 16px; }
.qds-pill__icon .material-symbols-rounded { font-size: 16px; }
.qds-pill__icon svg { width: 16px; height: 16px; display: block; }
.qds-pill--metadata { background: var(--pill-metadata-bg); color: var(--pill-metadata-fg); }
.qds-pill--metadataSecondary { background: var(--pill-metadata-secondary-bg); color: var(--pill-metadata-secondary-fg); }
.qds-pill--callout { background: var(--pill-callout-bg); color: var(--pill-callout-fg); }
.qds-pill--subtle { background: var(--pill-subtle-bg); color: var(--pill-subtle-fg); }
.qds-pill--upgrade { background: var(--pill-upgrade-bg); color: var(--pill-upgrade-fg); }
.qds-pill--verified { background: var(--pill-verified-bg); color: var(--pill-verified-fg); }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-pill-css")) {
  const s = document.createElement("style");
  s.id = "qds-pill-css";
  s.textContent = qdsPillCss;
  document.head.appendChild(s);
}
function Pill({
  variant = "metadataSecondary",
  icon = null,
  iconRight = null,
  children,
  className = "",
  ...rest
}) {
  const cls = ["qds-pill", `qds-pill--${variant}`, className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("span", _extends({
    className: cls
  }, rest), icon ? /*#__PURE__*/React.createElement("span", {
    className: "qds-pill__icon"
  }, icon) : null, /*#__PURE__*/React.createElement("span", {
    className: "qds-pill__text"
  }, children), iconRight ? /*#__PURE__*/React.createElement("span", {
    className: "qds-pill__icon"
  }, iconRight) : null);
}
Object.assign(__ds_scope, { Pill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Pill.jsx", error: String((e && e.message) || e) }); }

// components/display/ContentCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsContentCardCss = `
.qds-cc { text-align: left; border: none; border-radius: var(--radius-x-large); box-shadow: var(--shadow-large); }
.qds-cc__inner { display: flex; flex-direction: column; gap: var(--spacing-x-small); padding: var(--spacing-medium); }
.qds-cc__top { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--spacing-small); }
.qds-cc__title {
  font-size: var(--type-s3-size); line-height: var(--type-s3-line);
  font-weight: var(--font-weight-subheader); color: var(--text-primary);
  display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;
}
.qds-cc__body {
  font-size: var(--type-b4-size); line-height: var(--type-b4-line); color: var(--text-secondary);
  display: -webkit-box; -webkit-line-clamp: 4; -webkit-box-orient: vertical; overflow: hidden;
}
.qds-cc__inner--set .qds-cc__title { min-height: calc(var(--type-s3-line) * 2); }
.qds-cc__footer { display: flex; align-items: center; justify-content: space-between; gap: var(--spacing-x-small); }
.qds-cc__more { flex: none; margin-right: calc(var(--spacing-xx-small) * -1); }
.qds-cc__meta {
  font-size: var(--type-s5-size); line-height: var(--type-s5-line);
  font-weight: var(--font-weight-subheader); color: var(--text-secondary);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0;
}
.qds-cc__studiers .material-symbols-rounded { font-size: var(--type-s5-size); }
.qds-cc__thumb {
  display: flex; align-items: center; justify-content: center; flex: none;
  width: 48px; height: 48px; box-sizing: border-box;
  border-radius: var(--radius-medium);
  background: var(--thumb-draft-bg); color: var(--thumb-draft-fg);
}
.qds-cc__thumb--flashcardSet { background: var(--thumb-flashcard-bg); color: var(--thumb-flashcard-fg); }
.qds-cc__thumb--studyGuide { background: var(--thumb-study-guide-bg); color: var(--thumb-study-guide-fg); }
.qds-cc__thumb--practiceTest { background: var(--thumb-practice-test-bg); color: var(--thumb-practice-test-fg); }
.qds-cc__thumb .material-symbols-rounded { font-size: 28px; }
.qds-cc__thumbsvg { display: inline-flex; }
.qds-cc__thumbsvg svg { width: 28px; height: 28px; display: block; }
.qds-cc__book { display: flex; gap: var(--spacing-small); align-items: flex-start; }
.qds-cc__cover {
  width: 72px; height: 96px; flex: none; border-radius: var(--radius-medium);
  object-fit: cover; background: var(--surface-raised); display: block;
}
.qds-cc__bookbody { display: flex; flex-direction: column; gap: var(--spacing-xx-small); min-width: 0; }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-contentcard-css")) {
  const s = document.createElement("style");
  s.id = "qds-contentcard-css";
  s.textContent = qdsContentCardCss;
  document.head.appendChild(s);
}
const Sym = ({
  n
}) => /*#__PURE__*/React.createElement("span", {
  className: "material-symbols-rounded"
}, n);
const MoreBtn = () => /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
  variant: "ghost",
  size: "small",
  label: "More",
  className: "qds-cc__more",
  onClick: e => e.stopPropagation()
}, /*#__PURE__*/React.createElement(Sym, {
  n: "more_horiz"
}));
const Studiers = ({
  n
}) => n == null ? null : /*#__PURE__*/React.createElement(__ds_scope.Pill, {
  variant: "metadataSecondary",
  className: "qds-cc__studiers",
  icon: /*#__PURE__*/React.createElement(Sym, {
    n: "trending_up"
  })
}, n, " studiers today");
const FOOTER_LABEL = {
  flashcardSet: p => `${p.cardCount} cards \u00b7 by ${p.author}`,
  studyGuide: p => `Study guide \u00b7 by ${p.author}`,
  practiceTest: p => `Practice test \u00b7 by ${p.author}`
};

// Content type → system (Material) icon.
const THUMB_ICON = {
  flashcardSet: "style",
  studyGuide: "description",
  practiceTest: "checklist"
};
const SG_ICON = '<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 3.99927C5.79086 3.99927 4 5.79013 4 7.99927L4 23.9993C4 26.2084 5.79086 27.9993 8 27.9993L24 27.9993C26.2091 27.9993 28 26.2084 28 23.9993L28 17.3326C28 16.5962 27.403 15.9993 26.6667 15.9993C25.9303 15.9993 25.3333 16.5962 25.3333 17.3326L25.3333 23.9993C25.3333 24.7356 24.7364 25.3326 24 25.3326L8 25.3326C7.26362 25.3326 6.66667 24.7356 6.66667 23.9993L6.66667 7.99927C6.66667 7.26289 7.26362 6.66593 8 6.66593L14.6667 6.66594C15.403 6.66594 16 6.06898 16 5.3326C16 4.59622 15.403 3.99927 14.6667 3.99927L8 3.99927Z" fill="currentColor"></path><path d="M17.7211 10.0114L20.635 11.3642L21.9878 14.2781C22.1171 14.5366 22.3444 14.6659 22.6697 14.6659C22.995 14.6659 23.2203 14.5366 23.3454 14.2781L24.6982 11.3642L27.612 10.0114C27.8706 9.8821 27.9999 9.65478 27.9999 9.32945C27.9999 9.00415 27.8706 8.77894 27.612 8.65382L24.6982 7.30099L23.3454 4.38715C23.2161 4.12856 22.9888 3.99927 22.6634 3.99927C22.3381 3.99927 22.1129 4.12856 21.9878 4.38715L20.635 7.30099L17.7211 8.65382C17.4625 8.78311 17.3333 9.01042 17.3333 9.33575C17.3333 9.66105 17.4625 9.88627 17.7211 10.0114Z" fill="currentColor"></path><path d="M10.6666 13.3323C9.93021 13.3323 9.33325 13.9292 9.33325 14.6656C9.33325 15.402 9.93021 15.9989 10.6666 15.9989L14.6666 15.9989C15.403 15.9989 15.9999 15.402 15.9999 14.6656C15.9999 13.9292 15.403 13.3323 14.6666 13.3323L10.6666 13.3323Z" fill="currentColor"></path><path d="M10.6666 18.6663C9.93021 18.6663 9.33325 19.2632 9.33325 19.9996C9.33325 20.736 9.93021 21.3329 10.6666 21.3329L21.3333 21.3329C22.0696 21.3329 22.6666 20.736 22.6666 19.9996C22.6666 19.2632 22.0696 18.6663 21.3333 18.6663L10.6666 18.6663Z" fill="currentColor"></path></svg>';
const Thumb = ({
  type
}) => /*#__PURE__*/React.createElement("span", {
  className: `qds-cc__thumb qds-cc__thumb--${type}`
}, type === "studyGuide" ? /*#__PURE__*/React.createElement("span", {
  className: "qds-cc__thumbsvg",
  dangerouslySetInnerHTML: {
    __html: SG_ICON
  }
}) : /*#__PURE__*/React.createElement(Sym, {
  n: THUMB_ICON[type] || "style"
}));
function ContentCard({
  type = "flashcardSet",
  title,
  author,
  authorSrc = "",
  cardCount,
  studiers,
  // question
  question = "",
  verified = false,
  // textbook
  cover = "",
  edition = "",
  authors = "",
  solutions,
  // user
  badge = "",
  stats = "",
  active = false,
  onClick,
  className = "",
  ...rest
}) {
  const cls = ["qds-cc", className].filter(Boolean).join(" ");
  let inner;
  if (type === "question") {
    inner = /*#__PURE__*/React.createElement("div", {
      className: "qds-cc__inner"
    }, /*#__PURE__*/React.createElement("div", {
      className: "qds-cc__top"
    }, /*#__PURE__*/React.createElement("span", {
      className: "qds-cc__title"
    }, title), verified ? /*#__PURE__*/React.createElement(__ds_scope.Pill, {
      variant: "verified",
      icon: /*#__PURE__*/React.createElement(Sym, {
        n: "verified"
      })
    }, "Verified solution") : null), /*#__PURE__*/React.createElement("div", {
      className: "qds-cc__body"
    }, question));
  } else if (type === "textbook") {
    inner = /*#__PURE__*/React.createElement("div", {
      className: "qds-cc__inner"
    }, /*#__PURE__*/React.createElement("div", {
      className: "qds-cc__book"
    }, cover ? /*#__PURE__*/React.createElement("img", {
      className: "qds-cc__cover",
      src: cover,
      alt: ""
    }) : /*#__PURE__*/React.createElement("span", {
      className: "qds-cc__thumb",
      style: {
        width: 64,
        height: 64
      }
    }, /*#__PURE__*/React.createElement(Sym, {
      n: "menu_book"
    })), /*#__PURE__*/React.createElement("div", {
      className: "qds-cc__bookbody"
    }, /*#__PURE__*/React.createElement("span", {
      className: "qds-cc__title"
    }, title), edition ? /*#__PURE__*/React.createElement("span", {
      className: "qds-cc__meta"
    }, edition) : null, authors ? /*#__PURE__*/React.createElement("span", {
      className: "qds-cc__meta"
    }, authors) : null, solutions != null ? /*#__PURE__*/React.createElement(__ds_scope.Pill, {
      variant: "verified",
      icon: /*#__PURE__*/React.createElement(Sym, {
        n: "verified"
      })
    }, solutions, " solutions") : null)));
  } else if (type === "user") {
    inner = /*#__PURE__*/React.createElement("div", {
      className: "qds-cc__inner"
    }, /*#__PURE__*/React.createElement("div", {
      className: "qds-cc__top"
    }, /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
      name: title,
      src: authorSrc,
      size: "40"
    }), badge ? /*#__PURE__*/React.createElement(__ds_scope.Pill, {
      variant: badge === "Teacher" ? "metadataSecondary" : "verified"
    }, badge) : null), /*#__PURE__*/React.createElement("span", {
      className: "qds-cc__title"
    }, title), /*#__PURE__*/React.createElement("div", {
      className: "qds-cc__footer"
    }, /*#__PURE__*/React.createElement("span", {
      className: "qds-cc__meta"
    }, stats), /*#__PURE__*/React.createElement(MoreBtn, null)));
  } else {
    // flashcardSet / studyGuide / practiceTest
    const label = (FOOTER_LABEL[type] || FOOTER_LABEL.flashcardSet)({
      cardCount,
      author
    });
    inner = /*#__PURE__*/React.createElement("div", {
      className: "qds-cc__inner qds-cc__inner--set"
    }, /*#__PURE__*/React.createElement("div", {
      className: "qds-cc__top"
    }, /*#__PURE__*/React.createElement(Thumb, {
      type: type
    }), /*#__PURE__*/React.createElement(Studiers, {
      n: studiers
    })), /*#__PURE__*/React.createElement("span", {
      className: "qds-cc__title"
    }, title), /*#__PURE__*/React.createElement("div", {
      className: "qds-cc__footer"
    }, /*#__PURE__*/React.createElement("span", {
      className: "qds-cc__meta"
    }, label), /*#__PURE__*/React.createElement(MoreBtn, null)));
  }
  return /*#__PURE__*/React.createElement(__ds_scope.Card, _extends({
    interactive: true,
    active: active,
    onClick: onClick,
    className: cls
  }, rest), inner);
}
Object.assign(__ds_scope, { ContentCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/ContentCard.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Notice.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsNoticeCss = `
.qds-notice {
  box-sizing: border-box; width: 100%;
  border-radius: var(--radius-large); padding: var(--spacing-small);
  font-family: var(--font-family); font-size: var(--type-s3-size); line-height: var(--type-s3-line);
  font-weight: var(--font-weight-subheader);
}
.qds-notice--error { background: var(--sherbert-100); color: var(--cherry-500); }
.qds-notice--info { background: var(--gray-200); color: var(--gray-600); }
.qds-notice--warning { background: var(--sunset-100); color: var(--gray-800); }
[data-theme="dark"] .qds-notice--error { background: var(--other-rosewater); }
[data-theme="dark"] .qds-notice--info { background: var(--gray-700); color: var(--gray-200); }
[data-theme="dark"] .qds-notice--warning { background: var(--sunset-200); }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-notice-css")) {
  const s = document.createElement("style");
  s.id = "qds-notice-css";
  s.textContent = qdsNoticeCss;
  document.head.appendChild(s);
}
function Notice({
  variant = "error",
  children,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["qds-notice", `qds-notice--${variant}`, className].filter(Boolean).join(" ")
  }, rest), children);
}
Object.assign(__ds_scope, { Notice });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Notice.jsx", error: String((e && e.message) || e) }); }

// components/feedback/ProgressBar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsProgressCss = `
.qds-progress { width: 100%; height: 8px; border-radius: var(--radius-full); background: var(--progress-empty); overflow: hidden; }
.qds-progress--thick { height: 16px; }
.qds-progress__bar { height: 100%; border-radius: var(--radius-full); transition: width 0.4s var(--ease-persist); }
.qds-progress__bar--primary { background: var(--progress-primary); }
.qds-progress__bar--secondary { background: var(--progress-secondary); }
.qds-progress__bar--known { background: var(--progress-known); }
.qds-progress__bar--unknown { background: var(--progress-unknown); }

.qds-progress-seg { display: flex; align-items: center; gap: var(--spacing-x-small); width: 100%; font-family: var(--font-family); }
.qds-progress-seg__track { flex: 1; display: flex; gap: var(--spacing-x-small); }
.qds-progress-seg__cell { flex: 1; height: 12px; border-radius: var(--radius-full); background: var(--progress-empty); }
.qds-progress-seg__cell--primary { background: var(--progress-primary); }
.qds-progress-seg__cell--secondary { background: var(--progress-secondary); }
.qds-progress-seg__cell--known { background: var(--progress-known); }
.qds-progress-seg__cell--unknown { background: var(--progress-unknown); }
.qds-progress-seg__counter {
  width: 40px; height: 40px; border-radius: var(--radius-full); flex: none;
  display: flex; align-items: center; justify-content: center;
  font-size: var(--type-s4-size); font-weight: var(--font-weight-header);
  background: var(--interactive-bg-tertiary); color: var(--text-secondary);
}
.qds-progress-seg__counter--filled { background: var(--progress-known); color: var(--gray-100); }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-progress-css")) {
  const s = document.createElement("style");
  s.id = "qds-progress-css";
  s.textContent = qdsProgressCss;
  document.head.appendChild(s);
}
function ProgressBar({
  value = 0,
  variant = "primary",
  thick = false,
  segments = 0,
  completed = 0,
  startLabel,
  endLabel,
  className = "",
  ...rest
}) {
  // Segmented mode: N cells + optional start/end counter chips.
  if (segments > 0) {
    const cells = [];
    for (let i = 0; i < segments; i++) {
      const done = i < completed;
      cells.push(/*#__PURE__*/React.createElement("div", {
        key: i,
        className: ["qds-progress-seg__cell", done ? `qds-progress-seg__cell--${variant}` : ""].filter(Boolean).join(" ")
      }));
    }
    return /*#__PURE__*/React.createElement("div", _extends({
      className: ["qds-progress-seg", className].filter(Boolean).join(" "),
      role: "progressbar",
      "aria-valuenow": completed,
      "aria-valuemin": 0,
      "aria-valuemax": segments
    }, rest), startLabel != null ? /*#__PURE__*/React.createElement("span", {
      className: "qds-progress-seg__counter qds-progress-seg__counter--filled"
    }, startLabel) : null, /*#__PURE__*/React.createElement("div", {
      className: "qds-progress-seg__track"
    }, cells), endLabel != null ? /*#__PURE__*/React.createElement("span", {
      className: "qds-progress-seg__counter"
    }, endLabel) : null);
  }
  const pct = Math.max(0, Math.min(100, value));
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["qds-progress", thick ? "qds-progress--thick" : "", className].filter(Boolean).join(" "),
    role: "progressbar",
    "aria-valuenow": pct,
    "aria-valuemin": 0,
    "aria-valuemax": 100
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: `qds-progress__bar qds-progress__bar--${variant}`,
    style: {
      width: pct + "%"
    }
  }));
}
Object.assign(__ds_scope, { ProgressBar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/ProgressBar.jsx", error: String((e && e.message) || e) }); }

// components/display/ProgressCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsProgressCardCss = `
.qds-progresscard {
  box-sizing: border-box; position: relative; width: 100%;
  background: var(--surface-raised);
  border: var(--stroke-regular) solid var(--border-primary);
  border-radius: var(--radius-x-large);
  padding: var(--spacing-medium);
  font-family: var(--font-family);
  display: flex; flex-direction: column; gap: var(--spacing-medium);
}
.qds-progresscard__head { display: flex; align-items: flex-start; justify-content: space-between; gap: var(--spacing-small); }
.qds-progresscard__title {
  color: var(--text-primary); margin: 0; min-width: 0;
}
.qds-progresscard__progress { display: flex; flex-direction: column; gap: var(--spacing-x-small); max-width: 60%; }
.qds-progresscard__caption {
  font-size: var(--type-b4-size); line-height: var(--type-b4-line);
  font-weight: var(--font-weight-subheader); color: var(--text-secondary); margin: 0;
}
.qds-progresscard__actions { display: flex; flex-wrap: wrap; gap: var(--spacing-x-small); }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-progresscard-css")) {
  const s = document.createElement("style");
  s.id = "qds-progresscard-css";
  s.textContent = qdsProgressCardCss;
  document.head.appendChild(s);
}
const Sym = ({
  n
}) => /*#__PURE__*/React.createElement("span", {
  className: "material-symbols-rounded"
}, n);
function ProgressCard({
  title,
  value = 0,
  caption,
  variant = "known",
  actionLabel = "Continue",
  onAction,
  showMenu = true,
  onMenu,
  className = "",
  ...rest
}) {
  const cls = ["qds-progresscard", className].filter(Boolean).join(" ");
  const cap = caption != null ? caption : `${Math.round(value)}% of questions completed`;
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "qds-progresscard__head"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "qds-progresscard__title type-s2"
  }, title), showMenu ? /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    variant: "ghost",
    size: "small",
    label: "More options",
    onClick: onMenu
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "more_vert"
  })) : null), /*#__PURE__*/React.createElement("div", {
    className: "qds-progresscard__progress"
  }, /*#__PURE__*/React.createElement(__ds_scope.ProgressBar, {
    value: value,
    variant: variant,
    thick: true
  }), cap ? /*#__PURE__*/React.createElement("p", {
    className: "qds-progresscard__caption"
  }, cap) : null), actionLabel ? /*#__PURE__*/React.createElement("div", {
    className: "qds-progresscard__actions"
  }, /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "primary",
    size: "medium",
    onClick: onAction
  }, actionLabel)) : null);
}
Object.assign(__ds_scope, { ProgressCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/ProgressCard.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Shimmer.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsShimmerCss = `
.qds-shimmer {
  position: relative; overflow: hidden;
  background: var(--shimmer-bg); border-radius: var(--radius-medium);
}
.qds-shimmer::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(90deg, var(--shimmer-gradient-edge), var(--shimmer-gradient-center), var(--shimmer-gradient-edge));
  transform: translateX(-100%);
  animation: qds-shimmer-sweep 1.4s var(--ease-persist) infinite;
}
@keyframes qds-shimmer-sweep { to { transform: translateX(100%); } }
@media (prefers-reduced-motion: reduce) { .qds-shimmer::after { animation: none; } }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-shimmer-css")) {
  const s = document.createElement("style");
  s.id = "qds-shimmer-css";
  s.textContent = qdsShimmerCss;
  document.head.appendChild(s);
}
function Shimmer({
  width = "100%",
  height = 16,
  radius,
  className = "",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["qds-shimmer", className].filter(Boolean).join(" "),
    style: {
      width,
      height,
      borderRadius: radius,
      ...style
    },
    "aria-hidden": "true"
  }, rest));
}
Object.assign(__ds_scope, { Shimmer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Shimmer.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Spinner.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsSpinnerCss = `
.qds-spinner { display: inline-block; position: relative; color: var(--twilight-500); }
.qds-spinner div {
  box-sizing: border-box; display: block; position: absolute;
  width: 100%; height: 100%; border-radius: 50%; margin: 0;
  border: 3px solid; border-color: currentColor transparent transparent;
  animation: qds-spin 1.2s cubic-bezier(0.5, 0, 0.5, 1) infinite;
}
.qds-spinner div:nth-child(1) { animation-delay: -0.45s; }
.qds-spinner div:nth-child(2) { animation-delay: -0.3s; }
.qds-spinner div:nth-child(3) { animation-delay: -0.15s; }
.qds-spinner--small { width: 16px; height: 16px; }
.qds-spinner--small div { border-width: 2.5px; }
.qds-spinner--medium { width: 24px; height: 24px; }
.qds-spinner--large { width: 32px; height: 32px; }
.qds-spinner--xlarge { width: 48px; height: 48px; }
.qds-spinner--xlarge div { border-width: 3.5px; }
@keyframes qds-spin { 100% { transform: rotate(360deg); } }
@media (prefers-reduced-motion: reduce) { .qds-spinner div { animation-duration: 2.4s; } }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-spinner-css")) {
  const s = document.createElement("style");
  s.id = "qds-spinner-css";
  s.textContent = qdsSpinnerCss;
  document.head.appendChild(s);
}
function Spinner({
  size = "medium",
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["qds-spinner", `qds-spinner--${size}`, className].filter(Boolean).join(" "),
    role: "status",
    "aria-label": "Loading"
  }, rest), /*#__PURE__*/React.createElement("div", null), /*#__PURE__*/React.createElement("div", null), /*#__PURE__*/React.createElement("div", null), /*#__PURE__*/React.createElement("div", null));
}
Object.assign(__ds_scope, { Spinner });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Spinner.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsToastCss = `
.qds-toast {
  display: inline-flex; flex-direction: row; align-items: center; gap: var(--spacing-small);
  min-height: 72px; min-width: 320px; max-width: 480px; box-sizing: border-box;
  padding: var(--spacing-small);
  background: var(--gray-800); color: var(--gray-100);
  border-radius: var(--radius-large);
  box-shadow: var(--shadow-medium);
  font-family: var(--font-family);
}
.qds-toast--plus { background: var(--toast-upgrade-bg); }
[data-theme="dark"] .qds-toast--plus { color: var(--gray-900); }
[data-theme="dark"] .qds-toast--plus .qds-toast__title { color: var(--gray-600); }
.qds-toast__body { flex: 1; min-width: 0; }
.qds-toast__plusmark { display: block; height: 28px; width: auto; margin-bottom: var(--spacing-x-small); }
.qds-toast__title {
  font-size: var(--type-s5-size); line-height: var(--type-s5-line); font-weight: var(--font-weight-subheader);
  color: var(--gray-400); margin-bottom: var(--spacing-xx-small);
}
.qds-toast__text { font-size: var(--type-b3-size); line-height: var(--type-b3-line); font-weight: var(--font-weight-body); }
.qds-toast__actions { display: inline-flex; flex-flow: row wrap; gap: var(--spacing-x-small); margin-left: auto; justify-content: flex-end; flex: none; }
.qds-toast__action {
  border: none; background: none; cursor: pointer; padding: 0;
  font-family: var(--font-family); font-size: var(--type-s4-size); font-weight: var(--font-weight-subheader);
  color: var(--gray-100); white-space: nowrap;
}
.qds-toast__action:hover { color: var(--gray-300); }
[data-theme="dark"] .qds-toast--plus .qds-toast__action { color: var(--gray-900); }
[data-theme="dark"] .qds-toast--plus .qds-toast__action:hover { color: var(--gray-700); }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-toast-css")) {
  const s = document.createElement("style");
  s.id = "qds-toast-css";
  s.textContent = qdsToastCss;
  document.head.appendChild(s);
}
const QPlusMark = /*#__PURE__*/React.createElement("svg", {
  className: "qds-toast__plusmark",
  viewBox: "0 0 75 40",
  fill: "none",
  role: "img",
  "aria-label": "Quizlet Plus",
  xmlns: "http://www.w3.org/2000/svg"
}, /*#__PURE__*/React.createElement("path", {
  fillRule: "evenodd",
  clipRule: "evenodd",
  d: "M59.9291 7.49927C59.2355 7.49927 58.6733 8.05899 58.6733 8.74943V16.2501H51.1396C50.446 16.2501 49.8838 16.8098 49.8838 17.5002L49.8838 22.5009C49.8838 23.1913 50.446 23.7511 51.1396 23.7511H58.6733V31.2524C58.6733 31.9429 59.2355 32.5026 59.9291 32.5026H64.9523C65.6459 32.5026 66.2081 31.9429 66.2081 31.2524V23.7511H73.7442C74.4377 23.7511 75 23.1913 75 22.5009V17.5002C75 16.8098 74.4377 16.2501 73.7442 16.2501H66.2081V8.74943C66.2081 8.05899 65.6459 7.49927 64.9523 7.49927H59.9291Z",
  fill: "currentColor"
}), /*#__PURE__*/React.createElement("path", {
  d: "M21.2948 0.0414716C18.2114 -0.157814 15.1429 0.364006 12.2922 1.54474C9.4414 2.72548 6.90536 4.54414 4.88279 6.8582C2.86022 9.17227 1.40607 11.9189 0.634289 14.8828C-0.137497 17.8467 -0.205944 20.9474 0.434303 23.9419C1.07455 26.9364 2.4061 29.7434 4.32461 32.1428C6.24312 34.5422 8.69648 36.469 11.4924 37.7721C14.2884 39.0751 17.3509 39.7191 20.4401 39.6535C23.5293 39.588 26.5612 38.8147 29.2983 37.3942C29.3859 37.3501 29.4837 37.3297 29.5819 37.3351C29.68 37.3404 29.775 37.3713 29.8572 37.4246C30.4375 37.8081 31.0434 38.1522 31.6708 38.4544C33.8434 39.4957 36.2298 40.0244 38.6431 39.9991C38.7914 39.9991 38.9335 39.9408 39.0383 39.837C39.1431 39.7331 39.202 39.5923 39.202 39.4455V32.7185C39.204 32.5866 39.1583 32.4583 39.0732 32.3568C38.9882 32.2553 38.8694 32.1872 38.7381 32.1648C38.0952 32.0648 37.4673 31.8862 36.8686 31.6333C36.7947 31.6007 36.7289 31.5526 36.6757 31.4923C36.6224 31.432 36.583 31.3609 36.5601 31.2841C36.5373 31.2072 36.5315 31.1264 36.5433 31.0471C36.5551 30.9679 36.5841 30.8921 36.6283 30.825C38.5797 27.9321 39.7279 24.5813 39.9573 21.1094C40.1867 17.6375 39.4892 14.167 37.9351 11.0469C36.3809 7.92677 34.0248 5.26701 31.1038 3.3351C28.1827 1.40319 24.7996 0.267228 21.2948 0.0414716ZM7.90071 19.8348C7.89794 17.4598 8.60646 15.1374 9.93658 13.1615C11.2667 11.1856 13.1586 9.6449 15.373 8.73452C17.5873 7.82413 20.0245 7.58494 22.3761 8.0472C24.7277 8.50946 26.8881 9.6524 28.5837 11.3314C30.2794 13.0104 31.4341 15.1499 31.9019 17.4793C32.3696 19.8086 32.1293 22.223 31.2113 24.417C30.2933 26.611 28.7389 28.4859 26.7449 29.8045C24.7509 31.123 22.4068 31.826 20.0093 31.8243C16.7981 31.8243 13.7182 30.5616 11.4463 28.3135C9.17428 26.0655 7.89603 23.0159 7.89232 19.8348H7.90071Z",
  fill: "currentColor"
}));
function Toast({
  variant = "default",
  title = "",
  image = null,
  actionLabel = "",
  onAction,
  dismissLabel = "",
  onDismiss,
  children,
  className = "",
  ...rest
}) {
  const isPlus = variant === "plus";
  const cls = ["qds-toast", isPlus ? "qds-toast--plus" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("div", _extends({
    className: cls,
    role: "status"
  }, rest), image, /*#__PURE__*/React.createElement("div", {
    className: "qds-toast__body"
  }, isPlus ? QPlusMark : null, title ? /*#__PURE__*/React.createElement("div", {
    className: "qds-toast__title"
  }, title) : null, /*#__PURE__*/React.createElement("div", {
    className: "qds-toast__text"
  }, children)), actionLabel || dismissLabel ? /*#__PURE__*/React.createElement("span", {
    className: "qds-toast__actions"
  }, actionLabel ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "qds-toast__action",
    onClick: onAction
  }, actionLabel) : null, dismissLabel ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "qds-toast__action",
    onClick: onDismiss
  }, dismissLabel) : null) : null);
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsCheckboxCss = `
.qds-checkbox { display: flex; align-items: center; position: relative; cursor: pointer; font-family: var(--font-family); width: fit-content; }
.qds-checkbox input { opacity: 0; position: absolute; cursor: inherit; }
.qds-checkbox__faux {
  display: block; flex-shrink: 0; position: relative; box-sizing: border-box;
  height: 18px; min-width: 18px; width: 18px;
  border: 2px solid var(--text-primary); border-radius: 2px;
  transition: var(--transition-base);
}
.qds-checkbox__faux::after {
  content: ""; position: absolute; box-sizing: content-box;
  border: 2px solid var(--gray-200); border-width: 0 0 2px 2px;
  height: 25%; width: 70%; left: 25%; top: 37.5%;
  margin-left: -3px; margin-top: -2px;
  transform: rotate(-45deg); opacity: 0;
  transition: var(--transition-base);
}
.qds-checkbox input:checked ~ .qds-checkbox__faux { background: var(--text-primary); }
.qds-checkbox input:checked ~ .qds-checkbox__faux::after { opacity: 1; }
.qds-checkbox input:focus-visible ~ .qds-checkbox__faux { outline: 2px solid var(--twilight-300); outline-offset: 2px; }
.qds-checkbox--disabled { cursor: default; }
.qds-checkbox--disabled .qds-checkbox__faux { border-color: var(--interactive-border-disabled); }
.qds-checkbox--disabled input:checked ~ .qds-checkbox__faux { background: var(--interactive-border-disabled); }
.qds-checkbox__label {
  display: block; margin-left: var(--spacing-small); user-select: none;
  font-size: var(--type-s4-size); line-height: var(--type-s4-line); font-weight: var(--font-weight-subheader);
  color: var(--text-primary);
}
.qds-checkbox--disabled .qds-checkbox__label { color: var(--interactive-fg-disabled); }
[data-theme="dark"] .qds-checkbox__faux::after { border-color: var(--gray-800); }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-checkbox-css")) {
  const s = document.createElement("style");
  s.id = "qds-checkbox-css";
  s.textContent = qdsCheckboxCss;
  document.head.appendChild(s);
}
function Checkbox({
  checked = false,
  onChange,
  label,
  disabled = false,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: ["qds-checkbox", disabled ? "qds-checkbox--disabled" : "", className].filter(Boolean).join(" ")
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked, e)
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "qds-checkbox__faux"
  }), label ? /*#__PURE__*/React.createElement("span", {
    className: "qds-checkbox__label"
  }, label) : null);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsInputCss = `
.qds-field { display: inline-flex; flex-direction: column; vertical-align: top; width: 100%; gap: var(--spacing-xx-small); cursor: text; font-family: var(--font-family); position: relative; }
.qds-input {
  display: flex; align-items: center; gap: var(--spacing-x-small);
  position: relative; cursor: text; box-sizing: border-box;
  height: 56px; padding: var(--spacing-x-small) var(--spacing-small);
  background: var(--input-bg); color: var(--text-primary);
  border: var(--stroke-regular) solid transparent; border-radius: var(--radius-medium);
  transition: border-color 100ms var(--ease-persist), background 100ms var(--ease-persist);
}
.qds-input--compact { height: 40px; }
.qds-input--pill { border-radius: var(--radius-full); }
.qds-input--error { border-color: var(--text-error); }
.qds-input:focus-within { border-color: var(--input-border-focus); background: var(--surface-base); }
.qds-input--error:focus-within { border-color: var(--text-error); }

.qds-input__label {
  position: absolute; left: 18px; z-index: 1; pointer-events: none;
  white-space: nowrap; overflow: hidden; text-overflow: ellipsis; max-width: calc(100% - 28px);
  color: var(--text-secondary);
  font-size: var(--type-s3-size); line-height: var(--type-s3-line); font-weight: var(--font-weight-subheader);
  top: var(--spacing-small);
  transition: all 100ms var(--ease-persist);
}
.qds-input__label--float { font-size: var(--type-s5-size); line-height: var(--type-s5-line); top: var(--spacing-xx-small); }
.qds-input__label--adorned { margin-left: 28px; }
.qds-input--disabled, .qds-input--disabled .qds-input__label { color: var(--input-text-disabled); }

.qds-input__control {
  flex: 1; min-width: 0; width: 100%; border: none; outline: none; background: none;
  color: currentColor; font-family: var(--font-family);
  font-size: var(--type-s3-size); font-weight: var(--font-weight-subheader); line-height: var(--type-s3-line);
}
.qds-input--has-label:not(.qds-input--compact) .qds-input__control { margin-top: var(--spacing-small); }
.qds-input__control::placeholder { color: var(--input-placeholder); }
.qds-input--has-label .qds-input__control::placeholder { opacity: 0; transition: opacity 100ms var(--ease-persist); }
.qds-input--has-label .qds-input__control:focus::placeholder { opacity: 1; }
.qds-input__adorn { display: inline-flex; align-items: center; color: var(--text-secondary); font-size: 20px; flex: none; }

.qds-field__help { padding: 0 var(--spacing-small); font-size: var(--type-b3-size); line-height: var(--type-b3-line); color: var(--text-secondary); }
.qds-field--compact .qds-field__help { font-size: var(--type-b4-size); line-height: var(--type-b4-line); }
.qds-field__help--error { color: var(--text-error); }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-input-css")) {
  const s = document.createElement("style");
  s.id = "qds-input-css";
  s.textContent = qdsInputCss;
  document.head.appendChild(s);
}
function Input({
  label,
  placeholder,
  value,
  defaultValue,
  onChange,
  type = "text",
  variant = "default",
  shape = "default",
  icon = null,
  endAdornment = null,
  error = "",
  help = "",
  disabled = false,
  className = "",
  ...rest
}) {
  const [focused, setFocused] = React.useState(false);
  const [innerValue, setInnerValue] = React.useState(defaultValue || "");
  const currentValue = value !== undefined ? value : innerValue;
  const compact = variant === "compact";
  const hasLabel = !!label && !compact;
  const floated = focused || !!currentValue;
  const boxCls = ["qds-input", compact ? "qds-input--compact" : "", shape === "pill" ? "qds-input--pill" : "", hasLabel ? "qds-input--has-label" : "", error ? "qds-input--error" : "", disabled ? "qds-input--disabled" : ""].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("label", {
    className: ["qds-field", compact ? "qds-field--compact" : "", className].filter(Boolean).join(" ")
  }, /*#__PURE__*/React.createElement("span", {
    className: boxCls
  }, icon ? /*#__PURE__*/React.createElement("span", {
    className: "qds-input__adorn"
  }, icon) : null, hasLabel ? /*#__PURE__*/React.createElement("span", {
    className: ["qds-input__label", floated ? "qds-input__label--float" : "", icon ? "qds-input__label--adorned" : ""].filter(Boolean).join(" ")
  }, label) : null, /*#__PURE__*/React.createElement("input", _extends({
    className: "qds-input__control",
    type: type,
    placeholder: placeholder,
    value: currentValue,
    onChange: e => {
      if (value === undefined) setInnerValue(e.target.value);
      onChange && onChange(e);
    },
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    disabled: disabled,
    "aria-label": compact ? label : undefined
  }, rest)), endAdornment ? /*#__PURE__*/React.createElement("span", {
    className: "qds-input__adorn"
  }, endAdornment) : null), error ? /*#__PURE__*/React.createElement("span", {
    className: "qds-field__help qds-field__help--error"
  }, error) : help ? /*#__PURE__*/React.createElement("span", {
    className: "qds-field__help"
  }, help) : null);
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsRadioCss = `
.qds-radio { display: flex; align-items: center; min-height: var(--spacing-medium); position: relative; cursor: pointer; font-family: var(--font-family); width: fit-content; }
.qds-radio input { opacity: 0; position: absolute; cursor: inherit; }
.qds-radio__faux {
  --circle-size: 16px; --dot-inset: 4px;
  display: block; position: relative; box-sizing: border-box;
  height: var(--circle-size); min-width: var(--circle-size); width: var(--circle-size);
  border: 2px solid var(--text-primary); border-radius: 50%;
  transition: var(--transition-base);
}
.qds-radio__faux::after {
  content: ""; position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
  width: calc(var(--circle-size) - 2 * var(--dot-inset)); height: calc(var(--circle-size) - 2 * var(--dot-inset));
  border-radius: 50%; background: var(--text-primary); opacity: 0;
  transition: var(--transition-base);
}
.qds-radio input:checked ~ .qds-radio__faux::after { opacity: 1; }
.qds-radio input:focus-visible ~ .qds-radio__faux { outline: 2px solid var(--twilight-300); outline-offset: 2px; }
.qds-radio__label {
  display: block; margin-left: var(--spacing-x-small); user-select: none;
  font-size: var(--type-s3-size); line-height: var(--type-s3-line); font-weight: var(--font-weight-subheader);
  color: var(--text-primary);
}
.qds-radio--medium .qds-radio__faux { --circle-size: 20px; --dot-inset: 5px; }
.qds-radio--medium .qds-radio__label {
  margin-left: var(--spacing-small);
  font-size: var(--type-b2-size); line-height: var(--type-b2-line); font-weight: var(--font-weight-body);
}
.qds-radio--disabled { cursor: default; }
.qds-radio--disabled .qds-radio__faux { border-color: var(--interactive-border-disabled); }
.qds-radio--disabled .qds-radio__faux::after { background: var(--interactive-border-disabled); }
.qds-radio--disabled .qds-radio__label { color: var(--interactive-fg-disabled); }
.qds-radio--invalid .qds-radio__faux { border-color: var(--text-error); }
.qds-radio--invalid .qds-radio__faux::after { background: var(--text-error); }
.qds-radio--invalid .qds-radio__label { color: var(--text-error); }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-radio-css")) {
  const s = document.createElement("style");
  s.id = "qds-radio-css";
  s.textContent = qdsRadioCss;
  document.head.appendChild(s);
}
function Radio({
  checked = false,
  onChange,
  label,
  name,
  value,
  variant = "small",
  disabled = false,
  invalid = false,
  className = "",
  ...rest
}) {
  const cls = ["qds-radio", variant === "medium" ? "qds-radio--medium" : "", disabled ? "qds-radio--disabled" : "", invalid ? "qds-radio--invalid" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("label", {
    className: cls,
    "aria-disabled": disabled || undefined
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "radio",
    name: name,
    value: value,
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(value, e)
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "qds-radio__faux"
  }), label ? /*#__PURE__*/React.createElement("span", {
    className: "qds-radio__label"
  }, label) : null);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsSwitchCss = `
.qds-switch { display: inline-flex; align-items: center; gap: var(--spacing-x-small); cursor: pointer; font-family: var(--font-family); }
.qds-switch__hit { display: flex; align-items: center; justify-content: center; height: 24px; width: 40px; flex: none; }
.qds-switch__track {
  display: block; position: relative; cursor: pointer;
  width: 34px; height: 14px; border-radius: var(--spacing-x-small);
  background: var(--gray-500);
  transition: background 120ms var(--ease-persist);
}
.qds-switch__track::after {
  content: ""; position: absolute; left: 0; top: -3px;
  width: 20px; height: 20px; border-radius: 50%;
  background: var(--gray-100);
  box-shadow: 0 1px 1px rgb(0 0 0 / 0.14), 0 2px 1px rgb(0 0 0 / 0.12), 0 1px 3px rgb(0 0 0 / 0.2);
  transform: translateX(0);
  transition: all 120ms var(--ease-persist);
}
.qds-switch--on .qds-switch__track { background: var(--twilight-200); }
.qds-switch--on .qds-switch__track::after { background: var(--twilight-500); transform: translateX(14px); }
.qds-switch--disabled { cursor: default; }
.qds-switch--disabled .qds-switch__track { background: var(--gray-400); cursor: default; }
.qds-switch input { position: absolute; opacity: 0; width: 0; height: 0; }
.qds-switch input:focus-visible ~ .qds-switch__hit { outline: 2px solid var(--twilight-300); border-radius: var(--radius-full); }
.qds-switch__label { font-size: var(--type-s4-size); line-height: var(--type-s4-line); font-weight: var(--font-weight-subheader); color: var(--text-primary); }
.qds-switch--disabled .qds-switch__label { color: var(--interactive-fg-disabled); }
@media (prefers-reduced-motion: reduce) {
  .qds-switch__track, .qds-switch__track::after { transition: none; }
}
`;
if (typeof document !== "undefined" && !document.getElementById("qds-switch-css")) {
  const s = document.createElement("style");
  s.id = "qds-switch-css";
  s.textContent = qdsSwitchCss;
  document.head.appendChild(s);
}
function Switch({
  checked = false,
  onChange,
  label,
  disabled = false,
  className = "",
  ...rest
}) {
  const cls = ["qds-switch", checked ? "qds-switch--on" : "", disabled ? "qds-switch--disabled" : "", className].filter(Boolean).join(" ");
  return /*#__PURE__*/React.createElement("label", {
    className: cls
  }, /*#__PURE__*/React.createElement("input", _extends({
    type: "checkbox",
    role: "switch",
    checked: checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked, e)
  }, rest)), /*#__PURE__*/React.createElement("span", {
    className: "qds-switch__hit"
  }, /*#__PURE__*/React.createElement("span", {
    className: "qds-switch__track"
  })), label ? /*#__PURE__*/React.createElement("span", {
    className: "qds-switch__label"
  }, label) : null);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/PageIndicator.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsPageIndicatorCss = `
.qds-pageindicator { display: inline-flex; align-items: center; gap: var(--spacing-xx-small); padding: 0; }
.qds-pageindicator__dot {
  width: var(--spacing-x-small); height: var(--spacing-x-small);
  box-sizing: border-box; padding: 0; border: none; border-radius: var(--radius-full);
  background: var(--page-indicator-inactive); cursor: pointer;
  transition: background 120ms var(--ease-persist), transform 120ms var(--ease-persist);
}
.qds-pageindicator__dot:hover { transform: scale(1.15); }
.qds-pageindicator__dot--active { background: var(--page-indicator-active); cursor: default; }
.qds-pageindicator__dot--active:hover { transform: none; }
.qds-pageindicator__dot--static { cursor: default; }
.qds-pageindicator__dot--static:hover { transform: none; }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-pageindicator-css")) {
  const s = document.createElement("style");
  s.id = "qds-pageindicator-css";
  s.textContent = qdsPageIndicatorCss;
  document.head.appendChild(s);
}
function PageIndicator({
  count = 0,
  active = 0,
  onSelect,
  className = "",
  ...rest
}) {
  const n = Math.max(0, count);
  const dots = [];
  for (let i = 0; i < n; i++) {
    const isActive = i === active;
    const cls = ["qds-pageindicator__dot", isActive ? "qds-pageindicator__dot--active" : "", onSelect ? "" : "qds-pageindicator__dot--static"].filter(Boolean).join(" ");
    dots.push(/*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: cls,
      "aria-label": `Go to page ${i + 1}`,
      "aria-current": isActive ? "true" : undefined,
      disabled: !onSelect,
      onClick: onSelect ? () => onSelect(i) : undefined
    }));
  }
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["qds-pageindicator", className].filter(Boolean).join(" "),
    role: "tablist"
  }, rest), dots);
}
Object.assign(__ds_scope, { PageIndicator });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/PageIndicator.jsx", error: String((e && e.message) || e) }); }

// components/navigation/StudyHeader.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsStudyHeaderCss = `
.qds-studyheader {
  display: flex; align-items: center; justify-content: space-between;
  gap: var(--spacing-medium); padding: var(--spacing-small) var(--spacing-large);
  background: var(--surface-base); box-sizing: border-box; font-family: var(--font-family);
}
.qds-studyheader__lead { display: flex; align-items: center; gap: var(--spacing-x-small); min-width: 0; }
.qds-studyheader__name {
  font-size: var(--type-s3-size); line-height: var(--type-s3-line);
  font-weight: var(--font-weight-subheader); color: var(--text-primary);
}
.qds-studyheader__right { display: flex; align-items: center; gap: var(--spacing-x-small); flex: none; }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-studyheader-css")) {
  const s = document.createElement("style");
  s.id = "qds-studyheader-css";
  s.textContent = qdsStudyHeaderCss;
  document.head.appendChild(s);
}
const Sym = ({
  n
}) => /*#__PURE__*/React.createElement("span", {
  className: "material-symbols-rounded"
}, n);
function StudyHeader({
  mode = "learn",
  title,
  onSwitchMode,
  upgradeLabel = "Free 7-day trial",
  showUpgrade = true,
  onSettings,
  onClose,
  className = "",
  ...rest
}) {
  const label = title || (mode ? mode.charAt(0).toUpperCase() + mode.slice(1) : "");
  return /*#__PURE__*/React.createElement("header", _extends({
    className: ["qds-studyheader", className].filter(Boolean).join(" ")
  }, rest), /*#__PURE__*/React.createElement("div", {
    className: "qds-studyheader__lead"
  }, mode ? /*#__PURE__*/React.createElement(__ds_scope.BrandIcon, {
    name: mode,
    size: 28
  }) : null, /*#__PURE__*/React.createElement("span", {
    className: "qds-studyheader__name"
  }, label), onSwitchMode ? /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    variant: "ghost",
    size: "small",
    label: "Switch mode",
    onClick: onSwitchMode
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "expand_more"
  })) : null), /*#__PURE__*/React.createElement("div", {
    className: "qds-studyheader__right"
  }, showUpgrade ? /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "upgrade",
    size: "medium"
  }, upgradeLabel) : null, onSettings ? /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    variant: "ghost",
    size: "medium",
    label: "Settings",
    onClick: onSettings
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "settings"
  })) : null, onClose ? /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    variant: "ghost",
    size: "medium",
    label: "Close",
    onClick: onClose
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "close"
  })) : null));
}
Object.assign(__ds_scope, { StudyHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/StudyHeader.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsTabsCss = `
.qds-tabs {
  display: flex; flex-shrink: 0; position: relative;
  margin: 0 calc(-1 * var(--spacing-small));
  overflow-x: auto; scrollbar-width: none;
  font-family: var(--font-family);
  box-shadow: inset 0 -1px 0 0 var(--border-primary);
}
.qds-tabs::-webkit-scrollbar { display: none; }
.qds-tab {
  display: flex; align-items: center; position: relative; white-space: nowrap;
  margin: 0 var(--spacing-small); min-height: 40px;
  appearance: none; background: none; border: none; padding: 0; cursor: pointer;
  font-family: var(--font-family); font-size: var(--type-s4-size); line-height: var(--type-s4-line);
  font-weight: var(--font-weight-subheader); letter-spacing: 0;
  color: var(--interactive-text-fg-secondary);
}
.qds-tab::after {
  content: " "; position: absolute; left: 0; right: 0; bottom: 0;
  height: var(--stroke-regular); border-radius: var(--radius-small); background: transparent;
}
.qds-tab:hover, .qds-tab:focus-visible {
  color: var(--twilight-600); outline: none;
}
.qds-tab:hover::after, .qds-tab:focus-visible::after { background: var(--twilight-600); }
.qds-tab--active { color: var(--text-primary); }
.qds-tab--active::after { background: var(--twilight-500); }
[data-theme="dark"] .qds-tab:hover { color: var(--twilight-400); }
[data-theme="dark"] .qds-tab:hover::after { background: var(--twilight-400); }
[data-theme="dark"] .qds-tab--active { color: var(--gray-200); }
[data-theme="dark"] .qds-tab--active::after { background: var(--twilight-300); }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-tabs-css")) {
  const s = document.createElement("style");
  s.id = "qds-tabs-css";
  s.textContent = qdsTabsCss;
  document.head.appendChild(s);
}
function Tabs({
  items = [],
  activeIndex = 0,
  onChange,
  className = "",
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    className: ["qds-tabs", className].filter(Boolean).join(" "),
    role: "tablist"
  }, rest), items.map((item, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    type: "button",
    role: "tab",
    "aria-selected": i === activeIndex,
    className: "qds-tab" + (i === activeIndex ? " qds-tab--active" : ""),
    onClick: () => onChange && onChange(i)
  }, item)));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/navigation/TopNav.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const qdsTopNavCss = `
.qds-topnav {
  display: flex; align-items: center; gap: var(--spacing-medium);
  height: var(--size-xx-large); padding: 0 var(--spacing-medium);
  background: var(--surface-base);
  position: sticky; top: 0; z-index: 10; box-sizing: border-box;
  font-family: var(--font-family);
}
.qds-topnav__logo { flex: none; display: inline-flex; align-items: center; cursor: pointer; border: none; background: none; padding: 0; }
.qds-topnav__logo img { height: var(--size-large); display: block; }
.qds-topnav__logo--dark { display: none; }
[data-theme="dark"] .qds-topnav__logo--light { display: none; }
[data-theme="dark"] .qds-topnav__logo--dark { display: inline-flex; }
.qds-topnav__search { flex: 0 1 480px; margin-inline: auto; min-width: 0; }
.qds-topnav__right { flex: none; display: flex; align-items: center; gap: var(--spacing-x-small); }
.qds-topnav--mobile { display: flex; flex-direction: column; height: auto; gap: var(--spacing-small); padding-top: var(--spacing-small); padding-bottom: var(--spacing-small); }
.qds-topnav__row { display: flex; align-items: center; justify-content: space-between; width: 100%; }
.qds-topnav__lead { display: flex; align-items: center; gap: var(--spacing-x-small); }
.qds-topnav--mobile .qds-topnav__search { max-width: none; width: 100%; }
`;
if (typeof document !== "undefined" && !document.getElementById("qds-topnav-css")) {
  const s = document.createElement("style");
  s.id = "qds-topnav-css";
  s.textContent = qdsTopNavCss;
  document.head.appendChild(s);
}

// Resolve the DS base URL from the loaded bundle so the logo works from any page.
const QDS_NAV_BASE = (() => {
  try {
    const el = [...document.querySelectorAll("script[src]")].find(s => /_ds_bundle\.js/.test(s.src));
    if (el) return el.src.replace(/_ds_bundle\.js.*$/, "");
  } catch (e) {}
  return "";
})();
const Sym = ({
  n
}) => /*#__PURE__*/React.createElement("span", {
  className: "material-symbols-rounded"
}, n);
function TopNav({
  onHome,
  onSearch,
  onCreate,
  mobile = false,
  plus = false,
  searchPlaceholder = "Find flashcards, study guides, practice tests",
  showUpgrade = true,
  upgradeLabel = "Free 7-day trial",
  user = "quizlette4521",
  userSrc = "",
  className = "",
  ...rest
}) {
  const isPlus = plus;
  const logoLight = `${QDS_NAV_BASE}assets/logos/${isPlus ? "qplus" : "q"}-twilight500.svg`;
  const logoDark = `${QDS_NAV_BASE}assets/logos/${isPlus ? "qplus" : "q"}-white.svg`;
  if (mobile) {
    return /*#__PURE__*/React.createElement("header", _extends({
      className: ["qds-topnav", "qds-topnav--mobile", className].filter(Boolean).join(" ")
    }, rest), /*#__PURE__*/React.createElement("div", {
      className: "qds-topnav__row"
    }, /*#__PURE__*/React.createElement("div", {
      className: "qds-topnav__lead"
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "qds-topnav__logo qds-topnav__logo--light",
      onClick: onHome,
      "aria-label": "Quizlet home"
    }, /*#__PURE__*/React.createElement("img", {
      src: logoLight,
      alt: "Quizlet"
    })), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "qds-topnav__logo qds-topnav__logo--dark",
      onClick: onHome,
      "aria-label": "Quizlet home",
      tabIndex: -1,
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement("img", {
      src: logoDark,
      alt: ""
    }))), /*#__PURE__*/React.createElement("div", {
      className: "qds-topnav__right"
    }, showUpgrade ? /*#__PURE__*/React.createElement(__ds_scope.Button, {
      variant: "upgrade",
      size: "medium"
    }, upgradeLabel) : null, /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
      variant: "primary",
      size: "medium",
      label: "Create",
      onClick: onCreate
    }, /*#__PURE__*/React.createElement(Sym, {
      n: "add"
    })), /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
      name: user,
      src: userSrc,
      size: "40"
    }))), /*#__PURE__*/React.createElement("div", {
      className: "qds-topnav__search"
    }, /*#__PURE__*/React.createElement(__ds_scope.Input, {
      variant: "compact",
      icon: /*#__PURE__*/React.createElement(Sym, {
        n: "search"
      }),
      placeholder: searchPlaceholder,
      onChange: onSearch
    })));
  }
  return /*#__PURE__*/React.createElement("header", _extends({
    className: ["qds-topnav", className].filter(Boolean).join(" ")
  }, rest), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "qds-topnav__logo qds-topnav__logo--light",
    onClick: onHome,
    "aria-label": "Quizlet home"
  }, /*#__PURE__*/React.createElement("img", {
    src: logoLight,
    alt: "Quizlet"
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "qds-topnav__logo qds-topnav__logo--dark",
    onClick: onHome,
    "aria-label": "Quizlet home",
    tabIndex: -1,
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("img", {
    src: logoDark,
    alt: ""
  })), /*#__PURE__*/React.createElement("div", {
    className: "qds-topnav__search"
  }, /*#__PURE__*/React.createElement(__ds_scope.Input, {
    variant: "compact",
    icon: /*#__PURE__*/React.createElement(Sym, {
      n: "search"
    }),
    placeholder: searchPlaceholder,
    onChange: onSearch
  })), /*#__PURE__*/React.createElement("div", {
    className: "qds-topnav__right"
  }, /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    variant: "primary",
    size: "medium",
    label: "Create",
    onClick: onCreate
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "add"
  })), showUpgrade ? /*#__PURE__*/React.createElement(__ds_scope.Button, {
    variant: "upgrade",
    size: "medium"
  }, upgradeLabel) : null, /*#__PURE__*/React.createElement(__ds_scope.Avatar, {
    name: user,
    src: userSrc,
    size: "40"
  })));
}
Object.assign(__ds_scope, { TopNav });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/TopNav.jsx", error: String((e && e.message) || e) }); }

// ui_kits/quizlet_web/HomeScreen.js
try { (() => {
// Quizlet web — home / dashboard screen
const {
  ProgressCard,
  ContentListItem,
  ContentCard,
  ActionCard,
  PageIndicator,
  IconButton
} = window.QuizletAssemblyDesignSystem_9b0bbe;
const JUMP_BACK = [{
  id: "wct",
  title: "World Cup Teams",
  value: 60,
  variant: "known"
}, {
  id: "bb41",
  title: "Biological Bases Unit 4.1",
  value: 45,
  variant: "known"
}];
const homeScreenStyles = {
  page: {
    maxWidth: 800,
    margin: "0 auto",
    padding: "32px 24px 64px"
  },
  h: {
    fontSize: "var(--type-s2-size)",
    lineHeight: "var(--type-s2-line)",
    fontWeight: "var(--font-weight-subheader)",
    color: "var(--text-primary)",
    margin: "0 0 16px"
  },
  kicker: {
    fontSize: "var(--type-s4-size)",
    lineHeight: "var(--type-s4-line)",
    fontWeight: "var(--font-weight-subheader)",
    color: "var(--text-secondary)",
    margin: "0 0 12px"
  },
  section: {
    marginBottom: 40
  },
  carouselViewport: {
    display: "flex",
    gap: 16,
    overflowX: "auto",
    scrollSnapType: "x mandatory",
    scrollbarWidth: "none",
    padding: "4px 0"
  },
  carouselSlide: {
    flex: "0 0 calc(100% - 200px)",
    scrollSnapAlign: "start",
    minWidth: 0
  },
  carouselDots: {
    display: "flex",
    justifyContent: "center",
    marginTop: 16
  },
  carouselOuter: {
    position: "relative"
  },
  carouselFade: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    width: 180,
    pointerEvents: "none",
    background: "linear-gradient(to right, transparent, var(--surface-base) 72%)"
  },
  carouselNext: {
    position: "absolute",
    top: "50%",
    right: "var(--spacing-small)",
    transform: "translateY(-50%)",
    zIndex: 2
  },
  recentsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "8px 32px"
  },
  popularGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
    gap: 16
  }
};
const RECENTS = [{
  id: "wct",
  type: "flashcardSet",
  title: "World Cup Teams",
  cardCount: 64,
  author: "ELTBuzzz"
}, {
  id: "neuron",
  type: "studyGuide",
  title: "Neuron (AP)",
  author: "mrjeffthomas"
}, {
  id: "bb41",
  type: "practiceTest",
  title: "Biological Bases Unit 4.1",
  author: "nfenton"
}, {
  id: "bbb",
  type: "flashcardSet",
  title: "Biological Bases of Behavior",
  cardCount: 104,
  author: "nfenton"
}];
const POPULAR = [{
  id: "flags",
  type: "flashcardSet",
  title: "Country Flags of the World",
  cardCount: 197,
  author: "MsBonfig",
  studiers: 205
}, {
  id: "pelvis",
  type: "studyGuide",
  title: "Unit 3: Pelvis, Upper & Lower Leg Bones, Foot",
  author: "cwood125"
}, {
  id: "habitats",
  type: "practiceTest",
  title: "Animal Habitats",
  author: "ELTBuzzz"
}];
function JumpBackIn({
  onOpen
}) {
  const [page, setPage] = React.useState(0);
  const ref = React.useRef(null);
  const goTo = i => {
    const vp = ref.current;
    if (!vp) return;
    const slide = vp.children[i];
    if (slide) vp.scrollTo({
      left: slide.offsetLeft - vp.offsetLeft,
      behavior: "smooth"
    });
  };
  const onScroll = () => {
    const vp = ref.current;
    if (!vp) return;
    const i = Math.round(vp.scrollLeft / (vp.scrollWidth / JUMP_BACK.length));
    setPage(Math.min(JUMP_BACK.length - 1, Math.max(0, i)));
  };
  const atEnd = page >= JUMP_BACK.length - 1;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: homeScreenStyles.carouselOuter
  }, /*#__PURE__*/React.createElement("div", {
    ref: ref,
    style: homeScreenStyles.carouselViewport,
    onScroll: onScroll
  }, JUMP_BACK.map(s => /*#__PURE__*/React.createElement("div", {
    key: s.id,
    style: homeScreenStyles.carouselSlide
  }, /*#__PURE__*/React.createElement(ProgressCard, {
    title: s.title,
    value: s.value,
    variant: s.variant,
    onAction: onOpen
  })))), !atEnd ? /*#__PURE__*/React.createElement("div", {
    style: homeScreenStyles.carouselFade
  }) : null, !atEnd ? /*#__PURE__*/React.createElement("div", {
    style: homeScreenStyles.carouselNext
  }, /*#__PURE__*/React.createElement(IconButton, {
    variant: "outline",
    size: "medium",
    label: "Next",
    onClick: () => goTo(page + 1)
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded"
  }, "chevron_right"))) : null), /*#__PURE__*/React.createElement("div", {
    style: homeScreenStyles.carouselDots
  }, /*#__PURE__*/React.createElement(PageIndicator, {
    count: JUMP_BACK.length,
    active: page,
    onSelect: goTo
  })));
}
function HomeScreen({
  sets,
  onOpenSet,
  onStartLearn
}) {
  const first = sets && sets[0] || null;
  return /*#__PURE__*/React.createElement("main", {
    style: homeScreenStyles.page
  }, /*#__PURE__*/React.createElement("section", {
    style: homeScreenStyles.section
  }, /*#__PURE__*/React.createElement("h2", {
    style: homeScreenStyles.h
  }, "Jump back in"), /*#__PURE__*/React.createElement(JumpBackIn, {
    onOpen: first ? () => onStartLearn(first) : undefined
  })), /*#__PURE__*/React.createElement("section", {
    style: homeScreenStyles.section
  }, /*#__PURE__*/React.createElement("h2", {
    style: homeScreenStyles.h
  }, "Recents"), /*#__PURE__*/React.createElement("div", {
    style: homeScreenStyles.recentsGrid
  }, RECENTS.map((r, i) => /*#__PURE__*/React.createElement(ContentListItem, {
    key: r.id,
    type: r.type,
    title: r.title,
    cardCount: r.cardCount,
    author: r.author,
    onClick: () => onOpenSet(sets[i % sets.length])
  })))), /*#__PURE__*/React.createElement("section", {
    style: homeScreenStyles.section
  }, /*#__PURE__*/React.createElement("p", {
    style: homeScreenStyles.kicker
  }, "Personalize your content"), /*#__PURE__*/React.createElement(ActionCard, {
    title: "Find the latest content based on your exams",
    actions: [{
      label: "Update standardized exams",
      variant: "secondary"
    }]
  })), /*#__PURE__*/React.createElement("section", {
    style: homeScreenStyles.section
  }, /*#__PURE__*/React.createElement("h2", {
    style: homeScreenStyles.h
  }, "Popular with other learners"), /*#__PURE__*/React.createElement("div", {
    style: homeScreenStyles.popularGrid
  }, POPULAR.map((p, i) => /*#__PURE__*/React.createElement(ContentCard, {
    key: p.id,
    type: p.type,
    title: p.title,
    cardCount: p.cardCount,
    author: p.author,
    studiers: p.studiers,
    onClick: () => onOpenSet(sets[i % sets.length])
  })))));
}
Object.assign(window, {
  HomeScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/quizlet_web/HomeScreen.js", error: String((e && e.message) || e) }); }

// ui_kits/quizlet_web/LearnScreen.js
try { (() => {
// Quizlet web — Learn mode (question prompt + multiple-choice answers)
const {
  BrandIcon,
  Button,
  IconButton,
  ProgressBar,
  StudyHeader,
  Card
} = window.QuizletAssemblyDesignSystem_9b0bbe;
const LSym = ({
  n
}) => /*#__PURE__*/React.createElement("span", {
  className: "material-symbols-rounded"
}, n);
if (typeof document !== "undefined" && !document.getElementById("qds-learn-opt-css")) {
  const s = document.createElement("style");
  s.id = "qds-learn-opt-css";
  s.textContent = `
.qds-learn-opt { border: var(--stroke-regular) solid var(--gray-400); }
[data-theme="dark"] .qds-learn-opt { border-color: var(--gray-700); }
`;
  document.head.appendChild(s);
}
const learnStyles = {
  page: {
    minHeight: "100vh",
    background: "var(--surface-base)",
    boxSizing: "border-box",
    paddingBottom: "var(--spacing-xx-large)"
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "var(--spacing-medium)",
    padding: "var(--spacing-small) var(--spacing-large)"
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "var(--spacing-x-small)"
  },
  brandName: {
    fontSize: "var(--type-s2-size)",
    lineHeight: "var(--type-s2-line)",
    fontWeight: "var(--font-weight-header)",
    color: "var(--text-primary)"
  },
  headerRight: {
    display: "flex",
    alignItems: "center",
    gap: "var(--spacing-x-small)"
  },
  progressRow: {
    maxWidth: 900,
    margin: "var(--spacing-small) auto var(--spacing-large)",
    padding: "0 var(--spacing-large)"
  },
  card: {
    maxWidth: 900,
    margin: "0 auto",
    boxSizing: "border-box",
    background: "var(--surface-raised)",
    border: "var(--stroke-regular) solid var(--border-primary)",
    borderRadius: "var(--radius-x-large)",
    padding: "var(--spacing-large)",
    display: "flex",
    flexDirection: "column",
    gap: "var(--spacing-large)"
  },
  promptLabelRow: {
    display: "flex",
    alignItems: "center",
    gap: "var(--spacing-x-small)",
    fontSize: "var(--type-s4-size)",
    fontWeight: "var(--font-weight-subheader)",
    color: "var(--text-secondary)"
  },
  prompt: {
    fontSize: "var(--type-b2-size)",
    lineHeight: "var(--type-b2-line)",
    color: "var(--text-primary)",
    margin: 0,
    minHeight: 96
  },
  answersLabel: {
    fontSize: "var(--type-s4-size)",
    fontWeight: "var(--font-weight-subheader)",
    color: "var(--text-secondary)",
    marginBottom: "calc(-1 * var(--spacing-x-small))"
  },
  answersGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
    gap: "var(--spacing-small)"
  },
  footer: {
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: "var(--spacing-small)",
    minHeight: 40
  },
  bottomBar: {
    position: "fixed",
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 40,
    background: "var(--surface-raised)",
    borderTop: "var(--stroke-regular) solid var(--border-error)",
    boxShadow: "var(--shadow-large)"
  },
  bottomBarInner: {
    maxWidth: 900,
    margin: "0 auto",
    boxSizing: "border-box",
    padding: "var(--spacing-medium) var(--spacing-large)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "var(--spacing-medium)"
  },
  bottomBarMsg: {
    display: "inline-flex",
    alignItems: "center",
    gap: "var(--spacing-x-small)",
    fontSize: "var(--type-s3-size)",
    fontWeight: "var(--font-weight-subheader)",
    color: "var(--text-error)"
  },
  summaryWrap: {
    maxWidth: 1100,
    margin: "0 auto",
    padding: "0 var(--spacing-large) calc(var(--spacing-xx-large) + var(--size-xx-large))",
    boxSizing: "border-box"
  },
  summaryTitle: {
    fontSize: "var(--type-h2-size)",
    lineHeight: "var(--type-h2-line)",
    fontWeight: "var(--font-weight-header)",
    color: "var(--text-primary)",
    margin: "var(--spacing-medium) 0 var(--spacing-large)"
  },
  summaryProgressLabel: {
    fontSize: "var(--type-s4-size)",
    fontWeight: "var(--font-weight-subheader)",
    color: "var(--text-primary)",
    marginBottom: "var(--spacing-x-small)"
  },
  summaryPct: {
    color: "var(--text-success)"
  },
  summaryBarRow: {
    display: "flex",
    alignItems: "center",
    gap: "var(--spacing-small)"
  },
  summaryChip: {
    width: 44,
    height: 44,
    borderRadius: "var(--radius-full)",
    flex: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "var(--type-s4-size)",
    fontWeight: "var(--font-weight-header)"
  },
  summaryChipStart: {
    background: "var(--progress-known)",
    color: "var(--gray-100)"
  },
  summaryChipEnd: {
    background: "var(--interactive-bg-tertiary)",
    color: "var(--text-secondary)"
  },
  summaryLegend: {
    display: "flex",
    justifyContent: "space-between",
    marginTop: "var(--spacing-x-small)",
    fontSize: "var(--type-s4-size)",
    fontWeight: "var(--font-weight-subheader)"
  },
  summaryLegendCorrect: {
    color: "var(--text-success)"
  },
  summaryLegendTotal: {
    color: "var(--text-secondary)"
  },
  roundH: {
    fontSize: "var(--type-s2-size)",
    lineHeight: "var(--type-s2-line)",
    fontWeight: "var(--font-weight-subheader)",
    color: "var(--text-secondary)",
    margin: "var(--spacing-xx-large) 0 var(--spacing-medium)"
  },
  roundList: {
    display: "flex",
    flexDirection: "column",
    gap: "var(--spacing-x-small)"
  },
  roundRow: {
    display: "grid",
    gridTemplateColumns: "minmax(160px, 1fr) 2fr auto",
    gap: "var(--spacing-large)",
    alignItems: "start",
    padding: "var(--spacing-medium) var(--spacing-large)"
  },
  roundWord: {
    fontSize: "var(--type-b3-size)",
    lineHeight: "var(--type-b3-line)",
    color: "var(--text-primary)"
  },
  roundDefCell: {
    borderLeft: "var(--stroke-thin) solid var(--border-primary)",
    paddingLeft: "var(--spacing-large)"
  },
  roundDef: {
    fontSize: "var(--type-b3-size)",
    lineHeight: "var(--type-b3-line)",
    color: "var(--text-primary)"
  },
  roundActions: {
    display: "flex",
    alignItems: "center",
    gap: "var(--spacing-xx-small)",
    flex: "none"
  },
  summaryFooter: {
    position: "fixed",
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 40,
    background: "var(--surface-raised)",
    borderTop: "var(--stroke-thin) solid var(--border-primary)",
    boxShadow: "var(--shadow-large)"
  },
  summaryFooterInner: {
    maxWidth: 1100,
    margin: "0 auto",
    boxSizing: "border-box",
    padding: "var(--spacing-medium) var(--spacing-large)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "var(--spacing-medium)"
  },
  summaryHint: {
    fontSize: "var(--type-s4-size)",
    fontWeight: "var(--font-weight-subheader)",
    color: "var(--text-secondary)"
  },
  dontKnow: {
    display: "inline-flex",
    alignItems: "center",
    gap: "var(--spacing-x-small)",
    background: "none",
    border: "none",
    cursor: "pointer",
    fontFamily: "var(--font-family)",
    fontSize: "var(--type-s4-size)",
    fontWeight: "var(--font-weight-subheader)",
    color: "var(--interactive-text-fg)"
  }
};
function AnswerOption({
  index,
  label,
  state,
  onClick
}) {
  const base = {
    display: "flex",
    alignItems: "center",
    gap: "var(--spacing-small)",
    width: "100%",
    boxSizing: "border-box",
    textAlign: "left",
    cursor: state ? "default" : "pointer",
    padding: "var(--spacing-small) var(--spacing-medium)",
    background: "var(--surface-raised)",
    borderRadius: "var(--radius-large)",
    fontFamily: "var(--font-family)",
    fontSize: "var(--type-s3-size)",
    lineHeight: "var(--type-s3-line)",
    color: "var(--text-primary)",
    transition: "var(--transition-base)"
  };
  const numBase = {
    width: 28,
    height: 28,
    borderRadius: "var(--radius-full)",
    flex: "none",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "var(--type-s5-size)",
    fontWeight: "var(--font-weight-subheader)",
    background: "var(--interactive-bg-tertiary)",
    color: "var(--text-secondary)"
  };
  const style = {
    ...base
  };
  const numStyle = {
    ...numBase
  };
  if (state === "correct") {
    style.border = "var(--stroke-regular) solid var(--mint-500)";
    style.background = "var(--surface-base)";
    numStyle.background = "var(--progress-known)";
    numStyle.color = "var(--gray-100)";
  } else if (state === "wrong") {
    style.border = "var(--stroke-regular) solid var(--text-error)";
    numStyle.background = "var(--text-error)";
    numStyle.color = "var(--gray-100)";
  }
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "qds-learn-opt",
    style: style,
    onClick: onClick,
    disabled: !!state
  }, /*#__PURE__*/React.createElement("span", {
    style: numStyle
  }, index), /*#__PURE__*/React.createElement("span", null, label));
}
function LearnScreen({
  set,
  onExit
}) {
  const total = set.terms.length;
  const ROUND_SIZE = Math.min(5, total);
  const [roundStart, setRoundStart] = React.useState(0);
  const [answered, setAnswered] = React.useState(0);
  const [correctTotal, setCorrectTotal] = React.useState(0);
  const [showSummary, setShowSummary] = React.useState(false);
  const [roundMissed, setRoundMissed] = React.useState(false);
  const [picked, setPicked] = React.useState(null);
  const qi = (roundStart + answered) % total;
  const term = set.terms[qi];

  // Build 4 options: correct answer + 3 distractors, stable per question.
  const options = React.useMemo(() => {
    const others = set.terms.filter((_, k) => k !== qi).map(t => t.word);
    const distractors = others.sort(() => 0.5 - Math.random()).slice(0, 3);
    const all = [...distractors, term.word].sort(() => 0.5 - Math.random());
    return all;
  }, [qi]);
  const onPick = word => {
    if (!picked) setPicked(word);
  };
  const isCorrect = picked && picked === term.word;
  const isWrong = picked && !isCorrect; // wrong pick or "don't know"

  const next = () => {
    const wasCorrect = picked === term.word;
    setPicked(null);
    if (wasCorrect) setCorrectTotal(c => Math.min(total, c + 1));else setRoundMissed(true);
    if (answered + 1 >= ROUND_SIZE) setShowSummary(true);else setAnswered(a => a + 1);
  };
  const continueRound = () => {
    setShowSummary(false);
    setAnswered(0);
    setRoundMissed(false);
    setRoundStart(s => (s + ROUND_SIZE) % total);
  };
  const roundTerms = Array.from({
    length: ROUND_SIZE
  }, (_, k) => set.terms[(roundStart + k) % total]);
  const pct = Math.round(correctTotal / total * 100);

  // Correct answers auto-advance after a brief feedback beat.
  React.useEffect(() => {
    if (!isCorrect) return;
    const id = setTimeout(next, 900);
    return () => clearTimeout(id);
  }, [isCorrect, qi]);

  // Keyboard: on summary any key continues; otherwise 1–4 pick, Enter/Space advances a wrong answer.
  React.useEffect(() => {
    const onKey = e => {
      if (showSummary) {
        e.preventDefault();
        continueRound();
        return;
      }
      if (e.key >= "1" && e.key <= "4") {
        const idx = Number(e.key) - 1;
        if (!picked && options[idx] != null) {
          e.preventDefault();
          setPicked(options[idx]);
        }
      } else if ((e.key === "Enter" || e.key === " ") && picked && picked !== term.word) {
        e.preventDefault();
        next();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [picked, options, showSummary]);
  if (showSummary) {
    return /*#__PURE__*/React.createElement("div", {
      style: learnStyles.page
    }, /*#__PURE__*/React.createElement(StudyHeader, {
      mode: "learn",
      onSwitchMode: () => {},
      onSettings: () => {},
      onClose: onExit
    }), /*#__PURE__*/React.createElement("div", {
      style: learnStyles.summaryWrap
    }, /*#__PURE__*/React.createElement("h1", {
      style: learnStyles.summaryTitle
    }, roundMissed ? "No sweat, you’re still learning!" : "Great job, you’re making progress."), /*#__PURE__*/React.createElement("div", {
      style: learnStyles.summaryProgressLabel
    }, "Total set progress: ", /*#__PURE__*/React.createElement("span", {
      style: learnStyles.summaryPct
    }, pct, "%")), /*#__PURE__*/React.createElement("div", {
      style: learnStyles.summaryBarRow
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        ...learnStyles.summaryChip,
        ...learnStyles.summaryChipStart
      }
    }, correctTotal), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement(ProgressBar, {
      value: pct,
      variant: "known",
      thick: true
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        ...learnStyles.summaryChip,
        ...learnStyles.summaryChipEnd
      }
    }, total)), /*#__PURE__*/React.createElement("div", {
      style: learnStyles.summaryLegend
    }, /*#__PURE__*/React.createElement("span", {
      style: learnStyles.summaryLegendCorrect
    }, "Correct"), /*#__PURE__*/React.createElement("span", {
      style: learnStyles.summaryLegendTotal
    }, "Total questions")), /*#__PURE__*/React.createElement("h2", {
      style: learnStyles.roundH
    }, "Terms studied in this round"), /*#__PURE__*/React.createElement("div", {
      style: learnStyles.roundList
    }, roundTerms.map((rt, k) => /*#__PURE__*/React.createElement(Card, {
      key: k
    }, /*#__PURE__*/React.createElement("div", {
      style: learnStyles.roundRow
    }, /*#__PURE__*/React.createElement("span", {
      style: learnStyles.roundWord
    }, rt.word), /*#__PURE__*/React.createElement("div", {
      style: learnStyles.roundDefCell
    }, /*#__PURE__*/React.createElement("span", {
      style: learnStyles.roundDef
    }, rt.def)), /*#__PURE__*/React.createElement("div", {
      style: learnStyles.roundActions
    }, /*#__PURE__*/React.createElement(IconButton, {
      variant: "ghost",
      size: "small",
      label: "Star"
    }, /*#__PURE__*/React.createElement(LSym, {
      n: "star"
    })), /*#__PURE__*/React.createElement(IconButton, {
      variant: "ghost",
      size: "small",
      label: "Play audio"
    }, /*#__PURE__*/React.createElement(LSym, {
      n: "volume_up"
    }))))))), /*#__PURE__*/React.createElement("div", {
      style: learnStyles.summaryFooter
    }, /*#__PURE__*/React.createElement("div", {
      style: learnStyles.summaryFooterInner
    }, /*#__PURE__*/React.createElement("span", {
      style: learnStyles.summaryHint
    }, "Press any key to continue"), /*#__PURE__*/React.createElement(Button, {
      variant: "primary",
      size: "large",
      onClick: continueRound
    }, "Continue")))));
  }
  return /*#__PURE__*/React.createElement("div", {
    style: learnStyles.page
  }, /*#__PURE__*/React.createElement(StudyHeader, {
    mode: "learn",
    onSwitchMode: () => {},
    onSettings: () => {},
    onClose: onExit
  }), /*#__PURE__*/React.createElement("div", {
    style: learnStyles.progressRow
  }, /*#__PURE__*/React.createElement(ProgressBar, {
    segments: ROUND_SIZE,
    completed: answered,
    variant: "known",
    startLabel: correctTotal,
    endLabel: total
  })), /*#__PURE__*/React.createElement("div", {
    style: learnStyles.card
  }, /*#__PURE__*/React.createElement("span", {
    style: learnStyles.promptLabelRow
  }, "Definition ", /*#__PURE__*/React.createElement(LSym, {
    n: "volume_up"
  })), /*#__PURE__*/React.createElement("p", {
    style: learnStyles.prompt
  }, term.def), /*#__PURE__*/React.createElement("span", {
    style: learnStyles.answersLabel
  }, "Choose an answer"), /*#__PURE__*/React.createElement("div", {
    style: learnStyles.answersGrid
  }, options.map((word, k) => {
    let state = null;
    if (picked) {
      if (word === term.word) state = "correct";else if (word === picked) state = "wrong";
    }
    return /*#__PURE__*/React.createElement(AnswerOption, {
      key: word,
      index: k + 1,
      label: word,
      state: state,
      onClick: () => onPick(word)
    });
  })), /*#__PURE__*/React.createElement("div", {
    style: learnStyles.footer
  }, !picked ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    style: learnStyles.dontKnow,
    onClick: () => setPicked("__idk__")
  }, /*#__PURE__*/React.createElement(LSym, {
    n: "flag"
  }), " Don't know?") : null)), isWrong ? /*#__PURE__*/React.createElement("div", {
    style: learnStyles.bottomBar
  }, /*#__PURE__*/React.createElement("div", {
    style: learnStyles.bottomBarInner
  }, /*#__PURE__*/React.createElement("span", {
    style: learnStyles.bottomBarMsg
  }, /*#__PURE__*/React.createElement(LSym, {
    n: "info"
  }), " No sweat, you\\u2019re still learning!"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "medium",
    onClick: next
  }, "Continue"))) : null);
}
Object.assign(window, {
  LearnScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/quizlet_web/LearnScreen.js", error: String((e && e.message) || e) }); }

// ui_kits/quizlet_web/SetScreen.js
try { (() => {
// Quizlet web — study set page (breadcrumb · mode grid · flashcard viewer · study bar)
const {
  StudyModeButton,
  BrandIcon,
  IconButton,
  Button,
  Avatar,
  Pill,
  Card,
  Switch,
  ProgressBar
} = window.QuizletAssemblyDesignSystem_9b0bbe;
const Sym = ({
  n
}) => /*#__PURE__*/React.createElement("span", {
  className: "material-symbols-rounded"
}, n);
const setScreenStyles = {
  page: {
    maxWidth: 860,
    margin: "0 auto",
    padding: "32px 24px 64px"
  },
  topRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "var(--spacing-medium)",
    marginBottom: "var(--spacing-medium)"
  },
  crumbs: {
    display: "flex",
    alignItems: "center",
    gap: "var(--spacing-x-small)",
    fontSize: "var(--type-s4-size)",
    lineHeight: "var(--type-s4-line)",
    fontWeight: "var(--font-weight-subheader)",
    color: "var(--text-secondary)",
    minWidth: 0
  },
  crumbSep: {
    color: "var(--text-secondary)",
    opacity: 0.6
  },
  crumbLink: {
    background: "none",
    border: "none",
    padding: 0,
    cursor: "pointer",
    color: "var(--text-secondary)",
    font: "inherit"
  },
  actions: {
    display: "flex",
    alignItems: "center",
    gap: "var(--spacing-x-small)",
    flex: "none"
  },
  title: {
    fontSize: "var(--type-h2-size)",
    lineHeight: "var(--type-h2-line)",
    fontWeight: "var(--font-weight-header)",
    color: "var(--text-primary)",
    margin: "0 0 var(--spacing-x-small)"
  },
  ratingRow: {
    display: "flex",
    alignItems: "center",
    gap: "var(--spacing-x-small)",
    marginBottom: "var(--spacing-large)",
    fontSize: "var(--type-s4-size)",
    fontWeight: "var(--font-weight-subheader)",
    color: "var(--text-secondary)"
  },
  star: {
    color: "var(--sunset-400)",
    fontSize: 22,
    display: "inline-flex"
  },
  modes: {
    display: "grid",
    gridTemplateColumns: "repeat(6, minmax(0, 1fr))",
    gap: "var(--spacing-x-small)",
    marginBottom: "var(--spacing-large)"
  },
  modeBtn: {
    width: "100%",
    minWidth: 0,
    height: 112,
    gap: "var(--spacing-x-small)"
  },
  cardWrap: {
    perspective: 1400,
    marginBottom: "var(--spacing-medium)"
  },
  card: {
    position: "relative",
    height: 440,
    transformStyle: "preserve-3d",
    cursor: "pointer",
    transition: "transform 0.45s var(--ease-enter)"
  },
  face: {
    position: "absolute",
    inset: 0,
    backfaceVisibility: "hidden",
    background: "var(--surface-raised)",
    borderRadius: "var(--radius-x-large)",
    boxShadow: "var(--shadow-large)",
    border: "var(--stroke-regular) solid var(--border-primary)",
    boxSizing: "border-box",
    padding: "var(--spacing-large)",
    display: "flex",
    flexDirection: "column"
  },
  faceTop: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between"
  },
  hint: {
    display: "inline-flex",
    alignItems: "center",
    gap: "var(--spacing-xx-small)",
    background: "none",
    border: "none",
    cursor: "pointer",
    font: "inherit",
    fontSize: "var(--type-s4-size)",
    fontWeight: "var(--font-weight-subheader)",
    color: "var(--text-primary)",
    fontFamily: "var(--font-family)"
  },
  faceTopRight: {
    display: "flex",
    alignItems: "center",
    gap: "var(--spacing-xx-small)"
  },
  faceBody: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center"
  },
  word: {
    fontSize: "var(--type-b1-size)",
    lineHeight: "var(--type-b1-line)",
    color: "var(--text-primary)"
  },
  bar: {
    display: "grid",
    gridTemplateColumns: "1fr auto 1fr",
    alignItems: "center",
    gap: "var(--spacing-medium)"
  },
  track: {
    display: "flex",
    alignItems: "center",
    gap: "var(--spacing-x-small)",
    fontSize: "var(--type-s4-size)",
    fontWeight: "var(--font-weight-subheader)",
    color: "var(--text-highlight)",
    justifySelf: "start"
  },
  nav: {
    display: "flex",
    alignItems: "center",
    gap: "var(--spacing-medium)",
    justifySelf: "center"
  },
  count: {
    fontSize: "var(--type-s4-size)",
    fontWeight: "var(--font-weight-subheader)",
    color: "var(--text-secondary)",
    minWidth: 64,
    textAlign: "center"
  },
  tools: {
    display: "flex",
    alignItems: "center",
    gap: "var(--spacing-xx-small)",
    justifySelf: "end"
  },
  author: {
    display: "flex",
    alignItems: "center",
    gap: "var(--spacing-small)",
    marginTop: "var(--spacing-xx-large)"
  },
  authorBody: {
    display: "flex",
    flexDirection: "column",
    gap: "var(--spacing-xx-small)"
  },
  authorKicker: {
    fontSize: "var(--type-b4-size)",
    color: "var(--text-secondary)"
  },
  authorNameRow: {
    display: "flex",
    alignItems: "center",
    gap: "var(--spacing-x-small)"
  },
  authorName: {
    fontSize: "var(--type-s3-size)",
    fontWeight: "var(--font-weight-subheader)",
    color: "var(--text-primary)"
  },
  authorMeta: {
    fontSize: "var(--type-b4-size)",
    color: "var(--text-secondary)"
  },
  termsHRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    margin: "var(--spacing-xx-large) 0 var(--spacing-medium)"
  },
  termsH: {
    fontSize: "var(--type-s1-size)",
    lineHeight: "var(--type-s1-line)",
    fontWeight: "var(--font-weight-header)",
    color: "var(--text-primary)",
    margin: 0
  },
  termRow: {
    display: "grid",
    gridTemplateColumns: "minmax(160px, 1fr) 2fr",
    gap: "var(--spacing-large)",
    alignItems: "start",
    padding: "var(--spacing-medium)"
  },
  termWord: {
    fontSize: "var(--type-b3-size)",
    lineHeight: "var(--type-b3-line)",
    fontWeight: "var(--font-weight-subheader)",
    color: "var(--text-primary)"
  },
  termDefCell: {
    display: "flex",
    alignItems: "flex-start",
    gap: "var(--spacing-medium)",
    borderLeft: "var(--stroke-thin) solid var(--border-primary)",
    paddingLeft: "var(--spacing-large)"
  },
  termDef: {
    flex: 1,
    fontSize: "var(--type-b3-size)",
    lineHeight: "var(--type-b3-line)",
    color: "var(--text-primary)"
  },
  termActions: {
    display: "flex",
    alignItems: "center",
    gap: "var(--spacing-xx-small)",
    flex: "none"
  },
  termList: {
    display: "flex",
    flexDirection: "column",
    gap: "var(--spacing-x-small)"
  }
};
const MODES = [{
  key: "flashcards",
  label: "Flashcards"
}, {
  key: "learn",
  label: "Learn"
}, {
  key: "test",
  label: "Test"
}, {
  key: "blocks",
  label: "Blocks"
}, {
  key: "blast",
  label: "Blast"
}, {
  key: "match",
  label: "Match"
}];
function SetScreen({
  set,
  onStartLearn
}) {
  const [i, setI] = React.useState(0);
  const [flipped, setFlipped] = React.useState(false);
  const [track, setTrack] = React.useState(false);
  const t = set.terms[i];
  const total = set.terms.length;
  const go = d => {
    setFlipped(false);
    setI(p => Math.min(total - 1, Math.max(0, p + d)));
  };
  const stop = e => e.stopPropagation();
  const crumbs = ["Science", "Biology", "Neuroscience"];
  return /*#__PURE__*/React.createElement("main", {
    style: setScreenStyles.page
  }, /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.topRow
  }, /*#__PURE__*/React.createElement("nav", {
    style: setScreenStyles.crumbs,
    "aria-label": "Breadcrumb"
  }, crumbs.map((c, k) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: c
  }, k > 0 ? /*#__PURE__*/React.createElement("span", {
    style: setScreenStyles.crumbSep
  }, "/") : null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    style: setScreenStyles.crumbLink
  }, c)))), /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.actions
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "tertiary",
    size: "medium",
    icon: /*#__PURE__*/React.createElement(Sym, {
      n: "bookmark"
    })
  }, "Save"), /*#__PURE__*/React.createElement(Button, {
    variant: "tertiary",
    size: "medium",
    icon: /*#__PURE__*/React.createElement(Sym, {
      n: "group"
    })
  }, "Groups"), /*#__PURE__*/React.createElement(IconButton, {
    variant: "outline",
    size: "medium",
    label: "Share"
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "ios_share"
  })), /*#__PURE__*/React.createElement(IconButton, {
    variant: "outline",
    size: "medium",
    label: "More"
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "more_horiz"
  })))), /*#__PURE__*/React.createElement("h1", {
    style: setScreenStyles.title
  }, set.title), /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.ratingRow
  }, /*#__PURE__*/React.createElement("span", {
    className: "material-symbols-rounded",
    style: setScreenStyles.star
  }, "star"), /*#__PURE__*/React.createElement("span", null, "Leave the first rating")), /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.modes
  }, MODES.map(m => /*#__PURE__*/React.createElement(StudyModeButton, {
    key: m.key,
    icon: /*#__PURE__*/React.createElement(BrandIcon, {
      name: m.key,
      size: 36
    }),
    orientation: "vertical",
    style: setScreenStyles.modeBtn,
    onClick: m.key === "learn" ? onStartLearn : undefined
  }, m.label))), /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.cardWrap
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      ...setScreenStyles.card,
      transform: flipped ? "rotateX(180deg)" : "none"
    },
    onClick: () => setFlipped(!flipped)
  }, /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.face
  }, /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.faceTop
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    style: setScreenStyles.hint,
    onClick: stop
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "lightbulb"
  }), " Get a hint"), /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.faceTopRight,
    onClick: stop
  }, /*#__PURE__*/React.createElement(IconButton, {
    variant: "ghost",
    size: "small",
    label: "Edit"
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "edit"
  })), /*#__PURE__*/React.createElement(IconButton, {
    variant: "ghost",
    size: "small",
    label: "Play audio"
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "volume_up"
  })), /*#__PURE__*/React.createElement(IconButton, {
    variant: "ghost",
    size: "small",
    label: "Star"
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "star"
  })))), /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.faceBody
  }, /*#__PURE__*/React.createElement("span", {
    style: setScreenStyles.word
  }, t.word))), /*#__PURE__*/React.createElement("div", {
    style: {
      ...setScreenStyles.face,
      transform: "rotateX(180deg)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.faceTop
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      ...setScreenStyles.hint,
      cursor: "default"
    }
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "lightbulb"
  }), " Definition"), /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.faceTopRight,
    onClick: stop
  }, /*#__PURE__*/React.createElement(IconButton, {
    variant: "ghost",
    size: "small",
    label: "Edit"
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "edit"
  })), /*#__PURE__*/React.createElement(IconButton, {
    variant: "ghost",
    size: "small",
    label: "Play audio"
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "volume_up"
  })), /*#__PURE__*/React.createElement(IconButton, {
    variant: "ghost",
    size: "small",
    label: "Star"
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "star"
  })))), /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.faceBody
  }, /*#__PURE__*/React.createElement("span", {
    style: setScreenStyles.word
  }, t.def))))), /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.bar
  }, /*#__PURE__*/React.createElement("label", {
    style: setScreenStyles.track
  }, /*#__PURE__*/React.createElement(Switch, {
    checked: track,
    onChange: setTrack,
    label: "Track progress"
  })), /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.nav
  }, /*#__PURE__*/React.createElement(IconButton, {
    variant: "outline",
    size: "large",
    label: "Previous",
    disabled: i === 0,
    onClick: () => go(-1)
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "arrow_back"
  })), /*#__PURE__*/React.createElement("span", {
    style: setScreenStyles.count
  }, i + 1, " / ", total), /*#__PURE__*/React.createElement(IconButton, {
    variant: "outline",
    size: "large",
    label: "Next",
    disabled: i === total - 1,
    onClick: () => go(1)
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "arrow_forward"
  }))), /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.tools
  }, /*#__PURE__*/React.createElement(IconButton, {
    variant: "ghost",
    size: "medium",
    label: "Autoplay"
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "play_arrow"
  })), /*#__PURE__*/React.createElement(IconButton, {
    variant: "ghost",
    size: "medium",
    label: "Shuffle"
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "shuffle"
  })), /*#__PURE__*/React.createElement(IconButton, {
    variant: "ghost",
    size: "medium",
    label: "Settings"
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "settings"
  })), /*#__PURE__*/React.createElement(IconButton, {
    variant: "ghost",
    size: "medium",
    label: "Fullscreen"
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "fullscreen"
  })))), track ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: "var(--spacing-small)"
    }
  }, /*#__PURE__*/React.createElement(ProgressBar, {
    value: (i + 1) / total * 100
  })) : null, /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.author
  }, /*#__PURE__*/React.createElement(Avatar, {
    name: set.author,
    size: "64"
  }), /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.authorBody
  }, /*#__PURE__*/React.createElement("span", {
    style: setScreenStyles.authorKicker
  }, "Created by"), /*#__PURE__*/React.createElement("span", {
    style: setScreenStyles.authorNameRow
  }, /*#__PURE__*/React.createElement("span", {
    style: setScreenStyles.authorName
  }, set.author), set.badge ? /*#__PURE__*/React.createElement(Pill, {
    variant: "metadataSecondary"
  }, set.badge) : null), /*#__PURE__*/React.createElement("span", {
    style: setScreenStyles.authorMeta
  }, "Created 9 months ago"))), /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.termsHRow
  }, /*#__PURE__*/React.createElement("h2", {
    style: setScreenStyles.termsH
  }, "Terms in this set (", total, ")")), /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.termList
  }, set.terms.map((term, k) => /*#__PURE__*/React.createElement(Card, {
    key: k
  }, /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.termRow
  }, /*#__PURE__*/React.createElement("span", {
    style: setScreenStyles.termWord
  }, term.word), /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.termDefCell
  }, /*#__PURE__*/React.createElement("span", {
    style: setScreenStyles.termDef
  }, term.def), /*#__PURE__*/React.createElement("div", {
    style: setScreenStyles.termActions
  }, /*#__PURE__*/React.createElement(IconButton, {
    variant: "ghost",
    size: "small",
    label: "Star"
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "star"
  })), /*#__PURE__*/React.createElement(IconButton, {
    variant: "ghost",
    size: "small",
    label: "Play audio"
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "volume_up"
  })), /*#__PURE__*/React.createElement(IconButton, {
    variant: "ghost",
    size: "small",
    label: "Edit"
  }, /*#__PURE__*/React.createElement(Sym, {
    n: "edit"
  })))))))));
}
Object.assign(window, {
  SetScreen
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/quizlet_web/SetScreen.js", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.StudyModeButton = __ds_scope.StudyModeButton;

__ds_ns.ActionCard = __ds_scope.ActionCard;

__ds_ns.AVATAR_ANIMALS = __ds_scope.AVATAR_ANIMALS;

__ds_ns.Avatar = __ds_scope.Avatar;

__ds_ns.BRAND_ICONS = __ds_scope.BRAND_ICONS;

__ds_ns.BrandIcon = __ds_scope.BrandIcon;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.ContentCard = __ds_scope.ContentCard;

__ds_ns.ContentListItem = __ds_scope.ContentListItem;

__ds_ns.Pill = __ds_scope.Pill;

__ds_ns.ProgressCard = __ds_scope.ProgressCard;

__ds_ns.Notice = __ds_scope.Notice;

__ds_ns.ProgressBar = __ds_scope.ProgressBar;

__ds_ns.Shimmer = __ds_scope.Shimmer;

__ds_ns.Spinner = __ds_scope.Spinner;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.PageIndicator = __ds_scope.PageIndicator;

__ds_ns.StudyHeader = __ds_scope.StudyHeader;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.TopNav = __ds_scope.TopNav;

})();
