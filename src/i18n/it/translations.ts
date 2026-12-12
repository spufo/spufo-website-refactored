const itTranslations = {
  translation: {
    // Impressum Section
    impressum: {
      publisher: 'Editore',
      operatedBy: 'Questo sito web è gestito da:',
      companyName: 'Twojo Software GmbH',
      addressLine1: 'c/o Hochschule Luzern - Informatik',
      addressLine2: 'Smart-up Campus Zug-Rotkreuz',
      street: 'Suurstoffi 1',
      cityCode: '6343 Rotkreuz',
      email: 'E-Mail',
      commercialRegister: 'Registro delle imprese'
    },
    // App Privacy Section
    appPrivacy: {
      title: 'Informativa sulla privacy per l\'app SPUFO',
      subtitle: 'Diamo grande importanza alla protezione dei tuoi dati e desideriamo spiegarti in modo trasparente come trattiamo le tue informazioni.',
      permissions: {
        title: 'Permessi dell\'app',
        location: {
          title: 'Posizione',
          description: 'L\'app determina la posizione per i casi e le immagini.'
        },
        photos: {
          title: 'Foto',
          description: 'L\'app può aggiungere immagini alla galleria.'
        },
        camera: {
          title: 'Fotocamera',
          description: 'L\'app accede alla fotocamera durante la cattura delle foto.'
        }
      },
      processing: {
        title: 'Elaborazione e archiviazione dei dati',
        description: 'SPUFO salva le foto e i dati dei casi sul dispositivo. Non esiste un server centrale di SPUFO per questi dati. L’app chiede a iOS di escludere i propri documenti dal backup di iCloud. Puoi trasferire i file tramite l’esportazione o la condivisione file di iOS. A seconda delle impostazioni del dispositivo, Apple può ricevere dati diagnostici e segnalazioni di arresti anomali.'
      },
      localData: {
        title: 'Quali dati vengono raccolti e memorizzati localmente sul tuo dispositivo?',
        photos: {
          title: 'Foto',
          description: 'Una funzione principale dell\'app è la cattura e la modifica di immagini della fotocamera.'
        },
        location: {
          title: 'Posizione',
          description: 'La posizione viene memorizzata come coppia di coordinate nei metadati delle immagini di traccia.'
        },
        device: {
          title: 'Modello dello smartphone',
          description: 'Il nome del modello viene memorizzato nei metadati delle immagini di traccia.'
        },
        language: {
          title: 'Lingua',
          description: 'L\'app si adatta automaticamente alla lingua del dispositivo. La lingua può essere regolata nelle impostazioni.'
        },
        initials: {
          title: 'Iniziali',
          description: 'Iniziali della persona che utilizza l\'app.'
        },
        caseLifetime: {
          title: 'Durata del caso',
          description: 'Dopo la scadenza di questo periodo, il caso viene eliminato al prossimo avvio dell\'app (standard 30 giorni).'
        },
        caseData: {
          title: 'Dati del caso',
          description: 'Possono essere raccolti i seguenti dati del caso: designazione ESW, luogo, strada, vittima (persona), data / ora, elaborazione (iniziali), nota, panorami, foto di panoramica, foto di traccia.'
        }
      },
      externalData: {
        title: 'Quali dati vengono trasmessi a terzi?',
        googleMaps: {
          title: 'API Google Maps',
          description: 'Se usi la ricerca facoltativa degli indirizzi, SPUFO invia a Google il testo inserito, la lingua, un identificativo di sessione e, se disponibile, la tua posizione. Quando selezioni un suggerimento, l’app ne invia l’identificativo a Google per ottenere i dettagli dell’indirizzo. Puoi anche inserire l’indirizzo a mano senza usare la ricerca online.'
        }
      },
      deletion: {
        title: 'Eliminazione dei dati',
        description: 'Tutti i dati dell\'app sul tuo dispositivo possono essere eliminati in qualsiasi momento tramite le impostazioni.'
      }
    }

  }
};

export default itTranslations;
