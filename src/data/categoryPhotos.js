      /* Imagens de banner das categorias (já preparadas, ainda NÃO usadas no site).
   Só existem 4 ficheiros em src/assets/categories — o ficheiro antigo importava 10 imagens que não existiam
   (cremes.jpg, seruns.jpg…), o que partiria a compilação no dia em que alguém o importasse.
   As chaves são os ids de CATEGORIES (src/data/siteData.js). Para usar numa categoria:
   `import { CATEGORY_PHOTOS } from '../data/categoryPhotos.js'` e CATEGORY_PHOTOS[c.id]. */
import facial from '../assets/categories/cuidado-facial.jpg';
import corporais from '../assets/categories/cuidados-corporais.jpg';
import oral from '../assets/categories/higiene-oral.jpg';
import vitaminas from '../assets/categories/vitaminas-saude.jpg';

export const CATEGORY_PHOTOS = { facial, corporais, oral, vitaminas };
