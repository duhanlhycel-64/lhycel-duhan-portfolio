// ==========================================
// 1. PRELOADER & PAGE LOAD
// ==========================================
const preloaderLog = document.getElementById("preloader-log");
const bootSteps = [
    "$ loading modules [UI, ML, IoT]...",
    "$ mounting credentials_explorer...",
    "$ ready -> MLRD."
];
let bootIdx = 0;
const bootTimer = setInterval(() => {
    if (!preloaderLog) return;
    bootIdx = (bootIdx + 1) % bootSteps.length;
    preloaderLog.textContent = bootSteps[bootIdx];
}, 260);

function hidePreloader() {
    clearInterval(bootTimer);
    const preloader = document.getElementById("preloader");
    if (!preloader || preloader.dataset.dismissed === "true") return;
    preloader.dataset.dismissed = "true";
    preloader.style.opacity = "0";
    setTimeout(() => {
        preloader.style.visibility = "hidden";
        preloader.style.display = "none";
    }, 500);
}

window.addEventListener("load", () => {
    setTimeout(hidePreloader, 450);
    if (typeof updateY2kLineNumbers === "function") {
        updateY2kLineNumbers();
    }
});

// Safety fallback para hindi ma-stuck sa mobile browser
setTimeout(hidePreloader, 3500);



// ==========================================
// 2. SCROLL PROGRESS BAR & NAVBAR SHADOW
// ==========================================
const progressBar = document.getElementById("progress-bar");
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    if (progressBar && height > 0) {
        const scrolled = (winScroll / height) * 100;
        progressBar.style.transform = `scaleX(${scrolled / 100})`;
    }
    if (navbar) {
        navbar.classList.toggle("nav-shadow", window.scrollY > 10);
    }
});

// ==========================================
// 3. SCROLL REVEAL ANIMATIONS
// ==========================================
const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
                observer.unobserve(entry.target);
            }
        });
    },
    { threshold: 0.1, rootMargin: "0px 0px -30px 0px" }
);
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

// ==========================================
// 4. HERO TYPEWRITER EFFECT
// ==========================================
const words = ["Frontend Development.", "Backend Development.", "Data Mining.", "Embedded Systems."];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typewriterEl = document.getElementById("typewriter-text");

function typeEffect() {
    if (!typewriterEl) return;
    const currentWord = words[wordIndex];

    if (isDeleting) {
        charIndex--;
    } else {
        charIndex++;
    }

    typewriterEl.textContent = currentWord.substring(0, charIndex);

    let typeSpeed = isDeleting ? 40 : 80;
    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 400;
    }
    setTimeout(typeEffect, typeSpeed);
}
setTimeout(typeEffect, 1200);



// ==========================================
// 6. CERTIFICATE MODAL POPUP (DESKTOP ONLY)
// ==========================================
const certificateModal = document.getElementById("certificate-modal");
const certificateModalIframe = document.getElementById("certificate-modal-iframe");
const certificateModalTitle = document.getElementById("certificate-modal-title");
const certificateClose = document.getElementById("certificate-close");

function openCertificate(pdfPath, title) {
    if (!certificateModal) return;
    certificateModalTitle.textContent = title;
    certificateModalIframe.src = pdfPath;

    certificateModal.classList.remove("hidden");
    setTimeout(() => {
        certificateModal.classList.remove("opacity-0");
    }, 10);
    document.body.style.overflow = "hidden";
}

function closeCertificate() {
    if (!certificateModal) return;
    certificateModal.classList.add("opacity-0");
    setTimeout(() => {
        certificateModal.classList.add("hidden");
        certificateModalIframe.src = "";
    }, 300);
    document.body.style.overflow = "";
}

if (certificateClose) {
    certificateClose.addEventListener("click", closeCertificate);
}

