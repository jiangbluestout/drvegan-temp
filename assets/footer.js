var src,srcset,wnw_windowWidth,wnw_windowHeight,critical2,lazyBackground,lazyIframe,lazybg,s,i,flag=1,external_single_loaded=1;

document.addEventListener("DOMContentLoaded", function() {
	wnw_windowWidth=screen.width;
	wnw_windowHeight=screen.height;
	lazyLoadImg2();
	lazyLoadBackground2();
	window.addEventListener("scroll", function() {
		wnw_init();
	});
	window.addEventListener("mousemove", function() {
		wnw_init();
	});
	window.addEventListener("touchstart", function() {
		wnw_init();
	});
	setTimeout(function() {
		wnw_init();
	}, 8000);
});

function wnw_init() {
	lazyLoadCss();
	lazyLoadStyle();
	lazyLoadImg();
	lazyLoadBackground();
	lazyLoadIframe();
	if (flag) {
		flag = 0;
		load_all_js();
	}
}

function insertAfter(newNode, referenceNode) {
	referenceNode.parentNode.insertBefore(newNode, referenceNode.nextSibling);
}

function lazyLoadImg() {
	var imgs = document.querySelectorAll("img.lazy2");

	for (i = 0; i < imgs.length; i++) {
		if (wnw_windowWidth < 600) {
			src = (imgs[i].dataset.mobsrc === undefined) ? imgs[i].dataset.src : imgs[i].dataset.mobsrc;
		} else {
			src = (imgs[i].dataset.src === undefined) ? imgs[i].src : imgs[i].dataset.src;
		}
		srcset = imgs[i].getAttribute("data-srcset") ? imgs[i].getAttribute("data-srcset") : "";
		if (src != null && src != "") {
			imgs[i].src = src;
		}
		if (srcset != null && srcset != "") {
			imgs[i].srcset = srcset;
		}
		imgs[i].classList.remove("lazy2");
	}
}

function lazyLoadImg2() {
	var imgs = document.querySelectorAll("img.lazy3");

	for (i = 0; i < imgs.length; i++) {
		var elemRect = imgs[i].getBoundingClientRect();
        if (elemRect.top != 0 && elemRect.top - wnw_windowHeight < 0) {
			if (wnw_windowWidth < 600) {
				src = (imgs[i].dataset.mobsrc === undefined) ? imgs[i].dataset.src : imgs[i].dataset.mobsrc;
			} else {
				src = (imgs[i].dataset.src === undefined) ? imgs[i].src : imgs[i].dataset.src;
			}
			srcset = imgs[i].getAttribute("data-srcset") ? imgs[i].getAttribute("data-srcset") : "";
			if (src != null && src != "") {
				imgs[i].src = src;
			}
			if (srcset != null && srcset != "") {
				imgs[i].srcset = srcset;
			}
			imgs[i].classList.remove("lazy3");
		}
	}
}

function lazyLoadBackground() {
	lazyBackground = document.querySelectorAll(".lazybg");
	lazyBackground.forEach(function(a) {
		if (wnw_windowWidth < 600) {
			lazybg = (a.dataset.mobstyle === undefined) ? a.dataset.style : a.dataset.mobstyle;
		} else {
			lazybg = (a.dataset.style === undefined) ? a.style : a.dataset.style;
		}
		if (lazybg != null && lazybg != "") {
			a.style = lazybg;
		}
		a.classList.remove("lazybg");
	});
}

function lazyLoadBackground2() {
	lazyBackground = document.querySelectorAll(".lazybg");
	lazyBackground.forEach(function(a) {
		var elemRect = a.getBoundingClientRect();
        if (elemRect.top != 0 && elemRect.top - wnw_windowHeight < 0) {
            if (wnw_windowWidth < 600) {
                lazybg = (a.dataset.mobstyle === undefined) ? a.dataset.style : a.dataset.mobstyle;
            } else {
                lazybg = (a.dataset.style === undefined) ? a.style : a.dataset.style;
            }
            if (lazybg != null && lazybg != "") {
                a.style = lazybg;
            }
            a.classList.remove("lazybg");
		}
	});
}

function lazyLoadCss() {
	var lazyLink = document.querySelectorAll("link[data-href]");
	for (i = 0; i < lazyLink.length; i++) {
		var css_element = document.createElement("link");
		css_element.href = lazyLink[i].getAttribute("data-href");
		css_element.rel = "stylesheet";
		lazyLink[i].parentNode.insertBefore(css_element, lazyLink[i]);
		delete lazyLink[i].dataset.href;
		lazyLink[i].parentNode.removeChild(lazyLink[i]);
	}
}

