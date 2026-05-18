(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[304], {
    70078: function(e, t, n) {
        "use strict";
        var l, r = n(67294);
        function i() {
            return (i = Object.assign ? Object.assign.bind() : function(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = arguments[t];
                    for (var l in n)
                        Object.prototype.hasOwnProperty.call(n, l) && (e[l] = n[l])
                }
                return e
            }
            ).apply(this, arguments)
        }
        t.Z = function(e) {
            return r.createElement("svg", i({
                width: 16,
                height: 16,
                xmlns: "http://www.w3.org/2000/svg"
            }, e), l || (l = r.createElement("g", {
                fill: "none",
                fillRule: "evenodd"
            }, r.createElement("path", {
                d: "M0 0h16v16H0z"
            }), r.createElement("path", {
                d: "M12.963 4.648c.368 0 .666.299.666.667v7.523a.667.667 0 01-.666.667H8.37L5.629 4.648h7.334zm-.4.667H6.296l2.285 7.52h3.982a.4.4 0 00.4-.4v-6.72a.4.4 0 00-.4-.4z",
                fill: "#A0A3BD"
            }), r.createElement("g", {
                fillRule: "nonzero",
                stroke: "#A0A3BD",
                strokeDasharray: "0,0",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                strokeWidth: .667
            }, r.createElement("path", {
                d: "M11.84 7.416H7.848M9.844 6.704v.712M10.844 7.407c0 1.822-1.344 3.297-3 3.297M11.844 10.703c-.72 0-1.36-.406-1.82-1.046"
            })), r.createElement("path", {
                fill: "#6C6E85",
                d: "M10.296 11.409L8.37 13.505l-.998-2.924z"
            }), r.createElement("path", {
                d: "M3.033 2.5h4.34l2.923 8.909H3.033a.667.667 0 01-.666-.667V3.167c0-.369.298-.667.666-.667z",
                fill: "#888BA6"
            }), r.createElement("g", {
                fillRule: "nonzero",
                stroke: "#FFF",
                strokeDasharray: "0,0",
                strokeLinecap: "round",
                strokeLinejoin: "round",
                strokeWidth: .667
            }, r.createElement("path", {
                d: "M7.42 8.704l-1.794-4-1.795 4M4.37 7.762h2.453"
            })))))
        }
    },
    64307: function(e, t, n) {
        "use strict";
        n.d(t, {
            Cx: function() {
                return a
            },
            Hy: function() {
                return m
            },
            Jx: function() {
                return g
            },
            N_: function() {
                return d
            },
            Pf: function() {
                return _
            },
            RZ: function() {
                return p
            },
            SH: function() {
                return v
            },
            VB: function() {
                return o
            },
            WN: function() {
                return h
            },
            _X: function() {
                return c
            },
            fW: function() {
                return f
            },
            lW: function() {
                return u
            },
            ng: function() {
                return x
            },
            v_: function() {
                return j
            }
        });
        var l = n(59499)
          , r = n(84425);
        function i(e, t) {
            var n = Object.keys(e);
            if (Object.getOwnPropertySymbols) {
                var l = Object.getOwnPropertySymbols(e);
                t && (l = l.filter(function(t) {
                    return Object.getOwnPropertyDescriptor(e, t).enumerable
                })),
                n.push.apply(n, l)
            }
            return n
        }
        function s(e) {
            for (var t = 1; t < arguments.length; t++) {
                var n = null != arguments[t] ? arguments[t] : {};
                t % 2 ? i(Object(n), !0).forEach(function(t) {
                    (0,
                    l.Z)(e, t, n[t])
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : i(Object(n)).forEach(function(t) {
                    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                })
            }
            return e
        }
        let o = (e, t) => r.ZP.get(`/tools/ai/${e.slug_name}`, s({
            params: e
        }, t))
          , a = () => r.ZP.get("/tools/quota")
          , c = e => r.ZP.get("/tools/more-ai", e)
          , d = e => r.ZP.post("tools/like", e)
          , u = e => r.ZP.post("tools/chat", e)
          , h = e => r.ZP.post("tools/chat-result", e)
          , p = e => r.ZP.post("/tools/assistant", s(s({}, e), {}, {
            skipCodeCheck: !0
        }))
          , m = e => r.ZP.post("tools/assistant-result", e)
          , x = e => r.ZP.get(`/data/videos/${e}/analysis?tag=basic.sales.products`)
          , v = e => r.ZP.get("/data/search/products", {
            params: {
                keyword: e,
                order: "total_sale_nd_cnt"
            }
        })
          , g = e => r.ZP.get("/tools/highlight", {
            params: e
        })
          , _ = () => r.ZP.get("/tools/video-script/quota")
          , f = e => r.ZP.get(`/tools/video-data?video_id=${e}`)
          , j = e => r.ZP.get(`/tools/video-script?video_id=${e}`)
    },
    7128: function(e, t, n) {
        "use strict";
        var l = n(38595)
          , r = n.n(l)
          , i = n(15695)
          , s = n(83126)
          , o = n(85893);
        let a = e => {
            let {style: t} = e
              , n = (0,
            s.Z)();
            return (0,
            o.jsx)(i.Z, {
                content: n["shops.cross_border"],
                children: (0,
                o.jsx)("div", {
                    className: r().crossBorderTag,
                    style: t,
                    children: "CB"
                })
            })
        }
        ;
        t.Z = a
    },
    28330: function(e, t, n) {
        "use strict";
        n.d(t, {
            Z: function() {
                return m
            }
        });
        var l = n(59499)
          , r = n(4730);
        n(67294);
        var i = n(29735)
          , s = n(35727)
          , o = n.n(s)
          , a = n(94184)
          , c = n.n(a)
          , d = n(85893);
        let u = ["children", "className", "isAutoContent"];
        function h(e, t) {
            var n = Object.keys(e);
            if (Object.getOwnPropertySymbols) {
                var l = Object.getOwnPropertySymbols(e);
                t && (l = l.filter(function(t) {
                    return Object.getOwnPropertyDescriptor(e, t).enumerable
                })),
                n.push.apply(n, l)
            }
            return n
        }
        function p(e) {
            for (var t = 1; t < arguments.length; t++) {
                var n = null != arguments[t] ? arguments[t] : {};
                t % 2 ? h(Object(n), !0).forEach(function(t) {
                    (0,
                    l.Z)(e, t, n[t])
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : h(Object(n)).forEach(function(t) {
                    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                })
            }
            return e
        }
        function m(e) {
            let {children: t, className: n, isAutoContent: l} = e
              , s = (0,
            r.Z)(e, u);
            return (0,
            d.jsx)(i.Z, p(p({
                className: c()(o()["echo-modal"], l ? o()["echo-auto-modal"] : null, n)
            }, s), {}, {
                children: t
            }))
        }
    },
    92699: function(e, t, n) {
        "use strict";
        n.d(t, {
            Z: function() {
                return Z
            },
            Y: function() {
                return w
            }
        });
        var l, r = n(59499), i = n(67294), s = n(94184), o = n.n(s), a = n(94558), c = n(80507), d = n(59544), u = n(67);
        function h() {
            return (h = Object.assign ? Object.assign.bind() : function(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = arguments[t];
                    for (var l in n)
                        Object.prototype.hasOwnProperty.call(n, l) && (e[l] = n[l])
                }
                return e
            }
            ).apply(this, arguments)
        }
        var p = function(e) {
            return i.createElement("svg", h({
                width: 12,
                height: 12,
                xmlns: "http://www.w3.org/2000/svg"
            }, e), l || (l = i.createElement("path", {
                d: "M5.65 8.65L1.6 4.6c-.2-.2-.2-.5 0-.7.1-.1.225-.15.35-.15h8.075a.494.494 0 01.35.85L6.35 8.65c-.2.2-.5.2-.7 0z",
                fill: "#FFF",
                fillRule: "nonzero",
                opacity: .801
            })))
        }
          , m = n(39080)
          , x = n(47041)
          , v = n(48497)
          , g = n.n(v)
          , _ = n(42586)
          , f = n(5434)
          , j = n(85893);
        function y(e, t) {
            var n = Object.keys(e);
            if (Object.getOwnPropertySymbols) {
                var l = Object.getOwnPropertySymbols(e);
                t && (l = l.filter(function(t) {
                    return Object.getOwnPropertyDescriptor(e, t).enumerable
                })),
                n.push.apply(n, l)
            }
            return n
        }
        function b(e) {
            for (var t = 1; t < arguments.length; t++) {
                var n = null != arguments[t] ? arguments[t] : {};
                t % 2 ? y(Object(n), !0).forEach(function(t) {
                    (0,
                    r.Z)(e, t, n[t])
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : y(Object(n)).forEach(function(t) {
                    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                })
            }
            return e
        }
        let w = [{
            label: "English",
            value: m.S.enUS,
            englishName: "english",
            currency: "USD"
        }, {
            label: "Bahasa Indonesia",
            value: m.S.idID,
            englishName: "indonesian",
            currency: "IDR"
        }, {
            label: "中文",
            value: m.S.zhCN,
            englishName: "chinese",
            currency: "CNY"
        }, {
            label: "ภาษาไทย",
            value: m.S.thTH,
            englishName: "thai",
            currency: "THB"
        }, {
            label: "Bahasa Melayu",
            value: m.S.msMY,
            englishName: "malay",
            currency: "MYR"
        }, {
            label: "Espa\xf1ol",
            value: m.S.esES,
            englishName: "spanish",
            currency: "EUR"
        }, {
            label: "Tiếng Việt",
            value: m.S.viVN,
            englishName: "vietnamese",
            currency: "VND"
        }, {
            label: "日本語",
            value: m.S.jaJP,
            englishName: "japanese",
            currency: "JPY"
        }, {
            label: "Portugu\xeas",
            value: m.S.ptBR,
            englishName: "portuguese",
            currency: "BRL"
        }];
        var Z = function(e) {
            let {theme: t="dark", getPopupContainer: n} = e
              , {lang: l} = (0,
            i.useContext)(d.kn);
            return (0,
            j.jsxs)("div", {
                className: o()(g().container, "flex items-center", {
                    [g().dark]: "dark" === t,
                    [g().light]: "light" === t
                }),
                children: [(0,
                j.jsx)(f.vhT, {
                    className: "w-[18px] h-[18px] text-white/80 pb-[1px]"
                }), (0,
                j.jsx)(a.Z, b(b({}, "dark" === t && {
                    arrowIcon: (0,
                    j.jsx)(p, {})
                }), {}, {
                    options: w,
                    value: l,
                    triggerProps: {
                        className: g().popup,
                        autoAlignPopupWidth: !1,
                        autoAlignPopupMinWidth: !0,
                        position: "br"
                    },
                    getPopupContainer: n,
                    trigger: "hover",
                    onChange(e) {
                        var t;
                        (0,
                        x.setCookie)(_.Yk, e, {
                            maxAge: _.pn
                        });
                        let n = u.Z[e]
                          , l = null === (t = w.find(t => t.value === e)) || void 0 === t ? void 0 : t.label;
                        c.Z.info(`${n["message.lang.tips"]}${l}`),
                        window.location.reload()
                    }
                }))]
            })
        }
    },
    84493: function(e, t, n) {
        "use strict";
        var l = n(67294)
          , r = n(83126)
          , i = n(94184)
          , s = n.n(i)
          , o = n(54571)
          , a = n.n(o)
          , c = n(6406)
          , d = n(87707)
          , u = n(9582)
          , h = n(49345)
          , p = n(85893);
        let m = e => {
            let {nickName: t, size: n} = e
              , l = t ? function(e) {
                let t = e.match(/[a-zA-Z]+/g)
                  , n = "";
                return t && (n = t.map(e => e[0].toUpperCase()).join("")),
                n
            }(t) : (0,
            p.jsx)(h.Z, {});
            return (0,
            p.jsx)(u.Z, {
                size: n,
                style: {
                    backgroundColor: function() {
                        let e = ["#94a3b8", "#9ca3af", "#a1a1aa", "#a3a3a3", "#a8a29e"]
                          , t = Math.floor(Math.random() * e.length);
                        return e[t]
                    }()
                },
                children: l
            })
        }
          , x = e => {
            let {liveInProgress: t, nickName: n, avatar: i, onClick: o, preview: u, size: h="medium"} = e
              , x = (0,
            r.Z)()
              , {0: v, 1: g} = (0,
            l.useState)(!1)
              , _ = {
                large: 72,
                medium: 56,
                mini: 44
            }
              , f = /[a-zA-Z]+/g
              , j = () => {
                n && f.test(n) && g(!0)
            }
            ;
            return (0,
            p.jsxs)("div", {
                className: s()(a().liveAvatarWrap, {
                    [a().liveAvatarWrapLarge]: "large" === h,
                    [a().liveAvatarWrapMedium]: "medium" === h,
                    [a().liveAvatarWrapMini]: "mini" === h
                }),
                style: {
                    cursor: o ? "pointer" : "unset"
                },
                onClick: o,
                children: [(0,
                p.jsx)("div", {
                    className: s()({
                        [a().liveAvatar]: t
                    }),
                    children: v ? (0,
                    p.jsx)(m, {
                        size: _[h],
                        nickName: n
                    }) : (0,
                    p.jsx)(c.Z, {
                        src: i,
                        width: _[h],
                        height: _[h],
                        preview: u,
                        style: {
                            borderRadius: "50%"
                        },
                        alt: "avatar",
                        errorSrc: d.Z.src,
                        handleError: j
                    })
                }), t ? (0,
                p.jsx)("div", {
                    className: a().liveAvatarTag,
                    children: x["monitor.live.now"]
                }) : null]
            })
        }
        ;
        t.Z = x
    },
    81642: function(e, t, n) {
        "use strict";
        var l = n(67294)
          , r = n(77303)
          , i = n(83126)
          , s = n(94184)
          , o = n.n(s)
          , a = n(58105)
          , c = n.n(a)
          , d = n(28330)
          , u = n(6406)
          , h = n(85893);
        let p = e => {
            var t, n, s, a, p, m;
            let {visible: x, onClose: v, sale_props: g=[], skus: _, product_name: f} = e
              , j = (0,
            i.Z)()
              , {0: y, 1: b} = (0,
            l.useState)(g.map(e => {
                var t, n;
                return null == e ? void 0 : null === (t = e.sale_prop_values) || void 0 === t ? void 0 : null === (n = t[0]) || void 0 === n ? void 0 : n.prop_value_id
            }
            ))
              , w = (null == g ? void 0 : null === (t = g.find(e => e.has_image)) || void 0 === t ? void 0 : null === (n = t.sale_prop_values) || void 0 === n ? void 0 : null === (s = n[0]) || void 0 === s ? void 0 : s.image) || ""
              , {0: Z, 1: A} = (0,
            l.useState)(w)
              , N = y.join("_");
            return (0,
            h.jsx)(d.Z, {
                title: j["modal.title"],
                visible: x,
                onOk: v,
                onCancel: v,
                autoFocus: !1,
                focusLock: !0,
                footer: null,
                escToExit: !1,
                children: (0,
                h.jsx)("div", {
                    className: c().specModal,
                    children: (0,
                    h.jsxs)(r.Z, {
                        size: 16,
                        direction: "vertical",
                        children: [(0,
                        h.jsxs)(r.Z, {
                            size: 16,
                            style: {
                                marginLeft: "32px"
                            },
                            children: [Z && (0,
                            h.jsx)(u.Z, {
                                src: Z,
                                width: 88,
                                height: 88,
                                style: {
                                    borderRadius: "8px"
                                },
                                preview: !0
                            }), (0,
                            h.jsx)("span", {
                                className: c()["product-name"],
                                children: f
                            })]
                        }), (0,
                        h.jsxs)("div", {
                            className: c().specModalBottom,
                            children: [(0,
                            h.jsx)("div", {
                                className: c().specModalBottomTitle,
                                children: j["specification.modal.price"]
                            }), (0,
                            h.jsx)("div", {
                                className: c().specModalPrice,
                                children: (null == _ ? void 0 : null === (a = _[N]) || void 0 === a ? void 0 : null === (p = a.real_price) || void 0 === p ? void 0 : p.price_str) || j["specification.modal.no.price"]
                            }), (0,
                            h.jsx)("div", {
                                className: c().specModalBottomTitle,
                                children: j["specification.modal.stock"]
                            }), (0,
                            h.jsx)("div", {
                                className: c().specModalPrice,
                                children: (null == _ ? void 0 : null === (m = _[N]) || void 0 === m ? void 0 : m.stock) || j["specification.modal.no.stock"]
                            })]
                        }), (0,
                        h.jsx)("div", {
                            className: c().specModalContent,
                            children: g.map( (e, t) => {
                                var n;
                                return (0,
                                h.jsxs)("div", {
                                    className: c().specModalBottom,
                                    children: [(0,
                                    h.jsx)("div", {
                                        className: c().specModalBottomTitle,
                                        children: e.prop_name
                                    }, t), (0,
                                    h.jsx)("div", {
                                        className: c().specModalBottomTag,
                                        children: null === (n = e.sale_prop_values) || void 0 === n ? void 0 : n.map( (n, l) => {
                                            var r;
                                            let i = y[t] === n.prop_value_id;
                                            return (0,
                                            h.jsxs)("div", {
                                                className: o()(c().specModalBottomTagItem, {
                                                    [c().specModalBottomTagItemActive]: i
                                                }),
                                                onClick() {
                                                    null != e && e.has_image && A(n.image);
                                                    let l = [...y];
                                                    l[t] = n.prop_value_id,
                                                    b(l)
                                                },
                                                children: [(null === (r = n.image) || void 0 === r ? void 0 : r[0]) && (0,
                                                h.jsx)("div", {
                                                    className: c().specModalBottomTagItemImg,
                                                    children: (0,
                                                    h.jsx)(u.Z, {
                                                        src: n.image,
                                                        height: 30,
                                                        width: 30
                                                    })
                                                }), (0,
                                                h.jsx)("div", {
                                                    className: o()(c().specModalBottomTagItemTitle, {
                                                        [c().specModalBottomTagItemTitleActive]: i
                                                    }),
                                                    children: n.prop_value
                                                })]
                                            }, l)
                                        }
                                        )
                                    })]
                                }, t)
                            }
                            )
                        })]
                    })
                })
            })
        }
        ;
        t.Z = p
    },
    12414: function(e, t, n) {
        "use strict";
        n.d(t, {
            j: function() {
                return z
            }
        });
        var l = n(59499)
          , r = n(67294)
          , i = n(28096)
          , s = n(94990)
          , o = n(56187)
          , a = n(27339)
          , c = n(62258)
          , d = n(77303)
          , u = n(80507)
          , h = n(59547)
          , p = n(9576)
          , m = n(25675)
          , x = n.n(m)
          , v = n(83126)
          , g = n(44085)
          , _ = n.n(g)
          , f = n(52236)
          , j = n(64307)
          , y = n(74169)
          , b = n(42586)
          , w = n(57798)
          , Z = n(59544)
          , A = n(92699)
          , N = n(70078)
          , O = n(27890)
          , S = n(94184)
          , E = n.n(S)
          , k = n(41664)
          , C = n.n(k)
          , M = n(5152)
          , P = n.n(M)
          , T = n(85893);
        function B(e, t) {
            var n = Object.keys(e);
            if (Object.getOwnPropertySymbols) {
                var l = Object.getOwnPropertySymbols(e);
                t && (l = l.filter(function(t) {
                    return Object.getOwnPropertyDescriptor(e, t).enumerable
                })),
                n.push.apply(n, l)
            }
            return n
        }
        function I(e) {
            for (var t = 1; t < arguments.length; t++) {
                var n = null != arguments[t] ? arguments[t] : {};
                t % 2 ? B(Object(n), !0).forEach(function(t) {
                    (0,
                    l.Z)(e, t, n[t])
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : B(Object(n)).forEach(function(t) {
                    Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t))
                })
            }
            return e
        }
        let D = P()( () => Promise.all([n.e(1432), n.e(2854), n.e(9124), n.e(4930), n.e(7949), n.e(7045), n.e(2941), n.e(5912), n.e(3035), n.e(8695), n.e(5697), n.e(3720), n.e(4314), n.e(9027), n.e(6324), n.e(3324), n.e(4680), n.e(6940)]).then(n.bind(n, 56940)), {
            ssr: !1,
            loadableGenerated: {
                webpack: () => [56940]
            }
        })
          , z = e => {
            var t;
            let {handleChange: n} = e
              , {lang: l} = (0,
            r.useContext)(Z.kn)
              , {0: a, 1: c} = (0,
            r.useState)(l)
              , d = e => {
                c(e),
                null == n || n(e)
            }
              , u = (0,
            T.jsx)(i.Z, {
                onClickMenuItem: d,
                children: A.Y.map(e => (0,
                T.jsx)(i.Z.Item, {
                    children: e.label
                }, e.value))
            });
            return (0,
            T.jsx)(s.Z, {
                droplist: u,
                position: "bottom",
                children: (0,
                T.jsx)(o.Z, {
                    type: "outline",
                    size: "mini",
                    className: _().langButton,
                    children: null === (t = A.Y.find(e => e.value === a)) || void 0 === t ? void 0 : t.label
                })
            })
        }
          , F = e => {
            let {id: t, ssrCtx: n, content: l, defaultIcon: m=(0,
            T.jsx)(x(), {
                src: p.Z,
                width: 16,
                height: 16
            })} = e
              , g = (0,
            v.Z)()
              , {lang: A} = (0,
            r.useContext)(Z.kn)
              , S = (0,
            r.useRef)(null)
              , k = (0,
            r.useRef)(null)
              , {0: M, 1: P} = (0,
            r.useState)(!1)
              , {0: B, 1: F} = (0,
            r.useState)(!1)
              , {0: R, 1: H} = (0,
            r.useState)(!1)
              , {0: L, 1: W} = (0,
            r.useState)("")
              , {0: $, 1: V} = (0,
            r.useState)(!1)
              , {0: Y, 1: U} = (0,
            r.useState)(!1)
              , {0: G, 1: Q} = (0,
            r.useState)(0)
              , q = (0,
            r.useRef)(G)
              , {0: J, 1: X} = (0,
            r.useState)(!1)
              , {0: K, 1: ee} = (0,
            r.useState)("")
              , {0: et, 1: en} = (0,
            r.useState)(null)
              , {0: el, 1: er} = (0,
            r.useState)("")
              , {0: ei, 1: es} = (0,
            r.useState)("")
              , {0: eo, 1: ea} = (0,
            r.useState)(A)
              , {0: ec, 1: ed} = (0,
            r.useState)(null)
              , {isLogin: eu} = (0,
            O.Z)()
              , {0: eh, 1: ep} = (0,
            r.useState)(!1)
              , em = {
                Authorization: `Bearer ${n.token}`,
                "x-lang": n.lang,
                "x-currency": n.currency,
                "x-region": n.region
            };
            (0,
            f.q_)({
                alignItems: "center",
                display: M ? "flex" : "none",
                opacity: M ? 1 : 0,
                config: {
                    duration: 300
                }
            });
            let ex = (0,
            f.q_)({
                to: {
                    transform: M ? "rotate(90deg)" : "rotate(0deg)"
                },
                from: {
                    transform: "rotate(0deg)"
                },
                reset: !1,
                config: {
                    duration: 300
                }
            })
              , ev = [{
                title: g["tool.ai.translate_product"],
                key: "translation",
                icon: (0,
                T.jsx)(N.Z, {}),
                isFixed: !0
            }, {
                title: g["tool.ai.explain_product"],
                popoverTitle: g["tool.ai.what_product"],
                key: "explanation",
                icon: (0,
                T.jsx)(x(), {
                    src: p.Z,
                    width: 16,
                    height: 16
                })
            }]
              , eg = e => {
                let t = ev.find(t => t.key === e)
                  , n = (null == t ? void 0 : t.popoverTitle) || (null == t ? void 0 : t.title);
                "translation" === e ? e_(e, n, eo) : ej(e, n, eo)
            }
              , e_ = (e, t, n) => {
                es(t),
                F(!0),
                H(!0),
                V(!1),
                W(""),
                er(e),
                (0,
                y.SW)({
                    keyword: l || "",
                    target_lang: n
                }).then(e => {
                    e.data.code === b.Gh && (W(e.data.data.to || ""),
                    U(!0))
                }
                ).finally( () => {
                    V(!0),
                    H(!1)
                }
                )
            }
            ;
            (0,
            r.useEffect)( () => {
                eu && ey()
            }
            , []),
            (0,
            r.useEffect)( () => {
                B || P(!1)
            }
            , [B]),
            (0,
            r.useEffect)( () => {
                A && ea(A)
            }
            , [A, B]),
            (0,
            r.useEffect)( () => {
                $ && K && "translation" !== el && (0,
                j.Hy)({
                    chat_id: K,
                    content: L,
                    lang: eo
                }).then(e => {
                    e.data.code === b.Gh && console.log("push成功")
                }
                )
            }
            , [K, $, L]);
            let ef = (0,
            r.useCallback)( () => {
                G < L.length ? Q(e => e + 1) : en(null)
            }
            , [L.length, G]);
            (0,
            r.useEffect)( () => {
                G >= L.length && null === et && $ && (U(!0),
                H(!1))
            }
            , [$, L.length, G, et]),
            (0,
            r.useEffect)( () => {
                $ && q.current !== G && (q.current = G)
            }
            , [$, G]),
            (0,
            r.useEffect)( () => ("" !== L && J && en(setTimeout(ef, 30)),
            () => {
                en(null)
            }
            ), [G, L]);
            let ej = async (e, n, l) => {
                es(n),
                F(!0),
                X(!0),
                H(!0),
                V(!1),
                W(""),
                er(e),
                (0,
                j.RZ)({
                    id: t,
                    type: e,
                    lang: l
                }).then(e => {
                    if (e.data.code === b.Gh) {
                        let t = e.data.data.chat_id;
                        ee(t),
                        eb(t),
                        ep(!1)
                    } else
                        e.data.code === b.bX && (W(e.data.msg || ""),
                        ep(!0)),
                        H(!1)
                }
                )
            }
              , ey = () => {
                (0,
                j.Cx)().then(e => {
                    e.data.code === b.Gh && ed(e.data.data)
                }
                )
            }
              , eb = async e => {
                H(!0),
                W(""),
                Q(0),
                console.log("开始连接", e);
                try {
                    var t, n, l;
                    let r = await fetch("/api/v1/tools/assistant-prompt", {
                        method: "POST",
                        headers: I(I({}, em), {}, {
                            "x-lang": eo,
                            "Content-Type": "application/json",
                            Accept: "text/event-stream"
                        }),
                        body: JSON.stringify({
                            chat_id: e,
                            lang: eo
                        })
                    });
                    if (console.log("建立连接", r.status),
                    !r.ok)
                        throw Error(`请求失败，状态码: ${r.status}`);
                    let i = null === (t = r.body) || void 0 === t ? void 0 : t.getReader();
                    if (!i)
                        throw Error("无法获取响应流的读取器");
                    let s = new TextDecoder
                      , o = ""
                      , a = !0;
                    for (; a; ) {
                        let {done: c, value: d} = await i.read();
                        if (c) {
                            console.log("读取完成"),
                            a = !1;
                            break
                        }
                        let u = s.decode(d, {
                            stream: !0
                        });
                        o += u;
                        let h;
                        for (; -1 !== (h = o.indexOf("\n")); ) {
                            let p = o.substring(0, h);
                            if (o = o.substring(h + 1),
                            p.startsWith("data: "))
                                try {
                                    let m = p.substring(6)
                                      , x = JSON.parse(m);
                                    if (console.log("持续输出", x),
                                    (null == x ? void 0 : x.event) === "prompt" && (null === (n = window) || void 0 === n ? void 0 : null === (l = n.location) || void 0 === l ? void 0 : l.host) === "test.echotik.live" && console.log("当前prompt:", null == x ? void 0 : x.content),
                                    (null == x ? void 0 : x.event) === "close") {
                                        V(!0),
                                        ey();
                                        return
                                    }
                                    null != x && x.content && (null == x ? void 0 : x.event) !== "prompt" && W(e => e + (null == x ? void 0 : x.content))
                                } catch (v) {
                                    console.error("解析消息出错", v)
                                }
                        }
                    }
                } catch (g) {
                    console.error("fetchAiEventSource 出错", g),
                    H(!1),
                    V(!0),
                    ey()
                }
            }
              , ew = e => {
                ea(e),
                el && ("translation" === el ? e_(el, ei, e) : ej(el, ei, e))
            }
            ;
            return (0,
            T.jsx)("div", {
                className: E()(_().toolsDropdown, {
                    [_().toolsDropdownHover]: M
                }),
                ref: S,
                id: "toolsDropdown",
                onMouseEnter() {
                    P(!0)
                },
                onMouseLeave() {
                    B || P(!1)
                },
                children: (0,
                T.jsx)(a.Z, {
                    getPopupContainer: () => k.current,
                    trigger: "click",
                    title: (0,
                    T.jsxs)("div", {
                        className: _().popTitle,
                        children: [(0,
                        T.jsxs)("div", {
                            style: {
                                display: "flex",
                                alignItems: "center"
                            },
                            children: [(0,
                            T.jsx)("span", {
                                style: {
                                    marginRight: 4
                                },
                                children: ei
                            }), R && (0,
                            T.jsx)(c.Z, {})]
                        }), (0,
                        T.jsx)("div", {
                            children: (0,
                            T.jsxs)(d.Z, {
                                size: 24,
                                children: [(0,
                                T.jsx)(z, {
                                    handleChange: ew
                                }), (0,
                                T.jsx)(h.Z, {
                                    style: {
                                        cursor: "pointer"
                                    },
                                    onClick() {
                                        F(!1),
                                        P(!1)
                                    }
                                })]
                            })
                        })]
                    }),
                    position: "bottom",
                    popupVisible: B,
                    className: _().toolsPopover,
                    content: (0,
                    T.jsxs)("div", {
                        children: [(0,
                        T.jsx)(D, {
                            defaultContent: J ? L.substring(0, G) : L
                        }), (!!eh || $ && Y && !R) && (0,
                        T.jsxs)("div", {
                            style: {
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                marginTop: "16px"
                            },
                            children: ["translation" === el ? (0,
                            T.jsxs)("div", {
                                style: {
                                    color: "#888ba6",
                                    fontSize: "12px"
                                },
                                children: [g["tool.ai.remain"], ": ", g["common.unlimited"]]
                            }) : ec ? (0,
                            T.jsxs)("div", {
                                style: {
                                    color: "#888ba6",
                                    fontSize: "12px"
                                },
                                children: [g["tool.ai.gpt3.5"], " , ", g["tool.ai.remain"], ":", null == ec ? void 0 : ec.remain_quota_num, (null == ec ? void 0 : ec.remain_quota_num) === 0 ? (0,
                                T.jsx)(C(), {
                                    href: "/pricing",
                                    children: (0,
                                    T.jsx)("a", {
                                        children: g["tool.ai.get_count"]
                                    })
                                }) : ""]
                            }) : null, !eh && (0,
                            T.jsxs)(d.Z, {
                                children: [(0,
                                T.jsx)(o.Z, {
                                    size: "mini",
                                    type: "outline",
                                    onClick() {
                                        el && ("translation" === el ? e_(el, ei, eo) : ej(el, ei, eo))
                                    },
                                    children: g["tool.ai.create_again"]
                                }), (0,
                                T.jsx)(o.Z, {
                                    size: "mini",
                                    type: "outline",
                                    onClick() {
                                        (0,
                                        w.Z)(L),
                                        u.Z.success(g["product.detail.copySuccess"])
                                    },
                                    children: g["tool.ai.detail.copy"]
                                })]
                            })]
                        })]
                    }),
                    children: (0,
                    T.jsx)(s.Z, {
                        droplist: (0,
                        T.jsx)(i.Z, {
                            onClickMenuItem: eg,
                            children: ev.map(e => (0,
                            T.jsxs)(i.Z.Item, {
                                className: _().menuItem,
                                children: [e.icon ? e.icon : null, (0,
                                T.jsx)("span", {
                                    style: {
                                        marginLeft: "14px"
                                    },
                                    children: e.title
                                })]
                            }, e.key))
                        }),
                        position: "bl",
                        getPopupContainer: () => k.current,
                        children: (0,
                        T.jsx)("div", {
                            ref: k,
                            id: "imgRef",
                            children: (0,
                            T.jsx)(f.q.div, {
                                style: I({
                                    display: "flex",
                                    alignItems: "center"
                                }, ex),
                                children: m
                            })
                        })
                    })
                })
            })
        }
        ;
        t.Z = F
    },
    82568: function(e, t, n) {
        "use strict";
        var l = n(67294)
          , r = n(15695)
          , i = n(29735)
          , s = n(62258)
          , o = n(15734)
          , a = n(70078)
          , c = n(77414)
          , d = n.n(c)
          , u = n(12414)
          , h = n(59544)
          , p = n(74169)
          , m = n(42586)
          , x = n(83126)
          , v = n(85893);
        let g = e => {
            let {title: t, style: n} = e
              , {lang: c} = (0,
            l.useContext)(h.kn)
              , {0: g, 1: _} = (0,
            l.useState)(!1)
              , {0: f, 1: j} = (0,
            l.useState)(c)
              , {0: y, 1: b} = (0,
            l.useState)(!1)
              , {0: w, 1: Z} = (0,
            l.useState)("")
              , A = (0,
            x.Z)()
              , N = e => {
                j(e)
            }
              , O = (e, t) => {
                b(!0),
                (0,
                p.SW)({
                    keyword: e || "",
                    target_lang: t
                }).then(e => {
                    e.data.code === m.Gh && Z(e.data.data.to || "")
                }
                ).finally( () => {
                    b(!1)
                }
                )
            }
            ;
            return ((0,
            l.useEffect)( () => {
                g && O(t, f)
            }
            , [g, f, t]),
            t) ? (0,
            v.jsxs)("div", {
                className: d().translationWarp,
                style: n,
                children: [(0,
                v.jsx)(r.Z, {
                    content: A["tool.ai.translate_product"],
                    children: (0,
                    v.jsx)(a.Z, {
                        onClick() {
                            _(!0)
                        }
                    })
                }), (0,
                v.jsx)(i.Z, {
                    visible: g,
                    style: {
                        width: 620,
                        borderRadius: 16
                    },
                    footer: null,
                    autoFocus: !1,
                    focusLock: !0,
                    onCancel: () => _(!1),
                    closable: !0,
                    title: (0,
                    v.jsxs)("div", {
                        style: {
                            display: "flex",
                            justifyContent: "space-between",
                            paddingRight: 22
                        },
                        children: [(0,
                        v.jsx)("div", {
                            children: A["tool.ai.translate_product"]
                        }), (0,
                        v.jsx)("div", {
                            children: (0,
                            v.jsx)(u.j, {
                                handleChange: N
                            })
                        })]
                    }),
                    children: (0,
                    v.jsx)(s.Z, {
                        block: !0,
                        loading: y,
                        children: (0,
                        v.jsx)(o.Z.Paragraph, {
                            copyable: !y,
                            children: w
                        })
                    })
                })]
            }) : null
        }
        ;
        t.Z = g
    },
    42882: function(e, t, n) {
        "use strict";
        n.d(t, {
            H: function() {
                return o
            },
            h: function() {
                return a
            }
        });
        var l = n(2852)
          , r = n(1405)
          , i = n(25617)
          , s = n(85893);
        let o = () => {
            let {currency: e, secondaryCurrency: t} = (0,
            i.v9)(e => e.ssr);
            return e === t
        }
          , a = e => {
            let {record: t, filedName: n, highlight: i=!1} = e
              , a = o();
            return (0,
            s.jsxs)(l.ZP, {
                isBlur: (0,
                r.r7)(t[n]),
                children: [(0,
                s.jsx)("p", {
                    style: {
                        margin: 0,
                        color: i ? "#eb50aa" : void 0
                    },
                    children: t[n]
                }), !a && (0,
                s.jsxs)("p", {
                    style: {
                        margin: 0,
                        fontSize: 12,
                        color: "#898E99"
                    },
                    children: ["(", t[n + "_fz"], ")"]
                })]
            })
        }
    },
    67: function(e, t, n) {
        "use strict";
        var l = n(39080);
        let r = {
            [l.S.enUS]: {
                "message.lang.tips": "Language switch to "
            },
            [l.S.zhCN]: {
                "message.lang.tips": "语言切换至 "
            },
            [l.S.idID]: {
                "message.lang.tips": "Beralih bahasa ke "
            },
            [l.S.thTH]: {
                "message.lang.tips": "การสลับภาษาเป็น"
            },
            [l.S.msMY]: {
                "message.lang.tips": "Tukar Bahasa ke "
            },
            [l.S.esES]: {
                "message.lang.tips": "Cambiar idioma a "
            },
            [l.S.viVN]: {
                "message.lang.tips": "Chuyển ng\xf4n ngữ sang "
            },
            [l.S.jaJP]: {
                "message.lang.tips": "言語を切り替えて "
            },
            [l.S.ptBR]: {
                "message.lang.tips": "Mudar idioma para "
            }
        };
        t.Z = r
    },
    50304: function(e, t, n) {
        "use strict";
        n.d(t, {
            v: function() {
                return en
            },
            GL: function() {
                return et
            },
            zo: function() {
                return ei
            },
            P5: function() {
                return ec
            },
            Ww: function() {
                return ea
            },
            Vq: function() {
                return ed
            },
            m2: function() {
                return es
            },
            T6: function() {
                return eo
            },
            UM: function() {
                return el
            },
            GW: function() {
                return ep
            }
        });
        var l, r, i, s = n(67294), o = n(6406), a = n(15734), c = n(77303), d = n(15695), u = n(62258), h = n(6277), p = n(56187), m = n(41664), x = n.n(m), v = n(77354), g = n(81186), _ = n(87707), f = n(83126), j = n(43397), y = n(41802), b = n(98173), w = n.n(b), Z = n(9345), A = n.n(Z), N = n(48226), O = n.n(N), S = n(68325), E = n.n(S), k = n(17308), C = n.n(k), M = n(27484), P = n.n(M), T = n(81642), B = n(84493), I = n(42532), D = n(97769), z = n(2852), F = n(7128), R = n(82568), H = n(1405);
        function L() {
            return (L = Object.assign ? Object.assign.bind() : function(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = arguments[t];
                    for (var l in n)
                        Object.prototype.hasOwnProperty.call(n, l) && (e[l] = n[l])
                }
                return e
            }
            ).apply(this, arguments)
        }
        var W = function(e) {
            return s.createElement("svg", L({
                width: 20,
                height: 20,
                xmlns: "http://www.w3.org/2000/svg"
            }, e), l || (l = s.createElement("g", {
                stroke: "#A0A3BD",
                strokeWidth: 1.25,
                strokeLinecap: "round",
                strokeLinejoin: "round",
                strokeDasharray: "0,0",
                fill: "none",
                fillRule: "evenodd"
            }, s.createElement("path", {
                d: "M10 11.667h.833c.917 0 1.667-.75 1.667-1.667V1.667H5A3.33 3.33 0 002.09 3.375"
            }), s.createElement("path", {
                d: "M1.667 14.167c0 1.383 1.116 2.5 2.5 2.5H5C5 15.75 5.75 15 6.667 15c.916 0 1.666.75 1.666 1.667h3.334c0-.917.75-1.667 1.666-1.667.917 0 1.667.75 1.667 1.667h.833c1.384 0 2.5-1.117 2.5-2.5v-2.5h-2.5a.836.836 0 01-.833-.834v-2.5c0-.458.375-.833.833-.833h1.075l-1.425-2.492a1.68 1.68 0 00-1.45-.841H12.5V10c0 .917-.75 1.667-1.667 1.667H10"
            }), s.createElement("path", {
                d: "M6.667 18.333a1.667 1.667 0 110-3.333 1.667 1.667 0 010 3.333zM13.333 18.333a1.667 1.667 0 110-3.333 1.667 1.667 0 010 3.333zM18.333 11.667h-2.5a.836.836 0 01-.833-.834v-2.5c0-.458.375-.833.833-.833h1.075l1.425 2.5v1.667zM1.667 6.667h5M1.667 9.167H5M1.667 11.667h1.666"
            }))))
        };
        function $() {
            return ($ = Object.assign ? Object.assign.bind() : function(e) {
                for (var t = 1; t < arguments.length; t++) {
                    var n = arguments[t];
                    for (var l in n)
                        Object.prototype.hasOwnProperty.call(n, l) && (e[l] = n[l])
                }
                return e
            }
            ).apply(this, arguments)
        }
        var V = function(e) {
            return s.createElement("svg", $({
                width: 20,
                height: 20,
                xmlns: "http://www.w3.org/2000/svg"
            }, e), r || (r = s.createElement("defs", null, s.createElement("linearGradient", {
                x1: "69.663%",
                y1: "100%",
                x2: "50%",
                y2: "0%",
                id: "icon_mall_recommended_svg__a"
            }, s.createElement("stop", {
                stopColor: "#FF1833",
                offset: "0%"
            }), s.createElement("stop", {
                stopColor: "#FF6A79",
                offset: "100%"
            })))), i || (i = s.createElement("g", {
                fill: "none",
                fillRule: "evenodd"
            }, s.createElement("path", {
                d: "M0 0h20v12a8 8 0 01-8 8H8a8 8 0 01-8-8V0z",
                fill: "url(#icon_mall_recommended_svg__a)"
            }), s.createElement("g", {
                fill: "#FFF",
                fillRule: "nonzero"
            }, s.createElement("path", {
                d: "M8.064 13.105l1.108 1c.233.232.758.35 1.108.35h2.217c.7 0 1.458-.526 1.633-1.226l1.4-4.258c.292-.817-.233-1.517-1.108-1.517h-2.333c-.35 0-.642-.292-.584-.7l.292-1.867c.117-.525-.233-1.108-.758-1.283-.467-.175-1.05.058-1.284.408L7.872 7.22a1 1 0 00-.138.506v4.636a1 1 0 00.33.743z"
            }), s.createElement("path", {
                d: "M4.389 7.72c0-.817.35-1.108 1.167-1.108h.291c.817 0 1.167.291 1.167 1.108v5.043c0 .817-.35 1.109-1.167 1.109h-.291c-.817 0-1.167-.292-1.167-1.109V7.72z",
                fillOpacity: .74
            })))))
        }
          , Y = n(42586)
          , U = n(25617);
        let G = () => {
            let e = (0,
            U.v9)(e => e.global.productNameTranslate);
            return e
        }
        ;
        var Q = n(2828)
          , q = n(74169)
          , J = n(42882)
          , X = n(85893);
        let {Title: K, Paragraph: ee} = a.Z
          , et = e => {
            let {live: t, liveTimeVisible: n=!1} = e;
            return (0,
            X.jsx)(x(), {
                href: `/live/${t.live_id}`,
                children: (0,
                X.jsx)("a", {
                    target: "_blank",
                    className: "w-full",
                    children: (0,
                    X.jsxs)("div", {
                        className: "w-full flex items-center ",
                        children: [(0,
                        X.jsx)("div", {
                            style: {
                                height: 88,
                                width: 88
                            },
                            children: (0,
                            X.jsx)(o.Z, {
                                src: t.cover_url,
                                width: 88,
                                height: 88,
                                className: w().liveCover,
                                alt: "live-cover",
                                errorSrc: v.Z.src
                            })
                        }), (0,
                        X.jsx)("div", {
                            className: "flex-1 overflow-hidden ml-[8px]",
                            children: (0,
                            X.jsxs)(c.Z, {
                                direction: "vertical",
                                className: "w-full",
                                children: [(0,
                                X.jsx)("span", {
                                    className: w().liveTitle,
                                    children: t.highlight ? (0,
                                    X.jsx)(d.Z, {
                                        content: (0,
                                        X.jsx)("span", {
                                            dangerouslySetInnerHTML: {
                                                __html: t.highlight
                                            }
                                        }),
                                        children: (0,
                                        X.jsx)("span", {
                                            dangerouslySetInnerHTML: {
                                                __html: t.highlight
                                            }
                                        })
                                    }) : (0,
                                    X.jsx)(d.Z, {
                                        content: t.live_title,
                                        children: t.live_title
                                    })
                                }), n && t.start_time ? (0,
                                X.jsx)("span", {
                                    className: w().liveTime,
                                    children: t.start_time
                                }) : null]
                            })
                        })]
                    })
                })
            })
        }
          , en = e => {
            var t;
            let n = (0,
            f.Z)()
              , {influencer: l} = e
              , r = (null === (t = l.live_status) || void 0 === t ? void 0 : t.id) === j.Ct.InProgress;
            return (0,
            X.jsx)(x(), {
                href: `/influencers/${l.influencer_id}`,
                children: (0,
                X.jsx)("a", {
                    target: "_blank",
                    children: (0,
                    X.jsxs)(c.Z, {
                        children: [(0,
                        X.jsx)(B.Z, {
                            avatar: l.avatar_url,
                            liveInProgress: r
                        }), (0,
                        X.jsxs)(c.Z, {
                            direction: "vertical",
                            children: [(0,
                            X.jsx)(a.Z.Paragraph, {
                                ellipsis: {
                                    rows: 1,
                                    showTooltip: !0,
                                    expandable: !1
                                },
                                spacing: "close",
                                className: w().influencerName,
                                style: {
                                    marginBottom: 0
                                },
                                children: l.influencer_name
                            }), (0,
                            X.jsx)("div", {
                                className: w().influencerFollowers,
                                children: n["lives.column.followers_count"] + ": " + (l.follower_count || "-")
                            })]
                        })]
                    })
                })
            })
        }
          , el = e => {
            let {record: t} = e
              , n = (0,
            f.Z)();
            return (0,
            X.jsx)(x(), {
                href: `/influencers/${t.influencer_id}`,
                children: (0,
                X.jsx)("a", {
                    target: "_blank",
                    children: (0,
                    X.jsxs)(c.Z, {
                        children: [(0,
                        X.jsx)(o.Z, {
                            src: t.influencer.avatar_url,
                            width: 56,
                            height: 56,
                            style: {
                                borderRadius: "50%"
                            },
                            alt: "avatar",
                            errorSrc: _.Z.src
                        }), (0,
                        X.jsxs)(c.Z, {
                            direction: "vertical",
                            size: 0,
                            children: [(0,
                            X.jsx)("strong", {
                                className: w().influencerName,
                                children: (0,
                                X.jsx)(z.Rg, {
                                    value: t.influencer_name
                                })
                            }), (0,
                            X.jsx)(y.Z, {
                                region: t.influencer.region
                            }), (0,
                            X.jsx)("span", {
                                className: w().influencerFollowers,
                                children: n["lives.column.followers_count"] + ": " + (t.influencer.follower_count || "-")
                            })]
                        })]
                    })
                })
            })
        }
          , er = e => {
            let {record: t, translate: n} = e
              , l = (0,
            f.Z)()
              , r = G()
              , i = (0,
            Q.r)();
            return r && i ? (0,
            X.jsx)("div", {
                className: "",
                children: (0,
                X.jsxs)(a.Z, {
                    className: "!text-white",
                    children: [(0,
                    X.jsx)(K, {
                        heading: 5,
                        className: "!text-white",
                        children: l.product_name_translate_original
                    }), (0,
                    X.jsx)(ee, {
                        className: "!text-white",
                        children: t.product_name
                    }), (0,
                    X.jsx)(K, {
                        heading: 5,
                        className: "!text-white",
                        children: l.product_name_translate_translation
                    }), (0,
                    X.jsx)(ee, {
                        type: "secondary",
                        className: "!text-white",
                        children: t.product_trans1 || n || l["title.no_data"]
                    }), (0,
                    X.jsx)(K, {
                        heading: 5,
                        className: "!text-white",
                        children: l.product_name_translate_translation_desc
                    }), (0,
                    X.jsx)(ee, {
                        className: "!text-white",
                        children: t.product_trans2 || l["title.no_data"]
                    })]
                })
            }) : (0,
            X.jsx)("span", {
                dangerouslySetInnerHTML: {
                    __html: t.highlight || t.product_name
                }
            })
        }
          , ei = e => {
            let {record: t} = e
              , n = (0,
            Q.r)()
              , l = G()
              , {0: r, 1: i} = (0,
            s.useState)("")
              , {0: o, 1: a} = (0,
            s.useState)(!1);
            (0,
            s.useEffect)( () => {
                l || i("")
            }
            , [l]),
            (0,
            s.useEffect)( () => {
                l && n && "product_trans1"in t && "" === t.product_trans1 && !r && (a(!0),
                (0,
                q.SW)({
                    keyword: t.product_name,
                    target_lang: "zh-CN"
                }).then(e => {
                    e.data.code === Y.Gh && i(e.data.data.to)
                }
                ).finally( () => {
                    a(!1)
                }
                ))
            }
            , [t.product_name, l, n, t.product_trans1, r]);
            let c = (0,
            s.useMemo)( () => l && n && (t.product_trans1 || r) || t.product_name, [t.product_name, t.product_trans1, l, n, r]);
            return (0,
            X.jsx)(x(), {
                href: `/products/${t.product_id}`,
                children: (0,
                X.jsx)("a", {
                    target: "_blank",
                    children: (0,
                    X.jsx)(u.Z, {
                        loading: o,
                        children: (0,
                        X.jsx)("span", {
                            className: w().productName,
                            style: {
                                width: "calc(100% - 40px)"
                            },
                            children: (0,
                            X.jsx)(d.Z, {
                                content: (0,
                                X.jsx)(er, {
                                    record: t,
                                    translate: r
                                }),
                                children: t.highlight ? (0,
                                X.jsx)("span", {
                                    dangerouslySetInnerHTML: {
                                        __html: t.highlight
                                    }
                                }) : (0,
                                X.jsx)("span", {
                                    children: c
                                })
                            })
                        })
                    })
                })
            })
        }
          , es = e => {
            var t;
            let {record: n} = e
              , l = (0,
            f.Z)()
              , r = n.category || n.category_name
              , i = 1 === Number(n.is_latest)
              , s = n.product_rating
              , a = n.review_count
              , u = 1 === n.is_free_shipping
              , p = 1 === n.off
              , m = 1 === n.is_mall_recommended
              , x = n.categories
              , v = 1 === n.is_hot;
            return (0,
            X.jsxs)("div", {
                style: {
                    display: "flex",
                    position: "relative"
                },
                children: [(0,
                X.jsxs)("div", {
                    style: {
                        display: "flex",
                        width: "100%",
                        alignItems: "center",
                        position: "relative"
                    },
                    children: [(0,
                    X.jsxs)("div", {
                        style: {
                            position: "relative",
                            width: 88,
                            height: 88
                        },
                        className: " overflow-hidden rounded",
                        children: [(0,
                        X.jsx)(o.Z, {
                            preview: !0,
                            alt: "cover",
                            width: 88,
                            height: 88,
                            style: p ? {
                                borderTopLeftRadius: 8,
                                borderTopRightRadius: 8
                            } : {
                                borderRadius: "8px"
                            },
                            src: n.cover_url,
                            errorSrc: g.Z.src
                        }), !!(null != n && n.is_s_shop) && (0,
                        X.jsx)(d.Z, {
                            content: l["shop.s_shop.tip"],
                            children: (0,
                            X.jsx)("div", {
                                className: w()["full-shop"],
                                children: "S"
                            })
                        }), m && (0,
                        X.jsx)(d.Z, {
                            content: l.mall_recommend,
                            children: (0,
                            X.jsx)("div", {
                                className: w()["mall-recommend"],
                                children: (0,
                                X.jsx)(V, {})
                            })
                        }), v && (0,
                        X.jsx)(d.Z, {
                            content: l["product.detail.is_hot_tips"],
                            children: (0,
                            X.jsx)("div", {
                                className: "w-[20px] h-[18px] absolute right-0 top-0 bg-[#f77234] flex items-center justify-center px-1 rounded-bl-[4px] cursor-pointer",
                                children: (0,
                                X.jsx)("span", {
                                    className: " text-[10px] text-[#fff] font-semibold",
                                    children: "HOT"
                                })
                            })
                        })]
                    }), p && (0,
                    X.jsx)("div", {
                        className: w()["is-off"],
                        style: {
                            width: 88
                        },
                        children: l["product.is_off"]
                    }), (0,
                    X.jsxs)(c.Z, {
                        direction: "vertical",
                        style: {
                            flex: 1,
                            overflow: "hidden",
                            marginLeft: 8
                        },
                        children: [(0,
                        X.jsx)(ei, {
                            record: n
                        }), (0,
                        X.jsxs)(c.Z, {
                            children: [(0,
                            X.jsx)(eu, {
                                record: n
                            }), (t = null == n ? void 0 : n.commission,
                            !(0,
                            H.xb)(t) && "0" !== String(t) && (0,
                            X.jsx)(d.Z, {
                                content: l["product.detail.commission"],
                                children: (0,
                                X.jsx)(h.Z, {
                                    color: "orangered",
                                    size: "small",
                                    children: null == n ? void 0 : n.commission
                                })
                            }))]
                        }), (0,
                        X.jsxs)(c.Z, {
                            direction: "horizontal",
                            children: [r && (0,
                            X.jsx)(d.Z, {
                                content: x,
                                children: (0,
                                X.jsx)(h.Z, {
                                    color: "#EBECFF",
                                    defaultChecked: !0,
                                    className: "cursor-pointer text-[#655AEC]",
                                    size: "small",
                                    children: r
                                })
                            }), !(0,
                            H.xb)(s) && (0,
                            X.jsx)(d.Z, {
                                content: l["product.detail.rating"],
                                children: (0,
                                X.jsx)(h.Z, {
                                    color: "#EBECFF",
                                    defaultChecked: !0,
                                    style: {
                                        color: "#655AEC"
                                    },
                                    size: "small",
                                    children: `${s}`
                                })
                            }), !(0,
                            H.xb)(a) && (0,
                            X.jsx)(d.Z, {
                                content: l["video.detail.comments"],
                                children: (0,
                                X.jsx)(h.Z, {
                                    color: "#EBECFF",
                                    defaultChecked: !0,
                                    style: {
                                        color: "#655AEC"
                                    },
                                    size: "small",
                                    children: a
                                })
                            }), u && (0,
                            X.jsx)("span", {
                                style: {
                                    display: "flex",
                                    alignItems: "center"
                                },
                                children: (0,
                                X.jsx)(d.Z, {
                                    content: l.free_shipping,
                                    children: (0,
                                    X.jsx)(W, {
                                        height: 18
                                    })
                                })
                            }), i && (0,
                            X.jsx)(d.Z, {
                                content: l["product.tips.is_new"],
                                children: (0,
                                X.jsx)(h.Z, {
                                    color: "#FFD7DB",
                                    defaultChecked: !0,
                                    style: {
                                        color: "#E70A23"
                                    },
                                    size: "small",
                                    children: l["filter.is_new"]
                                })
                            })]
                        })]
                    })]
                }), (0,
                X.jsx)(R.Z, {
                    title: n.product_name,
                    style: {
                        position: "absolute",
                        top: 0,
                        right: 0
                    }
                }, n.product_id)]
            })
        }
          , eo = e => {
            var t;
            let {record: n} = e
              , l = (0,
            f.Z)()
              , r = 1 === Number(n.is_latest)
              , i = 1 === Number(n.off_mark);
            return (0,
            X.jsxs)("div", {
                style: {
                    display: "flex",
                    alignItems: "center"
                },
                className: w().shopColumn,
                children: [(0,
                X.jsxs)("div", {
                    style: {
                        display: "flex",
                        position: "relative",
                        width: "88px",
                        height: "88px"
                    },
                    children: [(0,
                    X.jsx)(o.Z, {
                        preview: !0,
                        alt: "cover",
                        width: 88,
                        height: 88,
                        style: {
                            borderRadius: "8px"
                        },
                        src: n.cover_url,
                        errorSrc: g.Z.src
                    }), !!(null != n && n.is_s_shop) && (0,
                    X.jsx)(d.Z, {
                        content: l["shop.s_shop.tip"],
                        children: (0,
                        X.jsx)("div", {
                            className: w()["full-shop"],
                            children: "S"
                        })
                    }), i && (0,
                    X.jsx)("div", {
                        className: w()["is-shop-off"],
                        style: {
                            width: 88
                        },
                        children: l.shop_down
                    })]
                }), (0,
                X.jsx)("div", {
                    style: {
                        flex: 1,
                        overflow: "hidden",
                        marginLeft: 8
                    },
                    children: (0,
                    X.jsx)(x(), {
                        href: `/shops/${n.seller_id}`,
                        children: (0,
                        X.jsx)("a", {
                            target: "_blank",
                            children: (0,
                            X.jsx)("div", {
                                style: {
                                    display: "flex",
                                    gap: "8px",
                                    alignItems: "center"
                                },
                                children: (0,
                                X.jsxs)(c.Z, {
                                    direction: "vertical",
                                    size: "mini",
                                    style: {
                                        width: "100%"
                                    },
                                    children: [(0,
                                    X.jsxs)("div", {
                                        style: {
                                            display: "flex",
                                            alignItems: "center"
                                        },
                                        children: ["shop_type"in n && 1 === n.shop_type ? (0,
                                        X.jsx)(h.Z, {
                                            bordered: !0,
                                            color: "#000000",
                                            size: "small",
                                            className: "mr-2 rounded-lg",
                                            children: l.brand
                                        }) : null, (0,
                                        X.jsx)("div", {
                                            className: w().shopName,
                                            style: {
                                                maxWidth: "160px"
                                            },
                                            children: n.highlight ? (0,
                                            X.jsx)(d.Z, {
                                                content: (0,
                                                X.jsx)("span", {
                                                    dangerouslySetInnerHTML: {
                                                        __html: n.highlight
                                                    }
                                                }),
                                                children: (0,
                                                X.jsx)("span", {
                                                    dangerouslySetInnerHTML: {
                                                        __html: n.highlight
                                                    }
                                                })
                                            }) : (0,
                                            X.jsx)(d.Z, {
                                                content: n.seller_name,
                                                children: n.seller_name
                                            })
                                        })]
                                    }), (0,
                                    X.jsxs)(c.Z, {
                                        size: "mini",
                                        style: {
                                            width: "100%"
                                        },
                                        children: [(0,
                                        X.jsx)(h.Z, {
                                            color: "#EBECFF",
                                            defaultChecked: !0,
                                            style: {
                                                color: "#655AEC"
                                            },
                                            size: "small",
                                            children: (0,
                                            X.jsx)(a.Z.Text, {
                                                ellipsis: {
                                                    showTooltip: !0
                                                },
                                                type: "primary",
                                                children: n.category
                                            })
                                        }), (0,
                                        X.jsx)(d.Z, {
                                            content: l["product.detail.rating"],
                                            children: (0,
                                            X.jsx)(h.Z, {
                                                color: "#EBECFF",
                                                defaultChecked: !0,
                                                style: {
                                                    color: "#655AEC"
                                                },
                                                size: "small",
                                                children: n.seller_rating
                                            })
                                        }), r && (0,
                                        X.jsx)(d.Z, {
                                            content: l["shop.tips.is_new"],
                                            children: (0,
                                            X.jsx)(h.Z, {
                                                color: "#FFD7DB",
                                                defaultChecked: !0,
                                                style: {
                                                    color: "#E70A23"
                                                },
                                                size: "small",
                                                children: l["filter.is_new"]
                                            })
                                        })]
                                    }), (0,
                                    X.jsx)("div", {
                                        className: "flex justify-start",
                                        children: (null === (t = n.seller_type) || void 0 === t ? void 0 : t.id) === 2 && (0,
                                        X.jsx)(F.Z, {})
                                    })]
                                })
                            })
                        })
                    })
                })]
            })
        }
          , ea = () => {
            let e = (0,
            f.Z)();
            return (0,
            X.jsxs)("div", {
                className: w()["sales-trend"],
                children: [(0,
                X.jsx)("div", {
                    className: w()["sales-trend-title"],
                    children: e["product.column.sales_trend"]
                }), (0,
                X.jsx)("div", {
                    className: w()["sales-trend-icon"],
                    children: (0,
                    X.jsx)(d.Z, {
                        content: e["product.column.sales_day7_trend"],
                        children: (0,
                        X.jsx)(D.Z, {})
                    })
                })]
            })
        }
          , ec = e => {
            let {list: t} = e
              , n = (0,
            s.useRef)(null)
              , [l] = (0,
            I.Z)(n);
            return (0,
            X.jsx)("div", {
                ref: n,
                children: (0,
                X.jsxs)(A(), {
                    style: {
                        display: l ? "block" : "none"
                    },
                    autoFit: !0,
                    height: 48,
                    data: t || [],
                    appendPadding: [5, 0, 5, 0],
                    scale: {
                        axis_y: {
                            type: "pow"
                        }
                    },
                    children: [(0,
                    X.jsx)(O(), {
                        name: "axis_x",
                        visible: !1
                    }), (0,
                    X.jsx)(O(), {
                        name: "axis_y",
                        visible: !1
                    }), (0,
                    X.jsx)(C(), {
                        position: "axis_x*axis_y",
                        color: "#655AEC",
                        shape: "smooth",
                        area: !0
                    }), (0,
                    X.jsx)(E(), {
                        position: "right",
                        showMarkers: !0,
                        offset: 10,
                        children(e, t) {
                            let n = null == t ? void 0 : t[0].data
                              , l = P()(e).format("YYYY.MM.DD");
                            return (0,
                            X.jsxs)("div", {
                                style: {
                                    padding: "4px 0"
                                },
                                children: [(0,
                                X.jsx)("div", {
                                    style: {
                                        textAlign: "left",
                                        marginBottom: 6
                                    },
                                    children: l
                                }), (0,
                                X.jsx)("div", {
                                    style: {
                                        display: "flex",
                                        alignItems: "center"
                                    },
                                    children: (0,
                                    X.jsxs)("div", {
                                        style: {
                                            width: "100%"
                                        },
                                        children: [null == n ? void 0 : n.legend, ": ", null == n ? void 0 : n.axis_y_f]
                                    })
                                })]
                            })
                        }
                    })]
                })
            })
        }
          , ed = e => {
            let {record: t} = e
              , {sale_props: n=[], skus: l, product_name: r} = t
              , {0: i, 1: o} = (0,
            s.useState)(!1)
              , a = (0,
            f.Z)();
            return (0,
            X.jsxs)("div", {
                className: w()["table-price"],
                children: [(0,
                X.jsx)(J.h, {
                    record: t,
                    filedName: "avg_price"
                }), Array.isArray(n) && n.length > 0 && (0,
                X.jsxs)(X.Fragment, {
                    children: [(0,
                    X.jsx)("div", {
                        children: (0,
                        X.jsx)(p.Z, {
                            size: "small",
                            type: "outline",
                            onClick: () => o(!0),
                            children: a["product.detail.Spec"]
                        })
                    }), (0,
                    X.jsx)(T.Z, {
                        visible: i,
                        onClose: () => o(!1),
                        sale_props: n,
                        skus: l,
                        product_name: r
                    })]
                })]
            })
        }
          , eu = e => {
            let {record: t} = e
              , {avg_price: n, sale_props: l=[], skus: r, product_name: i, min_price: o, max_price: a} = t
              , {0: c, 1: u} = (0,
            s.useState)(!1)
              , h = (0,
            f.Z)();
            return (0,
            X.jsxs)("div", {
                className: w()["table-price"],
                style: {
                    display: "flex",
                    alignItems: "center"
                },
                children: [(0,
                H.xb)(o) || (0,
                H.xb)(a) ? null : o === a ? (0,
                X.jsx)(d.Z, {
                    content: h["specification.modal.price"],
                    children: (0,
                    X.jsx)("div", {
                        style: {
                            color: "#eb50aa",
                            fontWeight: "bold"
                        },
                        children: o
                    })
                }) : (0,
                X.jsx)(d.Z, {
                    content: h.price_range,
                    children: (0,
                    X.jsxs)("div", {
                        style: {
                            color: "#eb50aa",
                            fontWeight: "bold"
                        },
                        children: [o, "-", a]
                    })
                }), Array.isArray(l) && l.length > 0 && (0,
                X.jsxs)(X.Fragment, {
                    children: [(0,
                    X.jsx)(p.Z, {
                        size: "small",
                        type: "outline",
                        onClick: () => u(!0),
                        style: {
                            marginLeft: 4
                        },
                        children: h["product.detail.Spec_short"]
                    }), (0,
                    X.jsx)(T.Z, {
                        visible: c,
                        onClose: () => u(!1),
                        sale_props: l,
                        skus: r,
                        product_name: i
                    })]
                })]
            })
        }
          , eh = e => {
            let t = "";
            return e >= 1e6 ? `${e / 1e6}M` : e >= 1e3 && e < 1e6 ? `${e / 1e3}K` : `${e}`
        }
          , ep = function(e) {
            let t = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""
              , n = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
            if (!e)
                return "";
            let l = "";
            if (e.indexOf("-") > -1) {
                let r = e.replace(/-/, ",").split(",");
                if (2 === r.length) {
                    let i = eh(Number(r[0]))
                      , s = eh(Number(r[1]));
                    l = `${t}${i}${n}-${t}${s}${n}`
                }
            } else if (e.indexOf("<") > -1) {
                let o = e.replace(/</, "")
                  , a = eh(Number(o));
                l = `<${t}${a}${n}`
            } else if (e.indexOf(">") > -1) {
                let c = e.replace(/>/, "")
                  , d = eh(Number(c));
                l = `>${t}${d}${n}`
            } else
                console.log("入参不合法");
            return l
        }
    },
    57798: function(e, t, n) {
        "use strict";
        function l(e) {
            if (navigator.clipboard)
                return navigator.clipboard.writeText(e).catch(function(e) {
                    throw void 0 !== e ? e : new DOMException("The request is not allowed","NotAllowedError")
                });
            let t = document.createElement("span");
            t.textContent = e,
            t.style.whiteSpace = "pre",
            document.body.appendChild(t);
            let n = window.getSelection()
              , l = window.document.createRange();
            n.removeAllRanges(),
            l.selectNode(t),
            n.addRange(l);
            let r = !1;
            try {
                r = window.document.execCommand("copy")
            } catch (i) {
                console.log("error", i)
            }
            return n.removeAllRanges(),
            window.document.body.removeChild(t),
            r ? Promise.resolve() : Promise.reject(new DOMException("The request is not allowed","NotAllowedError"))
        }
        n.d(t, {
            Z: function() {
                return l
            }
        })
    },
    9576: function(e, t) {
        "use strict";
        t.Z = {
            src: "/_next/static/media/ic_chatgpt.7ecd1b38.png",
            height: 48,
            width: 48,
            blurDataURL: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAABE0lEQVR4nAEIAff+AXLU/wDoGQAEF+gAhwAAAPQT6e4rFOXpvQ/v8sYP7O/TAXLV/xgF+fuNBfv8qxfc4wcABQMmDPL01xHo7ScS6Ou1AX3H9I4M8PP6EOjt2Q/z8ycV3+bpAvv88Rri5yj/BAPnAZSn2nMW3eTQDfr5SPn9ALgb5+oQEursHgUE+gMGBPYTAbV+uJcP7/DSCfL1DxXq6M4I/PYH/RMEPgQA+a8FHvhDAdFamYYD+f75E+3p5v0OAw0HGvUVBAj52AQV+TAECvvzAeVHg0IFEvY0Axb84QQK+Sj+9gLNCSbyFAABADwECvtvAehQfQADF/s3BQ74NwUU9z0HGvXSAAH/CPnjDHsGF/cAJtp9I+08nysAAAAASUVORK5CYII=",
            blurWidth: 8,
            blurHeight: 8
        }
    },
    38595: function(e) {
        e.exports = {
            crossBorderTag: "index_crossBorderTag__Kzt5K"
        }
    },
    35727: function(e) {
        e.exports = {
            "echo-modal": "index_echo-modal__Ievxq",
            "echo-auto-modal": "index_echo-auto-modal__l15Fv"
        }
    },
    48497: function(e) {
        e.exports = {
            "width-limit": "index_width-limit__SFlgU",
            "overflow-hidden": "index_overflow-hidden__7hcMk",
            dark: "index_dark__oCx5W",
            light: "index_light__fPqlf",
            popup: "index_popup__xrOBg"
        }
    },
    54571: function(e) {
        e.exports = {
            liveAvatarWrap: "index_liveAvatarWrap__rRCSV",
            liveAvatarWrapLarge: "index_liveAvatarWrapLarge__8UFED",
            liveAvatar: "index_liveAvatar___bUvu",
            highlight: "index_highlight__vsvpj",
            liveAvatarTag: "index_liveAvatarTag__Q9xmR",
            liveAvatarWrapMedium: "index_liveAvatarWrapMedium__aTgz1",
            liveAvatarWrapMini: "index_liveAvatarWrapMini__ZF2ID"
        }
    },
    58105: function(e) {
        e.exports = {
            specModalBottom: "index_specModalBottom__5xjZO",
            specModalBottomTitle: "index_specModalBottomTitle__ib9ak",
            specModalBottomTag: "index_specModalBottomTag__J_6iA",
            specModalBottomTagItem: "index_specModalBottomTagItem__iPgvJ",
            specModalBottomTagItemActive: "index_specModalBottomTagItemActive__RyCCe",
            specModalBottomTagItemImg: "index_specModalBottomTagItemImg__HQtMA",
            specModalBottomTagItemTitle: "index_specModalBottomTagItemTitle__Iedlw",
            specModalBottomTagItemTitleActive: "index_specModalBottomTagItemTitleActive__IgGj8",
            specModalPrice: "index_specModalPrice__bgxKY",
            specModalContent: "index_specModalContent__ekYdB",
            "product-name": "index_product-name__2Swnm"
        }
    },
    44085: function(e) {
        e.exports = {
            toolsDropdown: "index_toolsDropdown__CcjiG",
            toolsDropdownHover: "index_toolsDropdownHover____13H",
            toolsPopover: "index_toolsPopover__j88Ji",
            popTitle: "index_popTitle__6Dsby",
            langButton: "index_langButton__pc16n",
            fixButton: "index_fixButton__2CK__",
            menuItem: "index_menuItem__j99NA"
        }
    },
    77414: function(e) {
        e.exports = {
            translationWarp: "index_translationWarp__AqXvz"
        }
    },
    98173: function(e) {
        e.exports = {
            "width-limit": "index_width-limit__W3ecQ",
            "overflow-hidden": "index_overflow-hidden__zP2Hl",
            manualRecordBtn: "index_manualRecordBtn__PF5WN",
            header: "index_header__N3rrD",
            title: "index_title__dwzAC",
            liveTitle: "index_liveTitle__42esu",
            influencerName: "index_influencerName__RS3Eq",
            productName: "index_productName__OfVL6",
            shopName: "index_shopName__4UL67",
            liveCover: "index_liveCover__NapFd",
            liveTime: "index_liveTime__sIjIx",
            influencerFollowers: "index_influencerFollowers__oXTAG",
            tiktokId: "index_tiktokId__ySsC1",
            shopColumn: "index_shopColumn__fvUpE",
            "table-price": "index_table-price__4l_8k",
            "sales-trend": "index_sales-trend__OhhXA",
            "sales-trend-title": "index_sales-trend-title__Yxcxj",
            "sales-trend-icon": "index_sales-trend-icon__rxLDN",
            "full-shop": "index_full-shop__bKHb_",
            "mall-recommend": "index_mall-recommend__CRR3C",
            recordBtn: "index_recordBtn__gUjGm",
            "is-off": "index_is-off__vx6Jl",
            "is-shop-off": "index_is-shop-off__HhVlp",
            price: "index_price__xmqHg",
            "arco-table": "index_arco-table__xyeIb"
        }
    }
}]);
//# sourceMappingURL=304-eabde2579a973b70.js.map