if (certificateModal) {
    certificateModal.addEventListener("click", (e) => {
        if (e.target === certificateModal || e.target.parentElement === certificateModal) {
            closeCertificate();
        }
    });
}

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && certificateModal && !certificateModal.classList.contains("hidden")) {
        closeCertificate();
    }
});

// ==========================================
// 7. MOUSE PARALLAX
// ==========================================
document.addEventListener("mousemove", (e) => {
    if (window.innerWidth > 768) {
        const elements = document.querySelectorAll(".parallax-element");
        const mouseX = e.clientX / window.innerWidth - 0.5;
        const mouseY = e.clientY / window.innerHeight - 0.5;
        elements.forEach(el => {
            el.style.transform = `translate(${mouseX * 20}px, ${mouseY * 20}px)`;
        });
    }
});

// ==========================================
// 8. Y2K 16x2 LCD DISPLAY CONTROLS
// ==========================================
const btnPause = document.getElementById('btn-pause');
const btnLight = document.getElementById('btn-light');
const lcdTrack = document.getElementById('lcd-track');
const lcdScreen = document.getElementById('lcd-screen');
const pwrLed = document.getElementById('pwr-led');

if (btnPause && lcdTrack) {
    btnPause.addEventListener('click', () => {
        const isPaused = lcdTrack.classList.toggle('paused');
        btnPause.textContent = isPaused ? 'PLAY' : 'PAUSE';
    });
}

if (btnLight && lcdScreen && pwrLed) {
    btnLight.addEventListener('click', () => {
        const isPink = lcdScreen.classList.toggle('pink-backlight');
        pwrLed.style.background = isPink ? '#f472b6' : '#38bdf8';
        pwrLed.style.boxShadow = isPink ? '0 0 6px #f472b6' : '0 0 6px #38bdf8';
    });
}

// =========================================================
// Y2K 2-TAB BIO: SAFE LINE NUMBERS + TAB SWITCH + COPY
// =========================================================
let lastWindowWidth = window.innerWidth;

function updateY2kLineNumbers() {
    const pairs = [
        { contentId: "content-code", gutterId: "gutter-code", lineHeight: 20, minLines: 14 },
        { contentId: "content-output", gutterId: "gutter-output", lineHeight: 21, minLines: 12 }
    ];

    pairs.forEach(({ contentId, gutterId, lineHeight, minLines }) => {
        const content = document.getElementById(contentId);
        const gutter = document.getElementById(gutterId);
        if (!content || !gutter || content.offsetParent === null) return;

        const paragraphs = content.querySelectorAll("p");
        let measuredHeight = 0;

        if (paragraphs.length > 0) {
            const firstRect = paragraphs[0].getBoundingClientRect();
            const lastRect = paragraphs[paragraphs.length - 1].getBoundingClientRect();
            measuredHeight = lastRect.bottom - firstRect.top;
        }

        const calculated = Math.round(measuredHeight / lineHeight);
        const totalLines = Math.min(35, Math.max(minLines, calculated));

        gutter.innerHTML = Array.from({ length: totalLines }, (_, i) => {
            const num = String(i + 1).padStart(2, "0");
            return `<span>${num}</span>`;
        }).join("");
    });
}

function fallbackCopyText(text) {
    const tempInput = document.createElement("textarea");
    tempInput.value = text;
    tempInput.style.position = "fixed";
    tempInput.style.opacity = "0";
    document.body.appendChild(tempInput);
    tempInput.focus();
    tempInput.select();
    try {
        document.execCommand("copy");
    } catch (err) {
        console.error("Copy failed:", err);
    }
    document.body.removeChild(tempInput);
}

