Mountain Bike Morocco tour page update

This update changes the FAQ accordion styling to match the supplied screenshot, replaces the tour enquiry pill with a WhatsApp availability button, and makes tour closing CTA headings white.

Apply on macOS:
1. Move this ZIP into the mountain-biking-morocco project folder (or leave it in Downloads).
2. In Terminal, run: unzip -o ~/Downloads/tour-faq-whatsapp-update.zip -d /Users/usr/mountainbike-morocco/mountain-biking-morocco

If your project folder is in another location, change the destination after -d to that folder. Then restart the Next.js dev server and refresh the tour page.

The ZIP contains globals.css and only the tour page.tsx files that need the WhatsApp button markup. FAQ and CTA color styles apply across tour pages through globals.css.
