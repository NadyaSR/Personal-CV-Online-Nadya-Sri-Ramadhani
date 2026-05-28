document.addEventListener("DOMContentLoaded", function () {

const menuIcon = document.querySelector("#menu-icon");
const navbar = document.querySelector(".navbar");

menuIcon.addEventListener("click", () => {

    menuIcon.classList.toggle("bx-x");

    navbar.classList.toggle("active");

});

document.querySelectorAll(".navbar a")
.forEach(link=>{

    link.addEventListener("click",()=>{

        navbar.classList.remove("active");

        menuIcon.classList.remove("bx-x");

    });

});

/* ================= THEME SETTING PANEL ================= */
const settingBtn = document.getElementById("settingBtn");
const themePanel = document.getElementById("themePanel");

if (settingBtn && themePanel) {
    settingBtn.addEventListener("click", function () {
        themePanel.classList.toggle("active");
    });
}

/* ================= THEME COLOR SWITCHER ================= */
const colorButtons = document.querySelectorAll(".color-btn");

const themes = {
    purple: {
        bg: "#fff",
        sndBg: "#fdd5fc",
        text: "#000",
        main: "#AF69EF"
    },
    blue: {
        bg: "#fff",
        sndBg: "#D6E9FF",
        text: "#000",
        main: "#4A90E2"
    },
    green: {
        bg: "#fff",
        sndBg: "#DDF7E8",
        text: "#000",
        main: "#2ECC71"
    },
    orange: {
        bg: "#fff",
        sndBg: "#FFE5CC",
        text: "#000",
        main: "#FF9F43"
    }
};

function applyTheme(selectedColor) {
    const theme = themes[selectedColor];

    if (!theme) return;

    document.documentElement.style.setProperty("--bg-color", theme.bg);
    document.documentElement.style.setProperty("--snd-bg-color", theme.sndBg);
    document.documentElement.style.setProperty("--text-color", theme.text);
    document.documentElement.style.setProperty("--main-color", theme.main);

    colorButtons.forEach(function (btn) {
        btn.classList.remove("active");

        if (btn.getAttribute("data-color") === selectedColor) {
            btn.classList.add("active");
        }
    });

    localStorage.setItem("selectedTheme", selectedColor);
}

colorButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const selectedColor = this.getAttribute("data-color");
        applyTheme(selectedColor);
    });
});

const savedTheme = localStorage.getItem("selectedTheme");

if (savedTheme) {
    applyTheme(savedTheme);
}

/* ================= TYPING ROLE EFFECT ================= */
const typingRole = document.querySelector(".typing-role");

const roles = [
    "Information Systems Student",
    "Web Developer",
    "Data Analyst",
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeRoleEffect() {
    if (!typingRole) return;

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        typingRole.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingRole.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
    }

    let typingSpeed = isDeleting ? 60 : 100;

    if (!isDeleting && charIndex === currentRole.length) {
        typingSpeed = 1500;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex++;

        if (roleIndex === roles.length) {
            roleIndex = 0;
        }

        typingSpeed = 500;
    }

    setTimeout(typeRoleEffect, typingSpeed);
}

typeRoleEffect();

    /* ================= SKILLS ================= */
    /* ================= SKILLS ================= */
window.toggleSkill = function (card) {
    const allSkillCards = document.querySelectorAll(".Skills-box");

    allSkillCards.forEach(function (item) {
        item.classList.remove("show-all");

        if (item !== card) {
            item.classList.remove("active");
        }
    });

    card.classList.toggle("active");
};


/* ================= SHOW ALL SKILLS ON FIRST VIEW ================= */
const skillsSection = document.querySelector(".Skills");
const skillCards = document.querySelectorAll(".Skills-box");

let skillsAlreadyShown = false;

if (skillsSection && skillCards.length > 0) {
    const skillObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting && !skillsAlreadyShown) {
                skillsAlreadyShown = true;

                skillCards.forEach(function (card) {
                    card.classList.add("show-all");
                });

                setTimeout(function () {
                    skillCards.forEach(function (card) {
                        card.classList.remove("show-all");
                    });
                }, 2500);
            }
        });
    }, {
        threshold: 0.35
    });

    skillObserver.observe(skillsSection);
}

    /* ================= ACHIEVEMENTS ================= */
    window.openCertificate = function (imageSrc) {
        const modal = document.getElementById("certificateModal");
        const certificateImage = document.getElementById("certificateImage");

        if (modal && certificateImage) {
            certificateImage.src = imageSrc;
            modal.classList.add("active");
        }
    };

    window.closeCertificate = function () {
        const modal = document.getElementById("certificateModal");
        const certificateImage = document.getElementById("certificateImage");

        if (modal && certificateImage) {
            modal.classList.remove("active");
            certificateImage.src = "";
        }
    };

    const certificateModal = document.getElementById("certificateModal");

    if (certificateModal) {
        certificateModal.addEventListener("click", function (e) {
            if (e.target === this) {
                closeCertificate();
            }
        });
    }