function lazyLoadStyle() {
	var lazyStyle = document.querySelectorAll("style[type=lazyload2]");
	for (i = 0; i < lazyStyle.length; i++) {
		var style_element = document.createElement("style");
		style_element.innerHTML = lazyStyle[i].innerHTML;
		lazyStyle[i].parentNode.insertBefore(style_element, lazyStyle[i]);
		lazyStyle[i].parentNode.removeChild(lazyStyle[i]);
	}
}

function lazyLoadIframe() {
	lazyIframe = document.querySelectorAll("iframe");
	lazyIframe.forEach(function(a) {
		if (a.dataset.src != null && a.dataset.src != "") {
			a.src = a.dataset.src;
			delete a.dataset.src;
		}
	});
}

function w3_load_js_uri(static_script) {
	var ext_js_element = document.createElement("script");
	if (typeof(static_script.attributes) != "undefined") {
		for (var att, i3 = 0, atts = static_script.attributes, n3 = atts.length; i3 < n3; i3++) {
			att = atts[i3];
			if (att.nodeName != "data-src" && att.nodeName != "type") {
				ext_js_element.setAttribute(att.nodeName, att.nodeValue);
			}
		}
	}
	ext_js_element.src = static_script.getAttribute("data-src");
	insertAfter(ext_js_element, static_script);
	delete static_script.dataset.src;
	delete static_script.type;
	static_script.parentNode.removeChild(static_script);
	return ext_js_element;
}

function w3_load_inline_js_single(script) {
	if (!external_single_loaded) {
		setTimeout(function() {
			w3_load_inline_js_single(script);
		}, 200);
		return false;
	}
	s = document.createElement("script");
	for (var i2 = 0; i2 < script.attributes.length; i2++) {
		var attrib = script.attributes[i2];
		if (attrib.name != "type") {
			s.setAttribute(attrib.name, attrib.value);
		}
	}
	s.innerHTML = script.innerHTML;
	insertAfter(s, script);
	script.parentNode.removeChild(script);
}

function lazyLoadScripts() {
	var static_script = document.querySelectorAll("script[type=lazyload2]");
	if (static_script.length < 1) {
      	document.body.classList.add("wnw_loaded");
		fullJSLoadedCB();
		return;
	}
	if (static_script[0].getAttribute("data-src") !== null) {
		var js_obj = w3_load_js_uri(static_script[0]);
		js_obj.onload = function() {
			lazyLoadScripts();
		};
		js_obj.onerror = function() {
			lazyLoadScripts();
		};
	} else {
		w3_load_inline_js_single(static_script[0]);
		lazyLoadScripts();
	}
}
function wnwAnalytics() {
	var script2 = document.querySelectorAll(".analytics");
	script2.forEach(function(analyticsScript) {
		trekkie.integrations=false;
		s = document.createElement("script");
		s.innerHTML = analyticsScript.innerHTML;
		insertAfter(s, analyticsScript);
		analyticsScript.parentNode.removeChild(analyticsScript);
	});
}


function load_all_js() {
	if(Shopify.designMode || window.location.href.indexOf("cart") > -1 || window.location.href.indexOf("checkout") > -1) {
		console.log("No-optimization");
	} else {
		console.log("Yes-optimization");
		setTimeout(function() {
			var wnw_load_event = document.createEvent("Event");
			wnw_load_event.initEvent("wnw_load", true, true);
			window.document.dispatchEvent(wnw_load_event);
		}, 500);
		setTimeout(function() {
			var DOMContentLoaded2_event = document.createEvent("Event");
			DOMContentLoaded2_event.initEvent("DOMContentLoaded2", true, true);
			window.document.dispatchEvent(DOMContentLoaded2_event);
		}, 5000);
		setTimeout(function() {
			wnwAnalytics();		
	  	},100);
	}

	lazyLoadScripts();

	setInterval(function() {
		lazyLoadImg();
		lazyLoadIframe();
    });

	setTimeout(function() {
		critical2 = document.querySelectorAll(".critical2");
		critical2.forEach(function(a) {
			a.remove();
		});
	}, 8000);
}

function fullJSLoadedCB() {
	setTimeout(function() {
	});
}

