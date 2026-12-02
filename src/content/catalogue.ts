import type { MediaKey } from "./media";

/**
 * The pieces and collections.
 *
 * Every piece is a real ARDEM model from the product Drive: the model code and
 * name come from its folder (names translated to English), the photograph is
 * the folder's styled product image. Descriptions only state what is visible
 * in the photograph or written in the model name. `details` (metal, carat,
 * sizes, price) is empty: fill it from the maison's product sheets and the
 * piece page shows it automatically.
 */

export type Atmosphere = "obsidian" | "emerald" | "ivory";

export type CollectionSlug = "bridal" | "colour" | "statement" | "bands";

export type Piece = {
  slug: string;
  /** ARDEM model code */
  code: string;
  name: string;
  /** The model name as written in the catalogue */
  nameTr: string;
  media: MediaKey;
  /** Collections this piece appears in; the first is its home collection. */
  collections: CollectionSlug[];
  summary: string;
  /** Observations a visitor can verify from the photograph. */
  observed: string[];
  alt: string;
  atmosphere: Atmosphere;
  /** Focal point the loupe opens on, by name in media.ts */
  loupeAt: string;
  /** Verified specifications. Empty until supplied by the maison. */
  details: { label: string; value: string }[];
};

export type Collection = {
  slug: CollectionSlug;
  name: string;
  line: string;
  cover: string; // piece slug used as the cover image
};

type PieceInput = Omit<Piece, "details" | "loupeAt"> & { loupeAt?: string };
const piece = (p: PieceInput): Piece => ({ loupeAt: "stone", details: [], ...p });

