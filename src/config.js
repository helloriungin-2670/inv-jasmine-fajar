// Konfigurasi Undangan Pernikahan — Jasmine & Fajar (Tema: The Hills)
export const INVITATION_CONFIG = {
  theme: 'The Hills',
  slug: 'inv-jasmine-fajar',

  api: {
    baseUrl: 'https://api.riungin.id',
    eventSlug: 'fajar-jasmine',
    eventName: 'Fajar & Jasmine',
  },

  couple: {
    displayOrder: 'bride-first',
    shortNames: 'Jasmine & Fajar',
    bride: {
      shortName: 'Jasmine',
      fullName: 'Jasmine Qur’ani',
      childLabel: 'Putri dari',
      parents: 'Bapak H. Kaelani A. Karim, S.E.\n& Ibu Hj. Husnurillah, S.Pd.',
    },
    groom: {
      shortName: 'Fajar',
      fullName: 'Achmad Fajar Akbar Sutrisno',
      childLabel: 'Putra dari',
      parents: 'Drs. Supardan & Tri Achiriani, S.Pd',
    },
  },

  event: {
    dateISO: '2027-01-09',
    timezone: 'Asia/Jakarta',
    startTimeISO: '2027-01-09T09:00:00+07:00',
    endTimeISO: '2027-01-09T14:00:00+07:00',
    dateLabelId: 'Sabtu, 9 Januari 2027',
    dateLabelEn: 'Saturday, 9 January 2027',
    shortDateId: '9 Januari 2027',
    akadTime: '09.00 WIB',
    resepsiTime: '11.00 – 14.00 WIB',
    venueName: 'Tangkuban Perahu Jami Mosque',
    venueArea: 'Jakarta Selatan',
    venueAddress: 'Masjid Jami Tangkuban Perahu, Guntur\nSetiabudi, Jakarta Selatan',
    mapsUrl: 'https://maps.app.goo.gl/Sbm4LEAZ1EL5Doap7',
  },

  gifts: {
    enabled: true,
    accounts: [
      {
        key: 'bank-jago',
        bankName: 'Bank Jago',
        accountNumber: '106648079437',
        accountHolder: "Jasmine Qur'ani",
      },
      {
        key: 'bank-bca',
        bankName: 'Bank BCA',
        accountNumber: '3000717303',
        accountHolder: 'Achmad Fajar Akbar Sutrisno',
      },
    ],
    physicalPhone: '0819-3202-6716',
    physicalAddress:
      'Jl. Mampang Prapatan XV No. 10KL, RT.12/RW.5, Duren Tiga, Pancoran, South Jakarta City, Jakarta 12760',
  },

  music: {
    enabled: true,
    title: 'For The First Time — The Script',
    src: '/assets/wedding-hills-music.mp3?v=20261211',
  },

  sections: {
    openingQuote: false,
    couple: true,
    celebration: true,
    countdownAndCalendar: true,
    loveStory: false,
    photoGallery: false,
    couplePhotos: false,
    weddingGift: true,
    dressCode: false,
    rsvp: true,
    wishes: true,
    timeline: false,
  },
};

export function getGoogleCalendarUrl() {
  const title = 'Pernikahan Jasmine & Fajar';
  const dates = '20270109T090000/20270109T140000';
  const location = `${INVITATION_CONFIG.event.venueName}, Jakarta Selatan`;
  const details =
    `Pernikahan ${INVITATION_CONFIG.couple.bride.fullName} (Jasmine) & ` +
    `${INVITATION_CONFIG.couple.groom.fullName} (Fajar) di ${INVITATION_CONFIG.event.venueName}. ` +
    `Akad Nikah: ${INVITATION_CONFIG.event.akadTime} | Resepsi: ${INVITATION_CONFIG.event.resepsiTime}. ` +
    `Lokasi: ${INVITATION_CONFIG.event.mapsUrl}`;

  return (
    'https://calendar.google.com/calendar/render?action=TEMPLATE' +
    `&text=${encodeURIComponent(title)}` +
    `&dates=${dates}` +
    '&ctz=Asia%2FJakarta' +
    `&location=${encodeURIComponent(location)}` +
    `&details=${encodeURIComponent(details)}`
  );
}
