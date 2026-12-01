// ===== Photography Data =====
// 当前批次照片的 theme（地点），与页面上 Filter by Theme 选项一致。运行 scripts/generate_photography_data.py 时会读取此值。
const PHOTOGRAPHY_DEFAULT_THEME = "Singapore";

// 每张图：id, title, theme, date, year, month, thumb, image。theme 可选值见上方注释或页面的 Filter by Theme。
// 添加新图：1) 把图片放到 assets/images/photography/  2) 运行 python3 scripts/generate_photography_data.py --update（自动生成 WebP 缩略图与高清图）
const photographyData = [
    {
        id: 1,
        title: "DSC01015",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01015.webp",
        image: "assets/images/photography/webp/DSC01015.webp"
    },
    {
        id: 2,
        title: "DSC01016",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01016.webp",
        image: "assets/images/photography/webp/DSC01016.webp"
    },
    {
        id: 3,
        title: "DSC01017",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01017.webp",
        image: "assets/images/photography/webp/DSC01017.webp"
    },
    {
        id: 4,
        title: "DSC01018",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01018.webp",
        image: "assets/images/photography/webp/DSC01018.webp"
    },
    {
        id: 5,
        title: "DSC01019",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01019.webp",
        image: "assets/images/photography/webp/DSC01019.webp"
    },
    {
        id: 6,
        title: "DSC01020",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01020.webp",
        image: "assets/images/photography/webp/DSC01020.webp"
    },
    {
        id: 7,
        title: "DSC01021",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01021.webp",
        image: "assets/images/photography/webp/DSC01021.webp"
    },
    {
        id: 8,
        title: "DSC01022",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01022.webp",
        image: "assets/images/photography/webp/DSC01022.webp"
    },
    {
        id: 9,
        title: "DSC01023",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01023.webp",
        image: "assets/images/photography/webp/DSC01023.webp"
    },
    {
        id: 10,
        title: "DSC01024",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01024.webp",
        image: "assets/images/photography/webp/DSC01024.webp"
    },
    {
        id: 11,
        title: "DSC01025",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01025.webp",
        image: "assets/images/photography/webp/DSC01025.webp"
    },
    {
        id: 12,
        title: "DSC01027",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01027.webp",
        image: "assets/images/photography/webp/DSC01027.webp"
    },
    {
        id: 13,
        title: "DSC01028",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01028.webp",
        image: "assets/images/photography/webp/DSC01028.webp"
    },
    {
        id: 14,
        title: "DSC01029",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01029.webp",
        image: "assets/images/photography/webp/DSC01029.webp"
    },
    {
        id: 15,
        title: "DSC01033",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01033.webp",
        image: "assets/images/photography/webp/DSC01033.webp"
    },
    {
        id: 16,
        title: "DSC01034",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01034.webp",
        image: "assets/images/photography/webp/DSC01034.webp"
    },
    {
        id: 17,
        title: "DSC01035",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01035.webp",
        image: "assets/images/photography/webp/DSC01035.webp"
    },
    {
        id: 18,
        title: "DSC01037",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01037.webp",
        image: "assets/images/photography/webp/DSC01037.webp"
    },
    {
        id: 19,
        title: "DSC01039",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01039.webp",
        image: "assets/images/photography/webp/DSC01039.webp"
    },
    {
        id: 20,
        title: "DSC01040",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01040.webp",
        image: "assets/images/photography/webp/DSC01040.webp"
    },
    {
        id: 21,
        title: "DSC01041",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01041.webp",
        image: "assets/images/photography/webp/DSC01041.webp"
    },
    {
        id: 22,
        title: "DSC01043",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01043.webp",
        image: "assets/images/photography/webp/DSC01043.webp"
    },
    {
        id: 23,
        title: "DSC01044",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01044.webp",
        image: "assets/images/photography/webp/DSC01044.webp"
    },
    {
        id: 24,
        title: "DSC01048",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01048.webp",
        image: "assets/images/photography/webp/DSC01048.webp"
    },
    {
        id: 25,
        title: "DSC01049",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01049.webp",
        image: "assets/images/photography/webp/DSC01049.webp"
    },
    {
        id: 26,
        title: "DSC01050",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01050.webp",
        image: "assets/images/photography/webp/DSC01050.webp"
    },
    {
        id: 27,
        title: "DSC01051",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01051.webp",
        image: "assets/images/photography/webp/DSC01051.webp"
    },
    {
        id: 28,
        title: "DSC01052",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01052.webp",
        image: "assets/images/photography/webp/DSC01052.webp"
    },
    {
        id: 29,
        title: "DSC01053",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01053.webp",
        image: "assets/images/photography/webp/DSC01053.webp"
    },
    {
        id: 30,
        title: "DSC01054",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01054.webp",
        image: "assets/images/photography/webp/DSC01054.webp"
    },
    {
        id: 31,
        title: "DSC01056",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01056.webp",
        image: "assets/images/photography/webp/DSC01056.webp"
    },
    {
        id: 32,
        title: "DSC01058",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01058.webp",
        image: "assets/images/photography/webp/DSC01058.webp"
    },
    {
        id: 33,
        title: "DSC01077",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01077.webp",
        image: "assets/images/photography/webp/DSC01077.webp"
    },
    {
        id: 34,
        title: "DSC01079",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01079.webp",
        image: "assets/images/photography/webp/DSC01079.webp"
    },
    {
        id: 35,
        title: "DSC01114",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01114.webp",
        image: "assets/images/photography/webp/DSC01114.webp"
    },
    {
        id: 36,
        title: "DSC01119",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01119.webp",
        image: "assets/images/photography/webp/DSC01119.webp"
    },
    {
        id: 37,
        title: "DSC01120",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01120.webp",
        image: "assets/images/photography/webp/DSC01120.webp"
    },
    {
        id: 38,
        title: "DSC01121",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01121.webp",
        image: "assets/images/photography/webp/DSC01121.webp"
    },
    {
        id: 39,
        title: "DSC01124",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01124.webp",
        image: "assets/images/photography/webp/DSC01124.webp"
    },
    {
        id: 40,
        title: "DSC01128",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01128.webp",
        image: "assets/images/photography/webp/DSC01128.webp"
    },
    {
        id: 41,
        title: "DSC01131",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01131.webp",
        image: "assets/images/photography/webp/DSC01131.webp"
    },
    {
        id: 42,
        title: "DSC01133",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01133.webp",
        image: "assets/images/photography/webp/DSC01133.webp"
    },
    {
        id: 43,
        title: "DSC01134",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01134.webp",
        image: "assets/images/photography/webp/DSC01134.webp"
    },
    {
        id: 44,
        title: "DSC01140",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01140.webp",
        image: "assets/images/photography/webp/DSC01140.webp"
    },
    {
        id: 45,
        title: "DSC01144",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01144.webp",
        image: "assets/images/photography/webp/DSC01144.webp"
    },
    {
        id: 46,
        title: "DSC01157",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01157.webp",
        image: "assets/images/photography/webp/DSC01157.webp"
    },
    {
        id: 47,
        title: "DSC01158",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01158.webp",
        image: "assets/images/photography/webp/DSC01158.webp"
    },
    {
        id: 48,
        title: "DSC01162",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01162.webp",
        image: "assets/images/photography/webp/DSC01162.webp"
    },
    {
        id: 49,
        title: "DSC01163",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01163.webp",
        image: "assets/images/photography/webp/DSC01163.webp"
    },
    {
        id: 50,
        title: "DSC01166",
        theme: "Singapore",
        date: "2024-05-19",
        year: 2024,
        month: 5,
        thumb: "assets/images/photography/thumbs/DSC01166.webp",
        image: "assets/images/photography/webp/DSC01166.webp"
    },
];

