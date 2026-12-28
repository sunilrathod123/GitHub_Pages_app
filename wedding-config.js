/*
  Wedding invitation configuration.
  India local time: UTC+05:30.
*/
const WEDDING = {
  groomName: "Sunil",
  brideName: "Bhagyshri",

  weddingDateTime: "2027-03-14T19:00:00+05:30",
  dateDisplay: "Sunday, 14 March 2027",
  mainTime: "7:00 PM onwards",

  invitationMessage:
    "Two hearts, two families, and one beautiful journey. We would be honoured to have you with us as we begin our forever.",

  events: [
    {
      icon: "🌼",
      name: "Haldi",
      date: "Saturday, 13 March 2027",
      time: "6:00 PM onwards",
      description: "An evening of turmeric, laughter, love and blessings as we celebrate together."
    },
    {
      icon: "💍",
      name: "Wedding",
      date: "Sunday, 14 March 2027",
      time: "7:00 PM onwards",
      description: "Join us as we celebrate the beginning of our forever."
    }
  ],

  venueName: "Our Wedding Venue",
  venueAddress: "VRGG+7X2, Mundkheda",
  venueCity: "Maharashtra 424206, India",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=VRGG%2B7X2%2C+Mundkheda%2C+Maharashtra+424206",

  familySignature: "With blessings from our families",

  // Photos are loaded from assets/photo/photos.json.
  galleryManifest: "assets/photo/photos.json"
};
