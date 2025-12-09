const POST_SEQUENCE = ["1", "2", "3", "4", "5", "6", "7", "8"];

const HOME_IMAGE_MAP = {
    default: {
        src: "posts/post1/img1.jpg",
        alt: "Imagem ilustrativa sobre consumo consciente"
    },
    "1": {
        src: "posts/post1/img1.jpg",
        alt: "Pessoas observando diversos itens de consumo"
    },
    "2": {
        src: "posts/post2/img2.jpg",
        alt: "Pessoa carregando múltiplas sacolas de compras"
    },
    "3": {
        src: "posts/post3/img3.gif",
        alt: "Pessoa sendo engolida por um celular representando consumo digital"
    },
    "4": {
        src: "posts/post4/img4.jpeg",
        alt: "Composição com estímulos visuais de consumo"
    },
    "5": {
        src: "posts/post5/img5.webp",
        alt: "Produtos variados simbolizando diferentes tipos de consumo"
    },
    "6": {
        src: "posts/post6/img6.webp",
        alt: "Pessoa refletindo sobre compras em excesso"
    },
    "7": {
        src: "posts/post5/img5.webp",
        alt: "Produtos variados simbolizando diferentes tipos de consumo"
    },
    "8": {
        src: "posts/post6/img6.webp",
        alt: "Pessoa refletindo sobre compras em excesso"
    }
};

//Mapa de imagens para o tema consciente
const HOME_IMAGE_MAP_CONSCIENTE = {
    default: {
        src: "posts/post1/img1.jpg",
        alt: "Imagem ilustrativa no tema consciente"
    },
    "1": {
        src: "posts/post1/img1-clr.jpg",
        alt: "Pessoas observando diversos itens de consumo"
    },
    "2": {
        src: "posts/post2/img2-clr.jpg",
        alt: "Pessoa carregando múltiplas sacolas de compras"
    },
    "3": {
        src: "posts/post3/img3-clr.gif",
        alt: "Pessoa sendo engolida por um celular representando consumo digital"
    },
    "4": {
        src: "posts/post4/img4-clr.jpeg",
        alt: "Composição com estímulos visuais de consumo"
    },
    "5": {
        src: "posts/post5/img5-clr.webp",
        alt: "Produtos variados simbolizando diferentes tipos de consumo"
    },
    "6": {
        src: "posts/post6/img6-clr.webp",
        alt: "Pessoa refletindo sobre compras em excesso"
    },
    "7": {
        src: "posts/post5/img5-clr.webp",
        alt: "Produtos variados simbolizando diferentes tipos de consumo"
    },
    "8": {
        src: "posts/post6/img6-clr.webp",
        alt: "Pessoa refletindo sobre compras em excesso"
    }
};

document.addEventListener("DOMContentLoaded", () => {
    setupMenuToggle();
    renderHomePosts();
});

function setupMenuToggle() {
    const toggle = document.getElementById("menuToggle");
    const menu = document.getElementById("menu");

    if (!toggle || !menu) {
        return;
    }

    toggle.addEventListener("click", () => menu.classList.toggle("active"));
}

async function renderHomePosts() {
    const container = document.getElementById("posts-container");
    if (!container) {
        return;
    }

    container.innerHTML = `<p class="posts-message">Carregando posts...</p>`;

    const posts = await fetchPosts();

    if (!posts.length) {
        container.innerHTML = `<p class="posts-message">Nenhum post disponível no momento.</p>`;
        return;
    }

    container.innerHTML = "";

    posts.forEach((postData, index) => {
        container.appendChild(createPostCard(postData));

        if (index < posts.length - 1) {
            const ad = document.createElement("div");
            ad.className = "ad mobile";
            ad.textContent = "Publicidade";

            container.appendChild(ad);
        }
    });
}

async function fetchPosts() {
    const requests = POST_SEQUENCE.map(async (id) => {
        try {
            const response = await fetch(`posts/post${id}/post.json`, { cache: "no-cache" });
            if (!response.ok) {
                throw new Error(`Não foi possível carregar o post ${id}`);
            }
            const data = await response.json();
            return {
                id,
                title: (data.title || "").trim(),
                author: (data.author || "").trim(),
                content: Array.isArray(data.content) ? data.content : []
            };
        } catch (error) {
            return null;
        }
    });

    const results = await Promise.all(requests);
    return results.filter(Boolean);
}

function createPostCard(post) {
    //const imageInfo = HOME_IMAGE_MAP[post.id] || HOME_IMAGE_MAP.default;
    //seleção das imagens baseado no tema
    const currentTheme = document.documentElement.getAttribute("data-theme");

    let imageInfo;
    if (currentTheme === "consciente") {
        imageInfo = HOME_IMAGE_MAP_CONSCIENTE[post.id] || HOME_IMAGE_MAP_CONSCIENTE.default;
        } else {
            imageInfo = HOME_IMAGE_MAP[post.id] || HOME_IMAGE_MAP.default;
        }


    const article = document.createElement("article");
    article.className = "post";

    const link = document.createElement("a");
    link.href = `post-page/post-page.html?id=${post.id}`;

    const imageEl = document.createElement("img");
    imageEl.src = imageInfo.src;
    imageEl.alt = imageInfo.alt;

    const contentWrapper = document.createElement("div");
    contentWrapper.className = "post-content";

    const titleEl = document.createElement("h3");
    titleEl.textContent = post.title || `Post ${post.id}`;

    const summaryEl = document.createElement("p");
    summaryEl.textContent = getSummaryFromContent(post.content);

    const metaEl = document.createElement("p");
    metaEl.className = "data";
    metaEl.textContent = `Post #${post.id}`;

    contentWrapper.appendChild(titleEl);
    contentWrapper.appendChild(summaryEl);
    contentWrapper.appendChild(metaEl);

    link.appendChild(imageEl);
    link.appendChild(contentWrapper);

    article.appendChild(link);

    return article;
}

function getSummaryFromContent(sections) {
    if (!Array.isArray(sections)) {
        return "Conteúdo disponível em breve.";
    }

    const firstParagraph = sections.find((section) => {
        return section && typeof section.sectionText === "string" && section.sectionText.trim().length;
    });

    const rawText = firstParagraph ? firstParagraph.sectionText.trim() : "";

    if (!rawText) {
        return "Conteúdo disponível em breve.";
    }

    const maxLength = 220;
    return rawText.length > maxLength ? `${rawText.slice(0, maxLength).trim()}...` : rawText;
}
