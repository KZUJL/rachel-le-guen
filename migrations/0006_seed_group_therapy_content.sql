
-- Initialise le contenu éditorial de la page Thérapie de groupe
-- en brouillon, sans écraser les versions existantes.

-- Corrige l'ancien slug si nécessaire.
-- La condition évite tout conflit si le nouveau slug existe déjà.
UPDATE pages
SET slug = 'therapie-groupe'
WHERE slug = 'therapie-de-groupe'
AND NOT EXISTS (
    SELECT 1
    FROM pages
    WHERE slug = 'therapie-groupe'
);

-- Crée la première version uniquement si aucune version
-- n'existe déjà pour cette page.
INSERT INTO page_versions (
    page_id,
    version_number,
    content_json
)
SELECT
    id,
    1,
    '{
      "hero": {
        "eyebrow": "La force du collectif",
        "title": "Et si vous n’aviez plus à traverser cette épreuve",
        "titleHighlight": "tout(e) seul(e) ?",
        "description": "Rejoindre un groupe thérapeutique, ce n’est pas simplement « raconter ses problèmes devant des inconnus ». C’est faire une expérience relationnelle dans un espace sécurisé, bienveillant et encadré par un professionnel, où le collectif devient le moteur d’un changement interne.",
        "buttonLabel": "Prendre rendez-vous pour un entretien préalable"
      },
      "introduction": {
        "eyebrow": "Introduction",
        "title": "Le groupe crée des conditions relationnelles que le cadre individuel ne peut pas proposer de la même façon.",
        "paragraphs": [
          "Lorsqu’on traverse une période difficile, on peut facilement se replier sur soi. L’impression d’être « à part », incompris, voire de porter un fardeau honteux nous fige. Et quand enfin on trouve l’énergie et le courage de demander de l’aide, on s’oriente plus facilement vers de la thérapie individuelle. C’est un premier mouvement bien naturel.",
          "L’idée de parler de soi devant quelqu’un demande déjà bien du courage ; on imagine facilement à quel point l’idée de le faire devant d’autres personnes peut créer un mouvement de recul et d’appréhension.",
          "Si vous êtes curieux de savoir comment la thérapie de groupe transforme le regard des autres en un puissant levier de réparation, vous pouvez lire plus en avant les bénéfices reconnus et mes propositions d’ateliers et stages."
        ],
        "quote": "L’espace thérapeutique en groupe est un espace-temps dans lequel on expérimente « en vrai », ici et maintenant, ce qui nous anime intérieurement et comment cela s’exprime extérieurement."
      },
      "benefits": {
        "eyebrow": "Les bénéfices du groupe",
        "title": "Plusieurs bonnes raisons de tenter l’expérience du groupe",
        "description": "Et vivre les bénéfices communément reconnus et attribués à ce format thérapeutique.",
        "items": [
          {
            "number": "01",
            "title": "Se sentir moins seul",
            "text": "Quand on souffre, on a souvent l’impression d’être le seul à ressentir ce que l’on ressent. Entendre quelqu’un décrire avec ses propres mots une émotion, une pensée ou une difficulté que l’on connaît bien est souvent un soulagement. On découvre que l’on n’est pas « bizarre » ni « en échec », et que ce que l’on vit a un sens."
          },
          {
            "number": "02",
            "title": "Plusieurs miroirs pour une meilleure différenciation et mieux se comprendre",
            "text": "Les interactions sont des espaces de reflet. Écouter les autres peut permettre de mieux voir les mécanismes émotionnels et relationnels qui nous impactent et nous font réagir. On réalise ce qui nous appartient et ce qui nous est familier. On reconstruit une image de soi plus fine et on conscientise les processus relationnels qui nous gouvernent. Toutes ces prises de conscience viennent nourrir la perception consciente de soi."
          },
          {
            "number": "03",
            "title": "Un laboratoire relationnel en direct",
            "text": "Beaucoup de nos difficultés émotionnelles se jouent dans les relations : la peur du jugement, la difficulté à dire non, à exprimer un besoin, à se faire confiance ou à faire confiance. L’espace thérapeutique en groupe est un espace-temps dans lequel on expérimente « en vrai », ici et maintenant, ce qui nous anime intérieurement et comment cela s’exprime extérieurement. En s’appuyant sur le thérapeute, garant de la sécurité de chacun, on peut explorer de nouvelles façons d’être en lien, à son rythme, dans un cadre protégé."
          },
          {
            "number": "04",
            "title": "On apprend les uns avec les autres",
            "text": "Chacun de nous développe des manières de faire face aux menaces et dangers matériels et relationnels. Écouter les stratégies développées, les espaces de ressources trouvées par d’autres permet d’ouvrir de nouvelles perspectives que l’on n’aurait pas envisagées seul. Le partage d’expériences est un atout essentiel du travail en groupe."
          },
          {
            "number": "05",
            "title": "Faire l’expérience autant du donner que du recevoir",
            "text": "L’équilibre relationnel d’un système se mesure à la capacité de chacun de ses membres à donner autant qu’à recevoir. Dans un groupe, certains auront de l’aisance à vouloir soutenir et des difficultés à demander de l’aide, d’autres attendront d’être secourus et ne se sentiront pas aptes à contribuer. Pourtant, chacun de nous a besoin de vivre cette dynamique vertueuse du donner-recevoir pour se sentir vu et utile à la fois. Cela contribue à la restauration de l’estime et de la confiance en soi."
          },
          {
            "number": "06",
            "title": "La réparation a besoin de régularité dans une durée minimale",
            "text": "Pour créer la sécurité nécessaire et suffisante à la réparation de nos mécanismes relationnels, nous avons besoin de faire l’expérience d’un cadre stable sur un temps déterminé. C’est pourquoi le groupe, une fois constitué, se réunit à intervalles réguliers, souvent sur un cycle défini. Cette régularité crée un repère, une continuité et un engagement vis-à-vis de soi-même. Entre les séances, on sait que cet espace existe."
          },
          {
            "number": "07",
            "title": "Le groupe ne se substitue pas à l’espace d’introspection individuel, il le complémente",
            "text": "Le groupe n’est pas « moins » ni « plus » qu’un suivi individuel. C’est un espace d’expérience qui permet de conscientiser et réaliser différemment ce qui nous impacte et de l’adresser ici et maintenant en situation concrète. Chacun suit son rythme et ses étapes. Il est possible de vivre les deux types de suivi en parallèle ou de mettre un point de focus sur l’un ou sur l’autre selon ce qui a besoin d’être contacté et réparé."
          }
        ]
      },
      "safeguards": {
        "eyebrow": "Le cadre thérapeutique",
        "title": "Un espace thérapeutique quel qu’il soit a besoin d’un cadre clair et sécurisant.",
        "description": "La parole en groupe n’est possible que si le cadre est solide et permet de vivre des conditions de sécurité essentielles.",
        "items": [
          {
            "title": "La confidentialité",
            "text": "Ce qui est dit dans le groupe reste dans le groupe. Chaque participant s’y engage."
          },
          {
            "title": "Le respect et le non-jugement",
            "text": "Chacun s’exprime à son rythme. Il n’y a pas d’obligation de parler."
          },
          {
            "title": "Un petit effectif cocon",
            "text": "4 participants en distanciel, 6 à 9 en présentiel pour que chacun ait sa place."
          },
          {
            "title": "Un accompagnement professionnel",
            "text": "Je garantis être supervisée, poursuivre mon propre chemin thérapeutique et continuer à me former pour assurer des capacités de contenance, veiller à la sécurité émotionnelle de chacun et à la qualité des échanges."
          },
          {
            "title": "Un engagement dans la durée",
            "text": "Une présence régulière est demandée, car le groupe se construit avec la continuité."
          }
        ]
      },
      "functioning": {
        "eyebrow": "Le déroulement",
        "title": "Comment se déroule un groupe ?",
        "description": "Un entretien préalable permet de faire connaissance, de comprendre votre demande et de vérifier que le groupe vous convient.",
        "steps": [
          {
            "number": "01",
            "title": "Un entretien préalable pour faire connaissance",
            "duration": "10 minutes",
            "text": "Comprendre votre demande et vérifier que le groupe vous convient."
          },
          {
            "number": "02",
            "title": "Des séances en distanciel",
            "duration": "2 h 30 par séance",
            "text": "Des séances de 2 h 30 en distanciel toutes les 6 semaines en moyenne."
          },
          {
            "number": "03",
            "title": "Un temps immersif en présentiel",
            "duration": "3 à 5 jours",
            "text": "Un temps immersif de 3 à 5 jours en présentiel tous les 3 mois en moyenne, sur une période de 12 mois."
          },
          {
            "number": "04",
            "title": "Un temps d’accueil, d’échanges et de clôture",
            "duration": "À chaque module",
            "text": "Un cadre est posé à chaque module."
          },
          {
            "number": "05",
            "title": "Un bilan en fin de cycle",
            "duration": "En fin de cycle",
            "text": "Avec la possibilité de poursuivre ou non."
          }
        ],
        "remote": {
          "label": "À distance",
          "title": "Des séances de 2 h 30",
          "description": "Toutes les 6 semaines en moyenne."
        },
        "inPerson": {
          "label": "En présentiel",
          "title": "Des temps immersifs de 3 à 5 jours",
          "description": "Tous les 3 mois en moyenne, sur une période de 12 mois."
        }
      },
      "audience": {
        "eyebrow": "À qui s’adresse le groupe ?",
        "title": "À qui s’adresse la thérapie de groupe ?",
        "description": "Elle peut convenir à des personnes qui vivent, par exemple :",
        "items": [
          "Des difficultés relationnelles, un sentiment d’isolement",
          "De l’anxiété ou une baisse de moral",
          "Une période de transition : séparation, deuil, changement professionnel",
          "Un besoin de mieux s’affirmer ou de prendre confiance en soi"
        ],
        "limitations": {
          "title": "Elle ne convient pas toujours à tout moment de la vie.",
          "description": "Si vous traversez une crise importante ou une période où l’exposition à d’autres vous semble trop difficile, nous pourrons d’abord travailler en individuel. L’entretien préalable sert aussi à en juger ensemble.",
          "buttonLabel": "En parler avec Rachel"
        }
      },
      "faq": {
        "eyebrow": "Questions fréquentes",
        "title": "Vous vous posez peut-être ces questions.",
        "items": [
          {
            "question": "Vais-je devoir parler devant tout le monde ?",
            "answer": "Non, pas dès la première séance, et jamais sous contrainte. Vous prenez la parole quand vous vous sentez prêt. Écouter fait déjà partie du travail."
          },
          {
            "question": "Et si je suis très timide ?",
            "answer": "C’est une situation courante, et le groupe est justement un lieu où l’on peut apprivoiser cette difficulté progressivement."
          },
          {
            "question": "Ce que je dis restera-t-il confidentiel ?",
            "answer": "Oui. La confidentialité est un engagement de chaque participant et une règle fondamentale du groupe. Elle est rappelée dès le début."
          },
          {
            "question": "Faut-il déjà avoir fait une thérapie ?",
            "answer": "Non. Le groupe est ouvert aux personnes qui découvrent la démarche comme à celles qui ont déjà une expérience."
          },
          {
            "question": "Quel est le tarif ?",
            "answer": "Les tarifs sont indiqués dans les paragraphes dédiés selon que vous choisissez une expérience en distanciel ou en présentiel."
          },
          {
            "question": "Puis-je arrêter en cours de route ?",
            "answer": "C’est un choix qui sera discuté et évalué ensemble selon le contexte particulier que vous traversez."
          }
        ]
      },
      "contact": {
        "eyebrow": "Faire le premier pas",
        "title": "Envie d’en savoir plus ?",
        "description": "Le meilleur moyen de savoir si un groupe vous convient est d’en parler. Je vous propose un premier échange pour faire connaissance, sans engagement.",
        "primaryButtonLabel": "Prendre rendez-vous pour un premier échange",
        "secondaryButtonLabel": "Demander les prochaines dates"
      }
    }'
FROM pages
WHERE slug = 'therapie-groupe'
AND NOT EXISTS (
    SELECT 1
    FROM page_versions
    WHERE page_id = pages.id
);

-- Associe la première version au brouillon uniquement si la page
-- ne possède ni brouillon ni publication.
UPDATE pages
SET
    draft_version_id = (
        SELECT id
        FROM page_versions
        WHERE page_id = pages.id
        AND version_number = 1
    ),
    updated_at = CURRENT_TIMESTAMP
WHERE slug = 'therapie-groupe'
AND draft_version_id IS NULL
AND published_version_id IS NULL
AND EXISTS (
    SELECT 1
    FROM page_versions
    WHERE page_id = pages.id
    AND version_number = 1
);