// ===== 导航和部分切换 =====
// 注意：事件监听器在 DOMContentLoaded 中绑定

const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

function setMobileMenuOpen(isOpen) {
    if (!navMenu) return;
    navMenu.classList.toggle('active', isOpen);
    if (hamburger) hamburger.setAttribute('aria-expanded', String(isOpen));
}

function getSectionIdFromHash() {
    const hash = window.location.hash.replace(/^#/, '').trim();
    if (hash) {
        const target = document.getElementById(hash);
        if (target && target.classList.contains('section')) {
            return hash;
        }
    }
    return 'home';
}

function updateActiveNavLink(sectionId, tabName = null) {
    document.querySelectorAll('.nav-link').forEach(link => {
        const linkSection = link.getAttribute('data-section');
        const linkTab = link.getAttribute('data-tab-target');
        let isActive = false;
        if (sectionId === 'academic' && linkSection === 'academic') {
            const currentTab = tabName || document.querySelector('.tab-btn.active')?.getAttribute('data-tab') || 'about';
            isActive = linkTab === currentTab;
        } else {
            isActive = linkSection === sectionId && !linkTab;
        }
        link.classList.toggle('active', isActive);
    });
}

function navigateToSection(sectionId, options = {}) {
    const { updateHash = true, scrollTop = true, tabName = null } = options;
    const section = document.getElementById(sectionId);
    if (!section || !section.classList.contains('section')) return false;

    closeLightbox();
    setMobileMenuOpen(false);

    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    section.classList.add('active');
    if (sectionId === 'academic' && tabName) {
        activateAcademicTab(tabName);
    }
    updateActiveNavLink(sectionId, tabName);

    if (updateHash) {
        const targetHash = `#${sectionId}`;
        const alreadyDefaultHome = sectionId === 'home' && window.location.hash === '';
        if (!alreadyDefaultHome && window.location.hash !== targetHash) {
            if (window.history && typeof window.history.pushState === 'function') {
                window.history.pushState(null, '', targetHash);
            } else {
                window.location.hash = targetHash;
            }
        }
    }

    if (scrollTop) {
        window.scrollTo({ top: 0, behavior: 'auto' });
    }
    return true;
}

// ===== 汉堡菜单切换 =====
if (hamburger) {
    hamburger.addEventListener('click', () => {
        setMobileMenuOpen(!navMenu?.classList.contains('active'));
    });
    hamburger.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setMobileMenuOpen(!navMenu?.classList.contains('active'));
        }
    });
}

