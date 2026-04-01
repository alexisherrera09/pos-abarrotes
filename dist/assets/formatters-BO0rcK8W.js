import{m as e}from"./index-BPYQ_cqX.js";/**
 * @license lucide-vue-next v0.309.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const i=e("DollarSignIcon",[["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",key:"1b0p4s"}]]);function a(t=""){return`${t}${Date.now()}-${Math.random().toString(36).substr(2,9)}`}function o(t){return`V-${String(t).padStart(4,"0")}`}function c(t){return new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",minimumFractionDigits:2,maximumFractionDigits:2}).format(t)}function m(t){const n=typeof t=="string"?new Date(t):t;return new Intl.DateTimeFormat("es-MX",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit"}).format(n)}function s(t){const n=t.replace(/\D/g,"");return n.length===10?`${n.slice(0,3)}-${n.slice(3,6)}-${n.slice(6)}`:t}export{i as D,m as a,s as b,o as c,c as f,a as g};
