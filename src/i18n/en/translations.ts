const enTranslations = {
  translation: {
    // Impressum Section
    impressum: {
      publisher: 'Publisher',
      operatedBy: 'This website is operated by:',
      companyName: 'Twojo Software GmbH',
      addressLine1: 'c/o Hochschule Luzern - Informatik',
      addressLine2: 'Smart-up Campus Zug-Rotkreuz',
      street: 'Suurstoffi 1',
      cityCode: '6343 Rotkreuz',
      email: 'E-Mail',
      commercialRegister: 'Commercial Register'
    },

    // App Privacy Section
    appPrivacy: {
      title: 'Privacy Policy for the SPUFO App',
      subtitle: 'We place great value on the protection of your data and would like to be transparent with you about how we handle your information.',
      permissions: {
        title: 'App Permissions',
        location: {
          title: 'Location',
          description: 'The app determines the location for cases and images.'
        },
        photos: {
          title: 'Photos',
          description: 'The app can add images to the gallery.'
        },
        camera: {
          title: 'Camera',
          description: 'The app accesses the camera when taking photos.'
        }
      },
      processing: {
        title: 'Data Processing and Storage',
        description: 'SPUFO stores photos and case data locally on your device. There is no central SPUFO server for this data. The app asks iOS to exclude its documents from iCloud Backup. Files can be transferred using export or iOS File Sharing. Depending on your device settings, Apple may receive diagnostic data and crash reports.'
      },
      localData: {
        title: 'What data is collected and stored locally on your device?',
        photos: {
          title: 'Photos',
          description: 'A core function of the app is capturing and editing camera shots.'
        },
        location: {
          title: 'Location',
          description: 'The location is stored as coordinate pairs in the metadata of trace images.'
        },
        device: {
          title: 'Smartphone Model',
          description: 'The model name is stored in the metadata of trace images.'
        },
        language: {
          title: 'Language',
          description: 'The app automatically adapts to the device language. The language can be adjusted in the settings.'
        },
        initials: {
          title: 'Initials',
          description: 'Initials of the person using the app.'
        },
        caseLifetime: {
          title: 'Case Lifetime',
          description: 'After this time expires, the case is deleted at the next app start (standard 30 days).'
        },
        caseData: {
          title: 'Case Data',
          description: 'The following case data can be captured: ESW designation, location, street, damaged (person), date/time, processing (initials), note, overviews, overview photos, trace photos.'
        }
      },
      externalData: {
        title: 'What data is transmitted to external parties?',
        googleMaps: {
          title: 'Google Maps API',
          description: 'If you use the optional address search, SPUFO sends your search text, language, a session identifier and, when available, your location to Google. Selecting a suggestion sends its identifier to Google to retrieve the address details. You can enter the address manually without using the online search.'
        }
      },
      deletion: {
        title: 'Deletion of Data',
        description: 'All app data on your device can be deleted at any time via the settings.'
      }
    }
  }
};

export default enTranslations;