document.addEventListener('click', (e) => {
    if (!navMenu?.classList.contains('active')) return;
    const header = document.querySelector('.site-header');
    if (header && !header.contains(e.target)) {
        setMobileMenuOpen(false);
    }
});

// ===== 标签页切换 =====
function activateAcademicTab(tabName) {
    const targetContent = tabName ? document.getElementById(tabName) : null;
    if (!targetContent) return;

    document.querySelectorAll('.tab-btn').forEach(b => {
        const isActive = b.getAttribute('data-tab') === tabName;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
    });
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.toggle('active', content.id === tabName);
    });
    if (document.getElementById('academic')?.classList.contains('active')) {
        updateActiveNavLink('academic', tabName);
    }
}

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        activateAcademicTab(btn.getAttribute('data-tab'));
    });
});

// ===== 摄影集过滤和排序 =====
let currentPhotos = [...photographyData];

/** 根据当前页面地址解析图片 URL，兼容 localhost 子路径 与 GitHub Pages 根路径 */
function resolveImageUrl(relativePath) {
    try {
        return new URL(relativePath, window.location.href).href;
    } catch {
        return relativePath;
    }
}

function applyFilters() {
    const themeEl = document.getElementById('theme-filter');
    const yearEl = document.getElementById('year-filter');
    if (!themeEl || !yearEl) return;
    const themeFilter = String(themeEl.value || '').trim();
    const yearFilter = String(yearEl.value || '').trim();

    currentPhotos = photographyData.filter(photo => {
        const themeMatch = !themeFilter || String(photo.theme || '').trim() === themeFilter;
        const yearNum = yearFilter ? parseInt(yearFilter, 10) : NaN;
        const yearMatch = Number.isNaN(yearNum) || Number(photo.year) === yearNum;
        return themeMatch && yearMatch;
    });

    const activeSortBtn = document.querySelector('.sort-btn.active');
    if (activeSortBtn) {
        applySorting(activeSortBtn.getAttribute('data-sort'));
    } else {
        renderGallery(currentPhotos);
    }
}

function setupPhotographyFilters() {
    const themeEl = document.getElementById('theme-filter');
    const yearEl = document.getElementById('year-filter');
    if (themeEl) themeEl.addEventListener('change', applyFilters);
    if (yearEl) yearEl.addEventListener('change', applyFilters);
}

const sortBtns = document.querySelectorAll('.sort-btn');
sortBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const sortType = btn.getAttribute('data-sort');
        if (sortType) applySorting(sortType);
    });
});

function applySorting(sortType) {
    const sorted = [...currentPhotos];

    switch (sortType) {
        case 'date-desc':
            sorted.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')) || (a.id - b.id));
            break;
        case 'date-asc':
            sorted.sort((a, b) => String(a.date || '').localeCompare(String(b.date || '')) || (a.id - b.id));
            break;
        case 'theme':
            sorted.sort((a, b) =>
                String(a.theme || '').localeCompare(String(b.theme || '')) ||
                String(b.date || '').localeCompare(String(a.date || '')) ||
                (a.id - b.id)
            );
            break;
    }

    renderGallery(sorted);
}

