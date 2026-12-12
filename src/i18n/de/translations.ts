const deTranslations = {
  translation: {
    // Impressum Section
    impressum: {
      publisher: 'Impressum',
      operatedBy: 'Diese Webseite wird betrieben durch',
      companyName: 'Twojo Software GmbH',
      addressLine1: 'c/o Hochschule Luzern - Informatik',
      addressLine2: 'Smart-up Campus Zug-Rotkreuz',
      street: 'Suurstoffi 1',
      cityCode: '6343 Rotkreuz',
      email: 'E-Mail',
      commercialRegister: 'Handelsregister-Nr'
    },

    // App Privacy Section
    appPrivacy: {
      title: 'Datenschutzerklärung für die SPUFO App',
      subtitle: 'Wir legen grossen Wert auf den Schutz Ihrer Daten und möchten Ihnen daher transparent machen, wie wir mit Ihren Informationen umgehen.',
      permissions: {
        title: 'App Berechtigungen',
        location: {
          title: 'Standort',
          description: 'Die App ermittelt den Standort für Fälle und Bilder.'
        },
        photos: {
          title: 'Fotos',
          description: 'Die App kann Bilder zur Galerie hinzufügen.'
        },
        camera: {
          title: 'Kamera',
          description: 'Die App greift beim Fotografieren auf die Kamera zu.'
        }
      },
      processing: {
        title: 'Datenverarbeitung und -speicherung',
        description: 'SPUFO speichert Fotos und Falldaten lokal auf Ihrem Gerät. Es gibt keinen zentralen SPUFO-Server für diese Daten. Die App fordert iOS auf, ihre Dokumente vom iCloud-Backup auszuschliessen. Über den Export oder die iOS-Dateifreigabe können Dateien auf andere Geräte übertragen werden. Je nach Geräteeinstellungen kann Apple Diagnose- und Absturzdaten erhalten.'
      },
      localData: {
        title: 'Welche Daten werden lokal auf Ihrem Gerät erfasst und gespeichert?',
        photos: {
          title: 'Fotos',
          description: 'Eine Kernfunktion der App ist das Erfassen und Bearbeiten von Kameraaufnahmen.'
        },
        location: {
          title: 'Standort',
          description: 'Der Standort wird als Koordinatenpaar bei Spurbildern in den Metadaten hinterlegt.'
        },
        device: {
          title: 'Smartphone-Modell',
          description: 'Der Modell Name wird in den Metadaten der Spurbildern hinterlegt.'
        },
        language: {
          title: 'Sprache',
          description: 'Die App passt sich automatisch der Gerätesprache an. Die Sprache kann in den Einstellungen angepasst werden.'
        },
        initials: {
          title: 'Kürzel',
          description: 'Kürzel der Person, welche die App verwendet.'
        },
        caseLifetime: {
          title: 'Fall-Lebensdauer',
          description: 'Nach Ablauf dieser Zeit wird der Fall beim nächsten App Start gelöscht (Standard 30 Tage).'
        },
        caseData: {
          title: 'Falldaten',
          description: 'Folgende Falldaten können erfasst werden: ESW Bezeichnung, Ort, Strasse, Geschädigt (Person), Datum / Zeit, Sachbearbeitung (Kürzel), Notiz, Übersichten, Übersichtsfotos, Spurfotos.'
        }
      },
      externalData: {
        title: 'Welche Daten werden an Externe übermittelt?',
        googleMaps: {
          title: 'Google Maps API',
          description: 'Bei der optionalen Adresssuche übermittelt SPUFO den eingegebenen Suchtext, die Sprache, eine Sitzungskennung und, sofern verfügbar, den Standort an Google. Wenn Sie einen Vorschlag auswählen, wird dessen Kennung an Google gesendet, um die Adressdetails abzurufen. Sie können die Adresse auch ohne Online-Suche von Hand eingeben.'
        }
      },
      deletion: {
        title: 'Löschung der Daten',
        description: 'Über die Einstellungen können jederzeit sämtliche App-Daten auf Ihrem Gerät gelöscht werden.'
      }
    }
  }
};

export default deTranslations;
