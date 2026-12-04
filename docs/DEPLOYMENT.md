# Εγκατάσταση και λειτουργία / Deployment and operation

## Apache / cPanel

Το αρχείο αποσυμπιέζεται στο document root, όπου δημιουργεί μόνο τον κατάλογο `seismoradio/`. Άφησε τους υπόλοιπους καταλόγους και το κεντρικό sitemap αμέτοχα. Επιβεβαίωσε TLS, δικαιώματα 0755 στους φακέλους και 0644 στα αρχεία, σερβίρισμα JavaScript ως `application/javascript` και πρόσβαση στα τοπικά αρχεία assets. Τα `.htaccess` περιλαμβάνουν ρυθμίσεις τύπων περιεχομένου και caching του JSON. Μετά την έγκριση δημοσίευσης έλεγξε τις δύο γλωσσικές διαδρομές και τις Open Graph εικόνες μέσω του εργαλείου προεπισκόπησης του Facebook.

Extract into the domain's document root. The package creates the `seismoradio/` subtree. Check HTTPS, permissions (typically 0755 directories and 0644 files), JavaScript MIME type and local assets. The application-specific sitemap can be submitted independently. Confirm Open Graph using Facebook's sharing tool after authorized publication.

## Κοινός συλλέκτης SeedLink / shared collector

Η στατική λειτουργία δοκιμάζει απευθείας SeedLink μόνο όσο χρειάζεται. Ο προαιρετικός συλλέκτης εξυπηρετεί όλους τους επισκέπτες από κοινή προσωρινή αποθήκευση σε JSON. Ενεργοποίησέ τον αν χρειάζεται σταθερή ροή από EarthScope και EPOS χωρίς ξεχωριστή σύνδεση ανά επισκέπτη. Χρειάζεται Python 3.11+, διαθέσιμο DNS και εξερχόμενο TCP 18000 προς τις προκαθορισμένες πηγές. Οι διαδρομές του browser χρησιμοποιούν WSS/HTTPS. Το εγγενές SeedLink v3 του συλλέκτη μεταφέρει δημόσιες κυματομορφές μέσω TCP χωρίς διαπιστευτήρια.

The optional collector requires Python 3.11+, outbound DNS and TCP 18000 to its fixed upstreams, EarthScope and EPOS France. It writes one atomic cache file below the web directory. It opens no listener and accepts no user-supplied target, selector or URL. Use an unprivileged user with write access to the cache directory.

```bash
cd /path/to/public_html/seismoradio
python3 tools/relay.py --out "$PWD/api/latest.json"
```

Για συνεχή λειτουργία, πέρασε αυτή την εντολή σε εποπτευόμενη υπηρεσία του χρήστη cPanel ή ζήτησε από τον διαχειριστή WHM να τη ρυθμίσει με `Restart=on-failure`. Το αρχείο κλειδώματος αποτρέπει δεύτερη διεργασία για τον ίδιο κατάλογο. Αν η φιλοξενία δεν επιτρέπει παρατεταμένη διεργασία ή το TCP 18000, η στατική έκδοση παραμένει λειτουργική μέσω των υποστηριζόμενων διαδρομών του browser και της ιστορικής εφεδρείας. Στο `api/latest.json` έλεγξε ότι λαμβάνονται νέα χρονικά παράθυρα. Έπειτα στο UI έλεγξε την ηλικία, την κάλυψη και την προέλευση κάθε σταθμού. Άδειο JSON σημαίνει ότι ο συλλέκτης δεν έχει ακόμα παράθυρο προς δημοσίευση.

Use a supervised process if continuous collection is desired. The JSON is written after a window becomes available, and the browser validates coverage independently. When direct and shared SeedLink are unavailable, the application clearly identifies retained or historic data. The optional collector cannot be confirmed operational until the target host permits its outbound connection.

## Υποστήριξη / Support

Η ζωντανή ρύθμιση προαιρετικής υποστήριξης χρησιμοποιεί πραγματικούς δημόσιους προορισμούς και τα αντίστοιχα QR της Σεισμορουλέτας. Η διαχείριση γίνεται στο `src/support-config.js`. [Οδηγίες ενεργοποίησης και απενεργοποίησης](SUPPORT.md).

The same public production destinations power both locales. See [SUPPORT.md](SUPPORT.md) for per-method configuration. PayPal ships disabled.

## Αναβάθμιση / Upgrade

Πάρε αντίγραφο του υπάρχοντος καταλόγου `seismoradio/` και αποσυμπίεσε το `SEISMORADIO-v1.0.0-cPanel-upgrade.zip` στο ίδιο document root από το οποίο εγκατέστησες την προηγούμενη v1.0.0. Το ZIP περιλαμβάνει ήδη τον φάκελο `seismoradio/`. Αντικατέστησε τα αρχεία που περιλαμβάνονται στο ZIP και διατήρησε τυχόν δικές σου εγκεκριμένες τιμές προορισμών στο `src/support-config.js`. Επιβεβαίωσε ότι το PayPal έχει `enabled: false`. Ο συλλέκτης διατηρεί το υπάρχον `api/latest.json`.

Back up the current `seismoradio/` directory, then extract the upgrade ZIP into the same document root used for the previous v1.0.0. The archive is relative to that root and omits the running `api/latest.json` cache. Reapply any deliberate local support settings, keeping PayPal disabled.