/* ================= PROJECT MODAL ================= */
const projectData = {
    arithmora: {
        title: "Arithmora MathGame Project",
        tag: "Web Game",
        image: "Asset\\Arithmora Math Game.png",
        desc: "Arithmora MathGame is an interactive web-based educational game designed to help children improve their mental calculation speed and basic arithmetic skills through fun gameplay.",
        points: [
            "Built using Greenfoot",
            "Designed with an interactive and child-friendly interface.",
            "Focused on basic arithmetic learning.",
            "Created to support faster and more enjoyable mathematics practice."
        ]
    },
    srs: {
        title: "Repository System SRS Document",
        tag: "Documentation",
        image: "Asset\\DOKUMEN SRS (2).png",
        desc: "A Software Requirements Specification document that explains the functional and non-functional requirements of an institutional repository system.",
        points: [
            "Contains system objectives and user needs.",
            "Includes functional and non-functional requirements.",
            "Designed for software engineering coursework.",
            "Helps define system scope before development."
        ]
    },
    zara: {
        title: "Zara Dashboard",
        tag: "Data Visualization",
        image: "Asset\\Dashboard-Zara.png",
        desc: "An interactive data visualization project analyzing Zara's global retail sales performance, sales trends, and regional profit margins.",
        points: [
            "Explores sales trends and product performance.",
            "Highlights top products and profit margin insights.",
            "Uses visual charts to support business analysis.",
            "Designed for data-driven decision making."
        ]
    },
    spss: {
        title: "SPSS Statistics Practical Module",
        tag: "Statistics Module",
        image: "Asset\\Modul SPSS.png",
        desc: "A practical guidebook for statistical data processing using SPSS software, created to help undergraduate students understand statistical testing procedures.",
        points: [
            "Covers step-by-step statistical analysis using SPSS.",
            "Includes hypothesis testing and regression guidance.",
            "Designed as a learning module for students.",
            "Supports easier understanding of statistical data processing."
        ]
    }
};

window.openProjectModal = function (projectKey) {
    const modal = document.getElementById("projectModal");
    const image = document.getElementById("projectModalImage");
    const tag = document.getElementById("projectModalTag");
    const title = document.getElementById("projectModalTitle");
    const desc = document.getElementById("projectModalDesc");
    const list = document.getElementById("projectModalList");

    const project = projectData[projectKey];

    if (!project || !modal) return;

    image.src = project.image;
    tag.textContent = project.tag;
    title.textContent = project.title;
    desc.textContent = project.desc;

    list.innerHTML = "";

    project.points.forEach(function (point) {
        const li = document.createElement("li");
        li.textContent = point;
        list.appendChild(li);
    });

    modal.classList.add("active");
};

window.closeProjectModal = function () {
    const modal = document.getElementById("projectModal");

    if (modal) {
        modal.classList.remove("active");
    }
};

const projectModal = document.getElementById("projectModal");

if (projectModal) {
    projectModal.addEventListener("click", function (e) {
        if (e.target === projectModal) {
            closeProjectModal();
        }
    });
}

    /* ================= VALIDATE CONTACT FORM ================= */
    const contactForm = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");

    if (contactForm) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name");
            const email = document.getElementById("email");
            const message = document.getElementById("message");

            let isValid = true;

            clearValidation();

            if (name.value.trim() === "") {
                showError(name, "Full name must be filled in.");
                isValid = false;
            } else {
                showSuccess(name);
            }

            if (email.value.trim() === "") {
                showError(email, "Email must be filled in.");
                isValid = false;
            } else if (!isValidEmail(email.value.trim())) {
                showError(email, "Please enter a valid email address.");
                isValid = false;
            } else {
                showSuccess(email);
            }

            if (message.value.trim() === "") {
                showError(message, "Message must be filled in.");
                isValid = false;
            } else {
                showSuccess(message);
            }

            if (isValid) {
                formStatus.textContent = "Success! Your message has been sent.";
                formStatus.className = "form-status success";

                contactForm.reset();

                setTimeout(function () {
                    clearValidation();
                    formStatus.textContent = "";
                    formStatus.className = "form-status";
                }, 3000);
            } else {
                formStatus.textContent = "Please complete the form before sending.";
                formStatus.className = "form-status error";
            }
        });
    }


    /* ================= FORM FUNCTIONS ================= */
    function showError(input, message) {
        const formGroup = input.parentElement;
        const errorMessage = formGroup.querySelector(".error-message");

        formGroup.classList.add("error");
        formGroup.classList.remove("success");

        if (errorMessage) {
            errorMessage.textContent = message;
        }
    }

    function showSuccess(input) {
        const formGroup = input.parentElement;
        const errorMessage = formGroup.querySelector(".error-message");

        formGroup.classList.add("success");
        formGroup.classList.remove("error");

        if (errorMessage) {
            errorMessage.textContent = "";
        }
    }

    function clearValidation() {
        const formGroups = document.querySelectorAll(".form-group");

        formGroups.forEach(function (group) {
            group.classList.remove("error");
            group.classList.remove("success");

            const errorMessage = group.querySelector(".error-message");
            if (errorMessage) {
                errorMessage.textContent = "";
            }
        });
    }

    function isValidEmail(email) {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(email);
    }

});

/* ================= CUSTOM CURSOR FIX ================= */
const cursorDot = document.querySelector(".cursor-dot");
const cursorOutline = document.querySelector(".cursor-outline");

console.log(cursorDot, cursorOutline);

document.addEventListener("mousemove", function (e) {
    if (cursorDot && cursorOutline) {
        cursorDot.style.left = e.clientX + "px";
        cursorDot.style.top = e.clientY + "px";

        cursorOutline.style.left = e.clientX + "px";
        cursorOutline.style.top = e.clientY + "px";
    }
});

/* ================= SCROLL REVEAL ANIMATION ================= */
const revealElements = document.querySelectorAll(
    ".reveal, .reveal-left, .reveal-right, .reveal-zoom"
);

const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});