export const pieces: Piece[] = [
  // ---------- Bridal: solitaires and the wedding band ----------
  piece({
    slug: "crossover-halo-solitaire",
    code: "ES004005",
    name: "Crossover Halo Solitaire",
    nameTr: "Kolları Çapraz Tektaş Yüzük",
    media: "es004005",
    collections: ["bridal"],
    summary: "A round centre stone in a halo, carried on two stone-set bands that cross beneath it.",
    observed: ["Round centre stone", "Halo of small stones", "Two stone-set bands that cross at the shoulders"],
    alt: "A halo solitaire ring with crossing stone-set bands on white marble, peach roses behind.",
    atmosphere: "obsidian",
  }),
  piece({
    slug: "classic-solitaire",
    code: "ES004003",
    name: "Classic Solitaire",
    nameTr: "Tektaş Yüzük",
    media: "es004003",
    collections: ["bridal"],
    summary: "A single round stone held in four square claws above a plain polished band.",
    observed: ["Round centre stone", "Four square claws", "Plain polished band"],
    alt: "A solitaire ring with four square claws on white marble, peach roses behind.",
    atmosphere: "obsidian",
  }),
  piece({
    slug: "oval-solitaire-stone-set-shoulders",
    code: "AR002401",
    name: "Oval Solitaire with Stone-Set Shoulders",
    nameTr: "Kolları Taşlı Oval Tektaş Yüzük",
    media: "ar002401",
    collections: ["bridal"],
    summary: "A large oval centre stone above a band set with a row of stones down each side.",
    observed: ["Oval centre stone", "A row of stones set down each side of the band"],
    alt: "An oval solitaire ring with a stone-set band on pink-veined marble beside a pink rose.",
    atmosphere: "obsidian",
  }),
  piece({
    slug: "halo-solitaire-pave-shoulders",
    code: "ES004001",
    name: "Halo Solitaire with Pavé Shoulders",
    nameTr: "Çemberi ve Kolları Taşlı Tektaş Yüzük",
    media: "es004001",
    collections: ["bridal"],
    summary: "A round centre stone framed by a halo, with small stones set along the shoulders.",
    observed: ["Round centre stone", "Halo of small stones", "Stone-set shoulders"],
    alt: "A halo solitaire ring with stone-set shoulders on white marble, peach roses behind.",
    atmosphere: "obsidian",
  }),
  piece({
    slug: "solitaire-pave-band",
    code: "ES004016",
    name: "Solitaire with Pavé Band",
    nameTr: "Kolları Taşlı Tektaş Yüzük",
    media: "es004016",
    collections: ["bridal"],
    summary: "A round centre stone in claws above a band set with rows of small stones.",
    observed: ["Round centre stone", "Claw setting", "Band set with rows of small stones"],
    alt: "A solitaire ring with a stone-set band on white marble, peach roses behind.",
    atmosphere: "obsidian",
  }),
  piece({
    slug: "solitaire-stone-set-shoulders",
    code: "ES004004",
    name: "Solitaire with Stone-Set Shoulders",
    nameTr: "Tektaş Yüzük, Kolu Taşlı",
    media: "es004004",
    collections: ["bridal"],
    summary: "A round stone in four square claws, with a line of small stones along each shoulder.",
    observed: ["Round centre stone", "Four square claws", "Small stones along the shoulders"],
    alt: "A square-claw solitaire ring with stone-set shoulders on white marble, peach roses behind.",
    atmosphere: "obsidian",
  }),
  piece({
    slug: "almond-claw-solitaire",
    code: "ES004002",
    name: "Almond-Claw Solitaire",
    nameTr: "Badem Tırnak Tektaş Yüzük",
    media: "es004002",
    collections: ["bridal"],
    summary: "A round stone held in four almond-shaped claws on a softly tapered band.",
    observed: ["Round centre stone", "Four almond-shaped claws", "Plain polished band"],
    alt: "A solitaire ring with four almond-shaped claws on a white background.",
    atmosphere: "obsidian",
  }),
  piece({
    slug: "princess-cut-halo-solitaire",
    code: "ES004009",
    name: "Princess-Cut Halo Solitaire",
    nameTr: "Prenses Kesim Tektaş Yüzük",
    media: "es004009",
    collections: ["bridal"],
    summary: "A square princess-cut stone in a square halo, on a stone-set band.",
    observed: ["Square princess-cut centre stone", "Square halo of small stones", "Stone-set band"],
    alt: "A princess-cut halo ring on white marble, peach roses behind.",
    atmosphere: "obsidian",
  }),
  piece({
    slug: "emerald-cut-halo-solitaire",
    code: "ES004010",
    name: "Emerald-Cut Halo Solitaire",
    nameTr: "Emerald Kesim Tektaş Yüzük",
    media: "es004010",
    collections: ["bridal"],
    summary: "A rectangular step-cut stone in a halo, on a stone-set band.",
    observed: ["Rectangular step-cut centre stone", "Halo of small stones", "Stone-set band"],
    alt: "An emerald-cut halo ring on white marble, peach roses behind.",
    atmosphere: "obsidian",
  }),
  piece({
    slug: "five-stone-diamond-band",
    code: "ES004012",
    name: "Five-Stone Diamond Band",
    nameTr: "Pırlanta Beştaş Alyans",
    media: "es004012",
    collections: ["bridal", "bands"],
    summary: "Five stones set in a row across the top of a slim band.",
    observed: ["Five stones set in a row", "Slim polished band"],
    alt: "A five-stone band ring on white marble, peach roses behind.",
    atmosphere: "obsidian",
  }),

  // ---------- Coloured stones ----------
  piece({
    slug: "oval-emerald-ring",
    code: "ES004006",
    name: "Oval Emerald Ring",
    nameTr: "Oval Zümrüt Yüzük",
    media: "es004006",
    collections: ["colour"],
    summary: "An oval green emerald held in four claws, with a round white stone on each side.",
    observed: ["Oval green centre stone", "A round white stone on each side", "Polished band"],
    alt: "An oval emerald ring with a white stone on each side, on white marble, peach roses behind.",
    atmosphere: "emerald",
  }),
  piece({
    slug: "oval-ruby-ring",
    code: "ES004014",
    name: "Oval Ruby Ring",
    nameTr: "Oval Yakut Yüzük",
    media: "es004014",
    collections: ["colour"],
    summary: "A red ruby in claws, with a round white stone on each side.",
    observed: ["Red centre stone", "A round white stone on each side", "Polished band"],
    alt: "A ruby ring with a white stone on each side, on white marble, peach roses behind.",
    atmosphere: "obsidian",
  }),
  piece({
    slug: "blue-topaz-drop-ring",
    code: "GR003003",
    name: "Blue Topaz Drop Ring",
    nameTr: "Damla Blue Topaz Yüzük",
    media: "gr003003",
    collections: ["colour"],
    summary: "A pear-shaped blue topaz set between crossing rose-coloured bands lined with small stones.",
    observed: ["Pear-shaped blue centre stone", "Crossing rose-coloured bands", "Small stones along the bands", "585 hallmark on the band"],
    alt: "A rose-gold crossover ring with a pear-shaped blue topaz on marble beside pink roses.",
    atmosphere: "ivory",
  }),
  piece({
    slug: "v-stern-ring",
    code: "GR003002",
    name: "V Stern Ring",
    nameTr: "V Stern Yüzük",
    media: "gr003002",
    collections: ["colour", "statement"],
    summary: "A V-shaped band lined with small stones, two orange pear-shaped stones and a round white stone at its point.",
    observed: ["V-shaped band set with small stones", "Two orange pear-shaped stones", "Round white stone at the point", "ARDEM engraved inside the band"],
    alt: "A V-shaped ring with two orange pear stones and a white centre stone, ARDEM engraved inside the band, on marble.",
    atmosphere: "obsidian",
  }),

  // ---------- Statement pieces ----------
  piece({
    slug: "star-ring",
    code: "GR003001",
    name: "Star Ring",
    nameTr: "Çoklu Yıldız Yüzük",
    media: "gr003001",
    collections: ["statement"],
    summary: "An open band of stars, polished yellow-gold stars alternating with stone-set ones.",
    observed: ["Open band of stars", "Polished yellow-gold stars", "Stars set with small stones", "585 hallmark inside the band"],
    alt: "A yellow-gold ring of polished and stone-set stars on marble, pink roses behind.",
    atmosphere: "ivory",
    loupeAt: "star",
  }),
  piece({
    slug: "oval-lattice-diamond-ring",
    code: "ES004011",
    name: "Oval Lattice Diamond Ring",
    nameTr: "Oval Kafes Model Pırlanta Yüzük",
    media: "es004011",
    collections: ["statement"],
    summary: "A large oval lattice of yellow gold, set with small stones along every strand.",
    observed: ["Large oval lattice top", "Yellow-gold metal", "Small stones set along the lattice"],
    alt: "A large oval yellow-gold lattice ring set with small stones, on marble, peach roses behind.",
    atmosphere: "ivory",
  }),
  piece({
    slug: "baguette-double-halo-ring",
    code: "ES004015",
    name: "Baguette Double-Halo Ring",
    nameTr: "Ayrık Kollu 2 Çerçeveli Baget Yüzük",
    media: "es004015",
    collections: ["statement"],
    summary: "Baguette-cut stones at the centre, framed twice, on a split stone-set band.",
    observed: ["Baguette-cut stones at the centre", "Two cushion-shaped frames of small stones", "Split shoulders"],
    alt: "A baguette ring with a double halo and split shoulders on white marble, peach roses behind.",
    atmosphere: "obsidian",
  }),
  piece({
    slug: "square-cluster-ring",
    code: "ES004008",
    name: "Square Cluster Ring",
    nameTr: "Kare Montür Fantezi Yüzük",
    media: "es004008",
    collections: ["statement"],
    summary: "A cluster of small stones gathered in a cushion-shaped mount with a halo border.",
    observed: ["Cluster of small stones in a cushion-shaped mount", "Halo border", "Stone-set shoulders"],
    alt: "A cushion-shaped cluster ring on white marble, peach roses behind.",
    atmosphere: "obsidian",
  }),
  piece({
    slug: "twin-bar-t-ring",
    code: "ES004007",
    name: "Twin-Bar T Ring",
    nameTr: "T Yüzük",
    media: "es004007",
    collections: ["statement"],
    summary: "An open band ending in two parallel bars, each set with a line of small stones.",
    observed: ["Open band", "Two parallel bars set with small stones"],
    alt: "An open ring with two parallel stone-set bars on white marble, peach roses behind.",
    atmosphere: "obsidian",
  }),
  piece({
    slug: "crossover-diamond-ring",
    code: "AR002402",
    name: "Crossover Diamond Ring",
    nameTr: "Çapraz Bantlı Pırlanta Yüzük",
    media: "ar002402",
    collections: ["statement", "bands"],
    summary: "Several stone-set bands that loop and cross around the finger.",
    observed: ["Several stone-set bands", "Bands that loop and cross over the top"],
    alt: "A ring of several looping stone-set bands on white marble, peach roses behind.",
    atmosphere: "obsidian",
  }),

  // ---------- Bands & bracelets ----------
  piece({
    slug: "su-yolu-tennis-bracelet",
    code: "ES004013",
    name: "Su Yolu Tennis Bracelet",
    nameTr: "Su Yolu Bilezik",
    media: "es004013",
    collections: ["bands"],
    summary: "A single unbroken line of round stones, all the way around the wrist.",
    observed: ["A single line of round stones", "Clasp at the top"],
    alt: "A line bracelet of round stones laid on a white marble block, peach roses behind.",
    atmosphere: "obsidian",
  }),
];

export const collections: Collection[] = [
  {
    slug: "bridal",
    name: "Bridal",
    line: "Solitaires for the promise, and a band for every day after it.",
    cover: "oval-solitaire-stone-set-shoulders",
  },
  {
    slug: "colour",
    name: "Coloured Stones",
    line: "Emerald, ruby, blue topaz and orange pear stones, each set off with white stones.",
    cover: "oval-ruby-ring",
  },
  {
    slug: "statement",
    name: "Statement Pieces",
    line: "Lattices, stars, crossing bands and double halos for the evenings that ask for more.",
    cover: "oval-lattice-diamond-ring",
  },
  {
    slug: "bands",
    name: "Bands & Bracelets",
    line: "Lines of stones for the hand and the wrist.",
    cover: "su-yolu-tennis-bracelet",
  },
];

export function getPiece(slug: string) {
  return pieces.find((p) => p.slug === slug);
}

export function getCollection(slug: string) {
  return collections.find((c) => c.slug === slug);
}

export function piecesIn(slug: CollectionSlug) {
  return pieces.filter((p) => p.collections.includes(slug));
}

export function homeCollection(piece: Piece) {
  return getCollection(piece.collections[0])!;
}
