import type { MenuSubcategoryId } from "@/i18n/mission05-translations";

export interface WineEntry {
  id: string;
  subcategory: Extract<
    MenuSubcategoryId,
    "wine_sparkling" | "wine_white" | "wine_rose" | "wine_red" | "wine_dessert"
  >;
  wineStyle: string;
  name: string;
  producer: string;
  region: string;
  grape: string;
  tastingProfile: string;
  priceEur: number;
  priceGlassEur?: number;
  bottleSize?: string;
  signature?: boolean;
  image: string;
}

const IMG_CHAMPAGNE = "/images/menu/champagne.webp";
const IMG_SPARKLING = "/images/menu/wine-sparkling.webp";
const IMG_WHITE = "/images/menu/white-wine.webp";
const IMG_ROSE = "/images/menu/wine-rose.webp";
const IMG_RED = "/images/menu/wine-red.webp";

type RawWineTuple = [
  subcategory: WineEntry["subcategory"],
  wineStyle: string,
  name: string,
  producer: string,
  region: string,
  grape: string,
  tastingProfile: string,
  priceEur: number,
  extra?: { priceGlassEur?: number; bottleSize?: string; signature?: boolean }
];

const RAW_WINES: readonly RawWineTuple[] = [
  // BOLLICINE — METODO CHARMAT
  ["wine_sparkling", "Metodo Charmat", "Prosecco Nature Singola Fermentazione", "Le Contesse", "Veneto", "Glera", "Secco, mela verde, fiori bianchi", 30],
  ["wine_sparkling", "Metodo Charmat", "Prosecco Superiore DOCG Extra-Dry", "Le Contesse", "Veneto", "Glera", "Morbido, pera, agrumi freschi", 35],
  ["wine_sparkling", "Metodo Charmat", "Prosecco Valdobbiadene Brut", "Mongarda", "Veneto", "Glera", "Teso, minerale, perlage fine", 40],

  // BOLLICINE — METODO CLASSICO
  ["wine_sparkling", "Metodo Classico", "Vervè Trento DOC Millesimato Extra-Brut", "Roveré della Luna", "Trentino", "Chardonnay", "Fresco, crosta di pane, agrumi", 40],
  ["wine_sparkling", "Metodo Classico", "Trento Extra Brut", "Lona Ester", "Trentino", "Chardonnay", "Verticale, sapido, elegante", 65],
  ["wine_sparkling", "Metodo Classico", "Rosè Nature Millesimato Trento DOC", "Lona Ester", "Trentino", "Pinot Nero, Chardonnay", "Piccoli frutti rossi, secco, fine", 60],
  ["wine_sparkling", "Metodo Classico", "Perlé Brut Millesimato '18", "Ferrari", "Trentino", "Chardonnay", "Mela renetta, mandorla, persistente", 85, { signature: true }],
  ["wine_sparkling", "Metodo Classico", "Francesco Dosaggio Zero Till", "Cà del Faro", "Lombardia", "Chardonnay, Pinot Nero", "Puro, gessoso, agrumato", 40],
  ["wine_sparkling", "Metodo Classico", "Luma Franciacorta Rosé Extra-Brut", "Cà del Faro", "Lombardia", "Pinot Nero, Chardonnay", "Melograno, fragolina, sapido", 40],
  ["wine_sparkling", "Metodo Classico", "Subsidium Metodo Classico", "Cherubini", "Lombardia", "Chardonnay", "Cremoso, nocciola, equilibrato", 65],
  ["wine_sparkling", "Metodo Classico", "Cuvée Prestige Extra Brut", "Cà del Bosco", "Lombardia", "Chardonnay, Pinot Nero, Pinot Bianco", "Iconico, setoso, grande finezza", 70, { signature: true }],
  ["wine_sparkling", "Metodo Classico", "Cuvée Nature 30 Lune", "Nicola Gatta", "Lombardia", "Chardonnay, Pinot Nero", "Artigianale, biodinamico, profondo", 70],
  ["wine_sparkling", "Metodo Classico", "Extra Brut 40 Lune", "Nicola Gatta", "Lombardia", "Chardonnay, Pinot Nero", "Strutturato, brioche, lunga sapidità", 85],
  ["wine_sparkling", "Metodo Classico", "Crémant de Bourgogne Rosé Brut", "Pierre Ponnelle", "Borgogna", "Pinot Noir", "Ribes, lampone, fresco", 40],
  ["wine_sparkling", "Metodo Classico", "Crémant de Bourgogne Brut", "Pierre Ponnelle", "Borgogna", "Chardonnay, Pinot Noir", "Agrumi, fiori bianchi, pulito", 40],

  // CHAMPAGNE
  ["wine_sparkling", "Champagne", "Blanc de Blancs Grand", "Demière-Ansiot", "Champagne", "Chardonnay", "Gesso, limone candito, vibrante", 75],
  ["wine_sparkling", "Champagne", "Cuvée Réserve", "Morel Père et Fils", "Champagne", "Pinot Noir, Chardonnay", "Armonico, frutta gialla, pasticceria", 70],
  ["wine_sparkling", "Champagne", "Grand Cru Brut 60/40", "Delavenne", "Champagne", "Pinot Noir, Chardonnay", "Potente, minerale, Bouzy Grand Cru", 80],
  ["wine_sparkling", "Champagne", "Alliance Brut", "Vigneron Colin", "Champagne", "Chardonnay, Pinot Meunier", "Fresco, pera matura, elegante", 70],
  ["wine_sparkling", "Champagne", "Brut L'Inattendue", "Domaine Lagille", "Champagne", "Chardonnay", "Teso, floreale, finale salino", 100],
  ["wine_sparkling", "Champagne", "Ora Alba Grand Cru Extra Brut", "Jean Vignier", "Champagne", "Chardonnay", "Côte des Blancs, puro, cristallino", 115],
  ["wine_sparkling", "Champagne", "Princes Blanc de Blancs", "Maison De Venoge", "Champagne", "Chardonnay", "Seta, agrumi bianchi, grande classe", 130, { signature: true }],
  ["wine_sparkling", "Champagne", "Princes Rosé Brut", "Maison De Venoge", "Champagne", "Pinot Noir", "Fragolina di bosco, rosa, raffinato", 140],
  ["wine_sparkling", "Champagne", "Zero Brut Nature", "Tarlant", "Champagne", "Pinot Noir, Chardonnay, Meunier", "Senza dosaggio, energico, complesso", 130],
  ["wine_sparkling", "Champagne", "Brut Royale Réserve", "Philipponnat", "Champagne", "Pinot Noir, Chardonnay, Meunier", "Struttura, miele, fiori di tiglio", 135],
  ["wine_sparkling", "Champagne", "Cuvée 747 Extra Brut", "Jacquesson", "Champagne", "Chardonnay, Pinot Noir, Meunier", "Gastronomico, gessoso, iconico", 160, { signature: true }],
  ["wine_sparkling", "Champagne", "Brut Blanc de Blancs", "Laurent-Perrier", "Champagne", "Chardonnay", "Zero dosage, agrumi, pura mineralità", 170],
  ["wine_sparkling", "Champagne", "Dom Pérignon Vintage '13", "Moët & Chandon", "Champagne", "Chardonnay, Pinot Noir", "Millesimato leggendario, tattile, eterno", 380, { signature: true }],
  ["wine_sparkling", "Champagne", "Grande Cuvée 172ème Brut", "Krug", "Champagne", "Pinot Noir, Chardonnay, Meunier", "Sinfonia complessa, nocciola, agrumi", 390, { signature: true }],
  ["wine_sparkling", "Champagne", "Brut Cristal '16", "Louis Roederer", "Champagne", "Pinot Noir, Chardonnay", "Setoso, gessoso, assoluta purezza", 450, { signature: true }],

  // VINI BIANCHI ITALIA
  ["wine_white", "Italia", "Derthona Bricco San Michele '23", "Le Contesse", "Piemonte", "Timorasso", "Strutturato, pesca bianca, minerale", 45],
  ["wine_white", "Italia", "Rossj-Bass '24", "Gaja", "Piemonte", "Chardonnay, Sauvignon", "Elegante, agrumi, note vanigliate", 130, { signature: true }],
  ["wine_white", "Italia", "Gewürztraminer '24", "Lona Ester", "Trentino-Alto Adige", "Gewürztraminer", "Aromatico, petali di rosa, litchi", 45],
  ["wine_white", "Italia", "Sauvignon Blanc Winkl '24", "Terlan", "Trentino-Alto Adige", "Sauvignon Blanc", "Sambuco, pompelmo, grande freschezza", 50],
  ["wine_white", "Italia", "Chardonnay Schwarzhaus '23", "Stroblhof", "Trentino-Alto Adige", "Chardonnay", "Cremoso, mela matura, elegante", 50],
  ["wine_white", "Italia", "Pinot Grigio Vigna Castel Ringberg '23", "Elena Walch", "Trentino-Alto Adige", "Pinot Grigio", "Pera, salvia, finale sapido", 60],
  ["wine_white", "Italia", "Sauvignon Blanc Voglar '19", "Peter Dipoli", "Trentino-Alto Adige", "Sauvignon Blanc", "Profondo, minerale, grande longevità", 60],
  ["wine_white", "Italia", "Chardonnay Collio '24", "Marco Felluga", "Friuli-Venezia Giulia", "Chardonnay", "Fruttato, fresco, equilibrato", 35],
  ["wine_white", "Italia", "Vinnae '24", "Jermann", "Friuli-Venezia Giulia", "Ribolla Gialla", "Fresco, sapido, fiori d'acacia", 50],
  ["wine_white", "Italia", "Pinot Grigio '24", "Livio Felluga", "Friuli-Venezia Giulia", "Pinot Grigio", "Complesso, albicocca, erbe fini", 60],
  ["wine_white", "Italia", "Vintage Tunina '22", "Jermann", "Friuli-Venezia Giulia", "Sauvignon, Chardonnay, Ribolla", "Icona friulana, miele, fiori di campo", 95, { signature: true }],
  ["wine_white", "Italia", "Vintage Tunina MAGNUM '22", "Jermann", "Friuli-Venezia Giulia", "Sauvignon, Chardonnay, Ribolla", "Formato Magnum 1,5L, opulento", 200, { bottleSize: "1,5L" }],
  ["wine_white", "Italia", "Pigato '24", "Maixei", "Liguria", "Pigato", "Salino, macchia mediterranea, mandorla", 40],
  ["wine_white", "Italia", "Cinque Terre '24", "Luciano Capellini", "Liguria", "Bosco, Albarola, Vermentino", "Brezza marina, ginestra, sapido", 70],
  ["wine_white", "Italia", "Vermentino '24", "Antonio Camillo", "Toscana", "Vermentino", "Maremma, fresco, agrumi e salvia", 35],
  ["wine_white", "Italia", "Botro dei Fichi BIO '23", "Tenuta Meraviglia", "Toscana", "Vermentino", "Biologico, Bolgheri, marino e teso", 45],
  ["wine_white", "Italia", "Campinovi BIO '21", "Dievole", "Toscana", "Trebbiano, Malvasia", "Biologico, avvolgente, fiori gialli", 50],
  ["wine_white", "Italia", "Poggio alle Gazze '23", "Tenuta dell'Ornellaia", "Toscana", "Sauvignon Blanc, Vermentino", "Costa toscana, setoso, grande classe", 95, { signature: true }],
  ["wine_white", "Italia", "Cervaro della Sala '23", "Antinori", "Umbria", "Chardonnay, Grechetto", "Burroso, pietra focaia, monumentale", 120, { signature: true }],
  ["wine_white", "Italia", "Giocheremo con i Fiori BIO '24", "Torre dei Beati", "Abruzzo", "Pecorino", "Biologico, teso, pesca e timo", 50],
  ["wine_white", "Italia", "Trebbiano '21", "Valentini", "Abruzzo", "Trebbiano d'Abruzzo", "Leggendario, artigianale, inimitabile", 190, { signature: true }],
  ["wine_white", "Italia", "Colle Imperatrice '23", "Cantine Astroni", "Campania", "Falanghina", "Vulcanico, agrumi, sapido", 45],
  ["wine_white", "Italia", "Riserva Miniere '22", "Cantine dell'Angelo", "Campania", "Greco di Tufo", "Sulfureo, minerale, profondo", 60],
  ["wine_white", "Italia", "Furore Bianco '24", "Marisa Cuomo", "Campania", "Falanghina, Biancolella", "Costiera Amalfitana, agrumi, sale", 65],
  ["wine_white", "Italia", "Fiorduva '23", "Marisa Cuomo", "Campania", "Fenile, Ginestra, Ripoli", "Albicocca, ginestra, capolavoro eroico", 120, { signature: true }],
  ["wine_white", "Italia", "Veor '24", "Quartomoro", "Sardegna", "Vermentino", "Mediterraneo, fresco, erbe aromatiche", 40],
  ["wine_white", "Italia", "Vign'angena '24", "Capichera", "Sardegna", "Vermentino", "Gallura, agrumi maturi, granito", 70],
  ["wine_white", "Italia", "Etna Bianco '24", "Tornatore", "Sicilia", "Carricante", "Vulcanico, mela verde, sapidità netta", 45],
  ["wine_white", "Italia", "Etna Bianco MAGNUM '24", "Tornatore", "Sicilia", "Carricante", "Formato Magnum 1,5L, minerale", 95, { bottleSize: "1,5L" }],

  // VINI BIANCHI FRANCIA
  ["wine_white", "Francia", "St. Pierre '23", "Albert Pic", "Borgogna", "Chardonnay", "Chablis classico, gesso e limone", 65],
  ["wine_white", "Francia", "Bourgogne Côte d'Or Chardonnay", "Domaine Jean Monnier", "Borgogna", "Chardonnay", "Fiori bianchi, nocciola, equilibrio", 65],
  ["wine_white", "Francia", "Hautes-Côtes de Nuits Blanc '23", "Alain Jeanniard", "Borgogna", "Chardonnay", "Teso, agrumi, leggera tostatura", 80],
  ["wine_white", "Francia", "Pic Premier Cru '22", "Albert Pic", "Borgogna", "Chardonnay", "Chablis 1er Cru, profondo, salino", 170],
  ["wine_white", "Francia", "Meursault '23", "Domaine Bzikot", "Borgogna", "Chardonnay", "Burro fuso, mandorla tostata, seta", 190, { signature: true }],
  ["wine_white", "Francia", "Chablis", "Domaine Chatelain", "Borgogna", "Chardonnay", "Ostrica, pietra focaia, fresco", 65],
  ["wine_white", "Francia", "Muscadet sur Lie La Mer BIO '23", "Domaine de la Fessardière", "Loira", "Melon de Bourgogne", "Biologico, iodato, ideale con crudi", 50],
  ["wine_white", "Francia", "Pouilly-Fumé Desert '22", "Régis Minet", "Loira", "Sauvignon Blanc", "Pietra focaia, pompelmo, vibrante", 60],
  ["wine_white", "Francia", "Comte Lafond '23", "Ladoucette", "Loira", "Sauvignon Blanc", "Sancerre elegante, fiori bianchi", 70],
  ["wine_white", "Francia", "Pouilly-Fumé Baron de L '22", "Ladoucette", "Loira", "Sauvignon Blanc", "Cuvée prestigiosa, complesso, setoso", 160, { signature: true }],
  ["wine_white", "Francia", "Côtes du Rhône Blanc", "Domaine de la Solitude", "Rodano", "Clairette, Grenache Blanc, Roussanne", "Pesca bianca, anice, morbido", 40],
  ["wine_white", "Francia", "R de Rieussec", "Château Rieussec", "Bordeaux", "Sauvignon Blanc, Sémillon", "Bordeaux secco, agrumi, eleganza", 90],

  // ROSATI
  ["wine_rose", "Italia", "Rosato di Bolgheri '24 BIO", "Le Colonne", "Toscana", "Merlot, Cabernet", "Biologico, fragolina, brezza marina", 35],
  ["wine_rose", "Italia", "Alié Rosé '24", "Frescobaldi", "Toscana", "Syrah, Vermentino", "Maremma, pesca, agrumi, cristallino", 40],
  ["wine_rose", "Italia", "Alié Rosé MAGNUM '24", "Frescobaldi", "Toscana", "Syrah, Vermentino", "Formato Magnum 1,5L da condivisione", 85, { bottleSize: "1,5L" }],
  ["wine_rose", "Francia", "Fleur d'Eglantine Rosé BIO '24", "Château Mourgues du Grès", "Rodano", "Grenache, Syrah", "Biologico, melograno, rosa canina", 50],
  ["wine_rose", "Francia", "Whispering Angel '24", "Château d'Esclans", "Provenza", "Grenache, Cinsault, Rolle", "Icona provenzale, secco, setoso", 60, { signature: true }],
  ["wine_rose", "Francia", "Cuvée Prestige '24", "Château Minuty", "Provenza", "Grenache, Syrah, Tibouren", "Saint-Tropez, pompelmo rosa, fine", 65],
  ["wine_rose", "Francia", "Fleur d'Eglantine Rosé BIO '24 MAGNUM", "Château Mourgues du Grès", "Rodano", "Grenache, Syrah", "Formato Magnum 1,5L biologico", 100, { bottleSize: "1,5L" }],
  ["wine_rose", "Francia", "Pinot Noir Rosé", "Pierre Ponnelle", "Borgogna", "Pinot Noir", "Delicato, ribes, chiusura fresca", 50],

  // VINI ROSSI ITALIA
  ["wine_red", "Italia", "Langhe Marghe '23", "Damilano", "Piemonte", "Nebbiolo", "Viola, lampone, tannino gentile", 45],
  ["wine_red", "Italia", "Langhe Nebbiolo '22", "Giuseppe Cortese", "Piemonte", "Nebbiolo", "Rosa appassita, spezie, elegante", 50],
  ["wine_red", "Italia", "Gattinara Selezione '21", "Travaglini", "Piemonte", "Nebbiolo", "Minerale, ferroso, liquirizia", 65],
  ["wine_red", "Italia", "Barbaresco '21", "Produttori del Barbaresco", "Piemonte", "Nebbiolo", "Classico, austero, grande armonia", 80],
  ["wine_red", "Italia", "Barbaresco Rabajà '21", "Giuseppe Cortese", "Piemonte", "Nebbiolo", "Cru storico, profondo, vellutato", 90],
  ["wine_red", "Italia", "Barolo Ginestra Vigna Sorì Ginestra '20", "Conterno Fantino", "Piemonte", "Nebbiolo", "Monforte d'Alba, potente, longevo", 160, { signature: true }],
  ["wine_red", "Italia", "Pinot Nero '24", "Terlan", "Trentino-Alto Adige", "Pinot Nero", "Ciliegia, sottobosco, fine", 50],
  ["wine_red", "Italia", "Pinot Nero '23", "Franz Haas", "Trentino-Alto Adige", "Pinot Nero", "Mora, pepe nero, seta alpina", 50],
  ["wine_red", "Italia", "Pinot Nero '20", "Gottardi", "Trentino-Alto Adige", "Pinot Nero", "Mazzon, elegante, balsamico", 75],
  ["wine_red", "Italia", "Valpolicella Ripasso '19", "Corte Aleardi", "Veneto", "Corvina, Rondinella", "Amarena, spezie dolci, avvolgente", 50],
  ["wine_red", "Italia", "Valpolicella Classico Superiore '17", "Quintarelli", "Veneto", "Corvina, Corvinone, Rondinella", "Maestro della Valpolicella, monumentale", 170, { signature: true }],
  ["wine_red", "Italia", "Lo Straniero '22", "Val delle Corti", "Toscana", "Sangiovese", "Chianti, fresco, frutti rossi", 35],
  ["wine_red", "Italia", "Rosso di Montalcino '23", "Tiezzi", "Toscana", "Sangiovese Grosso", "Tradizionale, ciliegia, sapido", 45],
  ["wine_red", "Italia", "Gran Sel. Argenina BIO '20", "Podere Il Palazzino", "Toscana", "Sangiovese", "Biologico, Gaiole, strutturato", 50],
  ["wine_red", "Italia", "Chianti Classico '22", "Val delle Corti", "Toscana", "Sangiovese", "Radda in Chianti, puro, verticale", 45],
  ["wine_red", "Italia", "Pievi '22", "Fabio Motta", "Toscana", "Cabernet, Merlot, Sangiovese", "Bolgheri, mediterraneo, morbido", 50],
  ["wine_red", "Italia", "Bolgheri Rosso BIO '23", "Le Macchiole", "Toscana", "Merlot, Cabernet Franc, Syrah", "Biologico, frutto scuro, setoso", 50],
  ["wine_red", "Italia", "Chianti Classico BIO '22", "Le Cinciole", "Toscana", "Sangiovese", "Panzano, biologico, floreale", 45],
  ["wine_red", "Italia", "Chianti Classico Riserva '21", "Val delle Corti", "Toscana", "Sangiovese", "Elegante, balsamico, persistente", 65],
  ["wine_red", "Italia", "Cont'Ugo '23", "Antinori", "Toscana", "Merlot", "Guado al Tasso, vellutato, intenso", 85],
  ["wine_red", "Italia", "Brunello di Montalcino '19", "Tiezzi", "Toscana", "Sangiovese Grosso", "Vigna Soccorso, classico, profondo", 85],
  ["wine_red", "Italia", "Le Serre Nuove dell'Ornellaia '22", "Tenuta dell'Ornellaia", "Toscana", "Merlot, Cabernet Sauvignon", "Bolgheri, opulento, spezie fini", 100],
  ["wine_red", "Italia", "Brunello di Montalcino '19", "Eredi Fuligni", "Toscana", "Sangiovese Grosso", "Eccellenza di Montalcino, nobile", 170, { signature: true }],
  ["wine_red", "Italia", "Rosso di Montalcino Ginestreto '22", "Eredi Fuligni", "Toscana", "Sangiovese Grosso", "Fresco, raffinato, grande beva", 130],
  ["wine_red", "Italia", "Tignanello '22", "Antinori", "Toscana", "Sangiovese, Cabernet Sauvignon", "Supertuscan iconico, complesso, eterno", 220, { signature: true }],
  ["wine_red", "Italia", "Guado al Tasso '20", "Antinori", "Toscana", "Cabernet Sauvignon, Merlot, Cabernet Franc", "Bolgheri Superiore, maestoso", 230, { signature: true }],
  ["wine_red", "Italia", "Montepulciano BIO '21", "Torre dei Beati", "Abruzzo", "Montepulciano", "Biologico, amarena, cacao, pieno", 40],
  ["wine_red", "Italia", "Primitivo", "Feudi Salentini", "Puglia", "Primitivo", "Morbido, prugna matura, spezie", 40],
  ["wine_red", "Italia", "Furore Rosso '24", "Marisa Cuomo", "Campania", "Piedirosso, Aglianico", "Costiera Amalfitana, speziato, agile", 60],
  ["wine_red", "Italia", "Etna Rosso '21", "Tornatore", "Sicilia", "Nerello Mascalese", "Vulcanico, piccoli frutti, fine", 50],

  // VINI ROSSI FRANCIA
  ["wine_red", "Francia", "Bourgogne Pinot Noir '22", "Domaine Chevrot", "Borgogna", "Pinot Noir", "Ciliegia croccante, elegante", 70],
  ["wine_red", "Francia", "Pinot Noir", "Pierre Ponnelle", "Borgogna", "Pinot Noir", "Fresco, lampone, morbido", 40],
  ["wine_red", "Francia", "Pommard '21", "Domaine de la Roche Aigue", "Borgogna", "Pinot Noir", "Strutturato, mora, sottobosco", 115],
  ["wine_red", "Francia", "Vosne-Romanée '20", "Domaine Nudant", "Borgogna", "Pinot Noir", "Spezie orientali, seta pura", 140, { signature: true }],
  ["wine_red", "Francia", "Gevrey-Chambertin Vieilles Vignes BIO '18", "Dugat-Py", "Borgogna", "Pinot Noir", "Biologico, potente, collezionismo", 270, { signature: true }],
  ["wine_red", "Francia", "Morgon Côte du Py", "Villié-Morgon", "Beaujolais", "Gamay", "Granitico, succoso, profondo", 70],

  // VINI DA DESSERT
  ["wine_dessert", "Italia", "Verduzzo Friulano '23", "Iole Grillo", "Friuli-Venezia Giulia", "Verduzzo Friulano", "Miele d'acacia, albicocca secca", 35, { priceGlassEur: 12, bottleSize: "0,50L" }],
  ["wine_dessert", "Francia", "Sauternes '22", "Château du Levant", "Bordeaux", "Sémillon, Sauvignon Blanc", "Zafferano, agrumi canditi, miele", 40, { priceGlassEur: 12, bottleSize: "0,375L" }],
  ["wine_dessert", "Italia", "Vin Santo del Chianti Riserva '17", "Marini Giuseppe", "Toscana", "Trebbiano, Malvasia", "Fichi secchi, noce, caramello ambrato", 60, { priceGlassEur: 15, bottleSize: "0,50L", signature: true }],
];

function slugify(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getWineImage(sub: WineEntry["subcategory"], style: string): string {
  if (style === "Champagne") return IMG_CHAMPAGNE;
  if (sub === "wine_sparkling") return IMG_SPARKLING;
  if (sub === "wine_rose") return IMG_ROSE;
  if (sub === "wine_red") return IMG_RED;
  return IMG_WHITE;
}

export const WINE_CATALOG: readonly WineEntry[] = RAW_WINES.map(
  (
    [
      subcategory,
      wineStyle,
      name,
      producer,
      region,
      grape,
      tastingProfile,
      priceEur,
      extra,
    ],
    idx
  ) => ({
    id: `wine-${idx + 1}-${slugify(name).slice(0, 28)}`,
    subcategory,
    wineStyle,
    name,
    producer,
    region,
    grape,
    tastingProfile,
    priceEur,
    priceGlassEur: extra?.priceGlassEur,
    bottleSize: extra?.bottleSize,
    signature: extra?.signature,
    image: getWineImage(subcategory, wineStyle),
  })
);

export const WINE_REGIONS: readonly string[] = Array.from(
  new Set(WINE_CATALOG.map((w) => w.region))
);
