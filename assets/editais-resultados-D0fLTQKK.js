var e=`(function () {\r
    function scrollTabIntoView(tab, animate) {\r
        var tablist = tab.closest('.editais-tabs');\r
        if (!tablist || tablist.scrollWidth <= tablist.clientWidth) return;\r
        var tabLeft = tab.offsetLeft;\r
        var tabWidth = tab.offsetWidth;\r
        var containerWidth = tablist.clientWidth;\r
        var scrollPos = tabLeft - (containerWidth / 2) + (tabWidth / 2);\r
        var maxScroll = tablist.scrollWidth - tablist.clientWidth;\r
        scrollPos = Math.max(0, Math.min(scrollPos, maxScroll));\r
        tablist.scrollTo({ left: scrollPos, behavior: animate ? 'smooth' : 'instant' });\r
    }\r
\r
    document.querySelectorAll('.editais-secao').forEach(function (secao) {\r
        var tabs = secao.querySelectorAll('.editais-tabs__tab');\r
        if (!tabs.length) return;\r
\r
        tabs.forEach(function (tab) {\r
            tab.addEventListener('click', function () {\r
                var ciclo = this.getAttribute('data-ciclo');\r
                var secaoId = secao.getAttribute('id');\r
\r
                tabs.forEach(function (t) {\r
                    t.classList.remove('editais-tabs__tab--active');\r
                    t.setAttribute('aria-selected', 'false');\r
                });\r
                this.classList.add('editais-tabs__tab--active');\r
                this.setAttribute('aria-selected', 'true');\r
\r
                secao.querySelectorAll('.editais-painel').forEach(function (p) {\r
                    if (p.id === secaoId + '-ciclo-' + ciclo) {\r
                        p.classList.remove('editais-painel--hidden');\r
                    } else {\r
                        p.classList.add('editais-painel--hidden');\r
                    }\r
                });\r
\r
                scrollTabIntoView(this, true);\r
            });\r
        });\r
    });\r
\r
    document.querySelectorAll('.editais-tabs__tab--active').forEach(function (activeTab) {\r
        scrollTabIntoView(activeTab, false);\r
    });\r
\r
    var hash = window.location.hash;\r
    if (hash && hash.charAt(1) !== '/') {\r
        var target = document.querySelector(hash);\r
        if (target) {\r
            setTimeout(function () {\r
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });\r
            }, 100);\r
        }\r
    }\r
})();\r
`;export{e as default};