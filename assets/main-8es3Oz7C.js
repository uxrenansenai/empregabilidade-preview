var e=`(function (f) { document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', f) : f() })(function () {\r
  const video = document.querySelector(".video-banner");\r
  if (video) {\r
    video.muted = true;\r
    video.controls = true;\r
    video.play().catch((err) => console.log("Autoplay bloqueado:", err));\r
  }\r
\r
  const navbarCollapse = document.querySelector(".navbar-collapse");\r
\r
  if (navbarCollapse) {\r
    const mobileMenu = document.querySelector("#navbarNavDropdown .nav-links");\r
    if (mobileMenu) {\r
      mobileMenu\r
        .querySelectorAll(":scope > .menu-item:not(.menu-item-has-children)")\r
        .forEach((item) => {\r
          item.addEventListener("click", function () {\r
            navbarCollapse.classList.remove("show");\r
            navbarCollapse.style.display = "";\r
            document.body.classList.remove("menu-mobile-open");\r
          });\r
        });\r
    }\r
  }\r
});\r
\r
jQuery(document).ready(function () {\r
  const video = document.querySelector(".video-banner");\r
  if (video) {\r
    video.addEventListener("click", function () {\r
      video.muted = true;\r
      video.controls = true;\r
      video.play().catch((err) => console.log("Autoplay bloqueado:", err));\r
    });\r
  }\r
\r
  const $navbarCollapse = jQuery(".navbar-collapse");\r
\r
  if ($navbarCollapse.length) {\r
    $navbarCollapse.on("shown.bs.collapse", function () {\r
      document.body.classList.add("menu-mobile-open");\r
    });\r
    $navbarCollapse.on("hidden.bs.collapse", function () {\r
      document.body.classList.remove("menu-mobile-open");\r
    });\r
\r
    const target = $navbarCollapse.get(0);\r
    const mo = new MutationObserver(() => {\r
      if ($navbarCollapse.hasClass("show"))\r
        document.body.classList.add("menu-mobile-open");\r
      else document.body.classList.remove("menu-mobile-open");\r
    });\r
    mo.observe(target, { attributes: true, attributeFilter: ["class"] });\r
  }\r
\r
  function findMenuItemByTitle($menu, title) {\r
    return $menu.find("> .menu-item").filter(function () {\r
      return jQuery(this).find("> a").first().text().trim() === title;\r
    });\r
  }\r
\r
  const $menuDesktop = jQuery(".menu-principal .nav-links");\r
  const $menuMobile = jQuery("#navbarNavDropdown .nav-links");\r
\r
  const $menuCarreiraTech = findMenuItemByTitle($menuDesktop, "Carreira Tech");\r
  const $menuCronogramas = findMenuItemByTitle($menuDesktop, "Cronogramas");\r
\r
  $menuCarreiraTech.on("click", function () {\r
    let submenu = jQuery(this).find(".sub-menu").first();\r
    submenu.toggleClass("active");\r
  });\r
\r
  $menuCronogramas.on("click", function () {\r
    let submenu = jQuery(this).find(".sub-menu").first();\r
    submenu.toggleClass("active");\r
  });\r
\r
  const $menuCarreiraTechMobile = findMenuItemByTitle(\r
    $menuMobile,\r
    "Carreira Tech",\r
  );\r
  const cronMobile = findMenuItemByTitle($menuMobile, "Cronogramas");\r
\r
  $menuCarreiraTechMobile.on("click", function (e) {\r
    let submenu = jQuery(this).find(".sub-menu").first();\r
    submenu.toggleClass("active");\r
  });\r
\r
  let $cronSubMobile = cronMobile.find("> .sub-menu").first();\r
\r
  if (cronMobile.length && $cronSubMobile.length) {\r
    cronMobile.addClass("has-sub");\r
\r
    cronMobile.on("click", function (e) {\r
      if (jQuery(e.target).closest("> .sub-menu").length) return;\r
\r
      e.preventDefault();\r
      e.stopPropagation();\r
\r
      $menuMobile\r
        .find("> li.menu-item > .sub-menu.active")\r
        .not($cronSubMobile)\r
        .removeClass("active");\r
      $cronSubMobile.toggleClass("active");\r
    });\r
\r
    $cronSubMobile.find("> li").each(function () {\r
      const $li = jQuery(this);\r
      const $child = $li.find("> .sub-menu").first();\r
      if ($child.length) $li.addClass("has-sub");\r
    });\r
\r
    $cronSubMobile.on("click", "> li.has-sub", function (e) {\r
      if (jQuery(e.target).closest("> .sub-menu").length) return;\r
\r
      e.preventDefault();\r
      e.stopPropagation();\r
\r
      const $li = jQuery(this);\r
      const $child = $li.find("> .sub-menu").first();\r
\r
      $li.siblings(".has-sub").find("> .sub-menu").removeClass("active");\r
      $child.toggleClass("active");\r
    });\r
\r
    $cronSubMobile.on("click", "> li:not(.has-sub) > a", function (e) {\r
      e.preventDefault();\r
      e.stopPropagation();\r
\r
      let href = jQuery(this).attr("href");\r
      if (!href) return;\r
\r
      href = href.split("#")[0];\r
      window.location.href = href + "#cronograma";\r
\r
      $navbarCollapse.removeClass("show").css("display", "");\r
      document.body.classList.remove("menu-mobile-open");\r
    });\r
\r
    $cronSubMobile.on("click", "> li.has-sub > .sub-menu a", function (e) {\r
      e.preventDefault();\r
      e.stopPropagation();\r
\r
      let href = jQuery(this).attr("href");\r
      if (!href) return;\r
\r
      href = href.split("#")[0];\r
      window.location.href = href + "#cronograma";\r
\r
      $navbarCollapse.removeClass("show").css("display", "");\r
      document.body.classList.remove("menu-mobile-open");\r
    });\r
  }\r
\r
  const $cronogramasSubmenu = $menuCronogramas.find("> .sub-menu").first();\r
  const $firstCronItem = $cronogramasSubmenu.find("> li:first-child").first();\r
\r
  if ($firstCronItem.length) {\r
    $firstCronItem.addClass("has-sub");\r
\r
    const $lateral = $firstCronItem.find("> .sub-menu").first();\r
    if ($lateral.length) {\r
      $lateral.addClass("lateral");\r
\r
      $firstCronItem.on("click", function (e) {\r
        e.preventDefault();\r
        e.stopPropagation();\r
\r
        jQuery(".menu-principal .sub-menu.lateral")\r
          .not($lateral)\r
          .removeClass("active");\r
        $lateral.toggleClass("active");\r
      });\r
\r
      $cronogramasSubmenu.on("click", "> li:not(:first-child)", function () {\r
        $lateral.removeClass("active");\r
      });\r
\r
      $menuCronogramas.on("click", function () {\r
        const $main = jQuery(this).find(".sub-menu").first();\r
        if (!$main.hasClass("active")) {\r
          $lateral.removeClass("active");\r
        }\r
      });\r
    }\r
  }\r
\r
  jQuery(".menu-principal .sub-menu.lateral a").on("click", function (e) {\r
    e.preventDefault();\r
    e.stopPropagation();\r
\r
    let href = jQuery(this).attr("href");\r
    if (!href) return;\r
\r
    href = href.split("#")[0];\r
    window.location.href = href + "#cronograma";\r
  });\r
\r
  $menuCronogramas\r
    .find("> .sub-menu > li:not(.has-sub) a")\r
    .on("click", function (e) {\r
      e.preventDefault();\r
      e.stopPropagation();\r
\r
      let href = jQuery(this).attr("href");\r
      if (!href) return;\r
\r
      href = href.split("#")[0];\r
      window.location.href = href + "#cronograma";\r
    });\r
\r
  jQuery(function ($) {\r
    $("[data-tab]").on("click", function (e) {\r
      e.preventDefault();\r
      const $item = $(this);\r
      const target = $item.data("tab");\r
      const $container = $item.closest(".carreira-tec");\r
\r
      $container.find(".nav-link").removeClass("active");\r
      $item.find(".nav-link").addClass("active");\r
\r
      const $cards = $container.find(".card-trilha");\r
      const $targetCard = $cards.filter('[data-content="' + target + '"]');\r
\r
      $cards.removeClass("active").stop(true, true).hide();\r
\r
      $targetCard.addClass("active").stop(true, true).fadeIn("fast");\r
    });\r
  });\r
\r
  jQuery("[data-tab]").click(function () {\r
    jQuery(this)\r
      .closest(".card-curso")\r
      .find("[data-tab]")\r
      .removeClass("active");\r
    jQuery(this).addClass("active");\r
    jQuery(this).closest(".card-curso").find("[data-content]").hide();\r
    jQuery('[data-content="' + jQuery(this).data("tab") + '"]').fadeIn("fast");\r
  });\r
\r
  jQuery(".card-video").on("click", "img, .video-thumbnail, .btn-play", function (e) {\r
    if (jQuery(this).closest(".ctn-acervo").length) return;\r
    const $card = jQuery(this).closest(".card-video");\r
    const $iframe = $card.find("iframe");\r
\r
    if ($iframe.length) {\r
      $card.find("img, .video-thumbnail, .btn-play").hide();\r
      let src = $iframe.attr("data-src") || "";\r
      if (src) {\r
        try {\r
          const url = new URL(src);\r
          if (!url.searchParams.has("autoplay")) {\r
            url.searchParams.set("autoplay", "1");\r
          }\r
          src = url.toString();\r
        } catch (err) {\r
          if (src.indexOf("autoplay=1") === -1) {\r
            src += (src.indexOf("?") === -1 ? "?" : "&") + "autoplay=1";\r
          }\r
        }\r
        $iframe.attr("src", src);\r
      }\r
      $iframe.show();\r
      return;\r
    }\r
\r
    $card.find("img, .video-thumbnail, .btn-play").hide();\r
    const $video = $card.find(".video");\r
    const video = $video[0];\r
    $video.show();\r
    if (video) video.play();\r
\r
    if (video && !video.dataset.endedBound) {\r
      video.dataset.endedBound = "1";\r
      video.addEventListener("ended", function () {\r
        $video.hide();\r
        $card.find("img, .video-thumbnail, .btn-play").fadeIn();\r
      });\r
    }\r
  });\r
\r
  const larguraMinima = 1024;\r
  if (jQuery(window).width() < larguraMinima) {\r
    setInterval(() => {\r
      jQuery(this).find(".ctn-zoom").removeClass("active zoom");\r
      jQuery(this).find(".ctn-zoom").fadeIn("fast");\r
      jQuery(this).find(".ctn-zoom").addClass("active");\r
\r
      setTimeout(() => {\r
        jQuery(this).find(".ctn-zoom").addClass("zoom");\r
        jQuery(this)\r
          .find(".ctn-zoom")\r
          .fadeOut("1000", function () {\r
            jQuery(this).find(".ctn-zoom").removeClass("active");\r
          });\r
      }, 1000);\r
    }, 1500);\r
\r
    jQuery(".diagrama").click(function () {\r
      jQuery(".ctn-zoom").remove();\r
    });\r
  }\r
});\r
\r
\r
`;export{e as default};