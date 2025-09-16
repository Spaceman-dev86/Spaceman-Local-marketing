// Test de chargement du fichier
console.log('=== MAIN.JS CHARGÉ ===');

// ========== STICKY HEADER ==========
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.querySelector('.navbar');
    
    if (!navbar) {
        console.error('Navbar non trouvée');
        return;
    }

    const stickyThreshold = 80;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        if (scrollY > stickyThreshold) {
            // Activer le mode sticky : background violet + logo visible
            navbar.classList.add('sticky');
        } else {
            // Désactiver le mode sticky : background transparent + logo caché
            navbar.classList.remove('sticky');
        }
    });
});

// ========== POPUP PORTFOLIO ==========
// Données des projets
const projectData = {
    mcdo: {
        title: "McDonald's",
        subtitle: "Campagne Marketing",
        wallImage: "images/portfolio/mcdo-wall.png",
        logoImage: "images/portfolio/mcdo.jpg",
        tasks: [
            {
                title: "Refonte identité visuelle",
                description: "Création d'une nouvelle charte graphique moderne et impactante pour renforcer l'image de marque et attirer une clientèle plus large."
            },
            {
                title: "Stratégie digitale",
                description: "Développement d'une stratégie de communication multi-canaux incluant réseaux sociaux, publicité en ligne et marketing d'influence."
            }
        ]
    },
    transitio: {
        title: "Transitio",
        subtitle: "Site Web",
        wallImage: "images/portfolio/transitio-wall.png",
        logoImage: "images/portfolio/transitio.png",
        tasks: [
            {
                title: "Développement web",
                description: "Site responsive avec technologies modernes HTML5, CSS3, JavaScript pour une performance optimale sur tous les appareils."
            },
            {
                title: "UX/UI Design",
                description: "Interface intuitive optimisée pour l'expérience utilisateur avec un design moderne et une navigation fluide."
            }
        ]
    },
    conciergerie: {
        title: "Conciergerie",
        subtitle: "Application Web",
        wallImage: "images/portfolio/conciergerie-wall.png",
        logoImage: "images/portfolio/conciergerie.png",
        tasks: [
            {
                title: "Application web",
                description: "Plateforme de gestion des services avec interface intuitive permettant aux clients de suivre leurs demandes en temps réel."
            },
            {
                title: "Système de réservation",
                description: "Tableau de bord administrateur complet et système de réservation en ligne avec notifications automatiques."
            }
        ]
    },
    brebis: {
        title: "Brebis",
        subtitle: "Identité Visuelle",
        wallImage: "images/portfolio/brebis-wall.png",
        logoImage: "images/portfolio/brebis.png",
        tasks: [
            {
                title: "Création logo",
                description: "Design d'un logo moderne et élégant reflétant les valeurs authentiques de la marque avec une approche minimaliste."
            },
            {
                title: "Charte graphique",
                description: "Univers visuel cohérent incluant palette de couleurs, typographies et supports de communication print et digital."
            }
        ]
    },
    robbie: {
        title: "Robbie Lens",
        subtitle: "Portfolio Photographe",
        wallImage: "images/portfolio/web-designer-wall.png",
        logoImage: "images/portfolio/robbie-lens.png",
        tasks: [
            {
                title: "Site portfolio",
                description: "Développement d'un site vitrine élégant mettant en valeur le travail artistique avec des transitions fluides et un design épuré."
            },
            {
                title: "Galerie interactive",
                description: "Interface responsive avec galerie photo optimisée pour les performances, le référencement et l'expérience mobile."
            }
        ]
    },
    "CV-Designer": {
        title: "Web Designer",
        subtitle: "CV Interactif",
        wallImage: "images/portfolio/web-designer-wall.png",
        logoImage: "images/portfolio/web-designer.png",
        tasks: [
            {
                title: "CV interactif",
                description: "Création d'un CV numérique moderne et interactif avec animations CSS et JavaScript pour une présentation dynamique des compétences."
            },
            {
                title: "Design responsive",
                description: "Interface adaptative pour tous les supports et appareils avec une attention particulière à l'accessibilité et à l'ergonomie."
            }
        ]
    }
};

// Fonction pour ouvrir le popup
function openPopup(projectId) {
    const popup = document.getElementById('projectPopup');
    const popupBody = document.getElementById('popup-body');
    const project = projectData[projectId];

    if (project) {
        popupBody.innerHTML = `
            <div class="popup-header" style="background-image: url('${project.wallImage}')">
                <h1>${project.title}</h1>
                <img src="${project.logoImage}" alt="${project.title}" class="popup-logo">
            </div>
            <div class="popup-body">
                <div class="popup-content-left">
                    <h2>${project.subtitle}</h2>
                    <p>Découvrez les réalisations de ce projet et les solutions que nous avons apportées.</p>
                </div>
                <div class="popup-content-right">
                    <ul>
                        ${project.tasks.map(task => `
                            <li>
                                <strong>${task.title}</strong>
                                ${task.description}
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        `;
        popup.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

// Fonction pour fermer le popup
function closePopup() {
    const popup = document.getElementById('projectPopup');
    popup.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Event listeners pour fermer le popup
document.addEventListener('DOMContentLoaded', function() {
    // Fermer le popup en cliquant sur l'overlay
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('popup-overlay')) {
            closePopup();
        }
    });

    // Fermer le popup avec la touche Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closePopup();
        }
    });
});