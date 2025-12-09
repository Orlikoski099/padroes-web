document.addEventListener("DOMContentLoaded", () => {
    const postId = resolvePostId(window.location.search);
    hydratePostPage(postId);
});

const POST_SEQUENCE = ["1", "2", "3", "4", "5", "6", "7", "8"];
const NAV_LABELS = {
    prev: "\u2190 Post anterior",
    next: "Próximo post \u2192"
};

const POST_IMAGE_MAP = {
    default: {
        src: "../posts/post1/img1.jpg",
        alt: "Imagem ilustrativa sobre consumo consciente"
    },
    "1": {
        src: "../posts/post1/img1.jpg",
        alt: "Pessoas observando diversos itens de consumo"
    },
    "2": {
        src: "../posts/post2/img2.jpg",
        alt: "Pessoa carregando múltiplas sacolas de compras"
    },
    "3": {
        src: "../posts/post3/img3.gif",
        alt: "Pessoa sendo engolida por um celular representando consumo digital"
    },
    "4": {
        src: "../posts/post4/img4.jpeg",
        alt: "Composição com estímulos visuais de consumo"
    },
    "5": {
        src: "../posts/post5/img5.webp",
        alt: "Produtos variados simbolizando diferentes tipos de consumo"
    },
    "6": {
        src: "../posts/post6/img6.webp",
        alt: "Pessoa refletindo sobre compras em excesso"
    },
    "7": {
        src: "../posts/post5/img5.webp",
        alt: "Produtos variados simbolizando diferentes tipos de consumo"
    },
    "8": {
        src: "../posts/post6/img6.webp",
        alt: "Pessoa refletindo sobre compras em excesso"
    }
};
//imagens tema consiente
const POST_IMAGE_MAP_CONSCIENTE = {
    default: {
        src: "../posts/post1/img1.jpg",
        alt: "Pessoas observando diversos itens de consumo"
    },
    "1": {
        src: "../posts/post1/img1.jpg",
        alt: "Pessoas observando diversos itens de consumo"
    },
    "2": {
        src: "../posts/post2/img2-clr.jpg",
        alt: "Pessoa carregando múltiplas sacolas de compras"
    },
    "3": {
        src: "../posts/post3/img3-clr.gif",
        alt: "Pessoa sendo engolida por um celular representando consumo digital"
    },
    "4": {
        src: "../posts/post4/img4-clr.jpeg",
        alt: "Composição com estímulos visuais de consumo"
    },
    "5": {
        src: "../posts/post5/img5-clr.webp",
        alt: "Produtos variados simbolizando diferentes tipos de consumo"
    },
    "6": {
        src: "../posts/post6/img6-clr.jpeg",
        alt: "Pessoa refletindo sobre compras em excesso"
    },
    "7": {
        src: "../posts/post5/img5-clr.webp",
        alt: "Produtos variados simbolizando diferentes tipos de consumo"
    },
    "8": {
        src: "../posts/post6/img6-clr.jpeg",
        alt: "Pessoa refletindo sobre compras em excesso"
    }
};

function resolvePostId(search) {
    if (!search) {
        return "1";
    }

    const params = new URLSearchParams(search);

    if (params.has("id")) {
        const candidate = params.get("id") || "";
        const digits = candidate.match(/\d+/);
        if (digits) {
            return digits[0];
        }
    }

    const fallback = search.match(/id[-=](\d+)/i);
    if (fallback) {
        return fallback[1];
    }

    const genericMatch = search.match(/(\d+)/);
    if (genericMatch) {
        return genericMatch[1];
    }

    return "1";
}

