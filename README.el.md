# SEISMORADIO v3.0.0 — The Infinite Orchestra ∞

36 κανάλια Infinite Orchestra, πέντε αυθεντικά κανάλια Classic Engine, 20 κανάλια χαλάρωσης, Offline βιβλιοθήκη 2.462 πραγματικών παραθύρων miniSEED και δίγλωσσο σεισμολογικό παρατηρητήριο.

[Ελληνικά](https://dos.gr/seismoradio/) · [English](https://dos.gr/seismoradio/en/) · [GitHub](https://github.com/dosgr/SEISMORADIO)

[Καθαρή εγκατάσταση και επαναφορά](docs/CLEAN-EL.md) · [Παρατηρητήριο](docs/OBSERVATORY-EL.md) · [Οδηγός Offline](docs/OFFLINE-EL.md) · [Μουσικός κατάλογος](docs/Music-Catalogue-EL-EN.md) · [English](README.md)

## Τεκμηρίωση προηγούμενων εκδόσεων

# SEISMORADIO — The Infinite Orchestra ∞ v3.0.0

21 κανάλια, 5 προγράμματα, νέα κοινή μουσική μηχανή Atlas. [Οδηγίες εγκατάστασης και χρήσης](docs/ATLAS-EL.md).

Το παρακάτω ιστορικό περιγράφει την προηγούμενη εγκατάσταση και τα αρχικά κανάλια.


**Έκδοση 2.0.2.** [Οδηγίες εγκατάστασης μέσω cPanel](INSTALL-cPanel.el.md) και [άδειες της νέας τράπεζας οργάνων](docs/INSTRUMENT-LICENSES.el.md).

Η μηχανή 2.0.2 επεκτείνει την ποικιλία με σταθερό ύφος και κλίμακα ανά σύνθεση, τροπικές καταλήξεις και δίωρη μνήμη. [Μουσικός σχεδιασμός και πηγές](docs/MUSIC-2.0.2.md) · [Συγκριτικά αποτελέσματα](docs/DIVERSITY-2.0.2.json).

**Infinite Music. One Planet.** Το Σεισμοράδιο μετατρέπει επαληθευμένες σεισμικές καταγραφές σε μουσική που συντίθεται στον browser. Η σεισμική ορχήστρα δείχνει από πού προέρχονται τα δεδομένα και πώς συμβάλλει κάθε σταθμός σε αυτό που ακούς.

[Ακρόαση στα ελληνικά](https://dos.gr/seismoradio/) · [Ακρόαση στα αγγλικά](https://dos.gr/seismoradio/en/) · [English documentation](README.md) · [Έκδοση GitHub v2.0.2](https://github.com/dosgr/SEISMORADIO/releases/tag/v2.0.2)

![Ελληνική εφαρμογή Σεισμοράδιο στην παραγωγή, με υδρόγειο, χειριστήρια μουσικής και σεισμογραφικούς σταθμούς](docs/screenshots/seismoradio-el.jpg)

## Πώς λειτουργεί

1. Ένας Web Worker αποκωδικοποιεί τις πρωτογενείς εγγραφές miniSEED, ελέγχει την ταυτότητα του σταθμού και την κάλυψη και υπολογίζει χαρακτηριστικά από επαληθευμένα παράθυρα 30 δευτερολέπτων. Ελέγχει για κενά, αντικρουόμενα δείγματα και μηδενικό σήμα.
2. Ο συνθέτης χρησιμοποιεί τη σχετική ενέργεια, τη φασματική φωτεινότητα, τις απότομες μεταβολές, τον παλμό και την τάση για να διαμορφώσει τον ρυθμό, τις συγχορδίες και την ένταση. Η μουσική εξελίσσεται με τον σπόρο της συνεδρίας και την κατάσταση του συνθέτη. Υπάρχουν πέντε κανάλια: **Relaxing Ambient**, **Cinematic Symphony**, **Electronic Space Music**, **Ελληνικά Παραδοσιακά** και **Ελληνικό Μπουζούκι**.
3. Το Web Audio προγραμματίζει τις νότες με ηχογραφημένα δείγματα από την τράπεζα FluidR3 GM και με συνθετικούς ήχους. Το AudioWorklet επεξεργάζεται την έξοδο. Η υδρόγειος χρησιμοποιεί WebGL, με εναλλακτική απεικόνιση Canvas.
4. Τα τεκμήρια περιλαμβάνουν πρωτογενείς εγγραφές, παράθυρα UTC, SHA-256, χαρακτηριστικά και συνθετικές παραμέτρους. Η επανεισαγωγή αναπαράγει την παρτιτούρα. Ο τελικός ήχος μπορεί να διαφέρει ανά browser ή συσκευή.

### Σεισμογραφικές πηγές

Η **Προτεραιότητα στην Ελλάδα** προτιμά σταθμούς εντός της χώρας. Το **Μόνο Ελλάδα** περιορίζει την επιλογή σε ελληνικούς σταθμούς. Η **Παγκόσμια ορχήστρα** διευρύνει την επιλογή. Η εφαρμογή διακρίνει πρόσφατες, καθυστερημένες, προσωρινά αποθηκευμένες και ιστορικές καταγραφές. Ο προαιρετικός συλλέκτης Python μοιράζει παρατηρήσεις SeedLink από κοινή προσωρινή μνήμη.

| Πάροχος | Ρόλος |
| --- | --- |
| [NOA / EIDA](https://eida.gein.noa.gr/) | Ελληνικά αρχεία και σταθμοί, μεταξύ άλλων στα δίκτυα [HL](https://doi.org/10.7914/SN/HL) και [HT](https://doi.org/10.7914/SN/HT) |
| [EarthScope](https://service.earthscope.org/fdsnws/) | Ελληνικά και διεθνή στιγμιότυπα FDSN και ροή SeedLink |
| [EPOS France](https://seismology.epos-france.fr/real-time-seedlink/) | Σταθμοί του [Κορινθιακού](https://doi.org/10.15778/RESIF.CL) |
| [GEOFON](https://doi.org/10.14470/TR560404) και [SCEDC](https://doi.org/10.7914/SN/CI) | Εφεδρικά στιγμιότυπα FDSN |

Περισσότερα για τα [δεδομένα και την επαλήθευση](docs/DATA.md), την [αρχιτεκτονική](docs/ARCHITECTURE.md) και την [έρευνα πεδίου](docs/FIELD-RESEARCH.el.md).

## Εγκατάσταση σε cPanel

1. Χρησιμοποίησε το πακέτο εγκατάστασης [SEISMORADIO-2.0.2-cPanel.zip](https://github.com/dosgr/SEISMORADIO/releases/download/v2.0.2/SEISMORADIO-2.0.2-cPanel.zip).
2. Κράτησε αντίγραφο ασφαλείας και αποσυμπίεσε το ZIP απευθείας μέσα στον κατάλογο `seismoradio/` μέσω του File Manager.
3. Άνοιξε τις διαδρομές `/seismoradio/` και `/seismoradio/en/` μέσω HTTPS. Για προαιρετική συνεχή συλλογή στον server, δες τις οδηγίες SeedLink με Python 3.11+ στον [οδηγό εγκατάστασης](docs/DEPLOYMENT.md).

Η στατική εγκατάσταση λειτουργεί χωρίς build στον server, βάση δεδομένων ή Node.js. Οι [ρυθμίσεις υποστήριξης](docs/SUPPORT.md) εξηγούν πώς ενεργοποιούνται οι προαιρετικές επιλογές δωρεάς.

## Έλεγχοι και άδειες

- **Έλεγχοι 2.0.2** — [Αναφορά δοκιμών](docs/TESTS.md) και [συγκριτικά στοιχεία ποικιλίας](docs/DIVERSITY-2.0.2.json).
- **Προς επιβεβαίωση** φυσικές συσκευές Android και iOS, μπαταρία και αναπαραγωγή με κλειδωμένη οθόνη, πραγματική 24ωρη ακρόαση και συνεχής ροή SeedLink στην παραγωγή. [Αναφορά δοκιμών](docs/TESTS.md)
- **Λογισμικό** [GNU AGPL v3](LICENSE). **Πρωτότυπη τεκμηρίωση** [CC BY-SA 4.0](docs/LICENSE-CONTENT).
- **Υλικό τρίτων** Οι άδειες και οι αναφορές για τον αποκωδικοποιητή miniSEED του SEISMO, τα [δείγματα FluidR3 GM](vendor/FluidR3-LICENSE.txt), τις εικόνες NASA, τις σεισμογραφικές πηγές και τα στοιχεία υποστήριξης βρίσκονται στα [NOTICE](NOTICE.md) και [ASSETS](docs/ASSETS.md).

**Ιδέα & δημιουργία: Λυκούργος Κεκεμπάνος** · [Lyk.Gr](https://lyk.gr/)

Με τη συνδρομή της τεχνητής νοημοσύνης GPT.

(ↄ) [Copyleft](https://en.wikipedia.org/wiki/Copyleft) 2026–2027

**Developed in Greece 🇬🇷 — Powered by the Earth 🌍**

[Atlas Earth · οδηγός](docs/ATLAS-EARTH-EL.md) · [Atlas Earth guide](docs/ATLAS-EARTH-EN.md)

[Αυτόνομη λειτουργία](docs/OFFLINE-EL.md) · [Offline use](docs/OFFLINE-EN.md)


## Citation / Βιβλιογραφική αναφορά

[![Zenodo Version DOI (v3.0.0-archive.1)](https://zenodo.org/badge/DOI/10.5281/zenodo.25023557.svg)](https://doi.org/10.5281/zenodo.25023557)
[![Zenodo Concept DOI (all versions)](https://zenodo.org/badge/DOI/10.5281/zenodo.24962075.svg)](https://doi.org/10.5281/zenodo.24962075)

Για παραπομπή σε συγκεκριμένη αρχειακή έκδοση, χρησιμοποίησε το DOI της έκδοσης που χρησιμοποίησες. Το [Version DOI](https://doi.org/10.5281/zenodo.25023557) αντιστοιχεί στην έκδοση `v3.0.0-archive.1`. Το [Concept DOI](https://doi.org/10.5281/zenodo.24962075) καλύπτει όλες τις αρχειακές εκδόσεις. [Εγγραφή στο Zenodo](https://zenodo.org/records/25023557) · [CITATION.cff](CITATION.cff).

### Archival & Preservation / Αρχειοθέτηση

Versions ending in `-archive.1` are documented archival source variants with original neutral support icons. Each ZIP contains the original release, commit, and per-file checksums in `ARCHIVAL-VARIANT.md`.

Οι εκδόσεις με κατάληξη `-archive.1` είναι τεκμηριωμένα αρχειακά αντίγραφα με ουδέτερα γραφικά υποστήριξης. Το αρχικό release, το commit και τα αποτυπώματα ανά αρχείο περιγράφονται στο `ARCHIVAL-VARIANT.md`.

- [v1.0.0](https://github.com/dosgr/SEISMORADIO/releases/tag/v1.0.0) · [v1.0.0-archive.1 — 10.5281/zenodo.24962076](https://doi.org/10.5281/zenodo.24962076)
- [v2.0.1](https://github.com/dosgr/SEISMORADIO/releases/tag/v2.0.1) · [v2.0.1-archive.1 — 10.5281/zenodo.24962102](https://doi.org/10.5281/zenodo.24962102)
- [v2.0.2](https://github.com/dosgr/SEISMORADIO/releases/tag/v2.0.2) · [v2.0.2-archive.1 — 10.5281/zenodo.24962150](https://doi.org/10.5281/zenodo.24962150)
- [v3.0.0](https://github.com/dosgr/SEISMORADIO/releases/tag/v3.0.0) · [v3.0.0-archive.1 — 10.5281/zenodo.25023557](https://doi.org/10.5281/zenodo.25023557)

Η `v3.0.0-archive.1` είναι η τεκμηριωμένη αρχειακή παραλλαγή του πηγαίου κώδικα της επίσημης έκδοσης [v3.0.0](https://github.com/dosgr/SEISMORADIO/releases/tag/v3.0.0) στο GitHub. Χρησιμοποιεί ουδέτερα εικονίδια υποστήριξης και παραλείπει τους συνδέσμους και τους κωδικούς QR για πληρωμές. Οι διαφορές περιγράφονται στο `ARCHIVAL-VARIANT.md`.

Kekempanos, L. (2026). *SEISMORADIO – Σεισμοράδιο — The Infinite Orchestra ∞* (Version v3.0.0-archive.1) [Computer software]. Zenodo. https://doi.org/10.5281/zenodo.25023557

```bibtex
@software{kekempanos2026seismoradio,
  author = {Kekempanos, Lykourgos},
  title = {SEISMORADIO – Σεισμοράδιο — The Infinite Orchestra ∞},
  year = {2026},
  version = {v3.0.0-archive.1},
  doi = {10.5281/zenodo.25023557},
  publisher = {Zenodo}
}
```
