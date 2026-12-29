export type VilleData = {
  id: string;
  name: string;
  description: string;
  context: string;
  seoTitle: string;
  seoDescription: string;
};

export const villesData: Record<string, VilleData> = {
  "angers": {
    id: "angers",
    name: "Angers",
    description: "Devis pour tous vos travaux de maintenance et dépannage à Angers.",
    context: "Préfecture du Maine-et-Loire, Angers est aussi la ville où se trouve notre équipe, place Jean Vilar : c'est depuis ici que nous organisons l'ensemble de nos interventions dans le département. En centre-ville, précisez les possibilités de stationnement et l’étage pour le transport du matériel.",
    seoTitle: "Dépannage Angers | Plombier, Électricien, Chauffagiste",
    seoDescription: "Devis pour tous vos travaux de maintenance et dépannage à Angers. En centre-ville, précisez les possibilités de stationnement et l’étage pour le transport du matériel.",
  },
  "cholet": {
    id: "cholet",
    name: "Cholet",
    description: "Devis pour tous vos travaux de maintenance et dépannage à Cholet.",
    context: "Sous-préfecture du Maine-et-Loire à l'ouest du département, au cœur du bassin du Choletais, Cholet fait partie de nos secteurs d'intervention en dehors de l'agglomération angevine. Pour regrouper des interventions dans le Choletais, listez les adresses et les créneaux communs.",
    seoTitle: "Dépannage Cholet | Plombier, Électricien, Chauffagiste",
    seoDescription: "Devis pour tous vos travaux de maintenance et dépannage à Cholet. Pour regrouper des interventions dans le Choletais, listez les adresses et les créneaux communs.",
  },
  "saumur": {
    id: "saumur",
    name: "Saumur",
    description: "Devis pour tous vos travaux de maintenance et dépannage à Saumur.",
    context: "Sous-préfecture du Maine-et-Loire au sud-est du département, au cœur du vignoble saumurois, Saumur et ses environs font partie de notre zone d'intervention élargie. Pour une location à Saumur, indiquez les horaires de départ et de remise des clés.",
    seoTitle: "Dépannage Saumur | Plombier, Électricien, Chauffagiste",
    seoDescription: "Devis pour tous vos travaux de maintenance et dépannage à Saumur. Pour une location à Saumur, indiquez les horaires de départ et de remise des clés.",
  },
  "avrille": {
    id: "avrille",
    name: "Avrillé",
    description: "Devis pour tous vos travaux de maintenance et dépannage à Avrillé.",
    context: "Commune de l'agglomération Angers Loire Métropole au nord-ouest d'Angers, Avrillé fait partie de notre périmètre d'intervention le plus proche de notre base. Pour un montage à Avrillé, précisez les dimensions du meuble et les accès à la pièce.",
    seoTitle: "Dépannage Avrillé | Plombier, Électricien, Chauffagiste",
    seoDescription: "Devis pour tous vos travaux de maintenance et dépannage à Avrillé. Pour un montage à Avrillé, précisez les dimensions du meuble et les accès à la pièce.",
  },
  "trelaze": {
    id: "trelaze",
    name: "Trélazé",
    description: "Devis pour tous vos travaux de maintenance et dépannage à Trélazé.",
    context: "Commune de l'agglomération Angers Loire Métropole à l'est d'Angers, connue pour son passé de bassin ardoisier, Trélazé fait partie de notre périmètre d'intervention le plus proche de notre base. Pour une fixation à Trélazé, indiquez la nature du mur et le poids à supporter.",
    seoTitle: "Dépannage Trélazé | Plombier, Électricien, Chauffagiste",
    seoDescription: "Devis pour tous vos travaux de maintenance et dépannage à Trélazé. Pour une fixation à Trélazé, indiquez la nature du mur et le poids à supporter.",
  },
  "les-ponts-de-ce": {
    id: "les-ponts-de-ce",
    name: "Les Ponts-de-Cé",
    description: "Devis pour tous vos travaux de maintenance et dépannage aux Ponts-de-Cé.",
    context: "Commune de l'agglomération Angers Loire Métropole au sud d'Angers, bâtie sur plusieurs bras de la Loire, Les Ponts-de-Cé font partie de notre périmètre d'intervention le plus proche de notre base. Pour un dépannage aux Ponts-de-Cé, précisez le quartier et le point d’accès au bâtiment.",
    seoTitle: "Dépannage Les Ponts-de-Cé | Plombier, Électricien, Chauffagiste",
    seoDescription: "Devis pour tous vos travaux de maintenance et dépannage aux Ponts-de-Cé. Pour un dépannage aux Ponts-de-Cé, précisez le quartier et le point d’accès au bâtiment.",
  },
  "beaucouze": {
    id: "beaucouze",
    name: "Beaucouzé",
    description: "Devis pour tous vos travaux de maintenance et dépannage à Beaucouzé.",
    context: "Commune de l'agglomération Angers Loire Métropole à l'ouest d'Angers, Beaucouzé fait partie de notre périmètre d'intervention le plus proche de notre base. Pour un local commercial à Beaucouzé, indiquez les horaires de fermeture et les contraintes de livraison.",
    seoTitle: "Dépannage Beaucouzé | Plombier, Électricien, Chauffagiste",
    seoDescription: "Devis pour tous vos travaux de maintenance et dépannage à Beaucouzé. Pour un local commercial à Beaucouzé, indiquez les horaires de fermeture et les contraintes de livraison.",
  }
};

export const getVillesList = () => Object.values(villesData);