function renderGallery(photos) {
    const gallery = document.getElementById('gallery-grid');
    if (!gallery) return;
    gallery.innerHTML = '';

    const countEl = document.getElementById('photo-count');
    if (countEl) {
        const total = photos ? photos.length : 0;
        countEl.textContent = `${total} ${total === 1 ? 'photo' : 'photos'}`;
    }

    if (!photos || photos.length === 0) {
        gallery.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--ink-muted);">No matching photos found</p>';
        return;
    }

    photos.forEach((photo, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';

        const img = document.createElement('img');
        img.src = resolveImageUrl(photo.thumb || photo.image);
        img.alt = photo.title;
        img.loading = 'lazy';
        img.decoding = 'async';

        const overlay = document.createElement('div');
        overlay.className = 'gallery-overlay';

        const info = document.createElement('div');
        info.className = 'gallery-info';

        const title = document.createElement('div');
        title.className = 'gallery-title';
        title.textContent = photo.title;

        const date = document.createElement('div');
        date.className = 'gallery-date';
        date.textContent = `${photo.theme} · ${formatDate(photo.date)}`;

        info.append(title, date);
        overlay.append(info);
        item.append(img, overlay);
        item.addEventListener('click', () => openLightbox(photos, index));
        gallery.appendChild(item);
    });
}

// ===== 灯箱功能 =====
let currentLightboxPhotos = [];
let currentLightboxIndex = 0;

function openLightbox(photos, index) {
    if (!photos || photos.length === 0) return;
    currentLightboxPhotos = photos;
    currentLightboxIndex = Math.max(0, Math.min(index, photos.length - 1));
    updateLightbox();
    document.getElementById('lightbox')?.classList.add('active');
    document.body.classList.add('lightbox-open');
}

function closeLightbox() {
    document.getElementById('lightbox')?.classList.remove('active');
    document.body.classList.remove('lightbox-open');
}

function preloadLightboxNeighbors() {
    const total = currentLightboxPhotos.length;
    if (total <= 1) return;
    const neighborIndices = [
        (currentLightboxIndex + 1) % total,
        (currentLightboxIndex - 1 + total) % total,
    ];
    neighborIndices.forEach(idx => {
        const neighbor = currentLightboxPhotos[idx];
        if (!neighbor) return;
        const preload = new Image();
        preload.src = resolveImageUrl(neighbor.image);
    });
}

function updateLightbox() {
    if (currentLightboxPhotos.length === 0) return;
    const photo = currentLightboxPhotos[currentLightboxIndex];
    const lightbox = document.getElementById('lightbox');
    if (!lightbox || !photo) return;
    const img = lightbox.querySelector('.lightbox-image');
    if (img) {
        img.src = resolveImageUrl(photo.image);
        img.alt = photo.title;
    }
    lightbox.querySelector('.lightbox-title').textContent = photo.title;
    lightbox.querySelector('.lightbox-meta').textContent = `${photo.theme} · ${formatDate(photo.date)}`;
    preloadLightboxNeighbors();
}

function nextImage() {
    if (currentLightboxPhotos.length === 0) return;
    currentLightboxIndex = (currentLightboxIndex + 1) % currentLightboxPhotos.length;
    updateLightbox();
}

function previousImage() {
    if (currentLightboxPhotos.length === 0) return;
    currentLightboxIndex = (currentLightboxIndex - 1 + currentLightboxPhotos.length) % currentLightboxPhotos.length;
    updateLightbox();
}

document.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);
document.querySelector('.lightbox-prev')?.addEventListener('click', previousImage);
document.querySelector('.lightbox-next')?.addEventListener('click', nextImage);

document.getElementById('lightbox')?.addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
        closeLightbox();
    }
});

// 键盘导航
document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (lightbox?.classList.contains('active')) {
        if (e.key === 'ArrowLeft') previousImage();
        if (e.key === 'ArrowRight') nextImage();
        if (e.key === 'Escape') closeLightbox();
        return;
    }

    if (e.key === 'Escape' && navMenu?.classList.contains('active')) {
        setMobileMenuOpen(false);
    }
});

// ===== 工具函数 =====
function formatDate(dateString) {
    const trimmed = String(dateString || '').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) {
        return trimmed;
    }
    const date = new Date(trimmed);
    if (Number.isNaN(date.getTime())) return trimmed;
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