document.addEventListener("click", (e) => {
    // 1. Tab Switcher (about_lhycel.js <-> output_preview)
    const tabBtn = e.target.closest(".y2k-tab-btn");
    if (tabBtn) {
        const target = tabBtn.getAttribute("data-bio-tab");
        const allTabs = document.querySelectorAll(".y2k-tab-btn");
        const codePanel = document.getElementById("bio-panel-code");
        const outputPanel = document.getElementById("bio-panel-output");
        const statusText = document.getElementById("bio-status-text");

        allTabs.forEach((b) => {
            b.classList.remove("active");
            b.setAttribute("aria-selected", "false");
        });
        tabBtn.classList.add("active");
        tabBtn.setAttribute("aria-selected", "true");

        if (target === "code") {
            codePanel?.classList.remove("hidden");
            outputPanel?.classList.add("hidden");
            if (statusText) statusText.textContent = 'UTF-8 • Click "output_preview" to run →';
        } else {
            codePanel?.classList.add("hidden");
            outputPanel?.classList.remove("hidden");
            if (statusText) statusText.textContent = "♥ Output rendered successfully!";
        }

        updateY2kLineNumbers();
        return;
    }

    // 2. Copy Button (Copies whichever tab is currently visible!)
    const copyBtn = e.target.closest("#bio-copy-btn");
    if (copyBtn) {
        const copyLabel = document.getElementById("bio-copy-label");
        const codePanel = document.getElementById("bio-panel-code");
        const isCodeVisible = codePanel && !codePanel.classList.contains("hidden");

        const textToCopy = isCodeVisible
            ? document.getElementById("content-code")?.innerText.trim()
            : document.getElementById("content-output")?.innerText.trim();

        if (textToCopy) {
            if (navigator.clipboard && window.isSecureContext) {
                navigator.clipboard.writeText(textToCopy).catch(() => fallbackCopyText(textToCopy));
            } else {
                fallbackCopyText(textToCopy);
            }
        }

        if (copyLabel) {
            copyLabel.textContent = "Copied!";
            setTimeout(() => {
                copyLabel.textContent = "Copy";
            }, 1800);
        }
    }
});

// Run immediately and on load/horizontal resize
updateY2kLineNumbers();
window.addEventListener("load", updateY2kLineNumbers);
window.addEventListener("resize", () => {
    if (window.innerWidth !== lastWindowWidth) {
        lastWindowWidth = window.innerWidth;
        updateY2kLineNumbers();
    }
});
// =========================================================
// VS CODE FOLDER TREE EXPLORER (COLLAPSED ON LOAD + MOBILE DIRECT OPEN)
// =========================================================
const certFolders = [
    {
        id: "folder-datacamp",
        name: "datacamp",
        issuer: "DataCamp",
        open: false,
        files: [
            "Supervised Learning with scikit-learn",
            "Unsupervised Learning in Python",
            "Cleaning Data with Generative AI",
            "Understanding Prompt Engineering",
            "Introduction to ChatGPT",
            "Introduction to Git",
            "Intermediate Git",
            "Introduction to Excel"
        ]
    },
    {
        id: "folder-tesda",
        name: "tesda",
        issuer: "TESDA",
        open: false,
        files: [
            "Introduction to Computer Systems Servicing",
            "Installing and Configuring Computer Systems",
            "Setting Up Computer Networks",
            "Setting Up Computer Servers",
            "Maintaining Computer Systems and Networks",
            "Fundamentals of Artificial Intelligence"
        ]
    },
    {
        id: "folder-netacad",
        name: "net-acad",
        issuer: "Cisco Networking Academy",
        open: false,
        files: [
            "Prompt Engineering"
        ]
    },
    {
        id: "folder-efset",
        name: "ef-set",
        issuer: "EF SET",
        open: false,
        files: [
            "EF SET Certificate"
        ]
    }
];


const folderClosedSvg = `<svg class="icon folder-closed-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 2H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"></path></svg>`;
const folderOpenSvg = `<svg class="icon folder-open-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20h16a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.93a2 2 0 0 1-1.66-.9l-.82-1.2A2 2 0 0 0 7.93 2H4a2 2 0 0 0-2 2v13c0 1.1.9 2 2 2Z"></path><path d="M2 10h20"></path></svg>`;
const fileSvg = `<svg class="icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>`;