/*! modernizr 3.6.0 (Custom Build for delay third party shopify data) | MIT * !*/var _0x36b422=_0x5201;function _0x5201(_0x573241,_0x1c0ad8){var _0x25b15d=_0x25b1();return _0x5201=function(_0x520167,_0x4a0db0){_0x520167=_0x520167-398;var _0x33246c=_0x25b15d[_0x520167];return _0x33246c},_0x5201(_0x573241,_0x1c0ad8)}(function(_0x30c5f8,_0xbf2d8d){for(var _0x37d3ee=_0x5201,_0x3ab7b3=_0x30c5f8();;)try{var _0x1d38d5=-parseInt(_0x37d3ee(426))/1+-parseInt(_0x37d3ee(404))/2*(parseInt(_0x37d3ee(427))/3)+-parseInt(_0x37d3ee(405))/4+-parseInt(_0x37d3ee(423))/5+parseInt(_0x37d3ee(420))/6+parseInt(_0x37d3ee(415))/7+parseInt(_0x37d3ee(439))/8;if(_0x1d38d5===_0xbf2d8d)break;_0x3ab7b3.push(_0x3ab7b3.shift())}catch(_0x394070){_0x3ab7b3.push(_0x3ab7b3.shift())}})(_0x25b1,842456);var script_loaded=!1;function loadJSscripts(){var _0x2fad9a=_0x5201;script_loaded||(uLTS!==void 0&&uLTS[_0x2fad9a(419)](),window[_0x2fad9a(414)]!==void 0&&window[_0x2fad9a(414)][_0x2fad9a(434)](),script_loaded=!0,document[_0x2fad9a(424)](_0x2fad9a(400))[_0x2fad9a(416)](function(_0x2ae2a8){var _0x2a6453=_0x2fad9a;(datasrc=_0x2ae2a8.dataset.src)!=null&&(_0x2ae2a8[_0x2a6453(432)]=datasrc)}),document[_0x2fad9a(424)](_0x2fad9a(421))[_0x2fad9a(416)](function(_0x5881a0){var _0x567083=_0x2fad9a;(datahref=_0x5881a0[_0x567083(410)][_0x567083(438)])!=null&&(_0x5881a0.href=datahref)}),document[_0x2fad9a(424)](_0x2fad9a(431))[_0x2fad9a(416)](function(_0x145e9){var _0xbbfe66=_0x2fad9a,_0x1fd779=document[_0xbbfe66(437)](_0xbbfe66(413));for(a=0;a<_0x145e9[_0xbbfe66(430)][_0xbbfe66(433)];a++){var _0x318343=_0x145e9.attributes[a];_0x1fd779[_0xbbfe66(408)](_0x318343[_0xbbfe66(406)],_0x318343[_0xbbfe66(429)])}_0x1fd779[_0xbbfe66(436)]=_0xbbfe66(401),_0x1fd779[_0xbbfe66(422)]=_0x145e9[_0xbbfe66(422)],_0x145e9[_0xbbfe66(435)].insertBefore(_0x1fd779,_0x145e9),_0x145e9[_0xbbfe66(435)][_0xbbfe66(412)](_0x145e9)}),document[_0x2fad9a(411)](new CustomEvent(_0x2fad9a(409))),setTimeout(function(){var _0x28178a=_0x2fad9a;document.dispatchEvent(new CustomEvent(_0x28178a(417)))},3e3))}var activityEvents=[_0x36b422(428),_0x36b422(403),_0x36b422(398),_0x36b422(418),_0x36b422(399),_0x36b422(407),"keypress",_0x36b422(425)];activityEvents[_0x36b422(416)](function(_0x35931d){var _0x4be0ea=_0x36b422;window[_0x4be0ea(402)](_0x35931d,loadJSscripts,!1)}),!__isPSA&&loadJSscripts();function _0x25b1(){var _0x448c21=["script","yett","448644xPTtQU","forEach","loadBarInjector","scroll","disconnect","603480PtIjtc","link[data-href]","innerHTML","1230980PeFyVI","querySelectorAll","touchmove","1473808xZXJCi","64122lOcAby","mousedown","value","attributes","script[type='text/lazyload']","src","length","unblock","parentNode","type","createElement","href","19808296rucoQB","keydown","touchstart","iframe[data-src], script[data-src]","text/javascript","addEventListener","mousemove","4FfMjWT","142004PAwodY","name","click","setAttribute","asyncLazyLoad","dataset","dispatchEvent","removeChild"];return _0x25b1=function(){return _0x448c21},_0x25b1()} //# sourceMappingURL=/cdn/shop/t/1/assets/footer.js.map?v=156866827502976048091721802592