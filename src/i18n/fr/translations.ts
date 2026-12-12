const frTranslations = {
  translation: {
    // Impressum Section
    impressum: {
      publisher: 'Éditeur',
      operatedBy: 'Ce site web est exploité par :',
      companyName: 'Twojo Software GmbH',
      addressLine1: 'c/o Haute école de Lucerne - Informatique',
      addressLine2: 'Smart-up Campus Zoug-Rotkreuz',
      street: 'Suurstoffi 1',
      cityCode: '6343 Rotkreuz',
      email: 'E-mail',
      commercialRegister: 'Registre du commerce'
    },
    // App Privacy Section
    appPrivacy: {
      title: 'Politique de confidentialité pour l\'application SPUFO',
      subtitle: 'Nous attachons une grande importance à la protection de vos données et souhaitons vous expliquer de manière transparente comment nous traitons vos informations.',
      permissions: {
        title: 'Permissions de l\'application',
        location: {
          title: 'Localisation',
          description: 'L\'application détermine la localisation pour les cas et les images.'
        },
        photos: {
          title: 'Photos',
          description: 'L\'application peut ajouter des images à la galerie.'
        },
        camera: {
          title: 'Caméra',
          description: 'L\'application accède à la caméra lors de la prise de photos.'
        }
      },
      processing: {
        title: 'Traitement et stockage des données',
        description: 'SPUFO enregistre les photos et les données des dossiers sur votre appareil. Aucun serveur central de SPUFO ne stocke ces données. L’application demande à iOS d’exclure ses documents de la sauvegarde iCloud. Vous pouvez transférer des fichiers par exportation ou via le partage de fichiers iOS. Selon les réglages de votre appareil, Apple peut recevoir des données de diagnostic et des rapports de plantage.'
      },
      localData: {
        title: 'Quelles données sont collectées et stockées localement sur votre appareil ?',
        photos: {
          title: 'Photos',
          description: 'Une fonction principale de l\'application est la capture et l\'édition d\'images de caméra.'
        },
        location: {
          title: 'Localisation',
          description: 'La localisation est stockée comme une paire de coordonnées dans les métadonnées des images de traces.'
        },
        device: {
          title: 'Modèle de smartphone',
          description: 'Le nom du modèle est stocké dans les métadonnées des images de traces.'
        },
        language: {
          title: 'Langue',
          description: 'L\'application s\'adapte automatiquement à la langue de l\'appareil. La langue peut être ajustée dans les paramètres.'
        },
        initials: {
          title: 'Initiales',
          description: 'Initiales de la personne utilisant l\'application.'
        },
        caseLifetime: {
          title: 'Durée de vie du cas',
          description: 'Après expiration de ce délai, le cas est supprimé au prochain démarrage de l\'application (standard 30 jours).'
        },
        caseData: {
          title: 'Données de cas',
          description: 'Les données de cas suivantes peuvent être collectées : désignation ESW, lieu, rue, victime (personne), date / heure, traitement (initiales), note, aperçus, photos d\'aperçu, photos de traces.'
        }
      },
      externalData: {
        title: 'Quelles données sont transmises à des tiers ?',
        googleMaps: {
          title: 'API Google Maps',
          description: 'Si vous utilisez la recherche d’adresses facultative, SPUFO transmet à Google le texte saisi, la langue, un identifiant de session et, si elle est disponible, votre position. Lorsque vous choisissez une suggestion, SPUFO envoie son identifiant à Google pour obtenir les détails de l’adresse. Vous pouvez aussi saisir l’adresse manuellement sans effectuer de recherche en ligne.'
        }
      },
      deletion: {
        title: 'Suppression des données',
        description: 'Toutes les données de l\'application sur votre appareil peuvent être supprimées à tout moment via les paramètres.'
      }
    }

  }
};

export default frTranslations;