// ===== 页面加载初始化 =====
document.addEventListener('DOMContentLoaded', () => {
    // 年份下拉保留 HTML 中的完整列表（2019–2026），之后有新照片年份可直接用
    setupPhotographyFilters();
    applyFilters();

    // 按当前 URL Hash 初始化板块（支持直达链接与刷新保持）
    navigateToSection(getSectionIdFromHash(), { updateHash: false, scrollTop: false });

    const syncFromLocation = () => {
        navigateToSection(getSectionIdFromHash(), { updateHash: false, scrollTop: true });
    };
    window.addEventListener('hashchange', syncFromLocation);
    window.addEventListener('popstate', syncFromLocation);

    // 处理导航栏链接
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('data-section');
            const tabTarget = link.getAttribute('data-tab-target');
            navigateToSection(sectionId, { tabName: tabTarget });
        });
    });

    // 处理所有其他锚点链接（包括品牌标题与首页按钮）
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        if (anchor.classList.contains('nav-link')) return;

        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '') return;

            const sectionId = href.substring(1);
            const section = document.getElementById(sectionId);

            if (section && section.classList.contains('section')) {
                e.preventDefault();
                const tabTarget = this.getAttribute('data-tab-target');
                if (sectionId === 'academic' && tabTarget) {
                    activateAcademicTab(tabTarget);
                }
                navigateToSection(sectionId);
            }
        });
    });
});

// ===== HSBI 风格首页宽屏画廊切换 =====
const featuredHeroPhotos = [
    {
        title: 'DSC01043',
        caption: 'Zhaodong Lyu — PhD student in intelligent transportation & computer engineering · Singapore',
        alt: 'Architectural canopy and towers in Singapore',
        theme: 'Singapore',
        date: '2024-05-19',
        image: 'assets/images/photography/webp/DSC01043.webp'
    },
    {
        title: 'DSC01048',
        caption: 'Timber structure & light · Singapore, 2024',
        alt: 'Wooden architectural pergola and blue awning in Singapore',
        theme: 'Singapore',
        date: '2024-05-19',
        image: 'assets/images/photography/webp/DSC01048.webp'
    },
    {
        title: 'DSC01018',
        caption: 'After the rain · Singapore, 2024',
        alt: 'Umbrella silhouette with palms and skyline in Singapore',
        theme: 'Singapore',
        date: '2024-05-19',
        image: 'assets/images/photography/webp/DSC01018.webp'
    },
    {
        title: 'DSC01035',
        caption: 'Courtyard geometry · Singapore, 2024',
        alt: 'Circular garden courtyard with walking figure in Singapore',
        theme: 'Singapore',
        date: '2024-05-19',
        image: 'assets/images/photography/webp/DSC01035.webp'
    }
];

function initHeroShowcase() {
    const frame = document.getElementById('hero-frame');
    const img = document.getElementById('hero-photo');
    const caption = document.getElementById('hero-photo-caption');
    const count = document.getElementById('hero-count');
    const prevBtn = document.getElementById('hero-prev');
    const nextBtn = document.getElementById('hero-next');
    if (!frame || !img || featuredHeroPhotos.length === 0) return;

    let heroIndex = 0;

    function renderHeroPhoto(animate = true) {
        const photo = featuredHeroPhotos[heroIndex];
        const applyUpdate = () => {
            img.src = resolveImageUrl(photo.image);
            img.alt = photo.alt;
            if (caption) caption.textContent = photo.caption;
            if (count) count.textContent = `${heroIndex + 1} / ${featuredHeroPhotos.length}`;
            img.classList.remove('is-switching');
        };

        if (!animate) {
            applyUpdate();
            return;
        }
        img.classList.add('is-switching');
        window.setTimeout(applyUpdate, 110);
    }

    function stepHero(delta, event) {
        if (event) event.stopPropagation();
        heroIndex = (heroIndex + delta + featuredHeroPhotos.length) % featuredHeroPhotos.length;
        renderHeroPhoto(true);
    }

    prevBtn?.addEventListener('click', (e) => stepHero(-1, e));
    nextBtn?.addEventListener('click', (e) => stepHero(1, e));

    frame.addEventListener('click', () => {
        openLightbox(featuredHeroPhotos, heroIndex);
    });

    renderHeroPhoto(false);
}

initHeroShowcase();
