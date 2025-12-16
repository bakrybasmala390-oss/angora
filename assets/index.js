(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload"))
        return;
    for (const a of document.querySelectorAll('link[rel="modulepreload"]'))
        n(a);
    new MutationObserver(a => {
        for (const s of a)
            if (s.type === "childList")
                for (const o of s.addedNodes)
                    o.tagName === "LINK" && o.rel === "modulepreload" && n(o)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function r(a) {
        const s = {};
        return a.integrity && (s.integrity = a.integrity),
        a.referrerPolicy && (s.referrerPolicy = a.referrerPolicy),
        a.crossOrigin === "use-credentials" ? s.credentials = "include" : a.crossOrigin === "anonymous" ? s.credentials = "omit" : s.credentials = "same-origin",
        s
    }
    function n(a) {
        if (a.ep)
            return;
        a.ep = !0;
        const s = r(a);
        fetch(a.href, s)
    }
}
)();
var i = []
  , u = null
  , g = "";
function S() {
    return `contact_${new Date().getTime()}_${Math.floor(Math.random() * 1e3)}`
}
function B(e) {
    if (!e)
        return "?";
    var t = e.trim().split(" ")
      , r = "";
    return t.length >= 2 ? r = t[0].charAt(0).toUpperCase() + t[t.length - 1].charAt(0).toUpperCase() : t.length === 1 && (r = t[0].charAt(0).toUpperCase()),
    r
}
function v() {
    localStorage.setItem("contacts", JSON.stringify(i))
}
function A() {
    var e = localStorage.getItem("contacts");
    e ? i = JSON.parse(e) : i = []
}
function M(e) {
    var t = {
        id: S(),
        name: e.name,
        phone: e.phone,
        email: e.email || "",
        address: e.address || "",
        notes: e.notes || "",
        group: e.group || "",
        avatar: e.avatar || "",
        isFavorite: e.isFavorite || !1,
        isEmergency: e.isEmergency || !1,
        createdAt: new Date().toISOString()
    };
    return i.push(t),
    v(),
    t
}
function N(e, t) {
    var r;
    for (r = 0; r < i.length; r++)
        if (i[r].id === e)
            return i[r].name = t.name,
            i[r].phone = t.phone,
            i[r].email = t.email || "",
            i[r].address = t.address || "",
            i[r].notes = t.notes || "",
            i[r].group = t.group || "",
            i[r].avatar = t.avatar || "",
            i[r].isFavorite = t.isFavorite || !1,
            i[r].isEmergency = t.isEmergency || !1,
            v(),
            i[r];
    return null
}
function j(e) {
    var t, r = [];
    for (t = 0; t < i.length; t++)
        i[t].id !== e && r.push(i[t]);
    i = r,
    v()
}
function b(e) {
    var t;
    for (t = 0; t < i.length; t++)
        if (i[t].id === e)
            return i[t];
    return null
}
function H(e) {
    if (!e)
        return i;
    var t = e.toLowerCase(), r = [], n;
    for (n = 0; n < i.length; n++) {
        var a = i[n]
          , s = a.name.toLowerCase().indexOf(t) !== -1
          , o = a.phone.indexOf(e) !== -1
          , l = a.email.toLowerCase().indexOf(t) !== -1;
        (s || o || l) && r.push(a)
    }
    return r
}
function L() {
    var e = [], t;
    for (t = 0; t < i.length; t++)
        i[t].isFavorite && e.push(i[t]);
    return e
}
function $() {
    var e = [], t;
    for (t = 0; t < i.length; t++)
        i[t].isEmergency && e.push(i[t]);
    return e
}
function E(e, t) {
    var r = t === "large" ? "w-14 h-14 text-lg" : "w-10 h-10 text-sm"
      , n = t === "large" ? "rounded-xl" : "rounded-lg"
      , a = "";
    if (e.avatar)
        a = `<img src="${e.avatar}" alt="${e.name}" class="${r} ${n} object-cover" />`;
    else {
        var s = B(e.name)
          , o = ["from-blue-500 to-blue-600", "from-violet-500 to-purple-600", "from-emerald-500 to-teal-600", "from-rose-500 to-pink-600", "from-amber-500 to-orange-600", "from-cyan-500 to-blue-600", "from-indigo-500 to-violet-600", "from-fuchsia-500 to-pink-600"]
          , l = e.name.length % o.length;
        a = `<div class="${r} ${n} bg-linear-to-br ${o[l]} flex items-center justify-center text-white font-semibold shadow-sm">${s}</div>`
    }
    return a
}
function T(e) {
    var t = {
        family: {
            bg: "bg-blue-100",
            text: "text-blue-700",
            border: "border-blue-200"
        },
        friends: {
            bg: "bg-green-100",
            text: "text-green-700",
            border: "border-green-200"
        },
        work: {
            bg: "bg-purple-100",
            text: "text-purple-700",
            border: "border-purple-200"
        },
        colleagues: {
            bg: "bg-indigo-100",
            text: "text-indigo-700",
            border: "border-indigo-200"
        },
        business: {
            bg: "bg-slate-100",
            text: "text-slate-700",
            border: "border-slate-200"
        },
        school: {
            bg: "bg-amber-100",
            text: "text-amber-700",
            border: "border-amber-200"
        },
        gym: {
            bg: "bg-orange-100",
            text: "text-orange-700",
            border: "border-orange-200"
        },
        neighbors: {
            bg: "bg-teal-100",
            text: "text-teal-700",
            border: "border-teal-200"
        },
        other: {
            bg: "bg-gray-100",
            text: "text-gray-700",
            border: "border-gray-200"
        }
    }
      , r = e ? e.toLowerCase().trim() : "";
    if (t[r])
        return t[r];
    for (var n = [{
        bg: "bg-cyan-100",
        text: "text-cyan-700",
        border: "border-cyan-200"
    }, {
        bg: "bg-rose-100",
        text: "text-rose-700",
        border: "border-rose-200"
    }, {
        bg: "bg-lime-100",
        text: "text-lime-700",
        border: "border-lime-200"
    }, {
        bg: "bg-fuchsia-100",
        text: "text-fuchsia-700",
        border: "border-fuchsia-200"
    }, {
        bg: "bg-sky-100",
        text: "text-sky-700",
        border: "border-sky-200"
    }, {
        bg: "bg-violet-100",
        text: "text-violet-700",
        border: "border-violet-200"
    }], a = 0, s = 0; s < r.length; s++)
        a = r.charCodeAt(s) + ((a << 5) - a);
    var o = Math.abs(a) % n.length;
    return n[o]
}
function z(e) {
    var t = e.isFavorite ? '<i class="fa-solid fa-star text-amber-400"></i>' : '<i class="fa-regular fa-star"></i>'
      , r = e.isFavorite ? "text-amber-400 bg-amber-50 hover:bg-amber-100" : "text-gray-400 bg-gray-50 hover:bg-gray-100 hover:text-amber-400"
      , n = e.isEmergency ? '<i class="fa-solid fa-heart-pulse text-rose-500"></i>' : '<i class="fa-regular fa-heart"></i>'
      , a = e.isEmergency ? "text-rose-500 bg-rose-50 hover:bg-rose-100" : "text-gray-400 bg-gray-50 hover:bg-gray-100 hover:text-rose-500"
      , s = e.isEmergency ? '<span class="inline-flex items-center gap-1 px-2 py-1 bg-rose-50 text-rose-600 text-[11px] font-medium rounded-md"><i class="fa-solid fa-heart-pulse text-[10px]"></i>Emergency</span>' : ""
      , o = T(e.group)
      , l = e.group ? `<span class="inline-flex items-center px-2 py-1 ${o.bg} ${o.text} text-[11px] font-medium rounded-md capitalize">${e.group}</span>` : ""
      , d = E(e, "large")
      , c = e.isEmergency ? `
    <div class="absolute -bottom-0.5 -right-0.5 w-5 h-5 bg-rose-500 rounded-full flex items-center justify-center ring-2 ring-white">
      <i class="fa-solid fa-heart-pulse text-white text-[8px]"></i>
    </div>` : ""
      , m = e.isFavorite ? `
    <div class="absolute -top-0.5 -right-0.5 w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center ring-2 ring-white">
      <i class="fa-solid fa-star text-white text-[8px]"></i>
    </div>` : ""
      , y = e.email ? `
    <div class="flex items-center gap-2.5">
      <div class="w-7 h-7 rounded-lg bg-violet-100 flex items-center justify-center shrink-0">
        <i class="fa-solid fa-envelope text-violet-600 text-[10px]"></i>
      </div>
      <span class="text-gray-600 text-sm truncate">${e.email}</span>
    </div>` : ""
      , w = e.address ? `
    <div class="flex items-center gap-2.5">
      <div class="w-7 h-7 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
        <i class="fa-solid fa-location-dot text-emerald-600 text-[10px]"></i>
      </div>
      <span class="text-gray-600 text-sm truncate">${e.address}</span>
    </div>` : ""
      , h = s || l ? `
    <div class="flex flex-wrap gap-1.5 mt-3">
      ${l}
      ${s}
    </div>` : ""
      , x = e.email ? `
    <button onclick="emailContact('${e.email}')" class="w-9 h-9 ${r} rounded-lg transition-all flex items-center justify-center cursor-pointer text-violet-600 bg-violet-50 hover:bg-violet-100" title="Email">
      <i class="fa-solid fa-envelope text-sm"></i>
    </button>` : "";
    return `
    <div class="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:border-gray-200 transition-all duration-200 overflow-hidden h-full flex flex-col">
      <!-- Header -->
      <div class="p-4 pb-3 flex-1">
        <div class="flex items-start gap-3.5">
          <div class="relative shrink-0">
            ${d}
            ${c}
            ${m}
          </div>
          <div class="flex-1 min-w-0 pt-1">
            <h3 class="font-semibold text-gray-900 text-base truncate">${e.name}</h3>
            <div class="flex items-center gap-2 mt-1">
              <div class="w-6 h-6 rounded-md bg-blue-100 flex items-center justify-center shrink-0">
                <i class="fa-solid fa-phone text-blue-600 text-[9px]"></i>
              </div>
              <span class="text-gray-500 text-sm truncate">${e.phone}</span>
            </div>
          </div>
        </div>
        
        <!-- Contact Details -->
        <div class="mt-3 space-y-2">
          ${y}
          ${w}
        </div>
        
        ${h}
      </div>
      
      <!-- Actions Footer -->
      <div class="border-t border-gray-100 bg-gray-50/80 px-4 py-2.5 flex items-center justify-between mt-auto">
        <div class="flex items-center gap-1.5">
          <a href="tel:${e.phone}" class="w-9 h-9 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-all flex items-center justify-center cursor-pointer" title="Call">
            <i class="fa-solid fa-phone text-sm"></i>
          </a>
          ${x}
        </div>
        <div class="flex items-center gap-1.5">
          <button onclick="toggleFavorite('${e.id}')" class="w-9 h-9 ${r} rounded-lg transition-all flex items-center justify-center cursor-pointer" title="Favorite">
            ${t}
          </button>
          <button onclick="toggleEmergency('${e.id}')" class="w-9 h-9 ${a} rounded-lg transition-all flex items-center justify-center cursor-pointer" title="Emergency">
            ${n}
          </button>
          <button onclick="editContactHandler('${e.id}')" class="w-9 h-9 bg-gray-50 text-gray-500 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 transition-all flex items-center justify-center cursor-pointer" title="Edit">
            <i class="fa-solid fa-pen text-sm"></i>
          </button>
          <button onclick="deleteContactHandler('${e.id}')" class="w-9 h-9 bg-gray-50 text-gray-500 rounded-lg hover:bg-rose-50 hover:text-rose-600 transition-all flex items-center justify-center cursor-pointer" title="Delete">
            <i class="fa-solid fa-trash text-sm"></i>
          </button>
        </div>
      </div>
    </div>`
}
function P(e) {
    var t = document.getElementById("contacts-grid");
    if (t) {
        var r = t.querySelector(".grid");
        if (!e || e.length === 0) {
            r.innerHTML = '<div class="col-span-full text-center py-20"><div class="w-20 h-20 mx-auto mb-4 bg-gray-100 rounded-2xl flex items-center justify-center"><i class="fa-solid fa-address-book text-3xl text-gray-300"></i></div><p class="text-gray-500 font-medium">No contacts found</p><p class="text-gray-400 text-sm mt-1">Click "Add Contact" to get started</p></div>';
            return
        }
        var n = "", a;
        for (a = 0; a < e.length; a++)
            n += z(e[a]);
        r.innerHTML = n
    }
}
function O() {
    var e = document.getElementById("favorites-section"), t = document.getElementById("favorites-section-mobile"), r = L(), n = '<div class="col-span-2 text-center py-8"><p class="text-gray-400 text-sm">No favorites yet</p></div>', a = "", s = "", o;
    for (o = 0; o < r.length; o++) {
        var l = r[o]
          , d = E(l, "small");
        a += `
      <div class="flex items-center gap-3 p-2.5 bg-gray-50 hover:bg-amber-50 rounded-xl transition-all cursor-pointer group">
        <div class="shrink-0">${d}</div>
        <div class="flex-1 min-w-0">
          <h4 class="font-medium text-gray-900 text-sm truncate">${l.name}</h4>
          <p class="text-xs text-gray-500 truncate">${l.phone}</p>
        </div>
        <a href="tel:${l.phone}" class="shrink-0 w-8 h-8 bg-emerald-100 group-hover:bg-emerald-500 text-emerald-600 group-hover:text-white rounded-lg transition-all flex items-center justify-center cursor-pointer">
          <i class="fa-solid fa-phone text-xs"></i>
        </a>
      </div>`,
        s += `
      <a href="tel:${l.phone}" class="flex items-center gap-2 p-2 bg-white border border-gray-100 hover:border-amber-200 hover:bg-amber-50 rounded-xl transition-all cursor-pointer">
        <div class="w-9 h-9 shrink-0">${d}</div>
        <div class="min-w-0 flex-1">
          <h4 class="font-medium text-gray-900 text-[11px] truncate leading-tight">${l.name}</h4>
          <p class="text-[10px] text-gray-400 truncate">${l.phone}</p>
        </div>
        <div class="w-6 h-6 bg-emerald-100 text-emerald-600 rounded-md flex items-center justify-center shrink-0">
          <i class="fa-solid fa-phone text-[8px]"></i>
        </div>
      </a>`
    }
    if (e) {
        var c = e.querySelector(".space-y-3");
        c && (c.innerHTML = r.length === 0 ? n : a)
    }
    if (t) {
        var m = t.querySelector(".grid");
        m && (m.innerHTML = r.length === 0 ? n : s)
    }
}
function q() {
    var e = document.getElementById("emergency-contacts"), t = document.getElementById("emergency-contacts-mobile"), r = $(), n = '<div class="col-span-2 text-center py-8"><p class="text-gray-400 text-sm">No emergency contacts</p></div>', a = "", s = "", o;
    for (o = 0; o < r.length; o++) {
        var l = r[o]
          , d = E(l, "small");
        a += `
      <div class="flex items-center gap-3 p-2.5 bg-gray-50 hover:bg-rose-50 rounded-xl transition-all cursor-pointer group">
        <div class="shrink-0">${d}</div>
        <div class="flex-1 min-w-0">
          <h4 class="font-medium text-gray-900 text-sm truncate">${l.name}</h4>
          <p class="text-xs text-gray-500 truncate">${l.phone}</p>
        </div>
        <a href="tel:${l.phone}" class="shrink-0 w-8 h-8 bg-rose-100 group-hover:bg-rose-500 text-rose-600 group-hover:text-white rounded-lg transition-all flex items-center justify-center cursor-pointer">
          <i class="fa-solid fa-phone text-xs"></i>
        </a>
      </div>`,
        s += `
      <a href="tel:${l.phone}" class="flex items-center gap-2 p-2 bg-white border border-gray-100 hover:border-rose-200 hover:bg-rose-50 rounded-xl transition-all cursor-pointer">
        <div class="w-9 h-9 shrink-0">${d}</div>
        <div class="min-w-0 flex-1">
          <h4 class="font-medium text-gray-900 text-[11px] truncate leading-tight">${l.name}</h4>
          <p class="text-[10px] text-gray-400 truncate">${l.phone}</p>
        </div>
        <div class="w-6 h-6 bg-rose-100 text-rose-600 rounded-md flex items-center justify-center shrink-0">
          <i class="fa-solid fa-phone text-[8px]"></i>
        </div>
      </a>`
    }
    if (e) {
        var c = e.querySelector(".space-y-3");
        c && (c.innerHTML = r.length === 0 ? n : a)
    }
    if (t) {
        var m = t.querySelector(".grid");
        m && (m.innerHTML = r.length === 0 ? n : s)
    }
}
function Z() {
    var e = i.length, t = L().length, r = $().length, n = {}, a;
    for (a = 0; a < i.length; a++) {
        var s = i[a].group || "other";
        n[s] ? n[s]++ : n[s] = 1
    }
    var o = document.getElementById("quick-stats");
    if (o) {
        var l = `
    <div class="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
      <div class="flex items-center gap-3 sm:gap-4">
        <div class="w-11 h-11 sm:w-12 sm:h-12 bg-linear-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25">
          <i class="fa-solid fa-users text-white text-sm sm:text-base"></i>
        </div>
        <div>
          <p class="text-[11px] sm:text-xs text-gray-500 font-medium uppercase tracking-wide">Total</p>
          <p class="text-xl sm:text-2xl font-bold text-gray-900">${e}</p>
        </div>
      </div>
    </div>
    <div class="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
      <div class="flex items-center gap-3 sm:gap-4">
        <div class="w-11 h-11 sm:w-12 sm:h-12 bg-linear-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg shadow-amber-500/25">
          <i class="fa-solid fa-star text-white text-sm sm:text-base"></i>
        </div>
        <div>
          <p class="text-[11px] sm:text-xs text-gray-500 font-medium uppercase tracking-wide">Favorites</p>
          <p class="text-xl sm:text-2xl font-bold text-gray-900">${t}</p>
        </div>
      </div>
    </div>
    <div class="bg-white rounded-2xl p-4 sm:p-5 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
      <div class="flex items-center gap-3 sm:gap-4">
        <div class="w-11 h-11 sm:w-12 sm:h-12 bg-linear-to-br from-rose-500 to-red-600 rounded-xl flex items-center justify-center shadow-lg shadow-rose-500/25">
          <i class="fa-solid fa-heart-pulse text-white text-sm sm:text-base"></i>
        </div>
        <div>
          <p class="text-[11px] sm:text-xs text-gray-500 font-medium uppercase tracking-wide">Emergency</p>
          <p class="text-xl sm:text-2xl font-bold text-gray-900">${r}</p>
        </div>
      </div>
    </div>`;
        o.querySelector(".grid").innerHTML = l;
        var d = document.getElementById("contacts-header");
        if (d) {
            var c = d.querySelector("p");
            c && (c.textContent = "Manage and organize your " + e + " contacts")
        }
    }
}
function f() {
    P(i),
    O(),
    q(),
    Z()
}
function U() {
    u = null,
    g = "",
    document.getElementById("modalTitle").textContent = "Add New Contact",
    document.getElementById("contactForm").reset(),
    document.getElementById("contactId").value = "",
    document.getElementById("avatarPath").value = "";
    var e = document.getElementById("avatarPreview");
    e.innerHTML = '<i class="fa-solid fa-user"></i>',
    e.className = "w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold",
    document.getElementById("contactModal").classList.remove("hidden")
}
function _(e) {
    u = e;
    var t = b(e);
    if (t) {
        document.getElementById("modalTitle").textContent = "Edit Contact",
        document.getElementById("contactId").value = t.id,
        document.getElementById("contactName").value = t.name,
        document.getElementById("contactPhone").value = t.phone,
        document.getElementById("contactEmail").value = t.email,
        document.getElementById("contactAddress").value = t.address,
        document.getElementById("contactNotes").value = t.notes,
        document.getElementById("contactGroup").value = t.group,
        document.getElementById("contactFavorite").checked = t.isFavorite,
        document.getElementById("contactEmergency").checked = t.isEmergency,
        document.getElementById("avatarPath").value = t.avatar,
        g = t.avatar;
        var r = document.getElementById("avatarPreview");
        if (t.avatar)
            r.innerHTML = '<img src="' + t.avatar + '" alt="Avatar" class="w-24 h-24 rounded-full object-cover" />',
            r.className = "w-24 h-24 rounded-full";
        else {
            var n = B(t.name);
            r.innerHTML = n,
            r.className = "w-24 h-24 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white text-3xl font-bold"
        }
        document.getElementById("contactModal").classList.remove("hidden")
    }
}
function p() {
    document.getElementById("contactModal").classList.add("hidden"),
    document.getElementById("contactForm").reset(),
    u = null,
    g = ""
}
function J(e) {
    e.preventDefault();
    var t = document.getElementById("contactName").value.trim()
      , r = document.getElementById("contactPhone").value.trim()
      , n = document.getElementById("contactEmail").value.trim()
      , a = document.getElementById("contactAddress").value.trim()
      , s = document.getElementById("contactNotes").value.trim()
      , o = document.getElementById("contactGroup").value
      , l = document.getElementById("contactFavorite").checked
      , d = document.getElementById("contactEmergency").checked
      , c = g
      , m = /^[a-zA-Z\u0600-\u06FF\s]{2,50}$/
      , y = /^(\+20|0020|20)?0?1[0125][0-9]{8}$/
      , w = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
    if (!t) {
        Swal.fire({
            icon: "error",
            title: "Missing Name",
            text: "Please enter a name for the contact!"
        }),
        document.getElementById("contactName").focus();
        return
    }
    if (!m.test(t)) {
        Swal.fire({
            icon: "error",
            title: "Invalid Name",
            text: "Name should contain only letters and spaces (2-50 characters)"
        }),
        document.getElementById("contactName").focus();
        return
    }
    if (!r) {
        Swal.fire({
            icon: "error",
            title: "Missing Phone",
            text: "Please enter a phone number!"
        }),
        document.getElementById("contactPhone").focus();
        return
    }
    if (!y.test(r)) {
        Swal.fire({
            icon: "error",
            title: "Invalid Phone",
            text: "Please enter a valid Egyptian phone number (e.g., 01012345678 or +201012345678)"
        }),
        document.getElementById("contactPhone").focus();
        return
    }
    var h = i.find(function(I) {
        var k = r.replace(/[\s\-\(\)\+]/g, "")
          , F = I.phone.replace(/[\s\-\(\)\+]/g, "");
        return u && I.id === u ? !1 : k === F
    });
    if (h) {
        Swal.fire({
            icon: "error",
            title: "Duplicate Phone Number",
            text: "A contact with this phone number already exists: " + h.name
        }),
        document.getElementById("contactPhone").focus();
        return
    }
    if (n && !w.test(n)) {
        Swal.fire({
            icon: "error",
            title: "Invalid Email",
            text: "Please enter a valid email address"
        }),
        document.getElementById("contactEmail").focus();
        return
    }
    var x = {
        name: t,
        phone: r,
        email: n,
        address: a,
        notes: s,
        group: o,
        avatar: c,
        isFavorite: l,
        isEmergency: d
    };
    u ? (N(u, x),
    Swal.fire({
        icon: "success",
        title: "Updated!",
        text: "Contact has been updated successfully.",
        timer: 1500,
        showConfirmButton: !1
    })) : (M(x),
    Swal.fire({
        icon: "success",
        title: "Added!",
        text: "Contact has been added successfully.",
        timer: 1500,
        showConfirmButton: !1
    })),
    p(),
    f()
}
function K(e) {
    var t = e.target.files[0];
    if (t) {
        var r = t.name;
        g = "./avatars/" + r,
        document.getElementById("avatarPath").value = g;
        var n = document.getElementById("avatarPreview");
        n.innerHTML = '<img src="' + g + `" alt="Avatar" class="w-full h-full rounded-3xl object-cover" onerror="this.parentElement.innerHTML='<i class=&quot;fa-solid fa-user&quot;></i>'" />`
    }
}
function Y(e) {
    var t = e.target.value.trim()
      , r = H(t);
    P(r)
}
function G(e) {
    var t = b(e);
    t && (t.isFavorite = !t.isFavorite,
    v(),
    f())
}
function Q(e) {
    var t = b(e);
    t && (t.isEmergency = !t.isEmergency,
    v(),
    f())
}
function V(e) {
    _(e)
}
function W(e) {
    var t = b(e);
    t && Swal.fire({
        title: "Delete Contact?",
        text: "Are you sure you want to delete " + t.name + "? This action cannot be undone.",
        icon: "warning",
        showCancelButton: !0,
        confirmButtonColor: "#dc2626",
        cancelButtonColor: "#6b7280",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "Cancel"
    }).then(function(r) {
        r.isConfirmed && (j(e),
        f(),
        Swal.fire({
            icon: "success",
            title: "Deleted!",
            text: "Contact has been deleted.",
            timer: 1500,
            showConfirmButton: !1
        }))
    })
}
function X(e) {
    Swal.fire({
        icon: "info",
        title: "Calling...",
        text: "Calling " + e,
        timer: 2e3,
        showConfirmButton: !1
    })
}
function R(e) {
    if (!e) {
        Swal.fire({
            icon: "warning",
            title: "No Email",
            text: "This contact does not have an email address."
        });
        return
    }
    window.location.href = "mailto:" + e
}
function C() {
    A(),
    f(),
    document.getElementById("addContactBtn").addEventListener("click", U),
    document.getElementById("closeModalBtn").addEventListener("click", p),
    document.getElementById("cancelModalBtn").addEventListener("click", p),
    document.getElementById("contactForm").addEventListener("submit", J),
    document.getElementById("avatarInput").addEventListener("change", K),
    document.getElementById("searchInput").addEventListener("input", Y),
    document.getElementById("contactName").addEventListener("input", D),
    document.getElementById("contactPhone").addEventListener("input", ee),
    document.getElementById("contactEmail").addEventListener("input", te),
    document.getElementById("contactModal").addEventListener("click", function(e) {
        e.target.id === "contactModal" && p()
    })
}
function D() {
    var e = document.getElementById("contactName")
      , t = document.getElementById("contactNameError")
      , r = e.value.trim()
      , n = /^[a-zA-Z\u0600-\u06FF\s]{2,50}$/;
    r.length === 0 || n.test(r) ? (t.classList.add("hidden"),
    e.classList.remove("border-red-500"),
    e.classList.add("border-gray-300")) : (t.classList.remove("hidden"),
    e.classList.add("border-red-500"),
    e.classList.remove("border-gray-300"))
}
function ee() {
    var e = document.getElementById("contactPhone")
      , t = document.getElementById("contactPhoneError")
      , r = e.value.trim()
      , n = /^(\+20|0020|20)?0?1[0125][0-9]{8}$/;
    r.length === 0 || n.test(r) ? (t.classList.add("hidden"),
    e.classList.remove("border-red-500"),
    e.classList.add("border-gray-300")) : (t.classList.remove("hidden"),
    e.classList.add("border-red-500"),
    e.classList.remove("border-gray-300"))
}
function te() {
    var e = document.getElementById("contactEmail")
      , t = document.getElementById("contactEmailError")
      , r = e.value.trim()
      , n = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
    r.length === 0 || n.test(r) ? (t.classList.add("hidden"),
    e.classList.remove("border-red-500"),
    e.classList.add("border-gray-300")) : (t.classList.remove("hidden"),
    e.classList.add("border-red-500"),
    e.classList.remove("border-gray-300"))
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", C) : C();
window.toggleFavorite = G;
window.toggleEmergency = Q;
window.editContactHandler = V;
window.deleteContactHandler = W;
window.callContact = X;
window.emailContact = R;
