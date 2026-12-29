/* =====================================================
   BookHub Library - script.js (naqshad cusub)
   ===================================================== */

/* ===== NAVBAR: yaree marka la scroll sameeyo ===== */
const nav = document.getElementById("nav");

function onScrollNav() {
    nav.classList.toggle("scrolled", window.scrollY > 40);
}
window.addEventListener("scroll", onScrollNav);
onScrollNav();


/* ===== MENU (mobile) ===== */
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");

burger.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    burger.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
});

menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
        menu.classList.remove("open");
        burger.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
    });
});


/* ===== LINK-GA QAYBTA AAD JOOGTO ===== */
const sections = Array.from(document.querySelectorAll("#home, #about, #services, #contact, #books"));
const menuLinks = document.querySelectorAll(".menu a:not(.btn-gold)");

function updateActiveLink() {
    const pos = window.innerHeight * 0.35;
    let current = "home";

    sections.forEach((s) => {
        if (s.getBoundingClientRect().top <= pos) current = s.id;
    });

    menuLinks.forEach((l) => {
        l.classList.toggle("active", l.getAttribute("href") === "#" + current);
    });
}

window.addEventListener("scroll", updateActiveLink);
window.addEventListener("resize", updateActiveLink);
window.addEventListener("load", updateActiveLink);
updateActiveLink();


/* ===== SOO-MUUQASHO marka la scroll sameeyo ===== */
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in");
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

    revealEls.forEach((el) => io.observe(el));
} else {
    revealEls.forEach((el) => el.classList.add("in"));
}


/* ===== TIROOYINKA OO TIRINAYA ===== */
const counters = document.querySelectorAll("[data-count]");

function runCounter(el) {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const start = performance.now();
    const duration = 1800;

    function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.floor(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
}

const statsBox = document.querySelector(".stats");

if (statsBox && "IntersectionObserver" in window) {
    counters.forEach((el) => { el.textContent = "0" + (el.dataset.suffix || ""); });

    const cio = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            counters.forEach(runCounter);
            cio.disconnect();
        }
    }, { threshold: 0.5 });

    cio.observe(statsBox);
}


/* ===== FOOMKA CONTACT ===== */
const sendBtn = document.getElementById("cSend");
const formMsg = document.getElementById("formMsg");

if (sendBtn) {
    sendBtn.addEventListener("click", () => {
        const name = document.getElementById("cName").value.trim();
        const email = document.getElementById("cEmail").value.trim();
        const message = document.getElementById("cMessage").value.trim();
        const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

        if (!name || !email || !message) {
            formMsg.textContent = "Please fill in your name, email and message.";
            formMsg.className = "form-msg err";
            return;
        }

        if (!emailOk) {
            formMsg.textContent = "Please enter a valid email address.";
            formMsg.className = "form-msg err";
            return;
        }

        formMsg.textContent = "Thank you, " + name + "! Your message has been sent.";
        formMsg.className = "form-msg ok";

        ["cName", "cEmail", "cSubject", "cMessage"].forEach((id) => {
            document.getElementById(id).value = "";
        });
    });
}

// Books Page Animation
document.addEventListener("DOMContentLoaded", () => {
    const books = document.querySelectorAll(".book-card");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    books.forEach((book) => {
        observer.observe(book);
    });
});

// Page Transition Animation
document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("page-loaded");

    const links = document.querySelectorAll("nav a");

    links.forEach(link => {
        link.addEventListener("click", function(event) {
            const url = this.getAttribute("href");

            if (
                url &&
                url !== "#" &&
                !url.startsWith("#") &&
                !this.target
            ) {
                event.preventDefault();

                document.body.classList.remove("page-loaded");
                document.body.classList.add("page-exit");

                setTimeout(() => {
                    window.location.href = url;
                }, 400);
            }
        });
    });
});


/* ===== SHAANDHEYNTA BUUGAAGTA ===== */
const filterBtns = document.querySelectorAll(".book-filters button");
filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        const cat = btn.dataset.filter;
        filterBtns.forEach((b) => b.setAttribute("aria-pressed", b === btn));
        document.querySelectorAll(".book-card").forEach((card) => {
            card.hidden = cat !== "all" && card.dataset.cat !== cat;
        });
    });
});
