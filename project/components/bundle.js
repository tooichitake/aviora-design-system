/* @ds-bundle: {"format":4,"namespace":"Ds_9df278","components":[{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"SectionHeading","sourcePath":"components/layout/SectionHeading.jsx"},{"name":"BookingBar","sourcePath":"components/booking/BookingBar.jsx"},{"name":"PriceTag","sourcePath":"components/booking/PriceTag.jsx"},{"name":"StayCard","sourcePath":"components/cards/StayCard.jsx"},{"name":"ServiceItem","sourcePath":"components/cards/ServiceItem.jsx"},{"name":"PostCard","sourcePath":"components/cards/PostCard.jsx"},{"name":"Testimonial","sourcePath":"components/cards/Testimonial.jsx"},{"name":"StatBand","sourcePath":"components/cards/StatBand.jsx"},{"name":"FeatureSplit","sourcePath":"components/cards/FeatureSplit.jsx"},{"name":"SiteHeader","sourcePath":"components/navigation/SiteHeader.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"},{"name":"Dialog","sourcePath":"components/overlay/Dialog.jsx"},{"name":"Toast","sourcePath":"components/overlay/Toast.jsx"},{"name":"RouteProgress","sourcePath":"components/travel/RouteProgress.jsx"},{"name":"DayItem","sourcePath":"components/travel/DayItem.jsx"},{"name":"EnquiryForm","sourcePath":"components/conversion/EnquiryForm.jsx"},{"name":"PlanningBand","sourcePath":"components/conversion/PlanningBand.jsx"},{"name":"ProcessSteps","sourcePath":"components/conversion/ProcessSteps.jsx"},{"name":"TrustBar","sourcePath":"components/conversion/TrustBar.jsx"},{"name":"BentoGrid","sourcePath":"components/conversion/BentoGrid.jsx"}]} */
var React = window.React;
var __av = (() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // build/react-shim.js
  var require_react_shim = __commonJS({
    "build/react-shim.js"(exports, module) {
      module.exports = window.React;
    }
  });

  // build/entry.js
  var entry_exports = {};
  __export(entry_exports, {
    Badge: () => Badge,
    BentoGrid: () => BentoGrid,
    BookingBar: () => BookingBar,
    Button: () => Button,
    Checkbox: () => Checkbox,
    DayItem: () => DayItem,
    Dialog: () => Dialog,
    EnquiryForm: () => EnquiryForm,
    FeatureSplit: () => FeatureSplit,
    IconButton: () => IconButton,
    Input: () => Input,
    PlanningBand: () => PlanningBand,
    PostCard: () => PostCard,
    PriceTag: () => PriceTag,
    ProcessSteps: () => ProcessSteps,
    RouteProgress: () => RouteProgress,
    SectionHeading: () => SectionHeading,
    Select: () => Select,
    ServiceItem: () => ServiceItem,
    SiteHeader: () => SiteHeader,
    StatBand: () => StatBand,
    StayCard: () => StayCard,
    Tabs: () => Tabs,
    Tag: () => Tag,
    Testimonial: () => Testimonial,
    Toast: () => Toast,
    TrustBar: () => TrustBar
  });

  // project/components/core/Button.jsx
  var import_react = __toESM(require_react_shim());
  var cx = (...a) => a.filter(Boolean).join(" ");
  function Button({ variant = "primary", size = "md", arrow = false, disabled = false, fullWidth = false, onBrand = false, href, type = "button", className, children, style, ...rest }) {
    const cls = cx("av-btn", "av-btn--" + variant, "av-btn--" + size, fullWidth && "av-btn--full", onBrand && "av-btn--onbrand", className);
    const kids = /* @__PURE__ */ import_react.default.createElement(import_react.default.Fragment, null, children, (arrow || variant === "link") && /* @__PURE__ */ import_react.default.createElement("span", { className: "av-btn__arrow", "aria-hidden": "true" }, "\u2192"));
    if (href && !disabled) return /* @__PURE__ */ import_react.default.createElement("a", { className: cls, href, style, ...rest }, kids);
    return /* @__PURE__ */ import_react.default.createElement("button", { type, className: cls, disabled, style, ...rest }, kids);
  }

  // project/components/core/IconButton.jsx
  var import_react2 = __toESM(require_react_shim());
  var cx2 = (...a) => a.filter(Boolean).join(" ");
  function IconButton({ icon = "\u25B6", label, variant = "gold", size = 72, onClick, className, style }) {
    return /* @__PURE__ */ import_react2.default.createElement("button", { type: "button", "aria-label": label, title: label, onClick, className: cx2("av-iconbtn", variant !== "gold" && "av-iconbtn--" + variant, className), style: { inlineSize: size, blockSize: size, fontSize: Math.max(14, size * 0.26), ...style } }, /* @__PURE__ */ import_react2.default.createElement("span", { "aria-hidden": "true", style: { marginInlineStart: icon === "\u25B6" ? size * 0.05 : 0 } }, icon));
  }

  // project/components/core/Badge.jsx
  var import_react3 = __toESM(require_react_shim());
  var cx3 = (...a) => a.filter(Boolean).join(" ");
  function Badge({ tone = "gold", children, className, style }) {
    return /* @__PURE__ */ import_react3.default.createElement("span", { className: cx3("av-badge", tone !== "gold" && "av-badge--" + tone, className), style }, children);
  }

  // project/components/core/Tag.jsx
  var import_react4 = __toESM(require_react_shim());
  var cx4 = (...a) => a.filter(Boolean).join(" ");
  function Tag({ children, selected = false, onClick, className, style }) {
    return /* @__PURE__ */ import_react4.default.createElement("button", { type: "button", "aria-pressed": selected ? "true" : "false", onClick, className: cx4("av-tag", className), style }, children);
  }

  // project/components/forms/Input.jsx
  var import_react5 = __toESM(require_react_shim());
  var cx5 = (...a) => a.filter(Boolean).join(" ");
  var n = 0;
  function Input({ label, hint, error, placeholder, value, onChange, type = "text", variant = "box", multiline = false, rows = 5, id, required, name, className, style, ...rest }) {
    const [auto] = import_react5.default.useState(() => "av-in-" + ++n);
    const fid = id || auto;
    const p = { id: fid, name, placeholder, value, onChange, required, "aria-invalid": error ? "true" : void 0, "aria-describedby": hint || error ? fid + "-d" : void 0, className: cx5("av-input", variant === "underline" && "av-input--underline"), ...rest };
    const ctl = multiline ? /* @__PURE__ */ import_react5.default.createElement("textarea", { rows, ...p }) : /* @__PURE__ */ import_react5.default.createElement("input", { type, ...p });
    if (!label && !hint && !error) return import_react5.default.cloneElement(ctl, { style, "aria-label": rest["aria-label"] || placeholder, className: cx5(p.className, className) });
    return /* @__PURE__ */ import_react5.default.createElement("div", { className: cx5("av-field", className), style }, label && /* @__PURE__ */ import_react5.default.createElement("label", { className: "av-field__label", htmlFor: fid }, label, required && /* @__PURE__ */ import_react5.default.createElement("span", { "aria-hidden": "true" }, " *")), ctl, (error || hint) && /* @__PURE__ */ import_react5.default.createElement("span", { id: fid + "-d", className: error ? "av-field__error" : "av-field__hint" }, error || hint));
  }

  // project/components/forms/Select.jsx
  var import_react6 = __toESM(require_react_shim());
  var cx6 = (...a) => a.filter(Boolean).join(" ");
  var n2 = 0;
  function Select({ label, placeholder, options = [], value, onChange, dense = false, id, required, name, className, style }) {
    const [auto] = import_react6.default.useState(() => "av-sel-" + ++n2);
    const [own, setOwn] = import_react6.default.useState("");
    const v = value !== void 0 ? value : own;
    const fid = id || auto;
    const sel = /* @__PURE__ */ import_react6.default.createElement(
      "select",
      {
        id: fid,
        name,
        required,
        value: v || "",
        "aria-label": label ? void 0 : placeholder,
        onChange: (e) => {
          setOwn(e.target.value);
          onChange && onChange(e.target.value);
        },
        className: cx6("av-select", dense && "av-select--dense", !v && "av-select--placeholder")
      },
      placeholder && /* @__PURE__ */ import_react6.default.createElement("option", { value: "", disabled: true }, placeholder),
      options.map((o) => {
        const ov = typeof o === "string" ? o : o.value;
        const ol = typeof o === "string" ? o : o.label;
        return /* @__PURE__ */ import_react6.default.createElement("option", { key: ov, value: ov }, ol);
      })
    );
    if (!label) return import_react6.default.cloneElement(sel, { style, className: cx6(sel.props.className, className) });
    return /* @__PURE__ */ import_react6.default.createElement("div", { className: cx6("av-field", className), style }, /* @__PURE__ */ import_react6.default.createElement("label", { className: "av-field__label", htmlFor: fid }, label), sel);
  }

  // project/components/forms/Checkbox.jsx
  var import_react7 = __toESM(require_react_shim());
  var cx7 = (...a) => a.filter(Boolean).join(" ");
  function Checkbox({ label, checked, defaultChecked, onChange, type = "checkbox", name, value, className, style }) {
    const [own, setOwn] = import_react7.default.useState(!!(checked != null ? checked : defaultChecked));
    const on = checked !== void 0 ? checked : own;
    return /* @__PURE__ */ import_react7.default.createElement("label", { className: cx7("av-check", className), style }, /* @__PURE__ */ import_react7.default.createElement("input", { type, name, value, checked: on, onChange: (e) => {
      setOwn(e.target.checked);
      onChange && onChange(e.target.checked);
    } }), label);
  }

  // project/components/layout/SectionHeading.jsx
  var import_react8 = __toESM(require_react_shim());
  var cx8 = (...a) => a.filter(Boolean).join(" ");
  function SectionHeading({ title, eyebrow, intro, variant = "rule", align, inverse = false, level = 2, className, style }) {
    const a = align || (variant === "rule" ? "center" : "start");
    const H = "h" + level;
    return /* @__PURE__ */ import_react8.default.createElement("div", { className: cx8("av-heading", a === "center" ? "av-heading--center" : "av-heading--start", level !== 2 && "av-heading--l" + level, inverse && "av-heading--inverse", className), style }, variant === "marker" && /* @__PURE__ */ import_react8.default.createElement("span", { className: "av-marker", "aria-hidden": "true" }), eyebrow && /* @__PURE__ */ import_react8.default.createElement("p", { className: "av-eyebrow av-heading__eyebrow" }, eyebrow), /* @__PURE__ */ import_react8.default.createElement(H, { className: "av-heading__title" }, title), variant === "rule" && /* @__PURE__ */ import_react8.default.createElement("span", { className: cx8("av-rule", a !== "center" && "av-rule--start"), "aria-hidden": "true" }), intro && /* @__PURE__ */ import_react8.default.createElement("p", { className: "av-heading__intro" }, intro));
  }

  // project/components/booking/BookingBar.jsx
  var import_react9 = __toESM(require_react_shim());
  var cx9 = (...a) => a.filter(Boolean).join(" ");
  function BookingBar({ fields = ["Destination", "Travel month", "Travellers"], options = {}, cta = "Start planning", onSearch, floating = true, className, style }) {
    const [v, setV] = import_react9.default.useState({});
    return /* @__PURE__ */ import_react9.default.createElement("form", { className: cx9("av-booking", floating && "av-booking--floating", className), style, onSubmit: (e) => {
      e.preventDefault();
      onSearch && onSearch(v);
    } }, /* @__PURE__ */ import_react9.default.createElement("div", { className: "av-booking__row", style: { gridTemplateColumns: "repeat(" + fields.length + ",minmax(0,1fr)) auto" } }, fields.map((f) => /* @__PURE__ */ import_react9.default.createElement(Select, { key: f, label: f, placeholder: "Any", value: v[f], onChange: (x) => setV({ ...v, [f]: x }), options: options[f] || ["1", "2", "3", "4"] })), /* @__PURE__ */ import_react9.default.createElement(Button, { type: "submit", variant: "accent", arrow: true }, cta)));
  }

  // project/components/booking/PriceTag.jsx
  var import_react10 = __toESM(require_react_shim());
  var cx10 = (...a) => a.filter(Boolean).join(" ");
  function PriceTag({ amount, unit = "per night", prefix, currency = "$", underline = true, inverse = false, size = 30, className, style }) {
    return /* @__PURE__ */ import_react10.default.createElement("span", { className: cx10("av-price", underline && "av-price--underline", inverse && "av-price--inverse", className), style }, prefix && /* @__PURE__ */ import_react10.default.createElement("span", { className: "av-price__pre" }, prefix), /* @__PURE__ */ import_react10.default.createElement("span", { className: "av-price__amt", style: { fontSize: size } }, currency, amount), unit && /* @__PURE__ */ import_react10.default.createElement("span", { className: "av-price__unit" }, unit));
  }

  // project/components/cards/StayCard.jsx
  var import_react11 = __toESM(require_react_shim());
  var cx11 = (...a) => a.filter(Boolean).join(" ");
  function StayCard({ image, title, price, unit = "per night", currency = "$", prefix, location, meta, badge, cta = "View details", href, onClick, className, style }) {
    const Tag2 = href ? "a" : "article";
    return /* @__PURE__ */ import_react11.default.createElement(Tag2, { href, onClick, className: cx11("av-card", (href || onClick) && "av-card--link", className), style }, /* @__PURE__ */ import_react11.default.createElement("div", { className: "av-card__media" }, /* @__PURE__ */ import_react11.default.createElement("img", { src: image, alt: "", loading: "lazy" }), badge && /* @__PURE__ */ import_react11.default.createElement(Badge, { tone: "light", className: "av-card__badge" }, badge)), /* @__PURE__ */ import_react11.default.createElement("div", { className: "av-card__body" }, location && /* @__PURE__ */ import_react11.default.createElement("p", { className: "av-eyebrow" }, location), /* @__PURE__ */ import_react11.default.createElement("h3", { className: "av-card__title" }, title), meta && /* @__PURE__ */ import_react11.default.createElement("p", { className: "av-card__meta" }, meta)), /* @__PURE__ */ import_react11.default.createElement("div", { className: "av-card__foot" }, price != null && /* @__PURE__ */ import_react11.default.createElement(PriceTag, { amount: price, unit, currency, prefix, size: 24, underline: false }), /* @__PURE__ */ import_react11.default.createElement("span", { className: "av-card__cta" }, cta, /* @__PURE__ */ import_react11.default.createElement("span", { className: "av-flip", "aria-hidden": "true" }, "\u2192"))));
  }

  // project/components/cards/ServiceItem.jsx
  var import_react12 = __toESM(require_react_shim());
  var cx12 = (...a) => a.filter(Boolean).join(" ");
  function ServiceItem({ icon, title, text, variant = "disc", className, style }) {
    return /* @__PURE__ */ import_react12.default.createElement("div", { className: cx12("av-service", variant === "plain" && "av-service--plain", className), style }, /* @__PURE__ */ import_react12.default.createElement("span", { className: "av-service__icon", "aria-hidden": "true" }, typeof icon === "string" ? /* @__PURE__ */ import_react12.default.createElement("img", { src: icon, alt: "" }) : icon), /* @__PURE__ */ import_react12.default.createElement("h3", { className: "av-service__title" }, title), text && /* @__PURE__ */ import_react12.default.createElement("p", { className: "av-service__text" }, text));
  }

  // project/components/cards/PostCard.jsx
  var import_react13 = __toESM(require_react_shim());
  var cx13 = (...a) => a.filter(Boolean).join(" ");
  function PostCard({ image, title, date, author, comments, eyebrow, href = "#", className, style }) {
    const meta = [date, author, comments != null && comments + " comments"].filter(Boolean).join(" \xB7 ");
    return /* @__PURE__ */ import_react13.default.createElement("a", { href, className: cx13("av-post", className), style }, /* @__PURE__ */ import_react13.default.createElement("div", { className: "av-post__media" }, /* @__PURE__ */ import_react13.default.createElement("img", { src: image, alt: "", loading: "lazy" })), eyebrow && /* @__PURE__ */ import_react13.default.createElement("p", { className: "av-eyebrow" }, eyebrow), /* @__PURE__ */ import_react13.default.createElement("h3", { className: "av-post__title" }, title), meta && /* @__PURE__ */ import_react13.default.createElement("p", { className: "av-card__meta" }, meta));
  }

  // project/components/cards/Testimonial.jsx
  var import_react14 = __toESM(require_react_shim());
  var cx14 = (...a) => a.filter(Boolean).join(" ");
  function Testimonial({ quote, name, role, avatar, image, className, style }) {
    return /* @__PURE__ */ import_react14.default.createElement("figure", { className: cx14("av-quote", image && "av-quote--media", className), style }, image && /* @__PURE__ */ import_react14.default.createElement("img", { className: "av-quote__img", src: image, alt: "" }), /* @__PURE__ */ import_react14.default.createElement("div", null, /* @__PURE__ */ import_react14.default.createElement("span", { className: "av-quote__mark", "aria-hidden": "true" }, "\u201C"), /* @__PURE__ */ import_react14.default.createElement("blockquote", { className: "av-quote__text", style: { margin: "20px 0 28px" } }, quote), /* @__PURE__ */ import_react14.default.createElement("figcaption", { className: "av-quote__who" }, avatar && /* @__PURE__ */ import_react14.default.createElement("img", { className: "av-quote__avatar", src: avatar, alt: "" }), /* @__PURE__ */ import_react14.default.createElement("div", null, /* @__PURE__ */ import_react14.default.createElement("div", { className: "av-quote__name" }, name), role && /* @__PURE__ */ import_react14.default.createElement("div", { className: "av-quote__role" }, role)))));
  }

  // project/components/cards/StatBand.jsx
  var import_react15 = __toESM(require_react_shim());
  var cx15 = (...a) => a.filter(Boolean).join(" ");
  function StatBand({ stats = [], tone = "navy", className, style }) {
    return /* @__PURE__ */ import_react15.default.createElement("section", { className: cx15("av-stats", tone !== "navy" && "av-stats--paper", className), style: { gridTemplateColumns: "repeat(" + Math.max(1, stats.length) + ",minmax(0,1fr))", ...style } }, stats.map((s, i) => /* @__PURE__ */ import_react15.default.createElement("div", { key: i, className: "av-stats__item" }, /* @__PURE__ */ import_react15.default.createElement("span", { className: "av-stats__value" }, s.value), /* @__PURE__ */ import_react15.default.createElement("span", { className: "av-stats__label" }, s.label))));
  }

  // project/components/cards/FeatureSplit.jsx
  var import_react16 = __toESM(require_react_shim());
  var cx16 = (...a) => a.filter(Boolean).join(" ");
  function FeatureSplit({ image, eyebrow, title, price, unit = "/ night", currency = "$", details = [], cta, onCta, href, reverse = false, className, style }) {
    return /* @__PURE__ */ import_react16.default.createElement("section", { className: cx16("av-split", reverse && "av-split--reverse", className), style }, /* @__PURE__ */ import_react16.default.createElement("div", { className: "av-split__panel" }, /* @__PURE__ */ import_react16.default.createElement("span", { className: "av-marker", "aria-hidden": "true" }), eyebrow && /* @__PURE__ */ import_react16.default.createElement("p", { className: "av-eyebrow av-split__eyebrow" }, eyebrow), /* @__PURE__ */ import_react16.default.createElement("h2", { className: "av-split__title" }, title), price && /* @__PURE__ */ import_react16.default.createElement("div", { style: { marginBlockStart: 22 } }, /* @__PURE__ */ import_react16.default.createElement(PriceTag, { prefix: "From", amount: price, unit, currency, inverse: true, underline: false })), details.length > 0 && /* @__PURE__ */ import_react16.default.createElement("dl", { className: "av-split__details" }, details.map((d, i) => /* @__PURE__ */ import_react16.default.createElement("div", { key: i, className: "av-split__row" }, /* @__PURE__ */ import_react16.default.createElement("dt", null, d.label), /* @__PURE__ */ import_react16.default.createElement("dd", null, d.value)))), cta && /* @__PURE__ */ import_react16.default.createElement("div", { style: { marginBlockStart: 32 } }, /* @__PURE__ */ import_react16.default.createElement(Button, { variant: "accent", arrow: true, href, onClick: onCta }, cta))), /* @__PURE__ */ import_react16.default.createElement("div", { className: "av-split__media", role: "img", "aria-label": "", style: { backgroundImage: "url(" + image + ")" } }));
  }

  // project/components/navigation/SiteHeader.jsx
  var import_react17 = __toESM(require_react_shim());
  var cx17 = (...a) => a.filter(Boolean).join(" ");
  function SiteHeader({ brand = "AVIORA", tagline, links = [], active, onNavigate, phone, cta = "Start planning", onCta, languages, lang, onLanguage, variant = "light", className, style }) {
    return /* @__PURE__ */ import_react17.default.createElement("header", { className: cx17("av-header", variant !== "light" && "av-header--" + variant, className), style }, /* @__PURE__ */ import_react17.default.createElement("div", { className: "av-header__in" }, /* @__PURE__ */ import_react17.default.createElement("a", { className: "av-wordmark", onClick: () => onNavigate && onNavigate(links[0]) }, /* @__PURE__ */ import_react17.default.createElement("span", { className: "av-wordmark__name" }, brand), tagline && /* @__PURE__ */ import_react17.default.createElement("span", { className: "av-wordmark__tag" }, tagline)), /* @__PURE__ */ import_react17.default.createElement("nav", { className: "av-nav", "aria-label": "Main" }, links.map((l) => /* @__PURE__ */ import_react17.default.createElement("a", { key: l, "aria-current": l === active ? "page" : void 0, onClick: () => onNavigate && onNavigate(l) }, l))), /* @__PURE__ */ import_react17.default.createElement("div", { className: "av-header__tools", style: links.length ? void 0 : { marginInlineStart: "auto" } }, languages && /* @__PURE__ */ import_react17.default.createElement("div", { className: "av-langs", role: "group", "aria-label": "Language" }, languages.map((L) => /* @__PURE__ */ import_react17.default.createElement("button", { key: L.code, type: "button", lang: L.code, "aria-pressed": L.code === lang ? "true" : "false", onClick: () => onLanguage && onLanguage(L.code) }, /* @__PURE__ */ import_react17.default.createElement("span", null, L.label)))), phone && /* @__PURE__ */ import_react17.default.createElement("a", { className: "av-header__phone", href: "tel:" + phone.replace(/[^+0-9]/g, "") }, phone), cta && /* @__PURE__ */ import_react17.default.createElement(Button, { variant: variant === "light" ? "primary" : "accent", size: "sm", onClick: onCta }, cta))));
  }

  // project/components/navigation/Tabs.jsx
  var import_react18 = __toESM(require_react_shim());
  var cx18 = (...a) => a.filter(Boolean).join(" ");
  function Tabs({ tabs = [], value, onChange, className, style }) {
    const [own, setOwn] = import_react18.default.useState(tabs[0]);
    const v = value !== void 0 ? value : own;
    return /* @__PURE__ */ import_react18.default.createElement("div", { role: "tablist", className: cx18("av-tabs", className), style }, tabs.map((t) => /* @__PURE__ */ import_react18.default.createElement("button", { key: t, type: "button", role: "tab", "aria-selected": t === v ? "true" : "false", onClick: () => {
      setOwn(t);
      onChange && onChange(t);
    } }, t)));
  }

  // project/components/overlay/Dialog.jsx
  var import_react19 = __toESM(require_react_shim());
  var cx19 = (...a) => a.filter(Boolean).join(" ");
  function Dialog({ open = true, title, eyebrow, children, actions, onClose, width = 520, closeLabel = "Close", className, style }) {
    import_react19.default.useEffect(() => {
      if (!open || !onClose) return;
      const k = (e) => {
        if (e.key === "Escape") onClose();
      };
      window.addEventListener("keydown", k);
      return () => window.removeEventListener("keydown", k);
    }, [open, onClose]);
    if (!open) return null;
    return /* @__PURE__ */ import_react19.default.createElement("div", { className: "av-scrim", onClick: onClose }, /* @__PURE__ */ import_react19.default.createElement("div", { role: "dialog", "aria-modal": "true", "aria-label": title, onClick: (e) => e.stopPropagation(), className: cx19("av-dialog ds-reveal", className), style: { maxInlineSize: width, ...style } }, /* @__PURE__ */ import_react19.default.createElement("button", { type: "button", className: "av-dialog__close", "aria-label": closeLabel, onClick: onClose }, "\xD7"), /* @__PURE__ */ import_react19.default.createElement("div", { className: "av-dialog__body" }, eyebrow && /* @__PURE__ */ import_react19.default.createElement("p", { className: "av-eyebrow", style: { marginBlockEnd: 10 } }, eyebrow), title && /* @__PURE__ */ import_react19.default.createElement("h2", { className: "av-dialog__title" }, title), /* @__PURE__ */ import_react19.default.createElement("div", { className: "av-dialog__text" }, children), actions && /* @__PURE__ */ import_react19.default.createElement("div", { className: "av-dialog__actions" }, actions))));
  }

  // project/components/overlay/Toast.jsx
  var import_react20 = __toESM(require_react_shim());
  var cx20 = (...a) => a.filter(Boolean).join(" ");
  var I = { info: "i", success: "\u2713", warning: "!", danger: "!" };
  function Toast({ tone = "info", title, children, onClose, closeLabel = "Dismiss", className, style }) {
    return /* @__PURE__ */ import_react20.default.createElement("div", { role: tone === "danger" ? "alert" : "status", className: cx20("av-toast", tone !== "info" && "av-toast--" + tone, className), style }, /* @__PURE__ */ import_react20.default.createElement("span", { className: "av-toast__icon", "aria-hidden": "true" }, I[tone]), /* @__PURE__ */ import_react20.default.createElement("div", null, title && /* @__PURE__ */ import_react20.default.createElement("div", { className: "av-toast__title" }, title), children), onClose ? /* @__PURE__ */ import_react20.default.createElement("button", { type: "button", className: "av-toast__close", "aria-label": closeLabel, onClick: onClose }, "\xD7") : /* @__PURE__ */ import_react20.default.createElement("span", null));
  }

  // project/components/travel/RouteProgress.jsx
  var import_react21 = __toESM(require_react_shim());
  var cx21 = (...a) => a.filter(Boolean).join(" ");
  function RouteProgress({ stops = [], current = 0, onSelect, className, style }) {
    const half = "calc(100% / " + stops.length * 2 + ")";
    return /* @__PURE__ */ import_react21.default.createElement("ol", { className: cx21("av-route", className), style: { gridTemplateColumns: "repeat(" + stops.length + ",minmax(0,1fr))", ...style } }, /* @__PURE__ */ import_react21.default.createElement("span", { className: "av-route__line", "aria-hidden": "true", style: { insetInlineStart: half, insetInlineEnd: half } }), stops.map((s, i) => {
      const st = i < current ? "done" : i === current ? "current" : "up";
      const inner = /* @__PURE__ */ import_react21.default.createElement(import_react21.default.Fragment, null, /* @__PURE__ */ import_react21.default.createElement("i", { className: "av-route__dot", "aria-hidden": "true" }), s);
      return /* @__PURE__ */ import_react21.default.createElement("li", { key: s + i, className: cx21("av-route__stop", st !== "up" && "av-route__stop--" + st), "aria-current": st === "current" ? "step" : void 0 }, onSelect ? /* @__PURE__ */ import_react21.default.createElement("button", { type: "button", onClick: () => onSelect(i) }, inner) : inner);
    }));
  }

  // project/components/travel/DayItem.jsx
  var import_react22 = __toESM(require_react_shim());
  var cx22 = (...a) => a.filter(Boolean).join(" ");
  function DayItem({ day, date, weekday, title, children, overnight, transport, first = false, last = false, labels = {}, className, style }) {
    const L = { day: "Day", overnight: "Overnight", transport: "Transport", ...labels };
    return /* @__PURE__ */ import_react22.default.createElement("article", { className: cx22("av-day", first && "av-day--first", last && "av-day--last", className), style }, /* @__PURE__ */ import_react22.default.createElement("div", { className: "av-day__when" }, /* @__PURE__ */ import_react22.default.createElement("div", { className: "av-day__label" }, L.day), /* @__PURE__ */ import_react22.default.createElement("div", { className: "av-day__num", style: String(day).length > 3 ? { fontSize: 24 } : void 0 }, day), date && /* @__PURE__ */ import_react22.default.createElement("div", { className: "av-day__date" }, date), weekday && /* @__PURE__ */ import_react22.default.createElement("div", { className: "av-day__weekday" }, weekday)), /* @__PURE__ */ import_react22.default.createElement("div", { className: "av-day__rail", "aria-hidden": "true" }, /* @__PURE__ */ import_react22.default.createElement("span", { className: "av-day__line" }), /* @__PURE__ */ import_react22.default.createElement("span", { className: "av-day__dot" })), /* @__PURE__ */ import_react22.default.createElement("div", { className: "av-day__main" }, /* @__PURE__ */ import_react22.default.createElement("h3", { className: "av-day__title" }, title), /* @__PURE__ */ import_react22.default.createElement("div", { className: "av-day__text" }, children), (overnight || transport) && /* @__PURE__ */ import_react22.default.createElement("dl", { className: "av-day__meta" }, [[L.overnight, overnight], [L.transport, transport]].filter((x) => x[1]).map(([k, v]) => /* @__PURE__ */ import_react22.default.createElement("div", { key: k }, /* @__PURE__ */ import_react22.default.createElement("dt", null, k), /* @__PURE__ */ import_react22.default.createElement("dd", null, v))))));
  }

  // project/components/conversion/EnquiryForm.jsx
  var import_react23 = __toESM(require_react_shim());
  var cx23 = (...a) => a.filter(Boolean).join(" ");
  var D = {
    eyebrow: "Start planning",
    title: "Tell us about your journey",
    intro: "Share a few details and a China specialist will reply within one working day with ideas, not a sales script.",
    name: "Full name",
    email: "Email",
    phone: "Phone or WhatsApp",
    interests: "What draws you to China?",
    month: "When would you like to travel?",
    travellers: "Travellers",
    budget: "Budget per person",
    message: "Anything else we should know?",
    consent: "I agree to be contacted about this enquiry.",
    submit: "Send enquiry",
    note: "No payment needed. We never share your details.",
    required: "Please fill this in.",
    email_bad: "Please enter a valid email.",
    thanks_title: "Thank you \u2014 we have your enquiry",
    thanks: "A specialist will email you within one working day."
  };
  function EnquiryForm({
    labels = {},
    interests = ["Rivers & cruises", "Ancient cities", "Food & tea", "Mountains", "Wildlife", "Family"],
    months = ["Any time", "Spring", "Summer", "Autumn", "Winter"],
    travellers = ["1", "2", "3\u20134", "5+"],
    budgets = ["Under $5,000", "$5,000\u201310,000", "$10,000\u201320,000", "$20,000+"],
    phone,
    variant = "plain",
    onSubmit,
    className,
    style
  }) {
    const L = { ...D, ...labels };
    const [v, setV] = import_react23.default.useState({ interests: [] });
    const [err, setErr] = import_react23.default.useState({});
    const [sent, setSent] = import_react23.default.useState(false);
    const set = (k) => (e) => setV({ ...v, [k]: e && e.target ? e.target.value : e });
    const toggle = (t) => setV({ ...v, interests: v.interests.includes(t) ? v.interests.filter((x) => x !== t) : [...v.interests, t] });
    const submit = (e) => {
      e.preventDefault();
      const E = {};
      if (!v.name) E.name = L.required;
      if (!v.email) E.email = L.required;
      else if (!/^\S+@\S+\.\S+$/.test(v.email)) E.email = L.email_bad;
      setErr(E);
      if (Object.keys(E).length) return;
      setSent(true);
      onSubmit && onSubmit(v);
    };
    const brand = variant === "brand";
    return /* @__PURE__ */ import_react23.default.createElement("form", { noValidate: true, onSubmit: submit, className: cx23("av-enquiry", brand && "av-enquiry--brand av-onbrand", className), style }, /* @__PURE__ */ import_react23.default.createElement("div", { className: "av-enquiry__head" }, L.eyebrow && /* @__PURE__ */ import_react23.default.createElement("p", { className: "av-eyebrow" }, L.eyebrow), /* @__PURE__ */ import_react23.default.createElement("h2", { className: "av-enquiry__title" }, sent ? L.thanks_title : L.title), /* @__PURE__ */ import_react23.default.createElement("p", { className: "av-enquiry__intro" }, sent ? L.thanks : L.intro)), !sent && /* @__PURE__ */ import_react23.default.createElement(import_react23.default.Fragment, null, /* @__PURE__ */ import_react23.default.createElement("div", { className: "av-enquiry__grid" }, /* @__PURE__ */ import_react23.default.createElement(Input, { label: L.name, required: true, value: v.name || "", onChange: set("name"), error: err.name, autoComplete: "name" }), /* @__PURE__ */ import_react23.default.createElement(Input, { label: L.email, type: "email", required: true, value: v.email || "", onChange: set("email"), error: err.email, autoComplete: "email" }), /* @__PURE__ */ import_react23.default.createElement(Input, { label: L.phone, type: "tel", value: v.phone || "", onChange: set("phone"), autoComplete: "tel" }), /* @__PURE__ */ import_react23.default.createElement(Select, { label: L.travellers, placeholder: "\u2014", options: travellers, value: v.travellers, onChange: set("travellers") }), /* @__PURE__ */ import_react23.default.createElement("fieldset", { className: "av-field av-enquiry__full" }, /* @__PURE__ */ import_react23.default.createElement("legend", { className: "av-field__label" }, L.interests), /* @__PURE__ */ import_react23.default.createElement("div", { className: "av-enquiry__tags" }, interests.map((t) => /* @__PURE__ */ import_react23.default.createElement(Tag, { key: t, selected: v.interests.includes(t), onClick: () => toggle(t) }, t)))), /* @__PURE__ */ import_react23.default.createElement(Select, { label: L.month, placeholder: "\u2014", options: months, value: v.month, onChange: set("month") }), /* @__PURE__ */ import_react23.default.createElement(Select, { label: L.budget, placeholder: "\u2014", options: budgets, value: v.budget, onChange: set("budget") }), /* @__PURE__ */ import_react23.default.createElement(Input, { className: "av-enquiry__full", label: L.message, multiline: true, rows: 4, value: v.message || "", onChange: set("message") })), /* @__PURE__ */ import_react23.default.createElement(Checkbox, { label: L.consent, checked: !!v.consent, onChange: (c) => setV({ ...v, consent: c }) }), /* @__PURE__ */ import_react23.default.createElement("div", { className: "av-enquiry__foot" }, /* @__PURE__ */ import_react23.default.createElement("span", { className: "av-enquiry__note" }, L.note, phone && /* @__PURE__ */ import_react23.default.createElement(import_react23.default.Fragment, null, " \xB7 ", /* @__PURE__ */ import_react23.default.createElement("a", { href: "tel:" + phone.replace(/[^+0-9]/g, "") }, phone))), /* @__PURE__ */ import_react23.default.createElement(Button, { type: "submit", variant: brand ? "accent" : "primary", size: "lg", arrow: true, disabled: !v.consent }, L.submit))));
  }

  // project/components/conversion/PlanningBand.jsx
  var import_react24 = __toESM(require_react_shim());
  var cx24 = (...a) => a.filter(Boolean).join(" ");
  function PlanningBand({ eyebrow = "Tailor-made", title = "Every journey starts with a conversation", text, cta = "Start planning", onCta, href, secondary, onSecondary, phone, phoneLabel = "Or call us", image, className, style }) {
    return /* @__PURE__ */ import_react24.default.createElement("section", { className: cx24("av-plan", image && "av-plan--image", className), style: { ...image ? { backgroundImage: "url(" + image + ")" } : null, ...style } }, /* @__PURE__ */ import_react24.default.createElement("div", null, eyebrow && /* @__PURE__ */ import_react24.default.createElement("p", { className: "av-eyebrow av-plan__eyebrow" }, eyebrow), /* @__PURE__ */ import_react24.default.createElement("h2", { className: "av-plan__title" }, title), text && /* @__PURE__ */ import_react24.default.createElement("p", { className: "av-plan__text" }, text)), /* @__PURE__ */ import_react24.default.createElement("div", { className: "av-plan__actions" }, /* @__PURE__ */ import_react24.default.createElement(Button, { variant: "accent", size: "lg", arrow: true, href, onClick: onCta }, cta), secondary && /* @__PURE__ */ import_react24.default.createElement(Button, { variant: "link", onBrand: true, onClick: onSecondary }, secondary), phone && /* @__PURE__ */ import_react24.default.createElement("span", { className: "av-plan__phone" }, phoneLabel, " ", /* @__PURE__ */ import_react24.default.createElement("a", { href: "tel:" + phone.replace(/[^+0-9]/g, "") }, phone))));
  }

  // project/components/conversion/ProcessSteps.jsx
  var import_react25 = __toESM(require_react_shim());
  var cx25 = (...a) => a.filter(Boolean).join(" ");
  function ProcessSteps({ steps = [], variant = "row", className, style }) {
    return /* @__PURE__ */ import_react25.default.createElement("ol", { className: cx25("av-steps", "av-steps--" + variant, className), style }, steps.map((s, i) => /* @__PURE__ */ import_react25.default.createElement("li", { key: i, className: "av-steps__item" }, /* @__PURE__ */ import_react25.default.createElement("span", { className: "av-steps__num", "aria-hidden": "true" }, String(i + 1).padStart(2, "0")), /* @__PURE__ */ import_react25.default.createElement("h3", { className: "av-steps__title" }, s.title), s.text && /* @__PURE__ */ import_react25.default.createElement("p", { className: "av-steps__text" }, s.text), s.meta && /* @__PURE__ */ import_react25.default.createElement("span", { className: "av-steps__meta" }, s.meta))));
  }

  // project/components/conversion/TrustBar.jsx
  var import_react26 = __toESM(require_react_shim());
  var cx26 = (...a) => a.filter(Boolean).join(" ");
  function TrustBar({ title, items = [], rating, variant = "plain", className, style }) {
    return /* @__PURE__ */ import_react26.default.createElement("section", { className: cx26("av-trust", variant === "tinted" && "av-trust--tinted", className), style, "aria-label": title || "Recognition" }, title && /* @__PURE__ */ import_react26.default.createElement("p", { className: "av-eyebrow av-trust__title" }, title), /* @__PURE__ */ import_react26.default.createElement("div", { className: "av-trust__row" }, items.map((it, i) => /* @__PURE__ */ import_react26.default.createElement("div", { key: i, className: "av-trust__item" }, it.logo ? /* @__PURE__ */ import_react26.default.createElement("img", { className: "av-trust__logo", src: it.logo, alt: it.label }) : /* @__PURE__ */ import_react26.default.createElement("span", { className: "av-trust__name" }, it.label), it.detail && /* @__PURE__ */ import_react26.default.createElement("span", { className: "av-trust__detail" }, it.detail))), rating && /* @__PURE__ */ import_react26.default.createElement("div", { className: "av-trust__item" }, /* @__PURE__ */ import_react26.default.createElement("div", { className: "av-trust__rating" }, /* @__PURE__ */ import_react26.default.createElement("span", { className: "av-trust__score" }, rating.score), /* @__PURE__ */ import_react26.default.createElement("span", { className: "av-trust__stars", "aria-hidden": "true" }, "\u2605\u2605\u2605\u2605\u2605")), /* @__PURE__ */ import_react26.default.createElement("span", { className: "av-trust__detail" }, rating.label))));
  }

  // project/components/conversion/BentoGrid.jsx
  var import_react27 = __toESM(require_react_shim());
  var cx27 = (...a) => a.filter(Boolean).join(" ");
  function BentoGrid({ items = [], className, style }) {
    return /* @__PURE__ */ import_react27.default.createElement("div", { className: cx27("av-bento", className), style }, items.map((it, i) => {
      const T = it.href ? "a" : "div";
      return /* @__PURE__ */ import_react27.default.createElement(T, { key: i, href: it.href, className: cx27("av-bento__tile", it.size && it.size !== "s" && "av-bento__tile--" + it.size, !it.image && "av-bento__tile--text") }, it.image && /* @__PURE__ */ import_react27.default.createElement("img", { src: it.image, alt: "", loading: "lazy" }), /* @__PURE__ */ import_react27.default.createElement("div", { className: "av-bento__cap" }, it.eyebrow && /* @__PURE__ */ import_react27.default.createElement("span", { className: "av-bento__eyebrow" }, it.eyebrow), /* @__PURE__ */ import_react27.default.createElement("h3", { className: "av-bento__title" }, it.title), it.meta && /* @__PURE__ */ import_react27.default.createElement("span", { className: "av-bento__meta" }, it.meta)));
    }));
  }
  return __toCommonJS(entry_exports);
})();
window.Ds_9df278 = Object.assign(window.Ds_9df278 || {}, __av);
