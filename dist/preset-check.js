// Generated from tokens/preset-manifest.schema.json
var T = (n, t) => () => (t || n((t = { exports: {} }).exports, t), t.exports);
var R = T(I => {
    "use strict";
    Object.defineProperty(I, "__esModule", { value: !0 });
    function E(n) { let t = n.length, v = 0, k = 0, g; for (; k < t;)
        v++, g = n.charCodeAt(k++), g >= 55296 && g <= 56319 && k < t && (g = n.charCodeAt(k), (g & 64512) === 56320 && k++); return v; }
    I.default = E;
    E.code = 'require("ajv/dist/runtime/ucs2length").default';
});
var B = T((re, M) => {
    "use strict";
    var W = Object.prototype, K = W.hasOwnProperty;
    M.exports = function n(t, v) { if (t === v)
        return !0; if (t && v && typeof t == "object" && typeof v == "object") {
        if (t.constructor !== v.constructor)
            return !1;
        var k, g, _;
        if (Array.isArray(t)) {
            if (k = t.length, k != v.length)
                return !1;
            for (g = k; g-- !== 0;)
                if (!n(t[g], v[g]))
                    return !1;
            return !0;
        }
        if (t.constructor === RegExp)
            return t.source === v.source && t.flags === v.flags;
        if (t.valueOf !== W.valueOf && typeof t.valueOf == "function" && typeof v.valueOf == "function")
            return t.valueOf() === v.valueOf();
        if (t.toString !== W.toString && typeof t.toString == "function" && typeof v.toString == "function")
            return t.toString() === v.toString();
        if (_ = Object.keys(t), k = _.length, k !== Object.keys(v).length)
            return !1;
        for (g = k; g-- !== 0;)
            if (!K.call(v, _[g]))
                return !1;
        for (g = k; g-- !== 0;) {
            var e = _[g];
            if (!n(t[e], v[e]))
                return !1;
        }
        return !0;
    } return t !== t && v !== v; };
});
var H = T(D => {
    "use strict";
    Object.defineProperty(D, "__esModule", { value: !0 });
    var G = B();
    G.code = 'require("ajv/dist/runtime/equal").default';
    D.default = G;
});
var ae = s, se = s, A = { $schema: "http://json-schema.org/draft-07/schema#", title: "wskit shareable preset v1", type: "object", additionalProperties: !1, required: ["version", "kind", "id", "name", "compatibility", "theme", "layout", "profile", "safety"], properties: { version: { const: 1 }, kind: { const: "wskit.preset" }, id: { type: "string", pattern: "^[a-z][a-z0-9-]{2,64}$" }, name: { type: "string", minLength: 2, maxLength: 80, pattern: "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$" }, author: { type: "string", maxLength: 120, pattern: "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$" }, description: { type: "string", maxLength: 600, pattern: "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$" }, compatibility: { type: "object", additionalProperties: !1, required: ["minWskitVersion"], properties: { minWskitVersion: { type: "string", pattern: "^(0|[1-9][0-9]{0,5})([.](0|[1-9][0-9]{0,5})){2}$" }, apps: { type: "array", items: { enum: ["wskit", "linqtab", "tundeck", "onecommander", "terminal", "editor"] }, uniqueItems: !0, minItems: 1 } } }, theme: { $ref: "appearance.schema.json" }, layout: { type: "object", additionalProperties: !1, required: ["panel", "launcher"], properties: { panel: { enum: ["top", "bottom", "left", "right", "hidden"] }, launcher: { enum: ["center", "top", "left", "hidden"] }, dock: { enum: ["none", "bottom", "left", "right"] }, wallpaper: { enum: ["aurora", "dusk", "linen", "midnight", "solid"] }, widgets: { type: "array", items: { enum: ["clock", "media", "system", "workspaces", "weather"] }, uniqueItems: !0 } } }, profile: { type: "object", additionalProperties: !1, required: ["name", "behavior"], properties: { name: { type: "string", minLength: 2, maxLength: 80, pattern: "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$" }, behavior: { enum: ["work", "game", "studio", "quiet", "custom"] } } }, preview: { type: "object", additionalProperties: !1, properties: { accent: { type: "string", pattern: "^#[0-9a-fA-F]{6}$" } } }, safety: { type: "object", additionalProperties: !1, required: ["arbitraryCode", "networkPolicy", "preserveLocalConfig", "rollback"], properties: { arbitraryCode: { const: !1 }, networkPolicy: { const: "none" }, preserveLocalConfig: { type: "array", items: { enum: ["network", "credentials", "hotkeys", "profiles", "app-data"] }, uniqueItems: !0, minItems: 5 }, rollback: { const: "required" } } } } }, $ = { $schema: "http://json-schema.org/draft-07/schema#", title: "wskit appearance v1", type: "object", additionalProperties: !1, properties: { version: { const: 1 }, preset: { enum: ["glass", "graphite", "porcelain", "oled", "contrast"] }, density: { enum: ["normal", "compact"] }, accent: { enum: ["auto", "aqua", "blue", "violet", "amber", "rose"] }, radius: { enum: [0, 4, 6, 8] }, blur: { type: "integer", minimum: 0, maximum: 48 }, transparency: { type: "boolean" }, motion: { type: "boolean" }, surfaceStyle: { enum: ["solid", "glass", "flat", "outline"] }, paletteOverrides: { type: "object", additionalProperties: !1, properties: { canvas: { type: "string", pattern: "^#[0-9A-Fa-f]{6}$" }, paper: { type: "string", pattern: "^#[0-9A-Fa-f]{6}$" }, rail: { type: "string", pattern: "^#[0-9A-Fa-f]{6}$" }, control: { type: "string", pattern: "^#[0-9A-Fa-f]{6}$" }, hover: { type: "string", pattern: "^#[0-9A-Fa-f]{6}$" }, surfaceActive: { type: "string", pattern: "^#[0-9A-Fa-f]{6}$" }, text: { type: "string", pattern: "^#[0-9A-Fa-f]{6}$" }, sub: { type: "string", pattern: "^#[0-9A-Fa-f]{6}$" }, textDisabled: { type: "string", pattern: "^#[0-9A-Fa-f]{6}$" }, edge: { type: "string", pattern: "^#[0-9A-Fa-f]{6}$" }, outline: { type: "string", pattern: "^#[0-9A-Fa-f]{6}$" }, ok: { type: "string", pattern: "^#[0-9A-Fa-f]{6}$" }, warn: { type: "string", pattern: "^#[0-9A-Fa-f]{6}$" }, danger: { type: "string", pattern: "^#[0-9A-Fa-f]{6}$" }, accent: { type: "string", pattern: "^#[0-9A-Fa-f]{6}$" }, onAccent: { type: "string", pattern: "^#[0-9A-Fa-f]{6}$" } } } }, required: ["version", "preset", "density", "accent", "radius", "blur", "transparency", "motion"] }, p = Object.prototype.hasOwnProperty, q = R().default, z = H().default, Q = new RegExp("^[a-z][a-z0-9-]{2,64}$", "u"), V = new RegExp("^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$", "u"), U = new RegExp("^(0|[1-9][0-9]{0,5})([.](0|[1-9][0-9]{0,5})){2}$", "u"), b = new RegExp("^#[0-9A-Fa-f]{6}$", "u"), X = new RegExp("^#[0-9a-fA-F]{6}$", "u");
function s(n, { instancePath: t = "", parentData: v, parentDataProperty: k, rootData: g = n } = {}) { let _ = null, e = 0; if (e === 0)
    if (n && typeof n == "object" && !Array.isArray(n)) {
        let O;
        if ((n.version === void 0 || !p.call(n, "version")) && (O = "version") || (n.kind === void 0 || !p.call(n, "kind")) && (O = "kind") || (n.id === void 0 || !p.call(n, "id")) && (O = "id") || (n.name === void 0 || !p.call(n, "name")) && (O = "name") || (n.compatibility === void 0 || !p.call(n, "compatibility")) && (O = "compatibility") || (n.theme === void 0 || !p.call(n, "theme")) && (O = "theme") || (n.layout === void 0 || !p.call(n, "layout")) && (O = "layout") || (n.profile === void 0 || !p.call(n, "profile")) && (O = "profile") || (n.safety === void 0 || !p.call(n, "safety")) && (O = "safety"))
            return s.errors = [{ instancePath: t, schemaPath: "#/required", keyword: "required", params: { missingProperty: O }, message: "must have required property '" + O + "'" }], !1;
        {
            let J = e;
            for (let r of Object.keys(n))
                if (!p.call(A.properties, r)) {
                    return s.errors = [{ instancePath: t, schemaPath: "#/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: r }, message: "must NOT have additional properties" }], !1;
                    break;
                }
            if (J === e) {
                if (n.version !== void 0 && p.call(n, "version")) {
                    let r = e;
                    if (n.version !== 1)
                        return s.errors = [{ instancePath: t + "/version", schemaPath: "#/properties/version/const", keyword: "const", params: { allowedValue: 1 }, message: "must be equal to constant" }], !1;
                    var c = r === e;
                }
                else
                    var c = !0;
                if (c) {
                    if (n.kind !== void 0 && p.call(n, "kind")) {
                        let r = e;
                        if (n.kind !== "wskit.preset")
                            return s.errors = [{ instancePath: t + "/kind", schemaPath: "#/properties/kind/const", keyword: "const", params: { allowedValue: "wskit.preset" }, message: "must be equal to constant" }], !1;
                        var c = r === e;
                    }
                    else
                        var c = !0;
                    if (c) {
                        if (n.id !== void 0 && p.call(n, "id")) {
                            let r = n.id, d = e;
                            if (e === d)
                                if (typeof r == "string") {
                                    if (!Q.test(r))
                                        return s.errors = [{ instancePath: t + "/id", schemaPath: "#/properties/id/pattern", keyword: "pattern", params: { pattern: "^[a-z][a-z0-9-]{2,64}$" }, message: 'must match pattern "^[a-z][a-z0-9-]{2,64}$"' }], !1;
                                }
                                else
                                    return s.errors = [{ instancePath: t + "/id", schemaPath: "#/properties/id/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                            var c = d === e;
                        }
                        else
                            var c = !0;
                        if (c) {
                            if (n.name !== void 0 && p.call(n, "name")) {
                                let r = n.name, d = e;
                                if (e === d)
                                    if (typeof r == "string") {
                                        if (q(r) > 80)
                                            return s.errors = [{ instancePath: t + "/name", schemaPath: "#/properties/name/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" }], !1;
                                        if (q(r) < 2)
                                            return s.errors = [{ instancePath: t + "/name", schemaPath: "#/properties/name/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }], !1;
                                        if (!V.test(r))
                                            return s.errors = [{ instancePath: t + "/name", schemaPath: "#/properties/name/pattern", keyword: "pattern", params: { pattern: "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$" }, message: 'must match pattern "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$"' }], !1;
                                    }
                                    else
                                        return s.errors = [{ instancePath: t + "/name", schemaPath: "#/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                var c = d === e;
                            }
                            else
                                var c = !0;
                            if (c) {
                                if (n.author !== void 0 && p.call(n, "author")) {
                                    let r = n.author, d = e;
                                    if (e === d)
                                        if (typeof r == "string") {
                                            if (q(r) > 120)
                                                return s.errors = [{ instancePath: t + "/author", schemaPath: "#/properties/author/maxLength", keyword: "maxLength", params: { limit: 120 }, message: "must NOT have more than 120 characters" }], !1;
                                            if (!V.test(r))
                                                return s.errors = [{ instancePath: t + "/author", schemaPath: "#/properties/author/pattern", keyword: "pattern", params: { pattern: "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$" }, message: 'must match pattern "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$"' }], !1;
                                        }
                                        else
                                            return s.errors = [{ instancePath: t + "/author", schemaPath: "#/properties/author/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                    var c = d === e;
                                }
                                else
                                    var c = !0;
                                if (c) {
                                    if (n.description !== void 0 && p.call(n, "description")) {
                                        let r = n.description, d = e;
                                        if (e === d)
                                            if (typeof r == "string") {
                                                if (q(r) > 600)
                                                    return s.errors = [{ instancePath: t + "/description", schemaPath: "#/properties/description/maxLength", keyword: "maxLength", params: { limit: 600 }, message: "must NOT have more than 600 characters" }], !1;
                                                if (!V.test(r))
                                                    return s.errors = [{ instancePath: t + "/description", schemaPath: "#/properties/description/pattern", keyword: "pattern", params: { pattern: "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$" }, message: 'must match pattern "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$"' }], !1;
                                            }
                                            else
                                                return s.errors = [{ instancePath: t + "/description", schemaPath: "#/properties/description/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                        var c = d === e;
                                    }
                                    else
                                        var c = !0;
                                    if (c) {
                                        if (n.compatibility !== void 0 && p.call(n, "compatibility")) {
                                            let r = n.compatibility, d = e;
                                            if (e === d)
                                                if (r && typeof r == "object" && !Array.isArray(r)) {
                                                    let h;
                                                    if ((r.minWskitVersion === void 0 || !p.call(r, "minWskitVersion")) && (h = "minWskitVersion"))
                                                        return s.errors = [{ instancePath: t + "/compatibility", schemaPath: "#/properties/compatibility/required", keyword: "required", params: { missingProperty: h }, message: "must have required property '" + h + "'" }], !1;
                                                    {
                                                        let y = e;
                                                        for (let i of Object.keys(r))
                                                            if (!(i === "minWskitVersion" || i === "apps")) {
                                                                return s.errors = [{ instancePath: t + "/compatibility", schemaPath: "#/properties/compatibility/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" }], !1;
                                                                break;
                                                            }
                                                        if (y === e) {
                                                            if (r.minWskitVersion !== void 0 && p.call(r, "minWskitVersion")) {
                                                                let i = r.minWskitVersion, a = e;
                                                                if (e === a)
                                                                    if (typeof i == "string") {
                                                                        if (!U.test(i))
                                                                            return s.errors = [{ instancePath: t + "/compatibility/minWskitVersion", schemaPath: "#/properties/compatibility/properties/minWskitVersion/pattern", keyword: "pattern", params: { pattern: "^(0|[1-9][0-9]{0,5})([.](0|[1-9][0-9]{0,5})){2}$" }, message: 'must match pattern "^(0|[1-9][0-9]{0,5})([.](0|[1-9][0-9]{0,5})){2}$"' }], !1;
                                                                    }
                                                                    else
                                                                        return s.errors = [{ instancePath: t + "/compatibility/minWskitVersion", schemaPath: "#/properties/compatibility/properties/minWskitVersion/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                var x = a === e;
                                                            }
                                                            else
                                                                var x = !0;
                                                            if (x)
                                                                if (r.apps !== void 0 && p.call(r, "apps")) {
                                                                    let i = r.apps, a = e;
                                                                    if (e === a)
                                                                        if (Array.isArray(i)) {
                                                                            if (i.length < 1)
                                                                                return s.errors = [{ instancePath: t + "/compatibility/apps", schemaPath: "#/properties/compatibility/properties/apps/minItems", keyword: "minItems", params: { limit: 1 }, message: "must NOT have fewer than 1 items" }], !1;
                                                                            {
                                                                                var C = !0;
                                                                                let F = i.length;
                                                                                for (let u = 0; u < F; u++) {
                                                                                    let o = i[u], l = e;
                                                                                    if (!(o === "wskit" || o === "linqtab" || o === "tundeck" || o === "onecommander" || o === "terminal" || o === "editor"))
                                                                                        return s.errors = [{ instancePath: t + "/compatibility/apps/" + u, schemaPath: "#/properties/compatibility/properties/apps/items/enum", keyword: "enum", params: { allowedValues: A.properties.compatibility.properties.apps.items.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                                    var C = l === e;
                                                                                    if (!C)
                                                                                        break;
                                                                                }
                                                                                if (C) {
                                                                                    let u = i.length, o;
                                                                                    if (u > 1) {
                                                                                        e: for (; u--;)
                                                                                            for (o = u; o--;)
                                                                                                if (z(i[u], i[o])) {
                                                                                                    return s.errors = [{ instancePath: t + "/compatibility/apps", schemaPath: "#/properties/compatibility/properties/apps/uniqueItems", keyword: "uniqueItems", params: { i: u, j: o }, message: "must NOT have duplicate items (items ## " + o + " and " + u + " are identical)" }], !1;
                                                                                                    break e;
                                                                                                }
                                                                                    }
                                                                                }
                                                                            }
                                                                        }
                                                                        else
                                                                            return s.errors = [{ instancePath: t + "/compatibility/apps", schemaPath: "#/properties/compatibility/properties/apps/type", keyword: "type", params: { type: "array" }, message: "must be array" }], !1;
                                                                    var x = a === e;
                                                                }
                                                                else
                                                                    var x = !0;
                                                        }
                                                    }
                                                }
                                                else
                                                    return s.errors = [{ instancePath: t + "/compatibility", schemaPath: "#/properties/compatibility/type", keyword: "type", params: { type: "object" }, message: "must be object" }], !1;
                                            var c = d === e;
                                        }
                                        else
                                            var c = !0;
                                        if (c) {
                                            if (n.theme !== void 0 && p.call(n, "theme")) {
                                                let r = n.theme, d = e;
                                                if (e === e)
                                                    if (r && typeof r == "object" && !Array.isArray(r)) {
                                                        let y;
                                                        if ((r.version === void 0 || !p.call(r, "version")) && (y = "version") || (r.preset === void 0 || !p.call(r, "preset")) && (y = "preset") || (r.density === void 0 || !p.call(r, "density")) && (y = "density") || (r.accent === void 0 || !p.call(r, "accent")) && (y = "accent") || (r.radius === void 0 || !p.call(r, "radius")) && (y = "radius") || (r.blur === void 0 || !p.call(r, "blur")) && (y = "blur") || (r.transparency === void 0 || !p.call(r, "transparency")) && (y = "transparency") || (r.motion === void 0 || !p.call(r, "motion")) && (y = "motion"))
                                                            return s.errors = [{ instancePath: t + "/theme", schemaPath: "appearance.schema.json/required", keyword: "required", params: { missingProperty: y }, message: "must have required property '" + y + "'" }], !1;
                                                        {
                                                            let i = e;
                                                            for (let a of Object.keys(r))
                                                                if (!p.call($.properties, a)) {
                                                                    return s.errors = [{ instancePath: t + "/theme", schemaPath: "appearance.schema.json/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: a }, message: "must NOT have additional properties" }], !1;
                                                                    break;
                                                                }
                                                            if (i === e) {
                                                                if (r.version !== void 0 && p.call(r, "version")) {
                                                                    let a = e;
                                                                    if (r.version !== 1)
                                                                        return s.errors = [{ instancePath: t + "/theme/version", schemaPath: "appearance.schema.json/properties/version/const", keyword: "const", params: { allowedValue: 1 }, message: "must be equal to constant" }], !1;
                                                                    var f = a === e;
                                                                }
                                                                else
                                                                    var f = !0;
                                                                if (f) {
                                                                    if (r.preset !== void 0 && p.call(r, "preset")) {
                                                                        let a = r.preset, w = e;
                                                                        if (!(a === "glass" || a === "graphite" || a === "porcelain" || a === "oled" || a === "contrast"))
                                                                            return s.errors = [{ instancePath: t + "/theme/preset", schemaPath: "appearance.schema.json/properties/preset/enum", keyword: "enum", params: { allowedValues: $.properties.preset.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                        var f = w === e;
                                                                    }
                                                                    else
                                                                        var f = !0;
                                                                    if (f) {
                                                                        if (r.density !== void 0 && p.call(r, "density")) {
                                                                            let a = r.density, w = e;
                                                                            if (!(a === "normal" || a === "compact"))
                                                                                return s.errors = [{ instancePath: t + "/theme/density", schemaPath: "appearance.schema.json/properties/density/enum", keyword: "enum", params: { allowedValues: $.properties.density.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                            var f = w === e;
                                                                        }
                                                                        else
                                                                            var f = !0;
                                                                        if (f) {
                                                                            if (r.accent !== void 0 && p.call(r, "accent")) {
                                                                                let a = r.accent, w = e;
                                                                                if (!(a === "auto" || a === "aqua" || a === "blue" || a === "violet" || a === "amber" || a === "rose"))
                                                                                    return s.errors = [{ instancePath: t + "/theme/accent", schemaPath: "appearance.schema.json/properties/accent/enum", keyword: "enum", params: { allowedValues: $.properties.accent.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                                var f = w === e;
                                                                            }
                                                                            else
                                                                                var f = !0;
                                                                            if (f) {
                                                                                if (r.radius !== void 0 && p.call(r, "radius")) {
                                                                                    let a = r.radius, w = e;
                                                                                    if (!(a === 0 || a === 4 || a === 6 || a === 8))
                                                                                        return s.errors = [{ instancePath: t + "/theme/radius", schemaPath: "appearance.schema.json/properties/radius/enum", keyword: "enum", params: { allowedValues: $.properties.radius.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                                    var f = w === e;
                                                                                }
                                                                                else
                                                                                    var f = !0;
                                                                                if (f) {
                                                                                    if (r.blur !== void 0 && p.call(r, "blur")) {
                                                                                        let a = r.blur, w = e;
                                                                                        if (!(typeof a == "number" && !(a % 1) && !isNaN(a) && isFinite(a)))
                                                                                            return s.errors = [{ instancePath: t + "/theme/blur", schemaPath: "appearance.schema.json/properties/blur/type", keyword: "type", params: { type: "integer" }, message: "must be integer" }], !1;
                                                                                        if (e === w && typeof a == "number" && isFinite(a)) {
                                                                                            if (a > 48 || isNaN(a))
                                                                                                return s.errors = [{ instancePath: t + "/theme/blur", schemaPath: "appearance.schema.json/properties/blur/maximum", keyword: "maximum", params: { comparison: "<=", limit: 48 }, message: "must be <= 48" }], !1;
                                                                                            if (a < 0 || isNaN(a))
                                                                                                return s.errors = [{ instancePath: t + "/theme/blur", schemaPath: "appearance.schema.json/properties/blur/minimum", keyword: "minimum", params: { comparison: ">=", limit: 0 }, message: "must be >= 0" }], !1;
                                                                                        }
                                                                                        var f = w === e;
                                                                                    }
                                                                                    else
                                                                                        var f = !0;
                                                                                    if (f) {
                                                                                        if (r.transparency !== void 0 && p.call(r, "transparency")) {
                                                                                            let a = e;
                                                                                            if (typeof r.transparency != "boolean")
                                                                                                return s.errors = [{ instancePath: t + "/theme/transparency", schemaPath: "appearance.schema.json/properties/transparency/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }], !1;
                                                                                            var f = a === e;
                                                                                        }
                                                                                        else
                                                                                            var f = !0;
                                                                                        if (f) {
                                                                                            if (r.motion !== void 0 && p.call(r, "motion")) {
                                                                                                let a = e;
                                                                                                if (typeof r.motion != "boolean")
                                                                                                    return s.errors = [{ instancePath: t + "/theme/motion", schemaPath: "appearance.schema.json/properties/motion/type", keyword: "type", params: { type: "boolean" }, message: "must be boolean" }], !1;
                                                                                                var f = a === e;
                                                                                            }
                                                                                            else
                                                                                                var f = !0;
                                                                                            if (f) {
                                                                                                if (r.surfaceStyle !== void 0 && p.call(r, "surfaceStyle")) {
                                                                                                    let a = r.surfaceStyle, w = e;
                                                                                                    if (!(a === "solid" || a === "glass" || a === "flat" || a === "outline"))
                                                                                                        return s.errors = [{ instancePath: t + "/theme/surfaceStyle", schemaPath: "appearance.schema.json/properties/surfaceStyle/enum", keyword: "enum", params: { allowedValues: $.properties.surfaceStyle.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                                                    var f = w === e;
                                                                                                }
                                                                                                else
                                                                                                    var f = !0;
                                                                                                if (f)
                                                                                                    if (r.paletteOverrides !== void 0 && p.call(r, "paletteOverrides")) {
                                                                                                        let a = r.paletteOverrides, w = e;
                                                                                                        if (e === w)
                                                                                                            if (a && typeof a == "object" && !Array.isArray(a)) {
                                                                                                                let u = e;
                                                                                                                for (let o of Object.keys(a))
                                                                                                                    if (!p.call($.properties.paletteOverrides.properties, o)) {
                                                                                                                        return s.errors = [{ instancePath: t + "/theme/paletteOverrides", schemaPath: "appearance.schema.json/properties/paletteOverrides/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: o }, message: "must NOT have additional properties" }], !1;
                                                                                                                        break;
                                                                                                                    }
                                                                                                                if (u === e) {
                                                                                                                    if (a.canvas !== void 0 && p.call(a, "canvas")) {
                                                                                                                        let o = a.canvas, l = e;
                                                                                                                        if (e === l)
                                                                                                                            if (typeof o == "string") {
                                                                                                                                if (!b.test(o))
                                                                                                                                    return s.errors = [{ instancePath: t + "/theme/paletteOverrides/canvas", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/canvas/pattern", keyword: "pattern", params: { pattern: "^#[0-9A-Fa-f]{6}$" }, message: 'must match pattern "^#[0-9A-Fa-f]{6}$"' }], !1;
                                                                                                                            }
                                                                                                                            else
                                                                                                                                return s.errors = [{ instancePath: t + "/theme/paletteOverrides/canvas", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/canvas/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                                                                        var m = l === e;
                                                                                                                    }
                                                                                                                    else
                                                                                                                        var m = !0;
                                                                                                                    if (m) {
                                                                                                                        if (a.paper !== void 0 && p.call(a, "paper")) {
                                                                                                                            let o = a.paper, l = e;
                                                                                                                            if (e === l)
                                                                                                                                if (typeof o == "string") {
                                                                                                                                    if (!b.test(o))
                                                                                                                                        return s.errors = [{ instancePath: t + "/theme/paletteOverrides/paper", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/paper/pattern", keyword: "pattern", params: { pattern: "^#[0-9A-Fa-f]{6}$" }, message: 'must match pattern "^#[0-9A-Fa-f]{6}$"' }], !1;
                                                                                                                                }
                                                                                                                                else
                                                                                                                                    return s.errors = [{ instancePath: t + "/theme/paletteOverrides/paper", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/paper/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                                                                            var m = l === e;
                                                                                                                        }
                                                                                                                        else
                                                                                                                            var m = !0;
                                                                                                                        if (m) {
                                                                                                                            if (a.rail !== void 0 && p.call(a, "rail")) {
                                                                                                                                let o = a.rail, l = e;
                                                                                                                                if (e === l)
                                                                                                                                    if (typeof o == "string") {
                                                                                                                                        if (!b.test(o))
                                                                                                                                            return s.errors = [{ instancePath: t + "/theme/paletteOverrides/rail", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/rail/pattern", keyword: "pattern", params: { pattern: "^#[0-9A-Fa-f]{6}$" }, message: 'must match pattern "^#[0-9A-Fa-f]{6}$"' }], !1;
                                                                                                                                    }
                                                                                                                                    else
                                                                                                                                        return s.errors = [{ instancePath: t + "/theme/paletteOverrides/rail", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/rail/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                                                                                var m = l === e;
                                                                                                                            }
                                                                                                                            else
                                                                                                                                var m = !0;
                                                                                                                            if (m) {
                                                                                                                                if (a.control !== void 0 && p.call(a, "control")) {
                                                                                                                                    let o = a.control, l = e;
                                                                                                                                    if (e === l)
                                                                                                                                        if (typeof o == "string") {
                                                                                                                                            if (!b.test(o))
                                                                                                                                                return s.errors = [{ instancePath: t + "/theme/paletteOverrides/control", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/control/pattern", keyword: "pattern", params: { pattern: "^#[0-9A-Fa-f]{6}$" }, message: 'must match pattern "^#[0-9A-Fa-f]{6}$"' }], !1;
                                                                                                                                        }
                                                                                                                                        else
                                                                                                                                            return s.errors = [{ instancePath: t + "/theme/paletteOverrides/control", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/control/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                                                                                    var m = l === e;
                                                                                                                                }
                                                                                                                                else
                                                                                                                                    var m = !0;
                                                                                                                                if (m) {
                                                                                                                                    if (a.hover !== void 0 && p.call(a, "hover")) {
                                                                                                                                        let o = a.hover, l = e;
                                                                                                                                        if (e === l)
                                                                                                                                            if (typeof o == "string") {
                                                                                                                                                if (!b.test(o))
                                                                                                                                                    return s.errors = [{ instancePath: t + "/theme/paletteOverrides/hover", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/hover/pattern", keyword: "pattern", params: { pattern: "^#[0-9A-Fa-f]{6}$" }, message: 'must match pattern "^#[0-9A-Fa-f]{6}$"' }], !1;
                                                                                                                                            }
                                                                                                                                            else
                                                                                                                                                return s.errors = [{ instancePath: t + "/theme/paletteOverrides/hover", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/hover/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                                                                                        var m = l === e;
                                                                                                                                    }
                                                                                                                                    else
                                                                                                                                        var m = !0;
                                                                                                                                    if (m) {
                                                                                                                                        if (a.surfaceActive !== void 0 && p.call(a, "surfaceActive")) {
                                                                                                                                            let o = a.surfaceActive, l = e;
                                                                                                                                            if (e === l)
                                                                                                                                                if (typeof o == "string") {
                                                                                                                                                    if (!b.test(o))
                                                                                                                                                        return s.errors = [{ instancePath: t + "/theme/paletteOverrides/surfaceActive", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/surfaceActive/pattern", keyword: "pattern", params: { pattern: "^#[0-9A-Fa-f]{6}$" }, message: 'must match pattern "^#[0-9A-Fa-f]{6}$"' }], !1;
                                                                                                                                                }
                                                                                                                                                else
                                                                                                                                                    return s.errors = [{ instancePath: t + "/theme/paletteOverrides/surfaceActive", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/surfaceActive/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                                                                                            var m = l === e;
                                                                                                                                        }
                                                                                                                                        else
                                                                                                                                            var m = !0;
                                                                                                                                        if (m) {
                                                                                                                                            if (a.text !== void 0 && p.call(a, "text")) {
                                                                                                                                                let o = a.text, l = e;
                                                                                                                                                if (e === l)
                                                                                                                                                    if (typeof o == "string") {
                                                                                                                                                        if (!b.test(o))
                                                                                                                                                            return s.errors = [{ instancePath: t + "/theme/paletteOverrides/text", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/text/pattern", keyword: "pattern", params: { pattern: "^#[0-9A-Fa-f]{6}$" }, message: 'must match pattern "^#[0-9A-Fa-f]{6}$"' }], !1;
                                                                                                                                                    }
                                                                                                                                                    else
                                                                                                                                                        return s.errors = [{ instancePath: t + "/theme/paletteOverrides/text", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/text/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                                                                                                var m = l === e;
                                                                                                                                            }
                                                                                                                                            else
                                                                                                                                                var m = !0;
                                                                                                                                            if (m) {
                                                                                                                                                if (a.sub !== void 0 && p.call(a, "sub")) {
                                                                                                                                                    let o = a.sub, l = e;
                                                                                                                                                    if (e === l)
                                                                                                                                                        if (typeof o == "string") {
                                                                                                                                                            if (!b.test(o))
                                                                                                                                                                return s.errors = [{ instancePath: t + "/theme/paletteOverrides/sub", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/sub/pattern", keyword: "pattern", params: { pattern: "^#[0-9A-Fa-f]{6}$" }, message: 'must match pattern "^#[0-9A-Fa-f]{6}$"' }], !1;
                                                                                                                                                        }
                                                                                                                                                        else
                                                                                                                                                            return s.errors = [{ instancePath: t + "/theme/paletteOverrides/sub", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/sub/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                                                                                                    var m = l === e;
                                                                                                                                                }
                                                                                                                                                else
                                                                                                                                                    var m = !0;
                                                                                                                                                if (m) {
                                                                                                                                                    if (a.textDisabled !== void 0 && p.call(a, "textDisabled")) {
                                                                                                                                                        let o = a.textDisabled, l = e;
                                                                                                                                                        if (e === l)
                                                                                                                                                            if (typeof o == "string") {
                                                                                                                                                                if (!b.test(o))
                                                                                                                                                                    return s.errors = [{ instancePath: t + "/theme/paletteOverrides/textDisabled", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/textDisabled/pattern", keyword: "pattern", params: { pattern: "^#[0-9A-Fa-f]{6}$" }, message: 'must match pattern "^#[0-9A-Fa-f]{6}$"' }], !1;
                                                                                                                                                            }
                                                                                                                                                            else
                                                                                                                                                                return s.errors = [{ instancePath: t + "/theme/paletteOverrides/textDisabled", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/textDisabled/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                                                                                                        var m = l === e;
                                                                                                                                                    }
                                                                                                                                                    else
                                                                                                                                                        var m = !0;
                                                                                                                                                    if (m) {
                                                                                                                                                        if (a.edge !== void 0 && p.call(a, "edge")) {
                                                                                                                                                            let o = a.edge, l = e;
                                                                                                                                                            if (e === l)
                                                                                                                                                                if (typeof o == "string") {
                                                                                                                                                                    if (!b.test(o))
                                                                                                                                                                        return s.errors = [{ instancePath: t + "/theme/paletteOverrides/edge", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/edge/pattern", keyword: "pattern", params: { pattern: "^#[0-9A-Fa-f]{6}$" }, message: 'must match pattern "^#[0-9A-Fa-f]{6}$"' }], !1;
                                                                                                                                                                }
                                                                                                                                                                else
                                                                                                                                                                    return s.errors = [{ instancePath: t + "/theme/paletteOverrides/edge", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/edge/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                                                                                                            var m = l === e;
                                                                                                                                                        }
                                                                                                                                                        else
                                                                                                                                                            var m = !0;
                                                                                                                                                        if (m) {
                                                                                                                                                            if (a.outline !== void 0 && p.call(a, "outline")) {
                                                                                                                                                                let o = a.outline, l = e;
                                                                                                                                                                if (e === l)
                                                                                                                                                                    if (typeof o == "string") {
                                                                                                                                                                        if (!b.test(o))
                                                                                                                                                                            return s.errors = [{ instancePath: t + "/theme/paletteOverrides/outline", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/outline/pattern", keyword: "pattern", params: { pattern: "^#[0-9A-Fa-f]{6}$" }, message: 'must match pattern "^#[0-9A-Fa-f]{6}$"' }], !1;
                                                                                                                                                                    }
                                                                                                                                                                    else
                                                                                                                                                                        return s.errors = [{ instancePath: t + "/theme/paletteOverrides/outline", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/outline/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                                                                                                                var m = l === e;
                                                                                                                                                            }
                                                                                                                                                            else
                                                                                                                                                                var m = !0;
                                                                                                                                                            if (m) {
                                                                                                                                                                if (a.ok !== void 0 && p.call(a, "ok")) {
                                                                                                                                                                    let o = a.ok, l = e;
                                                                                                                                                                    if (e === l)
                                                                                                                                                                        if (typeof o == "string") {
                                                                                                                                                                            if (!b.test(o))
                                                                                                                                                                                return s.errors = [{ instancePath: t + "/theme/paletteOverrides/ok", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/ok/pattern", keyword: "pattern", params: { pattern: "^#[0-9A-Fa-f]{6}$" }, message: 'must match pattern "^#[0-9A-Fa-f]{6}$"' }], !1;
                                                                                                                                                                        }
                                                                                                                                                                        else
                                                                                                                                                                            return s.errors = [{ instancePath: t + "/theme/paletteOverrides/ok", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/ok/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                                                                                                                    var m = l === e;
                                                                                                                                                                }
                                                                                                                                                                else
                                                                                                                                                                    var m = !0;
                                                                                                                                                                if (m) {
                                                                                                                                                                    if (a.warn !== void 0 && p.call(a, "warn")) {
                                                                                                                                                                        let o = a.warn, l = e;
                                                                                                                                                                        if (e === l)
                                                                                                                                                                            if (typeof o == "string") {
                                                                                                                                                                                if (!b.test(o))
                                                                                                                                                                                    return s.errors = [{ instancePath: t + "/theme/paletteOverrides/warn", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/warn/pattern", keyword: "pattern", params: { pattern: "^#[0-9A-Fa-f]{6}$" }, message: 'must match pattern "^#[0-9A-Fa-f]{6}$"' }], !1;
                                                                                                                                                                            }
                                                                                                                                                                            else
                                                                                                                                                                                return s.errors = [{ instancePath: t + "/theme/paletteOverrides/warn", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/warn/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                                                                                                                        var m = l === e;
                                                                                                                                                                    }
                                                                                                                                                                    else
                                                                                                                                                                        var m = !0;
                                                                                                                                                                    if (m) {
                                                                                                                                                                        if (a.danger !== void 0 && p.call(a, "danger")) {
                                                                                                                                                                            let o = a.danger, l = e;
                                                                                                                                                                            if (e === l)
                                                                                                                                                                                if (typeof o == "string") {
                                                                                                                                                                                    if (!b.test(o))
                                                                                                                                                                                        return s.errors = [{ instancePath: t + "/theme/paletteOverrides/danger", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/danger/pattern", keyword: "pattern", params: { pattern: "^#[0-9A-Fa-f]{6}$" }, message: 'must match pattern "^#[0-9A-Fa-f]{6}$"' }], !1;
                                                                                                                                                                                }
                                                                                                                                                                                else
                                                                                                                                                                                    return s.errors = [{ instancePath: t + "/theme/paletteOverrides/danger", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/danger/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                                                                                                                            var m = l === e;
                                                                                                                                                                        }
                                                                                                                                                                        else
                                                                                                                                                                            var m = !0;
                                                                                                                                                                        if (m) {
                                                                                                                                                                            if (a.accent !== void 0 && p.call(a, "accent")) {
                                                                                                                                                                                let o = a.accent, l = e;
                                                                                                                                                                                if (e === l)
                                                                                                                                                                                    if (typeof o == "string") {
                                                                                                                                                                                        if (!b.test(o))
                                                                                                                                                                                            return s.errors = [{ instancePath: t + "/theme/paletteOverrides/accent", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/accent/pattern", keyword: "pattern", params: { pattern: "^#[0-9A-Fa-f]{6}$" }, message: 'must match pattern "^#[0-9A-Fa-f]{6}$"' }], !1;
                                                                                                                                                                                    }
                                                                                                                                                                                    else
                                                                                                                                                                                        return s.errors = [{ instancePath: t + "/theme/paletteOverrides/accent", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/accent/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                                                                                                                                var m = l === e;
                                                                                                                                                                            }
                                                                                                                                                                            else
                                                                                                                                                                                var m = !0;
                                                                                                                                                                            if (m)
                                                                                                                                                                                if (a.onAccent !== void 0 && p.call(a, "onAccent")) {
                                                                                                                                                                                    let o = a.onAccent, l = e;
                                                                                                                                                                                    if (e === l)
                                                                                                                                                                                        if (typeof o == "string") {
                                                                                                                                                                                            if (!b.test(o))
                                                                                                                                                                                                return s.errors = [{ instancePath: t + "/theme/paletteOverrides/onAccent", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/onAccent/pattern", keyword: "pattern", params: { pattern: "^#[0-9A-Fa-f]{6}$" }, message: 'must match pattern "^#[0-9A-Fa-f]{6}$"' }], !1;
                                                                                                                                                                                        }
                                                                                                                                                                                        else
                                                                                                                                                                                            return s.errors = [{ instancePath: t + "/theme/paletteOverrides/onAccent", schemaPath: "appearance.schema.json/properties/paletteOverrides/properties/onAccent/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                                                                                                                                    var m = l === e;
                                                                                                                                                                                }
                                                                                                                                                                                else
                                                                                                                                                                                    var m = !0;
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
                                                                                                                    }
                                                                                                                }
                                                                                                            }
                                                                                                            else
                                                                                                                return s.errors = [{ instancePath: t + "/theme/paletteOverrides", schemaPath: "appearance.schema.json/properties/paletteOverrides/type", keyword: "type", params: { type: "object" }, message: "must be object" }], !1;
                                                                                                        var f = w === e;
                                                                                                    }
                                                                                                    else
                                                                                                        var f = !0;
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
                                                        return s.errors = [{ instancePath: t + "/theme", schemaPath: "appearance.schema.json/type", keyword: "type", params: { type: "object" }, message: "must be object" }], !1;
                                                var c = d === e;
                                            }
                                            else
                                                var c = !0;
                                            if (c) {
                                                if (n.layout !== void 0 && p.call(n, "layout")) {
                                                    let r = n.layout, d = e;
                                                    if (e === d)
                                                        if (r && typeof r == "object" && !Array.isArray(r)) {
                                                            let h;
                                                            if ((r.panel === void 0 || !p.call(r, "panel")) && (h = "panel") || (r.launcher === void 0 || !p.call(r, "launcher")) && (h = "launcher"))
                                                                return s.errors = [{ instancePath: t + "/layout", schemaPath: "#/properties/layout/required", keyword: "required", params: { missingProperty: h }, message: "must have required property '" + h + "'" }], !1;
                                                            {
                                                                let y = e;
                                                                for (let i of Object.keys(r))
                                                                    if (!(i === "panel" || i === "launcher" || i === "dock" || i === "wallpaper" || i === "widgets")) {
                                                                        return s.errors = [{ instancePath: t + "/layout", schemaPath: "#/properties/layout/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" }], !1;
                                                                        break;
                                                                    }
                                                                if (y === e) {
                                                                    if (r.panel !== void 0 && p.call(r, "panel")) {
                                                                        let i = r.panel, a = e;
                                                                        if (!(i === "top" || i === "bottom" || i === "left" || i === "right" || i === "hidden"))
                                                                            return s.errors = [{ instancePath: t + "/layout/panel", schemaPath: "#/properties/layout/properties/panel/enum", keyword: "enum", params: { allowedValues: A.properties.layout.properties.panel.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                        var P = a === e;
                                                                    }
                                                                    else
                                                                        var P = !0;
                                                                    if (P) {
                                                                        if (r.launcher !== void 0 && p.call(r, "launcher")) {
                                                                            let i = r.launcher, a = e;
                                                                            if (!(i === "center" || i === "top" || i === "left" || i === "hidden"))
                                                                                return s.errors = [{ instancePath: t + "/layout/launcher", schemaPath: "#/properties/layout/properties/launcher/enum", keyword: "enum", params: { allowedValues: A.properties.layout.properties.launcher.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                            var P = a === e;
                                                                        }
                                                                        else
                                                                            var P = !0;
                                                                        if (P) {
                                                                            if (r.dock !== void 0 && p.call(r, "dock")) {
                                                                                let i = r.dock, a = e;
                                                                                if (!(i === "none" || i === "bottom" || i === "left" || i === "right"))
                                                                                    return s.errors = [{ instancePath: t + "/layout/dock", schemaPath: "#/properties/layout/properties/dock/enum", keyword: "enum", params: { allowedValues: A.properties.layout.properties.dock.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                                var P = a === e;
                                                                            }
                                                                            else
                                                                                var P = !0;
                                                                            if (P) {
                                                                                if (r.wallpaper !== void 0 && p.call(r, "wallpaper")) {
                                                                                    let i = r.wallpaper, a = e;
                                                                                    if (!(i === "aurora" || i === "dusk" || i === "linen" || i === "midnight" || i === "solid"))
                                                                                        return s.errors = [{ instancePath: t + "/layout/wallpaper", schemaPath: "#/properties/layout/properties/wallpaper/enum", keyword: "enum", params: { allowedValues: A.properties.layout.properties.wallpaper.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                                    var P = a === e;
                                                                                }
                                                                                else
                                                                                    var P = !0;
                                                                                if (P)
                                                                                    if (r.widgets !== void 0 && p.call(r, "widgets")) {
                                                                                        let i = r.widgets, a = e;
                                                                                        if (e === a)
                                                                                            if (Array.isArray(i)) {
                                                                                                var S = !0;
                                                                                                let F = i.length;
                                                                                                for (let u = 0; u < F; u++) {
                                                                                                    let o = i[u], l = e;
                                                                                                    if (!(o === "clock" || o === "media" || o === "system" || o === "workspaces" || o === "weather"))
                                                                                                        return s.errors = [{ instancePath: t + "/layout/widgets/" + u, schemaPath: "#/properties/layout/properties/widgets/items/enum", keyword: "enum", params: { allowedValues: A.properties.layout.properties.widgets.items.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                                                    var S = l === e;
                                                                                                    if (!S)
                                                                                                        break;
                                                                                                }
                                                                                                if (S) {
                                                                                                    let u = i.length, o;
                                                                                                    if (u > 1) {
                                                                                                        e: for (; u--;)
                                                                                                            for (o = u; o--;)
                                                                                                                if (z(i[u], i[o])) {
                                                                                                                    return s.errors = [{ instancePath: t + "/layout/widgets", schemaPath: "#/properties/layout/properties/widgets/uniqueItems", keyword: "uniqueItems", params: { i: u, j: o }, message: "must NOT have duplicate items (items ## " + o + " and " + u + " are identical)" }], !1;
                                                                                                                    break e;
                                                                                                                }
                                                                                                    }
                                                                                                }
                                                                                            }
                                                                                            else
                                                                                                return s.errors = [{ instancePath: t + "/layout/widgets", schemaPath: "#/properties/layout/properties/widgets/type", keyword: "type", params: { type: "array" }, message: "must be array" }], !1;
                                                                                        var P = a === e;
                                                                                    }
                                                                                    else
                                                                                        var P = !0;
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                            }
                                                        }
                                                        else
                                                            return s.errors = [{ instancePath: t + "/layout", schemaPath: "#/properties/layout/type", keyword: "type", params: { type: "object" }, message: "must be object" }], !1;
                                                    var c = d === e;
                                                }
                                                else
                                                    var c = !0;
                                                if (c) {
                                                    if (n.profile !== void 0 && p.call(n, "profile")) {
                                                        let r = n.profile, d = e;
                                                        if (e === d)
                                                            if (r && typeof r == "object" && !Array.isArray(r)) {
                                                                let h;
                                                                if ((r.name === void 0 || !p.call(r, "name")) && (h = "name") || (r.behavior === void 0 || !p.call(r, "behavior")) && (h = "behavior"))
                                                                    return s.errors = [{ instancePath: t + "/profile", schemaPath: "#/properties/profile/required", keyword: "required", params: { missingProperty: h }, message: "must have required property '" + h + "'" }], !1;
                                                                {
                                                                    let y = e;
                                                                    for (let i of Object.keys(r))
                                                                        if (!(i === "name" || i === "behavior")) {
                                                                            return s.errors = [{ instancePath: t + "/profile", schemaPath: "#/properties/profile/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" }], !1;
                                                                            break;
                                                                        }
                                                                    if (y === e) {
                                                                        if (r.name !== void 0 && p.call(r, "name")) {
                                                                            let i = r.name, a = e;
                                                                            if (e === a)
                                                                                if (typeof i == "string") {
                                                                                    if (q(i) > 80)
                                                                                        return s.errors = [{ instancePath: t + "/profile/name", schemaPath: "#/properties/profile/properties/name/maxLength", keyword: "maxLength", params: { limit: 80 }, message: "must NOT have more than 80 characters" }], !1;
                                                                                    if (q(i) < 2)
                                                                                        return s.errors = [{ instancePath: t + "/profile/name", schemaPath: "#/properties/profile/properties/name/minLength", keyword: "minLength", params: { limit: 2 }, message: "must NOT have fewer than 2 characters" }], !1;
                                                                                    if (!V.test(i))
                                                                                        return s.errors = [{ instancePath: t + "/profile/name", schemaPath: "#/properties/profile/properties/name/pattern", keyword: "pattern", params: { pattern: "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$" }, message: 'must match pattern "^(?!.*[\\u0000-\\u001f\\u007f\\u202a-\\u202e\\u2066-\\u2069])(?=.*\\S).+$"' }], !1;
                                                                                }
                                                                                else
                                                                                    return s.errors = [{ instancePath: t + "/profile/name", schemaPath: "#/properties/profile/properties/name/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                            var L = a === e;
                                                                        }
                                                                        else
                                                                            var L = !0;
                                                                        if (L)
                                                                            if (r.behavior !== void 0 && p.call(r, "behavior")) {
                                                                                let i = r.behavior, a = e;
                                                                                if (!(i === "work" || i === "game" || i === "studio" || i === "quiet" || i === "custom"))
                                                                                    return s.errors = [{ instancePath: t + "/profile/behavior", schemaPath: "#/properties/profile/properties/behavior/enum", keyword: "enum", params: { allowedValues: A.properties.profile.properties.behavior.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                                var L = a === e;
                                                                            }
                                                                            else
                                                                                var L = !0;
                                                                    }
                                                                }
                                                            }
                                                            else
                                                                return s.errors = [{ instancePath: t + "/profile", schemaPath: "#/properties/profile/type", keyword: "type", params: { type: "object" }, message: "must be object" }], !1;
                                                        var c = d === e;
                                                    }
                                                    else
                                                        var c = !0;
                                                    if (c) {
                                                        if (n.preview !== void 0 && p.call(n, "preview")) {
                                                            let r = n.preview, d = e;
                                                            if (e === d)
                                                                if (r && typeof r == "object" && !Array.isArray(r)) {
                                                                    let h = e;
                                                                    for (let y of Object.keys(r))
                                                                        if (y !== "accent") {
                                                                            return s.errors = [{ instancePath: t + "/preview", schemaPath: "#/properties/preview/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: y }, message: "must NOT have additional properties" }], !1;
                                                                            break;
                                                                        }
                                                                    if (h === e && r.accent !== void 0 && p.call(r, "accent")) {
                                                                        let y = r.accent;
                                                                        if (e === e)
                                                                            if (typeof y == "string") {
                                                                                if (!X.test(y))
                                                                                    return s.errors = [{ instancePath: t + "/preview/accent", schemaPath: "#/properties/preview/properties/accent/pattern", keyword: "pattern", params: { pattern: "^#[0-9a-fA-F]{6}$" }, message: 'must match pattern "^#[0-9a-fA-F]{6}$"' }], !1;
                                                                            }
                                                                            else
                                                                                return s.errors = [{ instancePath: t + "/preview/accent", schemaPath: "#/properties/preview/properties/accent/type", keyword: "type", params: { type: "string" }, message: "must be string" }], !1;
                                                                    }
                                                                }
                                                                else
                                                                    return s.errors = [{ instancePath: t + "/preview", schemaPath: "#/properties/preview/type", keyword: "type", params: { type: "object" }, message: "must be object" }], !1;
                                                            var c = d === e;
                                                        }
                                                        else
                                                            var c = !0;
                                                        if (c)
                                                            if (n.safety !== void 0 && p.call(n, "safety")) {
                                                                let r = n.safety, d = e;
                                                                if (e === d)
                                                                    if (r && typeof r == "object" && !Array.isArray(r)) {
                                                                        let h;
                                                                        if ((r.arbitraryCode === void 0 || !p.call(r, "arbitraryCode")) && (h = "arbitraryCode") || (r.networkPolicy === void 0 || !p.call(r, "networkPolicy")) && (h = "networkPolicy") || (r.preserveLocalConfig === void 0 || !p.call(r, "preserveLocalConfig")) && (h = "preserveLocalConfig") || (r.rollback === void 0 || !p.call(r, "rollback")) && (h = "rollback"))
                                                                            return s.errors = [{ instancePath: t + "/safety", schemaPath: "#/properties/safety/required", keyword: "required", params: { missingProperty: h }, message: "must have required property '" + h + "'" }], !1;
                                                                        {
                                                                            let y = e;
                                                                            for (let i of Object.keys(r))
                                                                                if (!(i === "arbitraryCode" || i === "networkPolicy" || i === "preserveLocalConfig" || i === "rollback")) {
                                                                                    return s.errors = [{ instancePath: t + "/safety", schemaPath: "#/properties/safety/additionalProperties", keyword: "additionalProperties", params: { additionalProperty: i }, message: "must NOT have additional properties" }], !1;
                                                                                    break;
                                                                                }
                                                                            if (y === e) {
                                                                                if (r.arbitraryCode !== void 0 && p.call(r, "arbitraryCode")) {
                                                                                    let i = e;
                                                                                    if (r.arbitraryCode !== !1)
                                                                                        return s.errors = [{ instancePath: t + "/safety/arbitraryCode", schemaPath: "#/properties/safety/properties/arbitraryCode/const", keyword: "const", params: { allowedValue: !1 }, message: "must be equal to constant" }], !1;
                                                                                    var j = i === e;
                                                                                }
                                                                                else
                                                                                    var j = !0;
                                                                                if (j) {
                                                                                    if (r.networkPolicy !== void 0 && p.call(r, "networkPolicy")) {
                                                                                        let i = e;
                                                                                        if (r.networkPolicy !== "none")
                                                                                            return s.errors = [{ instancePath: t + "/safety/networkPolicy", schemaPath: "#/properties/safety/properties/networkPolicy/const", keyword: "const", params: { allowedValue: "none" }, message: "must be equal to constant" }], !1;
                                                                                        var j = i === e;
                                                                                    }
                                                                                    else
                                                                                        var j = !0;
                                                                                    if (j) {
                                                                                        if (r.preserveLocalConfig !== void 0 && p.call(r, "preserveLocalConfig")) {
                                                                                            let i = r.preserveLocalConfig, a = e;
                                                                                            if (e === a)
                                                                                                if (Array.isArray(i)) {
                                                                                                    if (i.length < 5)
                                                                                                        return s.errors = [{ instancePath: t + "/safety/preserveLocalConfig", schemaPath: "#/properties/safety/properties/preserveLocalConfig/minItems", keyword: "minItems", params: { limit: 5 }, message: "must NOT have fewer than 5 items" }], !1;
                                                                                                    {
                                                                                                        var N = !0;
                                                                                                        let F = i.length;
                                                                                                        for (let u = 0; u < F; u++) {
                                                                                                            let o = i[u], l = e;
                                                                                                            if (!(o === "network" || o === "credentials" || o === "hotkeys" || o === "profiles" || o === "app-data"))
                                                                                                                return s.errors = [{ instancePath: t + "/safety/preserveLocalConfig/" + u, schemaPath: "#/properties/safety/properties/preserveLocalConfig/items/enum", keyword: "enum", params: { allowedValues: A.properties.safety.properties.preserveLocalConfig.items.enum }, message: "must be equal to one of the allowed values" }], !1;
                                                                                                            var N = l === e;
                                                                                                            if (!N)
                                                                                                                break;
                                                                                                        }
                                                                                                        if (N) {
                                                                                                            let u = i.length, o;
                                                                                                            if (u > 1) {
                                                                                                                e: for (; u--;)
                                                                                                                    for (o = u; o--;)
                                                                                                                        if (z(i[u], i[o])) {
                                                                                                                            return s.errors = [{ instancePath: t + "/safety/preserveLocalConfig", schemaPath: "#/properties/safety/properties/preserveLocalConfig/uniqueItems", keyword: "uniqueItems", params: { i: u, j: o }, message: "must NOT have duplicate items (items ## " + o + " and " + u + " are identical)" }], !1;
                                                                                                                            break e;
                                                                                                                        }
                                                                                                            }
                                                                                                        }
                                                                                                    }
                                                                                                }
                                                                                                else
                                                                                                    return s.errors = [{ instancePath: t + "/safety/preserveLocalConfig", schemaPath: "#/properties/safety/properties/preserveLocalConfig/type", keyword: "type", params: { type: "array" }, message: "must be array" }], !1;
                                                                                            var j = a === e;
                                                                                        }
                                                                                        else
                                                                                            var j = !0;
                                                                                        if (j)
                                                                                            if (r.rollback !== void 0 && p.call(r, "rollback")) {
                                                                                                let i = e;
                                                                                                if (r.rollback !== "required")
                                                                                                    return s.errors = [{ instancePath: t + "/safety/rollback", schemaPath: "#/properties/safety/properties/rollback/const", keyword: "const", params: { allowedValue: "required" }, message: "must be equal to constant" }], !1;
                                                                                                var j = i === e;
                                                                                            }
                                                                                            else
                                                                                                var j = !0;
                                                                                    }
                                                                                }
                                                                            }
                                                                        }
                                                                    }
                                                                    else
                                                                        return s.errors = [{ instancePath: t + "/safety", schemaPath: "#/properties/safety/type", keyword: "type", params: { type: "object" }, message: "must be object" }], !1;
                                                                var c = d === e;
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
                }
            }
        }
    }
    else
        return s.errors = [{ instancePath: t, schemaPath: "#/type", keyword: "type", params: { type: "object" }, message: "must be object" }], !1; return s.errors = _, e === 0; }
export { se as default, ae as validate };
