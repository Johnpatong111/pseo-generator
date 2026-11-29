import type { Locale } from "./locales";

/**
 * Dodatkowa treść pod macierzą porównawczą.
 *
 * Sama tabela była bardzo „cienka” w oczach crawlera (ok. 80 słów) i nie
 * wyjaśniała, skąd biorą się puste komórki ani jak korzystać z porównań 1v1.
 */
export const MATRIX_GUIDE: Record<
  Locale,
  { heading: string; sections: [string, string][] }
> = {
  en: {
    heading: "How to use this comparison matrix",
    sections: [
      [
        "What the table shows",
        "Each row represents a technology and each column an attribute extracted from published comparisons. The matrix normalises license, difficulty, performance, use case, and TypeScript support when that information exists. It is a reading aid, not a new score: a cell points back to the underlying comparison, where the criterion is explained in context.",
      ],
      [
        "How to narrow the list",
        "Start with the category that matches your workload, then keep two to four realistic options. Use the matrix to spot obvious mismatches, such as a license that conflicts with your distribution model or a runtime that does not support your deployment target. Do not pick a winner from the table alone.",
      ],
      [
        "What an empty cell means",
        "An empty cell means the published material did not cover that attribute, not that the technology lacks the capability. Absence of data is a prompt to verify the vendor documentation or open the detailed comparison, not a negative verdict. Treat the matrix as a map of available evidence.",
      ],
      [
        "When to open a 1v1 page",
        "Open the detailed comparison when two options survive the shortlist. There you will find the conditions behind a recommendation, code examples for the same task, and the trade-offs that do not fit into a table. The best choice still depends on team experience, operating cost, and your risk tolerance.",
      ],
    ],
  },
  es: {
    heading: "Cómo usar esta matriz comparativa",
    sections: [
      [
        "Qué muestra la tabla",
        "Cada fila representa una tecnología y cada columna un atributo extraído de comparativas publicadas. La matriz normaliza licencia, dificultad, rendimiento, caso de uso y soporte de TypeScript cuando existe esa información. Es una ayuda de lectura, no una nueva puntuación: cada celda remite a la comparativa donde se explica el criterio en contexto.",
      ],
      [
        "Cómo reducir la lista",
        "Empieza por la categoría que corresponde a tu carga de trabajo y conserva de dos a cuatro opciones realistas. Usa la matriz para detectar incompatibilidades evidentes, como una licencia que choca con tu modelo de distribución o un runtime que no soporta tu destino de despliegue. No elijas un ganador solo con la tabla.",
      ],
      [
        "Qué significa una celda vacía",
        "Una celda vacía indica que el material publicado no cubrió ese atributo, no que la tecnología carezca de la capacidad. La ausencia de datos invita a comprobar la documentación del proveedor o abrir la comparativa detallada; no es un veredicto negativo. Trata la matriz como un mapa de la evidencia disponible.",
      ],
      [
        "Cuándo abrir una página 1v1",
        "Abre la comparativa detallada cuando dos opciones superen la preselección. Allí encontrarás las condiciones de una recomendación, ejemplos de código para la misma tarea y los compromisos que no caben en una tabla. La mejor elección sigue dependiendo del equipo, el coste operativo y tu tolerancia al riesgo.",
      ],
    ],
  },
  de: {
    heading: "So nutzt du die Vergleichsmatrix",
    sections: [
      [
        "Was die Tabelle zeigt",
        "Jede Zeile steht für eine Technologie, jede Spalte für ein Merkmal aus veröffentlichten Vergleichen. Die Matrix normalisiert Lizenz, Schwierigkeit, Leistung, Einsatzgebiet und TypeScript-Unterstützung, sofern diese Informationen vorliegen. Sie ist eine Lesehilfe, keine neue Punktzahl: Eine Zelle verweist auf den Vergleich, in dem das Kriterium im Kontext erklärt wird.",
      ],
      [
        "Wie du die Auswahl eingrenzt",
        "Beginne mit der Kategorie, die zu deiner Arbeitslast passt, und behalte zwei bis vier realistische Optionen. Nutze die Matrix, um offensichtliche Ausschlusskriterien zu erkennen, etwa eine Lizenz, die nicht zu deinem Vertriebsmodell passt, oder eine Laufzeit, die dein Deployment-Ziel nicht unterstützt. Wähle keinen Sieger allein anhand der Tabelle.",
      ],
      [
        "Was eine leere Zelle bedeutet",
        "Eine leere Zelle bedeutet, dass das veröffentlichte Material das Merkmal nicht abdeckt – nicht, dass die Technologie die Fähigkeit nicht besitzt. Fehlende Daten sind ein Hinweis, die Anbieterdokumentation zu prüfen oder den Detailvergleich zu öffnen, kein negatives Urteil. Behandle die Matrix als Landkarte der verfügbaren Belege.",
      ],
      [
        "Wann du eine 1-zu-1-Seite öffnest",
        "Öffne den Detailvergleich, wenn zwei Optionen die Vorauswahl überstehen. Dort findest du die Bedingungen einer Empfehlung, Codebeispiele für dieselbe Aufgabe und Abwägungen, die nicht in eine Tabelle passen. Die beste Wahl hängt weiterhin von Teamerfahrung, Betriebskosten und Risikobereitschaft ab.",
      ],
    ],
  },
  fr: {
    heading: "Comment utiliser cette matrice comparative",
    sections: [
      [
        "Ce que montre le tableau",
        "Chaque ligne représente une technologie et chaque colonne un attribut issu des comparatifs publiés. La matrice normalise la licence, la difficulté, les performances, le cas d’usage et le support de TypeScript lorsque ces informations existent. C’est une aide de lecture, pas une nouvelle note : une cellule renvoie au comparatif où le critère est expliqué dans son contexte.",
      ],
      [
        "Comment réduire la liste",
        "Commencez par la catégorie adaptée à votre charge de travail, puis gardez deux à quatre options réalistes. Utilisez la matrice pour repérer les incompatibilités évidentes, comme une licence incompatible avec votre modèle de distribution ou un runtime qui ne prend pas en charge votre cible de déploiement. Ne choisissez pas un gagnant à partir du seul tableau.",
      ],
      [
        "Ce que signifie une cellule vide",
        "Une cellule vide signifie que le contenu publié ne couvre pas cet attribut, et non que la technologie en est dépourvue. L’absence de données invite à vérifier la documentation du fournisseur ou à ouvrir le comparatif détaillé ; ce n’est pas un verdict négatif. Considérez la matrice comme une carte des preuves disponibles.",
      ],
      [
        "Quand ouvrir une page 1v1",
        "Ouvrez le comparatif détaillé lorsque deux options passent la présélection. Vous y trouverez les conditions d’une recommandation, des exemples de code pour la même tâche et les arbitrages qui ne tiennent pas dans un tableau. Le meilleur choix dépend toujours de l’équipe, du coût d’exploitation et de votre tolérance au risque.",
      ],
    ],
  },
  pl: {
    heading: "Jak korzystać z macierzy porównawczej",
    sections: [
      [
        "Co pokazuje tabela",
        "Każdy wiersz to technologia, a każda kolumna to cecha wyciągnięta z opublikowanych porównań. Macierz normalizuje licencję, trudność, wydajność, zastosowanie i wsparcie TypeScriptu, jeśli takie informacje istnieją. To pomoc w czytaniu, a nie nowy ranking: komórka odsyła do porównania, w którym kryterium jest wyjaśnione w kontekście.",
      ],
      [
        "Jak zawęzić listę",
        "Zacznij od kategorii zgodnej z Twoim obciążeniem, a następnie zostaw od dwóch do czterech realnych opcji. Użyj macierzy, aby wychwycić oczywiste niezgodności, np. licencję kolidującą z modelem dystrybucji albo runtime, który nie wspiera celu wdrożenia. Nie wybieraj zwycięzcy wyłącznie na podstawie tabeli.",
      ],
      [
        "Co oznacza pusta komórka",
        "Pusta komórka oznacza, że opublikowane materiały nie omawiały tej cechy, a nie że technologia jej nie ma. Brak danych to sygnał, by sprawdzić dokumentację dostawcy albo otworzyć szczegółowe porównanie; to nie jest negatywna ocena. Traktuj macierz jako mapę dostępnych dowodów.",
      ],
      [
        "Kiedy otworzyć stronę 1v1",
        "Otwórz szczegółowe porównanie, gdy dwie opcje przejdą wstępną selekcję. Znajdziesz tam warunki rekomendacji, przykłady kodu dla tego samego zadania oraz kompromisy, których nie da się zmieścić w tabeli. Najlepszy wybór nadal zależy od doświadczenia zespołu, kosztów utrzymania i tolerancji ryzyka.",
      ],
    ],
  },
};