function renderCertTree() {
    const root = document.getElementById("cert-tree-root");
    if (!root) return;

    const subFoldersHtml = certFolders.map((folder) => {
        const filesHtml = folder.files.map((title) => {
            const pdfHref = encodeURI(`../certificates/${title}.pdf`);
            return `
                <li class="tree-item">
                    <a href="${pdfHref}"
                       target="_blank"
                       rel="noopener noreferrer"
                       class="file-item"
                       data-cert-title="${title}"
                       data-cert-issuer="${folder.issuer}"
                       title="${title}.pdf">
                        ${fileSvg}
                        <span class="truncate">${title}.pdf</span>
                        <span class="md:hidden ml-auto text-[10px] font-extrabold text-[#db2777] shrink-0">↗</span>
                    </a>
                </li>
            `;
        }).join("");

        return `
            <li class="tree-item">
                <input type="checkbox" id="${folder.id}" class="tree-toggle" ${folder.open ? "checked" : ""} />
                <label for="${folder.id}" class="tree-label">
                    ${folderClosedSvg}
                    ${folderOpenSvg}
                    <span>${folder.name}</span>
                    <span class="ml-auto text-[10px] text-[#64748b] font-normal">(${folder.files.length})</span>
                </label>
                <div class="tree-children-wrapper">
                    <ul class="tree-children">${filesHtml}</ul>
                </div>
            </li>
        `;
    }).join("");

    // Root "certificates" folder starts collapsed (no "checked" attribute)
    root.innerHTML = `
        <ul>
            <li class="tree-item">
                <input type="checkbox" id="folder-certificates-root" class="tree-toggle" />
                <label for="folder-certificates-root" class="tree-label">
                    ${folderClosedSvg}
                    ${folderOpenSvg}
                    <span>certificates</span>
                    <span class="ml-auto text-[10px] text-[#db2777]">expand</span>
                </label>
                <div class="tree-children-wrapper">
                    <ul class="tree-children">${subFoldersHtml}</ul>
                </div>
            </li>
        </ul>
    `;
}

document.addEventListener("click", (e) => {
    const fileEl = e.target.closest("#cert-tree-root .file-item");
    if (!fileEl) return;

    const title = fileEl.getAttribute("data-cert-title");
    const issuer = fileEl.getAttribute("data-cert-issuer");
    if (!title) return;

    // Highlight active file
    document.querySelectorAll("#cert-tree-root .file-item").forEach((el) => el.classList.remove("is-selected"));
    fileEl.classList.add("is-selected");

    const statusIssuer = document.getElementById("cert-status-issuer");
    if (statusIssuer) {
        statusIssuer.textContent = `Issuer: ${issuer} • ${title}.pdf`;
    }

    // MOBILE (< 768px)
    if (window.innerWidth < 768) {
        return;
    }

    // IPAD & DESKTOP 
    e.preventDefault();

    const encodedPdf = encodeURI(`../certificates/${title}.pdf`);
    const placeholder = document.getElementById("pdf-viewer-placeholder");
    const frameWrap = document.getElementById("pdf-viewer-frame-wrap");
    const frame = document.getElementById("cert-pdf-frame");
    const tabTitle = document.getElementById("pdf-viewer-filename");
    const extLink = document.getElementById("pdf-viewer-external");
    const dlLink = document.getElementById("pdf-viewer-download");

    if (placeholder) placeholder.classList.add("hidden");
    if (frameWrap) frameWrap.classList.remove("hidden");
    if (frame) frame.src = `${encodedPdf}#view=FitH`;
    if (tabTitle) tabTitle.textContent = `${title}.pdf`;

    if (extLink) {
        extLink.href = encodedPdf;
        extLink.classList.remove("hidden");
    }
    if (dlLink) {
        dlLink.href = encodedPdf;
        dlLink.setAttribute("download", `${title}.pdf`);
        dlLink.classList.remove("hidden");
    }
});

renderCertTree();

