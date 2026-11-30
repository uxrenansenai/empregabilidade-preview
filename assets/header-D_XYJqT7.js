var e=`(function () {\r
    const headerGoverno = document.getElementById("header-governo");\r
    const topo = document.querySelector(".topo");\r
\r
    if (!headerGoverno || !topo) return;\r
\r
    const adminBar = document.getElementById("wpadminbar");\r
    const adminBarHeight = adminBar ? adminBar.offsetHeight : 0;\r
\r
    function ajustarTopo() {\r
        const headerHeight = headerGoverno.offsetHeight;\r
\r
        if (window.scrollY > 0) {\r
            headerGoverno.style.transform = "translateY(-100%)";\r
            topo.style.top = adminBarHeight + "px";\r
        } else {\r
            headerGoverno.style.transform = "translateY(0)";\r
            topo.style.top = (headerHeight + adminBarHeight) + "px";\r
        }\r
    }\r
\r
    ajustarTopo();\r
    window.addEventListener("scroll", ajustarTopo);\r
})();\r
`;export{e as default};