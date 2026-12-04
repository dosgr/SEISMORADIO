# SEISMORADIO — Architecture / Αρχιτεκτονική

## Engineering choice / Τεχνική επιλογή

| Option | Evaluation | Decision |
| --- | --- | --- |
| Full FluidSynth with WebAssembly and full FluidR3 | High correspondence to Phase 1, but a large General MIDI bank, large initial decode and a second synthesis runtime | Efficient as an offline reference |
| Native Web Audio with a curated FluidR3 bank | Preserves the acoustic instrument family and uses per-note playback, detuning, envelopes and stereo send. The full local bank is under 2 MB | Browser production |
| Fully oscillator-based instruments | Small transfer and a good fit for pads, bass and electronic timbres. Acoustic piano, strings and brass benefit from recorded samples | Used for original electronic timbres and unavailable samples |
| Three.js | Useful for general 3D scenes, with its own bundle and scene state | The globe needs a single projection shader and map textures |
| Small WebGL globe with Canvas 2D fallback | Stable shared geography between the rendered sphere and clickable pin coordinates | Production renderer, with mobile low-resolution assets and CPU fallback |

Η Φάση 1 χρησιμοποιήθηκε ως αναφορά για τις κλίμακες, τους κανόνες φωνητικής αγωγής, τις εναλλαγές μοτίβου και τον χαρακτήρα των τριών καναλιών. Οι κλίμακες Ρε μείζονα, Ντο ελάσσονα και Λα δωρική και οι γράφοι συγχορδιών μεταφέρθηκαν στην JavaScript. Η παλαιά προκαθορισμένη φόρμα αντικαταστάθηκε από διαρκή μουσική κατάσταση. Η έκδοση browser χρησιμοποιεί τοπικά multisamples των ίδιων patches του FluidR3, διαφορετική στερεοφωνική μίξη και συνθετικούς ήχους ανά νότα. Η ηχητική ισοδυναμία με τα offline masters απαιτεί ακρόαση.

## Flow / Ροή

1. A Web Worker collects original miniSEED records. It groups by NSLC, rejects gaps and conflicts, extracts causal features and selects up to seven physically distinct network/station pairs.
2. At every bar the generator blends each station's latest features with its previous musical values. It retains a tonal center, chord degree, tightly spaced voicing, reusable motif shape, dynamic arc and deterministic random state. Tracks have different phrase grammars. The same seismic window can sustain a changing composition during outages.
3. The app prepares a rolling score queue of 2–5 minutes, initially 2½. New observations replace the uncommitted reserve. A short commit horizon gives the audio clock time to keep continuity. While the tab is hidden, the audio scheduler increases its commit horizon where the browser still runs audio.
4. Native Web Audio renders individually sampled notes and original electronic voices. A stochastic, time-invariant stereo response supplies reverb. The AudioWorklet conditions peaks and calls the scheduler independently of graphical updates. There is a native compressor fallback. The sample sustain region is part of an individual instrumental note.
5. The station list is independent of audio licensing and renderer availability. MiniSEED plot snippets are seismic data. Spectrum bars and station pulses indicate actual generated audio or scheduled notes associated with a station.

Η εναλλαγή μουσικού καναλιού ξεκινά νέα ενορχήστρωση με διασταύρωση εντάσεων. Η εναλλαγή σε «Μόνο Ελλάδα» απορρίπτει τις προηγούμενες εισόδους και χρησιμοποιεί μόνο επαληθευμένα ελληνικά δεδομένα. Αλλαγή γλώσσας, ρύθμιση γραφικών και σίγαση δεν επανεκκινούν τη μηχανή.

## Operational limits / Όρια λειτουργίας

Mobile browsers can suspend Web Audio or background JavaScript with a locked screen, during OS interruptions, or in memory-saving modes. Visual updates stop while the tab is hidden. Sample banks, audio voices, seismic buffers and evidence history are bounded. The transport uses network time and the audio graph uses the browser's monotonic audio clock. FDSN requests are initial or manual snapshots. Recurring upstream acquisition uses SeedLink; shared relay reads happen about every 30 seconds. When connectivity is unavailable the site continues with correctly labelled retained measurements.

Η προτεραιότητα της Ελλάδας αφορά τη θέση σταθμού, ακόμη κι όταν ο πάροχος είναι ξένος. Η ρυθμιστική λειτουργία «Μόνο Ελλάδα» δεν χρησιμοποιεί ξένα ίχνη. Το footer διατηρεί τις υπάρχουσες ρυθμίσεις υποστήριξης του SEISMO.

Το γράφημα ενημερώνεται μόνο όταν βρίσκεται κοντά στο ορατό τμήμα της σελίδας. Η εφαρμογή απενεργοποιεί τα γραφικά όταν η καρτέλα κρύβεται, ενώ ο ήχος συνεχίζεται όσο το επιτρέπει το λειτουργικό σύστημα. Η επιλογή αναπαραγωγής παύει να δείχνει ενεργή ροή σε διακοπή του AudioContext και προσφέρει συνέχεια με άγγιγμα. Σε browsers με διαθέσιμο Audio Session δηλώνεται χρήση playback.

## 2.0.1 · Μουσική συνέχεια

Στη 2.0.0 μια ενότητα ολοκληρωνόταν μετά από λίγες σύντομες φράσεις. Η επιλογή νέου βασικού οργάνου ανά φράση και η αντικατάστασή του σε επιμέρους μέτρα, μαζί με ολόκληρα άδεια μέτρα, παρήγαν αίσθηση διαδοχικών περασμάτων ακόμη και όταν το πρόγραμμα αναπαραγωγής ήταν ενεργό.

Στη 2.0.1 ο συνθέτης σχεδιάζει εξ αρχής την ενότητα σε κύκλους οκτώ μέτρων. Αποθηκεύει ξεχωριστά το βασικό όργανο, το θέμα, το μέτρο, την κλίμακα, τη συνοδεία και την αρμονική πορεία. Το θέμα εισάγεται, αναπτύσσεται και επανέρχεται πριν από την τελική κατάληξη. Το κλαρίνο και το μπουζούκι διατηρούν τον μελωδικό ρόλο στα αντίστοιχα κανάλια. Η συνέχεια περνά από τη συνοδεία και έναν κοινό τονικό άξονα, με σταδιακή μεταβολή του τέμπο μόνο προς τον νέο στόχο της ενότητας. Πραγματικές σεισμικές παρατηρήσεις, εξομαλυμένες ανά φράση, αλλάζουν την ένταση, την άρθρωση και μουσικές λεπτομέρειες και επηρεάζουν τον σχεδιασμό της επόμενης ενότητας.

Ο ρυθμιστής Web Audio διατηρεί την ήδη δεσμευμένη χρονογραμμή όταν ανανεώνονται οι καταγραφές. Μετά από προσωρινή καθυστέρηση, μια νότα που προλαβαίνει ακόμη να ακουστεί λήγει στην προγραμματισμένη στιγμή της. Ληγμένες νότες δεν επανεκτελούνται.