async function hydratePostPage(postId) {
    const titleEl = document.getElementById("post-title");
    const authorEl = document.getElementById("post-author");
    const contentEl = document.getElementById("post-content");
    const imageEl = document.getElementById("post-image");

    //const imageInfo = POST_IMAGE_MAP[postId] || POST_IMAGE_MAP.default;
    // Detecta o tema atual
    const currentTheme = document.documentElement.getAttribute("data-theme");

    // Seleciona o mapa de imagens baseado no tema
    let imageInfo;
        if (currentTheme === "consciente") {
            imageInfo = POST_IMAGE_MAP_CONSCIENTE[postId] || POST_IMAGE_MAP_CONSCIENTE.default;
        } else {
            imageInfo = POST_IMAGE_MAP[postId] || POST_IMAGE_MAP.default;
        }


    imageEl.src = imageInfo.src;
    imageEl.alt = imageInfo.alt;

    titleEl.textContent = "Carregando...";
    authorEl.textContent = "ConsuBlog";

    try {
        const response = await fetch(`../posts/post${postId}/post.json`, { cache: "no-cache" });

        if (!response.ok) {
            throw new Error(`Não foi possível carregar o post ${postId}`);
        }

        const postData = await response.json();

        const title = (postData.title || "").trim();
        const author = (postData.author || "").trim();

        titleEl.textContent = title || `Post ${postId}`;
        document.title = `ConsuBlog -${titleEl.textContent} | ConsuBlog`;

        authorEl.textContent = author || "ConsuBlog";

        renderPostSections(contentEl, postData.content);
    } catch (error) {
        console.error(error);
        titleEl.textContent = `Post ${postId}`;
        contentEl.innerHTML = `<p class="post-message">Ops! Não conseguimos carregar este post agora. Tente novamente mais tarde.</p>`;
    } finally {
        updatePostNavigation(postId);
    }
}

function renderPostSections(container, sections) {
    container.innerHTML = "";

    if (!Array.isArray(sections) || sections.length === 0) {
        container.innerHTML = `<p class="post-message">Conteúdo indisponível para este post.</p>`;
        return;
    }

    sections.forEach((section) => {
        const sectionWrapper = document.createElement("section");
        sectionWrapper.className = "post-section";

        const headingText = (section.sectionTitle || "").trim();
        if (headingText) {
            const headingEl = document.createElement("h2");
            headingEl.textContent = headingText;
            sectionWrapper.appendChild(headingEl);
        }

        const paragraphText = (section.sectionText || "").trim();
        if (paragraphText) {
            const paragraphEl = document.createElement("p");
            paragraphEl.textContent = paragraphText;
            sectionWrapper.appendChild(paragraphEl);
        }

        if (sectionWrapper.childNodes.length === 0) {
            return;
        }

        container.appendChild(sectionWrapper);
    });

    if (!container.childNodes.length) {
        container.innerHTML = `<p class="post-message">Conteúdo indisponível para este post.</p>`;
    }
}

function updatePostNavigation(currentId) {
    const prevLink = document.getElementById("prev-post");
    const nextLink = document.getElementById("next-post");

    if (!prevLink || !nextLink) {
        return;
    }

    const normalizedId = String(currentId);
    const currentIndex = POST_SEQUENCE.indexOf(normalizedId);

    if (currentIndex === -1) {
        disableNavLink(prevLink, NAV_LABELS.prev);
        disableNavLink(nextLink, NAV_LABELS.next);
        return;
    }

    const prevId = POST_SEQUENCE[currentIndex - 1];
    const nextId = POST_SEQUENCE[currentIndex + 1];

    configureNavLink(prevLink, prevId, NAV_LABELS.prev);
    configureNavLink(nextLink, nextId, NAV_LABELS.next);
}

function configureNavLink(element, targetId, label) {
    if (!element) {
        return;
    }

    if (!targetId) {
        disableNavLink(element, label);
        return;
    }

    element.classList.remove("disabled");
    element.removeAttribute("aria-disabled");
    element.href = `post-page.html?id=${targetId}`;
    element.textContent = `${label} (Post #${targetId})`;
}

function disableNavLink(element, label) {
    element.classList.add("disabled");
    element.setAttribute("aria-disabled", "true");
    element.removeAttribute("href");
    element.textContent = label;
}
