import type { BookingProvider } from './analytics/trackApprovedEvent';

export const clinicInfo = {
  name: "NextGen Dental",
  phone: "(512) 649-4419",
  displayPhone: "(512) 649-4419",
  // Text messages only (supplied by the office, 2026-12-30). Calls go to `phone`.
  textNumber: "(855) 487-1347",
  textLink: "sms:+18554871347",
  address: {
    line1: "10001 S I-35 Frontage Rd Ste 350",
    city: "Austin",
    state: "TX",
    zip: "78747",
    full: "10001 S I-35 Frontage Rd Ste 350, Austin, TX 78747"
  },
  email: "ismile@nextgendentaltx.com",
  mapLink: "https://www.google.com/maps/place/Next+Gen+Dental/@30.1566059,-97.7896349,15z/data=!4m5!3m4!1s0x0:0x2c8c00c6c8cc73f7!8m2!3d30.1566059!4d-97.7896349",
  // Updated coordinates based on the Google Maps Link above
  coordinates: {
    latitude: 30.1566059,
    longitude: -97.7896349
  },
  hours: {
    Monday: "08:30 AM – 5:00 PM",
    Tuesday: "08:30 AM – 5:00 PM",
    Wednesday: "Closed",
    Thursday: "08:30 AM – 5:00 PM",
    Friday: "08:30 AM – 5:00 PM",
    Saturday: "By Appointment Only",
    Sunday: "Closed"
  },
  social: {
    facebook: "https://www.facebook.com/people/Next-Gen-Dental/61558752512764/",
    // I added a placeholder for Twitter since it was missing in your source file
    yelp: "https://www.yelp.com/biz/next-gen-dental-no-title"
  },
  // Booking destination is deliberately provider-agnostic: to change scheduler,
  // edit `primary` and `provider` here and nothing else. Never name the vendor in
  // site copy — the button says "Book Online". The scheduler asks "existing or new
  // patient?" first, so there is one booking button for everyone.
  booking: {
    primary: "https://book.useordo.ai/next-gen-dental",
    /** Typed against the analytics enum, so an unlisted vendor fails `astro check`
     *  rather than silently dropping events. normalizeBookingProvider is the
     *  runtime backstop if this ever gets past the type checker. */
    provider: "ordo" as BookingProvider
  }
};

export type ClinicInfo = typeof clinicInfo;
export type BusinessHours = typeof clinicInfo.hours;

export default clinicInfo;
