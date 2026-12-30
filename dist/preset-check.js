// Generated from tokens/preset-manifest.schema.json
var S = (o, t) => () => (t || o((t = { exports: {} }).exports, t), t.exports);
var F = S(T => {
    "use strict";
    Object.defineProperty(T, "__esModule", { value: !0 });
    function E(o) { let t = o.length, y = 0, v = 0, h; for (; v < t;)
        y++, h = o.charCodeAt(v++), h >= 55296 && h <= 56319 && v < t && (h = o.charCodeAt(v), (h & 64512) === 56320 && v++); return y; }
    T.default = E;
    E.code = 'require("ajv/dist/runtime/ucs2length").default';
});
var D = S((Z, R) => {
    "use strict";
    var I = Object.prototype, H = I.hasOwnProperty;
    R.exports = function o(t, y) { if (t === y)
        return !0; if (t && y && typeof t == "object" && typeof y == "object") {
        if (t.constructor !== y.constructor)
            return !1;
        var v, h, j;
        if (Array.isArray(t)) {
            if (v = t.length, v != y.length)
                return !1;
            for (h = v; h-- !== 0;)
                if (!o(t[h], y[h]))
                    return !1;
            return !0;
        }
        if (t.constructor === RegExp)
            return t.source === y.source && t.flags === y.flags;
        if (t.valueOf !== I.valueOf && typeof t.valueOf == "function" && typeof y.valueOf == "function")
            return t.valueOf() === y.valueOf();
        if (t.toString !== I.toString && typeof t.toString == "function" && typeof y.toString == "function")
            return t.toString() === y.toString();
        if (j = Object.keys(t), v = j.length, v !== Object.keys(y).length)
            return !1;
        for (h = v; h-- !== 0;)
            if (!H.call(y, j[h]))
                return !1;
        for (h = v; h-- !== 0;) {
            var r = j[h];
            if (!o(t[r], y[r]))
                return !1;
        }
        return !0;
    } return t !== t && y !== y; };
});
var B = S(W => {
    "use strict";
    Object.defineProperty(W, "__esModule", { value: !0 });
    var M = D();
    M.code = 'require("ajv/dist/runtime/equal").default';
    W.default = M;
});
var re = s, te = s, P = { $schema: "http://json-schema.org/draft-07/schema#", title: "wskit shareable preset v1", type: "object", additionalProperties: !1, required: ["version", "kind", "id", "name", "compatibility", "theme", "layout", "profile", "safety"], properties: { version: { const: 1 }, kind: { const: "wskit.preset" }, id: { type: "string", pattern: "^[a-z][a-z0-9-]{2,64}$" }, name: { type: "string", minLength: 2, maxLength: 80, pattern: "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$" }, author: { type: "string", maxLength: 120, pattern: "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$" }, description: { type: "string", maxLength: 600, pattern: "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$" }, compatibility: { type: "object", additionalProperties: !1, required: ["minWskitVersion"], properties: { minWskitVersion: { type: "string", pattern: "^(0|[1-9][0-9]{0,5})([.](0|[1-9][0-9]{0,5})){2}$" }, apps: { type: "array", items: { enum: ["wskit", "linqtab", "tundeck", "onecommander", "terminal", "editor"] }, uniqueItems: !0, minItems: 1 } } }, theme: { $ref: "appearance.schema.json" }, layout: { type: "object", additionalProperties: !1, required: ["panel", "launcher"], properties: { panel: { enum: ["top", "bottom", "left", "right", "hidden"] }, launcher: { enum: ["center", "top", "left", "hidden"] }, dock: { enum: ["none", "bottom", "left", "right"] }, wallpaper: { enum: ["aurora", "dusk", "linen", "midnight", "solid"] }, widgets: { type: "array", items: { enum: ["clock", "media", "system", "workspaces", "weather"] }, uniqueItems: !0 } } }, profile: { type: "object", additionalProperties: !1, required: ["name", "behavior"], properties: { name: { type: "string", minLength: 2, maxLength: 80, pattern: "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$" }, behavior: { enum: ["work", "game", "studio", "quiet", "custom"] } } }, preview: { type: "object", additionalProperties: !1, properties: { accent: { type: "string", pattern: "^#[0-9a-fA-F]{6}$" } } }, safety: { type: "object", additionalProperties: !1, required: ["arbitraryCode", "networkPolicy", "preserveLocalConfig", "rollback"], properties: { arbitraryCode: { const: !1 }, networkPolicy: { const: "none" }, preserveLocalConfig: { type: "array", items: { enum: ["network", "credentials", "hotkeys", "profiles", "app-data"] }, uniqueItems: !0, minItems: 5 }, rollback: { const: "required" } } } } }, V = { $schema: "http://json-schema.org/draft-07/schema#", title: "wskit appearance v1", type: "object", additionalProperties: !1, properties: { version: { const: 1 }, preset: { enum: ["glass", "graphite", "porcelain", "oled", "contrast"] }, density: { enum: ["normal", "compact"] }, accent: { enum: ["auto", "aqua", "blue", "violet", "amber", "rose"] }, radius: { enum: [4, 6, 8] }, blur: { type: "integer", minimum: 0, maximum: 48 }, transparency: { type: "boolean" }, motion: { type: "boolean" } }, required: ["version", "preset", "density", "accent", "radius", "blur", "transparency", "motion"] }, n = Object.prototype.hasOwnProperty, q = F().default, z = B().default, J = new RegExp("^[a-z][a-z0-9-]{2,64}$", "u"), A = new RegExp("^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$", "u"), K = new RegExp("^(0|[1-9][0-9]{0,5})([.](0|[1-9][0-9]{0,5})){2}$", "u"), Q = new RegExp("^#[0-9a-fA-F]{6}$", "u");
function s(o, { instancePath: t = "", parentData: y, parentDataProperty: v, rootData: h = o } = {}) { let j = null, r = 0; if (r === 0)
    if (o && typeof o == "object" && !Array.isArray(o)) {
        let b;
        if ((o.version === void 0 || !n.call(o, "version")) && (b = "version") || (o.kind === void 0 || !n.call(o, "kind")) && (b = "kind") || (o.id === void 0 || !n.call(o, "id")) && (b = "id") || (o.name === void 0 || !n.call(o, "name")) && (b = "name") || (o.compatibility === void 0 || !n.call(o, "compatibility")) && (b = "compatibility") || (o.theme === void 0 || !n.call(o, "theme")) && (b = "theme") || (o.layout === void 0 || !n.call(o, "layout")) && (b = "layout") || (o.profile === void 0 || !n.call(o, "profile")) && (b = "profile") || (o.safety === void 0 || !n.call(o, "safety")) && (b = "safety"))
            return s.errors = [{ instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: b }, message: "must have required property '" + b + "'" }], !1;
        {
            let G = r;
            for (let e of Object.keys(o))
                if (!n.call(P.properties, e)) {
                    return s.errors = [{ instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: e }, message: "must NOT have additional properties" }], !1;
                    break;
                }
            if (G === r) {
                if (o.version !== void 0 && n.call(o, "version")) {
                    let e = r;
                    if (o.version !== 1)
                        return s.errors = [{ instancePath: t + "/version", schemaPath: "#/properties/version/const", keyword: "const", params: { allowedValue: 1 }, message: "must be equal to constant" }], !1;
                    var u = e === r;
                }
                else
                    var u = !0;
                if (u) {
                    if (o.kind !== void 0 && n.call(o, "kind")) {
                        let e = r;
                        if (o.kind !== "wskit.preset")
                            return s.errors = [{ instancePath: t + "/kind", schemaPath: "#/properties/kind/const", keyword: "const", params: { allowedValue: "wskit.preset" }, message: "must be equal to constant" }], !1;
                        var u = e === r;
                    }
                    else
                        var u = !0;
                    if (u) {
                        if (o.id !== void 0 && n.call(o, "id")) {
                            let e = o.id, m = r;
                            if (r === m)
                                if (typeof e == "string") {
                                    if (!J.test(e))
                                        return s.errors = [{ instancePath: t + "/id", schemaPath: "#/properties/id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9-]{2,64}$" }, message: 'must match pattern "^[a-z][a-z0-9-]{2,64}$"' }], !1;
                                }
                                else
                                    return s.errors = [{ instancePath: t + "/id", schemaPath: "#/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                            var u = m === r;
                        }
                        else
                            var u = !0;
                        if (u) {
                            if (o.name !== void 0 && n.call(o, "name")) {
                                let e = o.name, m = r;
                                if (r === m)
                                    if (typeof e == "string") {
                                        if (q(e) > 80)
                                            return s.errors = [{ instancePath: t + "/name", schemaPath: "#/properties/name/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" }], !1;
                                        if (q(e) < 2)
                                            return s.errors = [{ instancePath: t + "/name", schemaPath: "#/properties/name/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }], !1;
                                        if (!A.test(e))
                                            return s.errors = [{ instancePath: t + "/name", schemaPath: "#/properties/name/pattern", keyword: "pattern", params: { pattern: "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$" }, message: 'must match pattern "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$"' }], !1;
                                    }
                                    else
                                        return s.errors = [{ instancePath: t + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                var u = m === r;
                            }
                            else
                                var u = !0;
                            if (u) {
                                if (o.author !== void 0 && n.call(o, "author")) {
                                    let e = o.author, m = r;
                                    if (r === m)
                                        if (typeof e == "string") {
                                            if (q(e) > 120)
                                                return s.errors = [{ instancePath: t + "/author", schemaPath: "#/properties/author/maxLength", keyword: "maxLength", params: { limit: 120 }, message: "must NOT have more than 120 characters" }], !1;
                                            if (!A.test(e))
                                                return s.errors = [{ instancePath: t + "/author", schemaPath: "#/properties/author/pattern", keyword: "pattern", params: { pattern: "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$" }, message: 'must match pattern "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$"' }], !1;
                                        }
                                        else
                                            return s.errors = [{ instancePath: t + "/author", schemaPath: "#/properties/author/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                    var u = m === r;
                                }
                                else
                                    var u = !0;
                                if (u) {
                                    if (o.description !== void 0 && n.call(o, "description")) {
                                        let e = o.description, m = r;
                                        if (r === m)
                                            if (typeof e == "string") {
                                                if (q(e) > 600)
                                                    return s.errors = [{ instancePath: t + "/description", schemaPath: "#/properties/description/maxLength", keyword: "maxLength", params: { limit: 600 }, message: "must NOT have more than 600 characters" }], !1;
                                                if (!A.test(e))
                                                    return s.errors = [{ instancePath: t + "/description", schemaPath: "#/properties/description/pattern", keyword: "pattern", params: { pattern: "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$" }, message: 'must match pattern "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$"' }], !1;
                                            }
                                            else
                                                return s.errors = [{ instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                        var u = m === r;
                                    }
                                    else
                                        var u = !0;
                                    if (u) {
                                        if (o.compatibility !== void 0 && n.call(o, "compatibility")) {
                                            let e = o.compatibility, m = r;
                                            if (r === m)
                                                if (e && typeof e == "object" && !Array.isArray(e)) {
                                                    let d;
                                                    if ((e.minWskitVersion === void 0 || !n.call(e, "minWskitVersion")) && (d = "minWskitVersion"))
                                                        return s.errors = [{ instancePath: t + "/compatibility", schemaPath: "#/properties/compatibility/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], !1;
                                                    {
                                                        let f = r;
                                                        for (let a of Object.keys(e))
                                                            if (!(a === "minWskitVersion" || a === "apps")) {
                                                                return s.errors = [{ instancePath: t + "/compatibility", schemaPath: "#/properties/compatibility/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" }], !1;
                                                                break;
                                                            }
                                                        if (f === r) {
                                                            if (e.minWskitVersion !== void 0 && n.call(e, "minWskitVersion")) {
                                                                let a = e.minWskitVersion, i = r;
                                                                if (r === i)
                                                                    if (typeof a == "string") {
                                                                        if (!K.test(a))
                                                                            return s.errors = [{ instancePath: t + "/compatibility/minWskitVersion", schemaPath: "#/properties/compatibility/properties/minWskitVersion/pattern", keyword: "pattern", params: { pattern: "^(0|[1-9][0-9]{0,5})([.](0|[1-9][0-9]{0,5})){2}$" }, message: 'must match pattern "^(0|[1-9][0-9]{0,5})([.](0|[1-9][0-9]{0,5})){2}$"' }], !1;
                                                                    }
                                                                    else
                                                                        return s.errors = [{ instancePath: t + "/compatibility/minWskitVersion", schemaPath: "#/properties/compatibility/properties/minWskitVersion/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                var L = i === r;
                                                            }
                                                            else
                                                                var L = !0;
                                                            if (L)
                                                                if (e.apps !== void 0 && n.call(e, "apps")) {
                                                                    let a = e.apps, i = r;
                                                                    if (r === i)
                                                                        if (Array.isArray(a)) {
                                                                            if (a.length < 1)
                                                                                return s.errors = [{ instancePath: t + "/compatibility/apps", schemaPath: "#/properties/compatibility/properties/apps/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" }], !1;
                                                                            {
                                                                                var $ = !0;
                                                                                let _ = a.length;
                                                                                for (let p = 0; p < _; p++) {
                                                                                    let l = a[p], O = r;
                                                                                    if (!(l === "wskit" || l === "linqtab" || l === "tundeck" || l === "onecommander" || l === "terminal" || l === "editor"))
                                                                                        return s.errors = [{ instancePath: t + "/compatibility/apps/" + p, schemaPath: "#/properties/compatibility/properties/apps/items/enum", keyword: "enum", params: { allowedValues: P.properties.compatibility.properties.apps.items.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                                    var $ = O === r;
                                                                                    if (!$)
                                                                                        break;
                                                                                }
                                                                                if ($) {
                                                                                    let p = a.length, l;
                                                                                    if (p > 1) {
                                                                                        e: for (; p--;)
                                                                                            for (l = p; l--;)
                                                                                                if (z(a[p], a[l])) {
                                                                                                    return s.errors = [{ instancePath: t + "/compatibility/apps", schemaPath: "#/properties/compatibility/properties/apps/uniqueItems", keyword: "uniqueItems", params: { i: p, j: l }, message: "must NOT have duplicate items (items ## " + l + " and " + p + " are identical)" }], !1;
                                                                                                    break e;
                                                                                                }
                                                                                    }
                                                                                }
                                                                            }
                                                                        }
                                                                        else
                                                                            return s.errors = [{ instancePath: t + "/compatibility/apps", schemaPath: "#/properties/compatibility/properties/apps/type", keyword: "type", params: { type: "array" }, message: "must be array" }], !1;
                                                                    var L = i === r;
                                                                }
                                                                else
                                                                    var L = !0;
                                                        }
                                                    }
                                                }
                                                else
                                                    return s.errors = [{ instancePath: t + "/compatibility", schemaPath: "#/properties/compatibility/type", keyword: "type", params: { type: "object" }, message: "must be object" }], !1;
                                            var u = m === r;
                                        }
                                        else
                                            var u = !0;
                                        if (u) {
                                            if (o.theme !== void 0 && n.call(o, "theme")) {
                                                let e = o.theme, m = r;
                                                if (r === r)
                                                    if (e && typeof e == "object" && !Array.isArray(e)) {
                                                        let f;
                                                        if ((e.version === void 0 || !n.call(e, "version")) && (f = "version") || (e.preset === void 0 || !n.call(e, "preset")) && (f = "preset") || (e.density === void 0 || !n.call(e, "density")) && (f = "density") || (e.accent === void 0 || !n.call(e, "accent")) && (f = "accent") || (e.radius === void 0 || !n.call(e, "radius")) && (f = "radius") || (e.blur === void 0 || !n.call(e, "blur")) && (f = "blur") || (e.transparency === void 0 || !n.call(e, "transparency")) && (f = "transparency") || (e.motion === void 0 || !n.call(e, "motion")) && (f = "motion"))
                                                            return s.errors = [{ instancePath: t + "/theme", schemaPath: "appearance.schema.json/required", keyword: "required", params: { missingProperty: f }, message: "must have required property '" + f + "'" }], !1;
                                                        {
                                                            let a = r;
                                                            for (let i of Object.keys(e))
                                                                if (!(i === "version" || i === "preset" || i === "density" || i === "accent" || i === "radius" || i === "blur" || i === "transparency" || i === "motion")) {
                                                                    return s.errors = [{ instancePath: t + "/theme", schemaPath: "appearance.schema.json/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" }], !1;
                                                                    break;
                                                                }
                                                            if (a === r) {
                                                                if (e.version !== void 0 && n.call(e, "version")) {
                                                                    let i = r;
                                                                    if (e.version !== 1)
                                                                        return s.errors = [{ instancePath: t + "/theme/version", schemaPath: "appearance.schema.json/properties/version/const", keyword: "const", params: { allowedValue: 1 }, message: "must be equal to constant" }], !1;
                                                                    var c = i === r;
                                                                }
                                                                else
                                                                    var c = !0;
                                                                if (c) {
                                                                    if (e.preset !== void 0 && n.call(e, "preset")) {
                                                                        let i = e.preset, k = r;
                                                                        if (!(i === "glass" || i === "graphite" || i === "porcelain" || i === "oled" || i === "contrast"))
                                                                            return s.errors = [{ instancePath: t + "/theme/preset", schemaPath: "appearance.schema.json/properties/preset/enum", keyword: "enum", params: { allowedValues: V.properties.preset.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                        var c = k === r;
                                                                    }
                                                                    else
                                                                        var c = !0;
                                                                    if (c) {
                                                                        if (e.density !== void 0 && n.call(e, "density")) {
                                                                            let i = e.density, k = r;
                                                                            if (!(i === "normal" || i === "compact"))
                                                                                return s.errors = [{ instancePath: t + "/theme/density", schemaPath: "appearance.schema.json/properties/density/enum", keyword: "enum", params: { allowedValues: V.properties.density.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                            var c = k === r;
                                                                        }
                                                                        else
                                                                            var c = !0;
                                                                        if (c) {
                                                                            if (e.accent !== void 0 && n.call(e, "accent")) {
                                                                                let i = e.accent, k = r;
                                                                                if (!(i === "auto" || i === "aqua" || i === "blue" || i === "violet" || i === "amber" || i === "rose"))
                                                                                    return s.errors = [{ instancePath: t + "/theme/accent", schemaPath: "appearance.schema.json/properties/accent/enum", keyword: "enum", params: { allowedValues: V.properties.accent.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                                var c = k === r;
                                                                            }
                                                                            else
                                                                                var c = !0;
                                                                            if (c) {
                                                                                if (e.radius !== void 0 && n.call(e, "radius")) {
                                                                                    let i = e.radius, k = r;
                                                                                    if (!(i === 4 || i === 6 || i === 8))
                                                                                        return s.errors = [{ instancePath: t + "/theme/radius", schemaPath: "appearance.schema.json/properties/radius/enum", keyword: "enum", params: { allowedValues: V.properties.radius.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                                    var c = k === r;
                                                                                }
                                                                                else
                                                                                    var c = !0;
                                                                                if (c) {
                                                                                    if (e.blur !== void 0 && n.call(e, "blur")) {
                                                                                        let i = e.blur, k = r;
                                                                                        if (!(typeof i == "number" && !(i % 1) && !isNaN(i) && isFinite(i)))
                                                                                            return s.errors = [{ instancePath: t + "/theme/blur", schemaPath: "appearance.schema.json/properties/blur/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }], !1;
                                                                                        if (r === k && typeof i == "number" && isFinite(i)) {
                                                                                            if (i > 48 || isNaN(i))
                                                                                                return s.errors = [{ instancePath: t + "/theme/blur", schemaPath: "appearance.schema.json/properties/blur/maximum", keyword: "maximum", params: { comparison: "<=", limit: 48 }, message: "must be <= 48" }], !1;
                                                                                            if (i < 0 || isNaN(i))
                                                                                                return s.errors = [{ instancePath: t + "/theme/blur", schemaPath: "appearance.schema.json/properties/blur/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }], !1;
                                                                                        }
                                                                                        var c = k === r;
                                                                                    }
                                                                                    else
                                                                                        var c = !0;
                                                                                    if (c) {
                                                                                        if (e.transparency !== void 0 && n.call(e, "transparency")) {
                                                                                            let i = r;
                                                                                            if (typeof e.transparency != "boolean")
                                                                                                return s.errors = [{ instancePath: t + "/theme/transparency", schemaPath: "appearance.schema.json/properties/transparency/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }], !1;
                                                                                            var c = i === r;
                                                                                        }
                                                                                        else
                                                                                            var c = !0;
                                                                                        if (c)
                                                                                            if (e.motion !== void 0 && n.call(e, "motion")) {
                                                                                                let i = r;
                                                                                                if (typeof e.motion != "boolean")
                                                                                                    return s.errors = [{ instancePath: t + "/theme/motion", schemaPath: "appearance.schema.json/properties/motion/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }], !1;
                                                                                                var c = i === r;
                                                                                            }
                                                                                            else
                                                                                                var c = !0;
                                                                                    }
                                                                                }
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                    }
                                                    else
                                                        return s.errors = [{ instancePath: t + "/theme", schemaPath: "appearance.schema.json/type", keyword: "type", params: { type: "object" }, message: "must be object" }], !1;
                                                var u = m === r;
                                            }
                                            else
                                                var u = !0;
                                            if (u) {
                                                if (o.layout !== void 0 && n.call(o, "layout")) {
                                                    let e = o.layout, m = r;
                                                    if (r === m)
                                                        if (e && typeof e == "object" && !Array.isArray(e)) {
                                                            let d;
                                                            if ((e.panel === void 0 || !n.call(e, "panel")) && (d = "panel") || (e.launcher === void 0 || !n.call(e, "launcher")) && (d = "launcher"))
                                                                return s.errors = [{ instancePath: t + "/layout", schemaPath: "#/properties/layout/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], !1;
                                                            {
                                                                let f = r;
                                                                for (let a of Object.keys(e))
                                                                    if (!(a === "panel" || a === "launcher" || a === "dock" || a === "wallpaper" || a === "widgets")) {
                                                                        return s.errors = [{ instancePath: t + "/layout", schemaPath: "#/properties/layout/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" }], !1;
                                                                        break;
                                                                    }
                                                                if (f === r) {
                                                                    if (e.panel !== void 0 && n.call(e, "panel")) {
                                                                        let a = e.panel, i = r;
                                                                        if (!(a === "top" || a === "bottom" || a === "left" || a === "right" || a === "hidden"))
                                                                            return s.errors = [{ instancePath: t + "/layout/panel", schemaPath: "#/properties/layout/properties/panel/enum", keyword: "enum", params: { allowedValues: P.properties.layout.properties.panel.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                        var g = i === r;
                                                                    }
                                                                    else
                                                                        var g = !0;
                                                                    if (g) {
                                                                        if (e.launcher !== void 0 && n.call(e, "launcher")) {
                                                                            let a = e.launcher, i = r;
                                                                            if (!(a === "center" || a === "top" || a === "left" || a === "hidden"))
                                                                                return s.errors = [{ instancePath: t + "/layout/launcher", schemaPath: "#/properties/layout/properties/launcher/enum", keyword: "enum", params: { allowedValues: P.properties.layout.properties.launcher.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                            var g = i === r;
                                                                        }
                                                                        else
                                                                            var g = !0;
                                                                        if (g) {
                                                                            if (e.dock !== void 0 && n.call(e, "dock")) {
                                                                                let a = e.dock, i = r;
                                                                                if (!(a === "none" || a === "bottom" || a === "left" || a === "right"))
                                                                                    return s.errors = [{ instancePath: t + "/layout/dock", schemaPath: "#/properties/layout/properties/dock/enum", keyword: "enum", params: { allowedValues: P.properties.layout.properties.dock.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                                var g = i === r;
                                                                            }
                                                                            else
                                                                                var g = !0;
                                                                            if (g) {
                                                                                if (e.wallpaper !== void 0 && n.call(e, "wallpaper")) {
                                                                                    let a = e.wallpaper, i = r;
                                                                                    if (!(a === "aurora" || a === "dusk" || a === "linen" || a === "midnight" || a === "solid"))
                                                                                        return s.errors = [{ instancePath: t + "/layout/wallpaper", schemaPath: "#/properties/layout/properties/wallpaper/enum", keyword: "enum", params: { allowedValues: P.properties.layout.properties.wallpaper.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                                    var g = i === r;
                                                                                }
                                                                                else
                                                                                    var g = !0;
                                                                                if (g)
                                                                                    if (e.widgets !== void 0 && n.call(e, "widgets")) {
                                                                                        let a = e.widgets, i = r;
                                                                                        if (r === i)
                                                                                            if (Array.isArray(a)) {
                                                                                                var x = !0;
                                                                                                let _ = a.length;
                                                                                                for (let p = 0; p < _; p++) {
                                                                                                    let l = a[p], O = r;
                                                                                                    if (!(l === "clock" || l === "media" || l === "system" || l === "workspaces" || l === "weather"))
                                                                                                        return s.errors = [{ instancePath: t + "/layout/widgets/" + p, schemaPath: "#/properties/layout/properties/widgets/items/enum", keyword: "enum", params: { allowedValues: P.properties.layout.properties.widgets.items.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                                                    var x = O === r;
                                                                                                    if (!x)
                                                                                                        break;
                                                                                                }
                                                                                                if (x) {
                                                                                                    let p = a.length, l;
                                                                                                    if (p > 1) {
                                                                                                        e: for (; p--;)
                                                                                                            for (l = p; l--;)
                                                                                                                if (z(a[p], a[l])) {
                                                                                                                    return s.errors = [{ instancePath: t + "/layout/widgets", schemaPath: "#/properties/layout/properties/widgets/uniqueItems", keyword: "uniqueItems", params: { i: p, j: l }, message: "must NOT have duplicate items (items ## " + l + " and " + p + " are identical)" }], !1;
                                                                                                                    break e;
                                                                                                                }
                                                                                                    }
                                                                                                }
                                                                                            }
                                                                                            else
                                                                                                return s.errors = [{ instancePath: t + "/layout/widgets", schemaPath: "#/properties/layout/properties/widgets/type", keyword: "type", params: { type: "array" }, message: "must be array" }], !1;
                                                                                        var g = i === r;
                                                                                    }
                                                                                    else
                                                                                        var g = !0;
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                        else
                                                            return s.errors = [{ instancePath: t + "/layout", schemaPath: "#/properties/layout/type", keyword: "type", params: { type: "object" }, message: "must be object" }], !1;
                                                    var u = m === r;
                                                }
                                                else
                                                    var u = !0;
                                                if (u) {
                                                    if (o.profile !== void 0 && n.call(o, "profile")) {
                                                        let e = o.profile, m = r;
                                                        if (r === m)
                                                            if (e && typeof e == "object" && !Array.isArray(e)) {
                                                                let d;
                                                                if ((e.name === void 0 || !n.call(e, "name")) && (d = "name") || (e.behavior === void 0 || !n.call(e, "behavior")) && (d = "behavior"))
                                                                    return s.errors = [{ instancePath: t + "/profile", schemaPath: "#/properties/profile/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], !1;
                                                                {
                                                                    let f = r;
                                                                    for (let a of Object.keys(e))
                                                                        if (!(a === "name" || a === "behavior")) {
                                                                            return s.errors = [{ instancePath: t + "/profile", schemaPath: "#/properties/profile/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" }], !1;
                                                                            break;
                                                                        }
                                                                    if (f === r) {
                                                                        if (e.name !== void 0 && n.call(e, "name")) {
                                                                            let a = e.name, i = r;
                                                                            if (r === i)
                                                                                if (typeof a == "string") {
                                                                                    if (q(a) > 80)
                                                                                        return s.errors = [{ instancePath: t + "/profile/name", schemaPath: "#/properties/profile/properties/name/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" }], !1;
                                                                                    if (q(a) < 2)
                                                                                        return s.errors = [{ instancePath: t + "/profile/name", schemaPath: "#/properties/profile/properties/name/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }], !1;
                                                                                    if (!A.test(a))
                                                                                        return s.errors = [{ instancePath: t + "/profile/name", schemaPath: "#/properties/profile/properties/name/pattern", keyword: "pattern", params: { pattern: "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$" }, message: 'must match pattern "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$"' }], !1;
                                                                                }
                                                                                else
                                                                                    return s.errors = [{ instancePath: t + "/profile/name", schemaPath: "#/properties/profile/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                            var C = i === r;
                                                                        }
                                                                        else
                                                                            var C = !0;
                                                                        if (C)
                                                                            if (e.behavior !== void 0 && n.call(e, "behavior")) {
                                                                                let a = e.behavior, i = r;
                                                                                if (!(a === "work" || a === "game" || a === "studio" || a === "quiet" || a === "custom"))
                                                                                    return s.errors = [{ instancePath: t + "/profile/behavior", schemaPath: "#/properties/profile/properties/behavior/enum", keyword: "enum", params: { allowedValues: P.properties.profile.properties.behavior.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                                var C = i === r;
                                                                            }
                                                                            else
                                                                                var C = !0;
                                                                    }
                                                                }
                                                            }
                                                            else
                                                                return s.errors = [{ instancePath: t + "/profile", schemaPath: "#/properties/profile/type", keyword: "type", params: { type: "object" }, message: "must be object" }], !1;
                                                        var u = m === r;
                                                    }
                                                    else
                                                        var u = !0;
                                                    if (u) {
                                                        if (o.preview !== void 0 && n.call(o, "preview")) {
                                                            let e = o.preview, m = r;
                                                            if (r === m)
                                                                if (e && typeof e == "object" && !Array.isArray(e)) {
                                                                    let d = r;
                                                                    for (let f of Object.keys(e))
                                                                        if (f !== "accent") {
                                                                            return s.errors = [{ instancePath: t + "/preview", schemaPath: "#/properties/preview/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: f }, message: "must NOT have additional properties" }], !1;
                                                                            break;
                                                                        }
                                                                    if (d === r && e.accent !== void 0 && n.call(e, "accent")) {
                                                                        let f = e.accent;
                                                                        if (r === r)
                                                                            if (typeof f == "string") {
                                                                                if (!Q.test(f))
                                                                                    return s.errors = [{ instancePath: t + "/preview/accent", schemaPath: "#/properties/preview/properties/accent/pattern", keyword: "pattern", params: { pattern: "^#[0-9a-fA-F]{6}$" }, message: 'must match pattern "^#[0-9a-fA-F]{6}$"' }], !1;
                                                                            }
                                                                            else
                                                                                return s.errors = [{ instancePath: t + "/preview/accent", schemaPath: "#/properties/preview/properties/accent/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                    }
                                                                }
                                                                else
                                                                    return s.errors = [{ instancePath: t + "/preview", schemaPath: "#/properties/preview/type", keyword: "type", params: { type: "object" }, message: "must be object" }], !1;
                                                            var u = m === r;
                                                        }
                                                        else
                                                            var u = !0;
                                                        if (u)
                                                            if (o.safety !== void 0 && n.call(o, "safety")) {
                                                                let e = o.safety, m = r;
                                                                if (r === m)
                                                                    if (e && typeof e == "object" && !Array.isArray(e)) {
                                                                        let d;
                                                                        if ((e.arbitraryCode === void 0 || !n.call(e, "arbitraryCode")) && (d = "arbitraryCode") || (e.networkPolicy === void 0 || !n.call(e, "networkPolicy")) && (d = "networkPolicy") || (e.preserveLocalConfig === void 0 || !n.call(e, "preserveLocalConfig")) && (d = "preserveLocalConfig") || (e.rollback === void 0 || !n.call(e, "rollback")) && (d = "rollback"))
                                                                            return s.errors = [{ instancePath: t + "/safety", schemaPath: "#/properties/safety/required", keyword: "required", params: { missingProperty: d }, message: "must have required property '" + d + "'" }], !1;
                                                                        {
                                                                            let f = r;
                                                                            for (let a of Object.keys(e))
                                                                                if (!(a === "arbitraryCode" || a === "networkPolicy" || a === "preserveLocalConfig" || a === "rollback")) {
                                                                                    return s.errors = [{ instancePath: t + "/safety", schemaPath: "#/properties/safety/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" }], !1;
                                                                                    break;
                                                                                }
                                                                            if (f === r) {
                                                                                if (e.arbitraryCode !== void 0 && n.call(e, "arbitraryCode")) {
                                                                                    let a = r;
                                                                                    if (e.arbitraryCode !== !1)
                                                                                        return s.errors = [{ instancePath: t + "/safety/arbitraryCode", schemaPath: "#/properties/safety/properties/arbitraryCode/const", keyword: "const", params: { allowedValue: !1 }, message: "must be equal to constant" }], !1;
                                                                                    var w = a === r;
                                                                                }
                                                                                else
                                                                                    var w = !0;
                                                                                if (w) {
                                                                                    if (e.networkPolicy !== void 0 && n.call(e, "networkPolicy")) {
                                                                                        let a = r;
                                                                                        if (e.networkPolicy !== "none")
                                                                                            return s.errors = [{ instancePath: t + "/safety/networkPolicy", schemaPath: "#/properties/safety/properties/networkPolicy/const", keyword: "const", params: { allowedValue: "none" }, message: "must be equal to constant" }], !1;
                                                                                        var w = a === r;
                                                                                    }
                                                                                    else
                                                                                        var w = !0;
                                                                                    if (w) {
                                                                                        if (e.preserveLocalConfig !== void 0 && n.call(e, "preserveLocalConfig")) {
                                                                                            let a = e.preserveLocalConfig, i = r;
                                                                                            if (r === i)
                                                                                                if (Array.isArray(a)) {
                                                                                                    if (a.length < 5)
                                                                                                        return s.errors = [{ instancePath: t + "/safety/preserveLocalConfig", schemaPath: "#/properties/safety/properties/preserveLocalConfig/minItems", keyword: "minItems", params: { limit: 5 }, message: "must NOT have fewer than 5 items" }], !1;
                                                                                                    {
                                                                                                        var N = !0;
                                                                                                        let _ = a.length;
                                                                                                        for (let p = 0; p < _; p++) {
                                                                                                            let l = a[p], O = r;
                                                                                                            if (!(l === "network" || l === "credentials" || l === "hotkeys" || l === "profiles" || l === "app-data"))
                                                                                                                return s.errors = [{ instancePath: t + "/safety/preserveLocalConfig/" + p, schemaPath: "#/properties/safety/properties/preserveLocalConfig/items/enum", keyword: "enum", params: { allowedValues: P.properties.safety.properties.preserveLocalConfig.items.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                                                            var N = O === r;
                                                                                                            if (!N)
                                                                                                                break;
                                                                                                        }
                                                                                                        if (N) {
                                                                                                            let p = a.length, l;
                                                                                                            if (p > 1) {
                                                                                                                e: for (; p--;)
                                                                                                                    for (l = p; l--;)
                                                                                                                        if (z(a[p], a[l])) {
                                                                                                                            return s.errors = [{ instancePath: t + "/safety/preserveLocalConfig", schemaPath: "#/properties/safety/properties/preserveLocalConfig/uniqueItems", keyword: "uniqueItems", params: { i: p, j: l }, message: "must NOT have duplicate items (items ## " + l + " and " + p + " are identical)" }], !1;
                                                                                                                            break e;
                                                                                                                        }
                                                                                                            }
                                                                                                        }
                                                                                                    }
                                                                                                }
                                                                                                else
                                                                                                    return s.errors = [{ instancePath: t + "/safety/preserveLocalConfig", schemaPath: "#/properties/safety/properties/preserveLocalConfig/type", keyword: "type", params: { type: "array" }, message: "must be array" }], !1;
                                                                                            var w = i === r;
                                                                                        }
                                                                                        else
                                                                                            var w = !0;
                                                                                        if (w)
                                                                                            if (e.rollback !== void 0 && n.call(e, "rollback")) {
                                                                                                let a = r;
                                                                                                if (e.rollback !== "required")
                                                                                                    return s.errors = [{ instancePath: t + "/safety/rollback", schemaPath: "#/properties/safety/properties/rollback/const", keyword: "const", params: { allowedValue: "required" }, message: "must be equal to constant" }], !1;
                                                                                                var w = a === r;
                                                                                            }
                                                                                            else
                                                                                                var w = !0;
                                                                                    }
                                                                                }
                                                                            }
                                                                        }
                                                                    }
                                                                    else
                                                                        return s.errors = [{ instancePath: t + "/safety", schemaPath: "#/properties/safety/type", keyword: "type", params: { type: "object" }, message: "must be object" }], !1;
                                                                var u = m === r;
                                                            }
                                                            else
                                                                var u = !0;
                                                    }
                                                }
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    else
        return s.errors = [{ instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], !1; return s.errors = j, r === 0; }
export { te as default, re as validate };
