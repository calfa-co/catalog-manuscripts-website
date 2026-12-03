/*
 * Names of the record fields, in the order they are listed.
 */

export const FIELD_LABELS: Record<
  string,
  string
> = {
  titre: 'Title',
  reference: 'Reference',
  genre_id: 'Genre',

  nb_pages: 'Pages',
  dimensions: 'Dimensions',
  mise_en_page: 'Layout',
  details_ecriture: 'Script',
  types_cahiers: 'Quires',

  matiere_principale_id:
    'Primary material',

  details_matiere:
    'Material details',

  nb_lignes: 'Lines',
  reliure: 'Binding',

  etat_conservation:
    'Condition',

  encre: 'Ink',

  page_garde_parchemin:
    'Parchment flyleaf',

  pages_blanches:
    'Blank pages',

  details_date:
    'Date details',

  lieu_copie:
    'Place of copying',

  copiste: 'Scribe',

  auteur: 'Author',

  traducteur:
    'Translator',

  correcteur:
    'Corrector',

  possesseur:
    'Owner',

  commanditaire:
    'Commissioner',

  relieur:
    'Binder',

  enlumineur:
    'Illuminator',

  lettrines:
    'Decorated initials',

  initiales:
    'Initials',

  enluminures_marginales:
    'Marginal illumination',

  images:
    'Illustrations',

  table_canons_1:
    'Canon tables I',

  table_canons_2:
    'Canon tables II',

  decorations:
    'Decoration',

  contenu:
    'Contents',

  titres_texte:
    'Text titles',

  colophon:
    'Colophon',

  informations_diverses:
    'Additional information',

  champ_libre:
    'Additional notes',
}


export function getFieldLabel(
  field: string,
): string {
  return FIELD_LABELS[field] || field
}
