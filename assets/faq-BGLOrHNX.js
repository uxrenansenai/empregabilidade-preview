var e=`(function (f) { document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', f) : f() })(() => {\r
    const pluginUrl = window.faqPlugin.baseUrl;\r
\r
    const searchInput = document.getElementById('faqSearch');\r
    const icon = document.getElementById('faqSearchIcon');\r
    const items = document.querySelectorAll('.faq-item');\r
    const emptyMsg = document.querySelector('.faq-empty');\r
\r
  \r
    searchInput.addEventListener('input', () => {\r
        const query = searchInput.value.toLowerCase();\r
        let visibleCount = 0;\r
\r
        icon.src = searchInput.value.length > 0\r
            ? pluginUrl + "assets/icons/close.svg"\r
            : pluginUrl + "assets/icons/search.svg";\r
\r
        icon.style.cursor = searchInput.value.length > 0 ? 'pointer' : 'default';\r
\r
        items.forEach(item => {\r
            const question = item.querySelector('.faq-question').textContent.toLowerCase();\r
            if (question.includes(query)) {\r
                item.style.display = 'block';\r
                visibleCount++;\r
            } else {\r
                item.style.display = 'none';\r
            }\r
        });\r
\r
        emptyMsg.style.display = visibleCount === 0 ? 'flex' : 'none';\r
    });\r
\r
    icon.addEventListener('click', () => {\r
        if (searchInput.value.length > 0) {\r
            searchInput.value = '';\r
            icon.src = pluginUrl + "assets/icons/search.svg";\r
            icon.style.cursor = 'default';\r
            searchInput.dispatchEvent(new Event('input'));\r
        }\r
    });\r
\r
    items.forEach(item => {\r
        const question = item.querySelector('.faq-question');\r
\r
        question.addEventListener('click', () => {\r
            const isOpen = item.classList.contains('open');\r
\r
            document.querySelectorAll('.faq-item').forEach(el => el.classList.remove('open'));\r
\r
            if (!isOpen) {\r
                item.classList.add('open');\r
            }\r
        });\r
\r
        const answer = item.querySelector('.faq-answer');\r
        answer.addEventListener('click', (e) => {\r
            if (e.target.closest('a')) {\r
                e.stopPropagation();\r
            }\r
        });\r
    });\r
});\r
`;export{e as default};