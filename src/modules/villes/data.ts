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
    description: "Intervention rapide pour tous vos travaux de maintenance et dépannage à Angers.",
    context: "Préfecture du Maine-et-Loire, Angers est aussi la ville où se trouve notre équipe, place Jean Vilar : c'est depuis ici que nous organisons l'ensemble de nos interventions dans le département.",
    seoTitle: "Dépannage Angers | Plombier, Électricien, Chauffagiste - Dépannage 49",
    seoDescription: "Entreprise multiservices de maintenance technique à Angers. Dépannage d'urgence 7j/7 en plomberie, électricité, chauffage, serrurerie et vitrerie.",
  },
  "cholet": {
    id: "cholet",
    name: "Cholet",
    description: "Intervention rapide pour tous vos travaux de maintenance et dépannage à Cholet.",
    context: "Sous-préfecture du Maine-et-Loire à l'ouest du département, au cœur du bassin du Choletais, Cholet fait partie de nos secteurs d'intervention en dehors de l'agglomération angevine.",
    seoTitle: "Dépannage Cholet | Plombier, Électricien, Chauffagiste - Dépannage 49",
    seoDescription: "Entreprise multiservices de maintenance technique intervenant à Cholet. Dépannage d'urgence 7j/7 en plomberie, électricité, chauffage, serrurerie et vitrerie.",
  },
  "saumur": {
    id: "saumur",
    name: "Saumur",
    description: "Intervention rapide pour tous vos travaux de maintenance et dépannage à Saumur.",
    context: "Sous-préfecture du Maine-et-Loire au sud-est du département, au cœur du vignoble saumurois, Saumur et ses environs font partie de notre zone d'intervention élargie.",
    seoTitle: "Dépannage Saumur | Plombier, Électricien, Chauffagiste - Dépannage 49",
    seoDescription: "Entreprise multiservices de maintenance technique intervenant à Saumur. Dépannage d'urgence 7j/7 en plomberie, électricité, chauffage, serrurerie et vitrerie.",
  },
  "avrille": {
    id: "avrille",
    name: "Avrillé",
    description: "Intervention rapide pour tous vos travaux de maintenance et dépannage à Avrillé.",
    context: "Commune de l'agglomération Angers Loire Métropole au nord-ouest d'Angers, Avrillé fait partie de notre périmètre d'intervention le plus proche de notre base.",
    seoTitle: "Dépannage Avrillé | Plombier, Électricien, Chauffagiste - Dépannage 49",
    seoDescription: "Entreprise multiservices de maintenance technique intervenant à Avrillé. Dépannage d'urgence 7j/7 en plomberie, électricité, chauffage, serrurerie et vitrerie.",
  },
  "trelaze": {
    id: "trelaze",
    name: "Trélazé",
    description: "Intervention rapide pour tous vos travaux de maintenance et dépannage à Trélazé.",
    context: "Commune de l'agglomération Angers Loire Métropole à l'est d'Angers, connue pour son passé de bassin ardoisier, Trélazé fait partie de notre périmètre d'intervention le plus proche de notre base.",
    seoTitle: "Dépannage Trélazé | Plombier, Électricien, Chauffagiste - Dépannage 49",
    seoDescription: "Entreprise multiservices de maintenance technique intervenant à Trélazé. Dépannage d'urgence 7j/7 en plomberie, électricité, chauffage, serrurerie et vitrerie.",
  },
  "les-ponts-de-ce": {
    id: "les-ponts-de-ce",
    name: "Les Ponts-de-Cé",
    description: "Intervention rapide pour tous vos travaux de maintenance et dépannage aux Ponts-de-Cé.",
    context: "Commune de l'agglomération Angers Loire Métropole au sud d'Angers, bâtie sur plusieurs bras de la Loire, Les Ponts-de-Cé font partie de notre périmètre d'intervention le plus proche de notre base.",
    seoTitle: "Dépannage Les Ponts-de-Cé | Plombier, Électricien, Chauffagiste - Dépannage 49",
    seoDescription: "Entreprise multiservices de maintenance technique intervenant aux Ponts-de-Cé. Dépannage d'urgence 7j/7 en plomberie, électricité, chauffage, serrurerie et vitrerie.",
  },
  "beaucouze": {
    id: "beaucouze",
    name: "Beaucouzé",
    description: "Intervention rapide pour tous vos travaux de maintenance et dépannage à Beaucouzé.",
    context: "Commune de l'agglomération Angers Loire Métropole à l'ouest d'Angers, Beaucouzé fait partie de notre périmètre d'intervention le plus proche de notre base.",
    seoTitle: "Dépannage Beaucouzé | Plombier, Électricien, Chauffagiste - Dépannage 49",
    seoDescription: "Entreprise multiservices de maintenance technique intervenant à Beaucouzé. Dépannage d'urgence 7j/7 en plomberie, électricité, chauffage, serrurerie et vitrerie.",
  }
};

export const getVillesList = () => Object.values(villesData);
