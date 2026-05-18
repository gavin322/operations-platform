"use strict";
(self.webpackChunk_N_E = self.webpackChunk_N_E || []).push([[1633], {
    85966: function(e, r, t) {
        var o = t(877);
        let n = () => {
            let e = (0,
            o.Z)()
              , r = r => `/${e.slice(0, 2)}${r}`;
            return {
                getLocalePath: r
            }
        }
        ;
        r.Z = n
    },
    42908: function(e, r, t) {
        t.d(r, {
            JV: function() {
                return y
            },
            Oi: function() {
                return _
            },
            fq: function() {
                return w
            },
            gf: function() {
                return h
            },
            ml: function() {
                return P
            },
            s7: function() {
                return j
            },
            uE: function() {
                return O
            },
            uT: function() {
                return q
            },
            vB: function() {
                return S
            },
            vy: function() {
                return m
            }
        });
        var o = t(14176)
          , n = t.n(o)
          , i = t(41609)
          , l = t.n(i)
          , u = t(59499)
          , s = t(67294)
          , c = t(11163)
          , a = t(12527)
          , d = t(1405)
          , f = t(27484)
          , p = t.n(f);
        function v(e, r) {
            var t = Object.keys(e);
            if (Object.getOwnPropertySymbols) {
                var o = Object.getOwnPropertySymbols(e);
                r && (o = o.filter(function(r) {
                    return Object.getOwnPropertyDescriptor(e, r).enumerable
                })),
                t.push.apply(t, o)
            }
            return t
        }
        function g(e) {
            for (var r = 1; r < arguments.length; r++) {
                var t = null != arguments[r] ? arguments[r] : {};
                r % 2 ? v(Object(t), !0).forEach(function(r) {
                    (0,
                    u.Z)(e, r, t[r])
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : v(Object(t)).forEach(function(r) {
                    Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                })
            }
            return e
        }
        let b = function(e) {
            var r, t, o, n, i, l, u, s;
            let c = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""
              , a = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ""
              , d = null != e && null !== (r = e.time_type) && void 0 !== r && r.some(e => (null == e ? void 0 : e.id) === c) ? c : (null == e ? void 0 : null === (t = e.time_type) || void 0 === t ? void 0 : null === (o = t[0]) || void 0 === o ? void 0 : o.id) || ""
              , f = null != e && null !== (n = e.time_range) && void 0 !== n && null !== (i = n[d]) && void 0 !== i && i.some(e => (null == e ? void 0 : e.id) === a) ? a : (null == e ? void 0 : null === (l = e.time_range) || void 0 === l ? void 0 : null === (u = l[d]) || void 0 === u ? void 0 : null === (s = u[0]) || void 0 === s ? void 0 : s.id) || "";
            return {
                time_type: d,
                time_range: f
            }
        }
          , _ = (e, r) => {
            var t;
            if ((0,
            d.xb)(e) || (0,
            d.xb)(r))
                return {};
            let o = (null == r ? void 0 : r.tab) === "top-sold" ? {
                order: "sale_cnt"
            } : (null == r ? void 0 : r.tab) === "new-products" ? {
                time_type: "daily",
                time_range: p()().subtract(7, "day").format("YYYYMMDD"),
                order: "total_sale_gmv_7d_amt"
            } : {};
            return g(g({}, b(e, r.time_type, r.time_range)), {}, {
                page: r.page || "1",
                product_categories: e.product_categories.some(e => e.id === r.product_categories) ? r.product_categories : null === (t = e.product_categories[0]) || void 0 === t ? void 0 : t.id
            }, o)
        }
          , m = (e, r) => {
            var t, o, n, i, l, u;
            return (0,
            d.xb)(e) || (0,
            d.xb)(r) ? {} : g(g({}, b(e, r.time_type, r.time_range)), {}, {
                page: r.page || "1",
                product_categories: null != e && null !== (t = e.product_categories) && void 0 !== t && t.some(e => e.id === r.product_categories) ? r.product_categories : null == e ? void 0 : null === (o = e.product_categories) || void 0 === o ? void 0 : null === (n = o[0]) || void 0 === n ? void 0 : n.id,
                influencer_categories: null !== (i = e.influencer_categories) && void 0 !== i && i.some(e => e.id === r.influencer_categories) ? null == r ? void 0 : r.influencer_categories : null === (l = e.influencer_categories) || void 0 === l ? void 0 : null === (u = l[0]) || void 0 === u ? void 0 : u.id
            })
        }
          , y = (e, r) => {
            var t, o, n, i, l, u;
            if ((0,
            d.xb)(e) || (0,
            d.xb)(r))
                return {};
            let s = (null == r ? void 0 : r.tab) === "live" ? {
                order: "total_live_sale_cnt"
            } : {};
            return g(g({}, b(e, r.time_type, r.time_range)), {}, {
                page: r.page || "1",
                influencer_categories: null !== (t = e.influencer_categories) && void 0 !== t && t.some(e => e.id === r.influencer_categories) ? r.influencer_categories : null === (o = e.influencer_categories) || void 0 === o ? void 0 : null === (n = o[0]) || void 0 === n ? void 0 : n.id,
                product_categories: null !== (i = e.product_categories) && void 0 !== i && i.some(e => e.id === r.product_categories) ? r.product_categories : null === (l = e.product_categories) || void 0 === l ? void 0 : null === (u = l[0]) || void 0 === u ? void 0 : u.id
            }, s)
        }
          , h = (e, r, t) => {
            var o, n, i, l;
            return (0,
            d.xb)(e) || (0,
            d.xb)(r) ? {} : g(g({}, b(e, r.time_type, r.time_range)), {}, {
                page: r.page || "1",
                influencer_role: null !== (o = e.influencer_role) && void 0 !== o && o.some(e => e.id === r.influencer_role) ? r.influencer_role : t.influencer_role,
                influencer_categories: null !== (n = e.influencer_categories) && void 0 !== n && n.some(e => e.id === r.influencer_categories) ? r.influencer_categories : null === (i = e.influencer_categories) || void 0 === i ? void 0 : null === (l = i[0]) || void 0 === l ? void 0 : l.id,
                product_categories: r.product_categories || ""
            })
        }
          , w = (e, r) => {
            var t, o, n;
            return g(g({}, b(e, r.time_type, r.time_range)), {}, {
                page: r.page || "1",
                product_categories: null !== (t = e.product_categories) && void 0 !== t && t.some(e => e.id === r.product_categories) ? r.product_categories : null === (o = e.product_categories) || void 0 === o ? void 0 : null === (n = o[0]) || void 0 === n ? void 0 : n.id
            })
        }
          , O = e => {
            let {isActive: r, isRenderedInSSR: t, filters: o, params: i, setParams: u, customParams: d={}, threeLevelList: f=[]} = e
              , p = (0,
            c.useRouter)()
              , v = p.query;
            (0,
            a.Z)( () => {
                !t && u(h(o, v, d))
            }
            , []),
            (0,
            s.useEffect)( () => {
                r && !l()(i) && p.replace({
                    pathname: p.basePath,
                    query: g({
                        tab: p.query.tab
                    }, n()(i, l()))
                }, void 0, {
                    scroll: !1,
                    shallow: !0
                })
            }
            , [i, r])
        }
          , P = e => {
            let {isActive: r, isRenderedInSSR: t, filters: o, params: i, setParams: u, threeLevelList: d=[]} = e
              , f = (0,
            c.useRouter)()
              , p = f.query;
            (0,
            a.Z)( () => {
                !t && u(_(o, p))
            }
            , []),
            (0,
            s.useEffect)( () => {
                r && !l()(i) && f.replace({
                    pathname: f.basePath,
                    query: g({
                        tab: f.query.tab
                    }, n()(i, l()))
                }, void 0, {
                    scroll: !1,
                    shallow: !0
                })
            }
            , [i, r])
        }
          , j = e => {
            let {isActive: r, isRenderedInSSR: t, filters: o, params: i, setParams: u} = e
              , d = (0,
            c.useRouter)()
              , f = d.query;
            (0,
            a.Z)( () => {
                !t && u(y(o, f))
            }
            , []),
            (0,
            s.useEffect)( () => {
                r && !l()(i) && d.replace({
                    pathname: d.basePath,
                    query: g({
                        tab: d.query.tab
                    }, n()(i, l()))
                }, void 0, {
                    scroll: !1,
                    shallow: !0
                })
            }
            , [i, r])
        }
          , S = e => {
            let {isActive: r, isRenderedInSSR: t, filters: o, params: i, setParams: u} = e
              , d = (0,
            c.useRouter)()
              , f = d.query;
            (0,
            a.Z)( () => {
                !t && u(w(o, f))
            }
            , []),
            (0,
            s.useEffect)( () => {
                r && !l()(i) && d.replace({
                    pathname: d.basePath,
                    query: g({
                        tab: d.query.tab
                    }, n()(i, l()))
                }, void 0, {
                    scroll: !1,
                    shallow: !0
                })
            }
            , [i, r])
        }
          , q = e => {
            let {isActive: r, isRenderedInSSR: t, filters: o, params: i, setParams: u, customParams: d={}, threeLevelList: f=[]} = e
              , p = (0,
            c.useRouter)()
              , v = p.query;
            (0,
            a.Z)( () => {
                !t && u(h(o, v, d))
            }
            , []),
            (0,
            s.useEffect)( () => {
                r && !l()(i) && p.replace({
                    pathname: p.basePath,
                    query: g({
                        tab: p.query.tab
                    }, n()(i, l()))
                }, void 0, {
                    scroll: !1,
                    shallow: !0
                })
            }
            , [i, r])
        }
    },
    30164: function(e, r, t) {
        t.d(r, {
            C9: function() {
                return w
            },
            Hr: function() {
                return _
            },
            Rq: function() {
                return h
            },
            tX: function() {
                return m
            },
            wc: function() {
                return y
            }
        });
        var o, n, i = t(59499), l = t(44894), u = t(42908), s = t(26638), c = t(84425), a = t(17648), d = t(3973), f = t(5152), p = t.n(f), v = t(85893);
        function g(e, r) {
            var t = Object.keys(e);
            if (Object.getOwnPropertySymbols) {
                var o = Object.getOwnPropertySymbols(e);
                r && (o = o.filter(function(r) {
                    return Object.getOwnPropertyDescriptor(e, r).enumerable
                })),
                t.push.apply(t, o)
            }
            return t
        }
        let b = p()( () => Promise.all([t.e(5334), t.e(8096), t.e(5734), t.e(5629), t.e(5728), t.e(3184), t.e(3219), t.e(7433), t.e(4091), t.e(6777), t.e(8131), t.e(2793), t.e(6225), t.e(4233), t.e(3233), t.e(2456), t.e(3651), t.e(8352), t.e(1331), t.e(1450), t.e(9642), t.e(8564), t.e(2403), t.e(652), t.e(3834), t.e(8159), t.e(3786), t.e(3415), t.e(7546), t.e(2118), t.e(3601), t.e(8164), t.e(304), t.e(2788), t.e(2483), t.e(1942), t.e(1162)]).then(t.bind(t, 4767)), {
            ssr: !1,
            loadableGenerated: {
                webpack: () => [4767]
            }
        })
          , _ = {
            followers: "followers",
            followerGrowth: "follower-growth",
            salesChampion: "sales-champion",
            darkHorseCreators: "dark-horse-creators",
            darkHorseSellers: "dark-horse-sellers",
            hotLive: "hot-live",
            mostViewsLive: "most-views-live"
        };
        (o = n || (n = {})).All = "",
        o.Creator = "1",
        o.Seller = "2";
        let m = {
            [_.followers]: l.QV,
            [_.followerGrowth]: l.Pn,
            [_.salesChampion]: l.hc,
            [_.darkHorseCreators]: l.Pq,
            [_.darkHorseSellers]: l.o1,
            [_.hotLive]: l.Vp,
            [_.mostViewsLive]: l.GE
        }
          , y = {
            [_.followers]: d.Ad,
            [_.followerGrowth]: d.Ad,
            [_.salesChampion]: d.Ad,
            [_.darkHorseCreators]: d.Ad,
            [_.darkHorseSellers]: d.Ad,
            [_.hotLive]: d.Ad,
            [_.mostViewsLive]: d.Ad
        }
          , h = {
            [_.followers]: u.gf,
            [_.followerGrowth]: u.gf,
            [_.salesChampion]: u.gf,
            [_.darkHorseCreators]: u.gf,
            [_.darkHorseSellers]: u.gf,
            [_.hotLive]: u.gf,
            [_.mostViewsLive]: u.gf
        }
          , w = {
            [_.followers]: {
                influencer_role: n.All
            },
            [_.followerGrowth]: {
                influencer_role: n.All
            },
            [_.salesChampion]: {
                influencer_role: n.Seller
            },
            [_.darkHorseCreators]: {
                influencer_role: n.Creator
            },
            [_.darkHorseSellers]: {
                influencer_role: n.Seller
            },
            [_.hotLive]: {
                influencer_role: n.All
            },
            [_.mostViewsLive]: {
                influencer_role: n.All
            }
        }
          , O = e => (0,
        v.jsx)(b, function(e) {
            for (var r = 1; r < arguments.length; r++) {
                var t = null != arguments[r] ? arguments[r] : {};
                r % 2 ? g(Object(t), !0).forEach(function(r) {
                    (0,
                    i.Z)(e, r, t[r])
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : g(Object(t)).forEach(function(r) {
                    Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                })
            }
            return e
        }({}, e));
        r.ZP = O,
        s.YS.getServerSideProps(e => async r => {
            try {
                let t = r.query.tab;
                t = Object.values(_).includes(t) ? t : _.followers;
                let o = (0,
                c._8)(e.getState());
                return {
                    props: {
                        ssrCtx: o,
                        tabFromSSR: t,
                        queryFromSSR: r.query
                    }
                }
            } catch (n) {
                return (0,
                a.Z)(n, r)
            }
        }
        )
    },
    56806: function(e, r, t) {
        t.d(r, {
            Hr: function() {
                return g
            },
            tX: function() {
                return b
            },
            vO: function() {
                return m
            },
            wc: function() {
                return _
            }
        });
        var o = t(59499)
          , n = t(44894)
          , i = t(42908)
          , l = t(26638)
          , u = t(84425)
          , s = t(17648)
          , c = t(3973)
          , a = t(5152)
          , d = t.n(a)
          , f = t(85893);
        function p(e, r) {
            var t = Object.keys(e);
            if (Object.getOwnPropertySymbols) {
                var o = Object.getOwnPropertySymbols(e);
                r && (o = o.filter(function(r) {
                    return Object.getOwnPropertyDescriptor(e, r).enumerable
                })),
                t.push.apply(t, o)
            }
            return t
        }
        let v = d()( () => Promise.all([t.e(5334), t.e(8096), t.e(5734), t.e(5629), t.e(5728), t.e(3184), t.e(3219), t.e(7433), t.e(4091), t.e(6777), t.e(8131), t.e(2793), t.e(6225), t.e(4233), t.e(3233), t.e(2456), t.e(3651), t.e(8352), t.e(1331), t.e(1450), t.e(9642), t.e(8564), t.e(2403), t.e(652), t.e(3834), t.e(8159), t.e(3786), t.e(3415), t.e(7546), t.e(2118), t.e(3601), t.e(8164), t.e(304), t.e(2788), t.e(2483), t.e(4879)]).then(t.bind(t, 99152)), {
            ssr: !1,
            loadableGenerated: {
                webpack: () => [99152]
            }
        })
          , g = {
            topSold: "top-sold",
            hotPromoted: "hot-sell",
            newProducts: "new-products"
        }
          , b = {
            [g.topSold]: n.PB,
            [g.hotPromoted]: n.iS
        }
          , _ = {
            [g.topSold]: c.s4,
            [g.hotPromoted]: c.s4
        }
          , m = {
            [g.topSold]: i.Oi,
            [g.hotPromoted]: i.Oi
        }
          , y = e => (0,
        f.jsx)(v, function(e) {
            for (var r = 1; r < arguments.length; r++) {
                var t = null != arguments[r] ? arguments[r] : {};
                r % 2 ? p(Object(t), !0).forEach(function(r) {
                    (0,
                    o.Z)(e, r, t[r])
                }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : p(Object(t)).forEach(function(r) {
                    Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r))
                })
            }
            return e
        }({}, e));
        l.YS.getServerSideProps(e => async r => {
            try {
                let t = r.query.tab;
                t = Object.values(g).includes(t) ? t : g.topSold;
                let o = (0,
                u._8)(e.getState());
                return {
                    props: {
                        ssrCtx: o,
                        tabFromSSR: t,
                        queryFromSSR: r.query
                    }
                }
            } catch (n) {
                return (0,
                s.Z)(n, r)
            }
        }
        ),
        r.ZP = y
    },
    17648: function(e, r, t) {
        var o = t(9669)
          , n = t.n(o)
          , i = t(42586);
        let l = e => "object" == typeof e && null !== e
          , u = e => {
            if (n().isAxiosError(e)) {
                var r;
                return (null === (r = e.response) || void 0 === r ? void 0 : r.data) || {}
            }
            return l(e) && l(e.data) ? e.data : {}
        }
          , s = (e, r) => {
            var t;
            return null !== (t = r.errors) && void 0 !== t && t.messages ? r.errors.messages : r.msg ? r.msg : e instanceof Error ? e.message : ""
        }
          , c = (e, r) => {
            let t = u(e)
              , o = s(e, t);
            if (n().isAxiosError(e)) {
                var l, c;
                let a = String(null === (l = e.response) || void 0 === l ? void 0 : l.status);
                if ((null == r ? void 0 : null === (c = r.query) || void 0 === c ? void 0 : c.from) === "monitor")
                    return {
                        props: {
                            errorCode: "405",
                            message: o
                        }
                    };
                if (["403", "404", "500"].includes(a))
                    return {
                        props: {
                            errorCode: a,
                            message: o
                        }
                    };
                if ("401" === a)
                    return {
                        redirect: {
                            destination: "/login",
                            permanent: !1
                        }
                    }
            } else {
                let d = t.code;
                if ([i.MC].includes(Number(d || 0)))
                    return {
                        redirect: {
                            destination: "/not-verified",
                            permanent: !1
                        }
                    }
            }
            return {
                props: {
                    errorCode: "500",
                    message: o
                }
            }
        }
        ;
        r.Z = c
    }
}]);
//# sourceMappingURL=1633-39a829d7478db514.js.map
