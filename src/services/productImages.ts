import khamrah from '../../img/png/khamrah.png'
import qahwa from '../../img/png/khamrah_qahwa.png'
import club from '../../img/png/club_de_nuit_intense.png'
import supremacy from '../../img/png/supremacy_colector_edition.png'
import hawas from '../../img/png/hawas_ice.png'
import stronger from '../../img/png/stronger_with_you_intensely.png'
import y from '../../img/png/y_ves_saint_laurent.png'
import male from '../../img/png/le_male_elixir.png'
import bleu from '../../img/png/blue_chanel.png'
import valentino from '../../img/png/uomo_valentino_born_in_roma.png'
import naxos from '../../img/png/naxos.png'
import angels from '../../img/png/angels_share.png'
import althair from '../../img/png/althair.png'
import aventus from '../../img/png/adventus_creed.png'
import bois from '../../img/png/bois_imperial.png'

const productImages: Record<string, string> = {
  Khamrah: khamrah,
  'Khamrah Qahwa': qahwa,
  'Club de Nuit Intense Man': club,
  "Supremacy Collector's Edition": supremacy,
  'Hawas Ice': hawas,
  'Stronger With You Intensely': stronger,
  'Y Eau de Parfum': y,
  'Le Male Elixir': male,
  'Bleu de Chanel EDP': bleu,
  'Uomo Born In Roma Intense': valentino,
  Naxos: naxos,
  "Angels' Share": angels,
  'Althaïr': althair,
  Aventus: aventus,
  'Bois Impérial': bois,
}

export function imageForProduct(name: string): string | undefined {
  return productImages[name]
}
