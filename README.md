# SEISMORADIO v3.0.0 — The Infinite Orchestra ∞

36 Infinite Orchestra channels, five original Classic Engine channels, 20 relaxation channels, an offline library of 2,462 authentic miniSEED windows and a bilingual earthquake observatory.

[Ελληνικά](https://dos.gr/seismoradio/) · [English](https://dos.gr/seismoradio/en/) · [GitHub](https://github.com/dosgr/SEISMORADIO)

[Clean installation and rollback](docs/CLEAN-EN.md) · [Observatory](docs/OBSERVATORY-EN.md) · [Offline guide](docs/OFFLINE-EN.md) · [Music catalogue](docs/Music-Catalogue-EL-EN.md) · [Ελληνικά](README.el.md)

## Previous release documentation

# SEISMORADIO — The Infinite Orchestra ∞ v3.0.0

21 channels, 5 programs and the shared Atlas music engine. [Installation and user guide](docs/ATLAS-EN.md).

The historical material below describes the previous deployment and the original channels.


**Version 2.0.2.** Five channels, including Greek Traditional and Greek Bouzouki. See the [cPanel instructions](INSTALL-cPanel.el.md) and [instrument credits](docs/INSTRUMENT-LICENSES.el.md).

Version 2.0.2 expands musical variety with fixed styles and scales within each piece, modal cadences, and a two-hour combination history. [Musical design and references](docs/MUSIC-2.0.2.md) · [Comparative results](docs/DIVERSITY-2.0.2.json).

**Infinite Music. One Planet.** SEISMORADIO turns verified seismic recordings into music composed in your browser. The seismic orchestra shows where the data came from and how each station contributes to what you hear.

[Listen in English](https://dos.gr/seismoradio/en/) · [Listen in Greek](https://dos.gr/seismoradio/) · [Ελληνική τεκμηρίωση](README.el.md) · [Release v2.0.2](https://github.com/dosgr/SEISMORADIO/releases/tag/v2.0.2)

![English SEISMORADIO dashboard in production, with the interactive globe, music controls and seismic stations](docs/screenshots/seismoradio-en.jpg)

## How it works

1. A JavaScript Web Worker decodes original miniSEED records, checks station identity and sample coverage, and computes features from verified 30-second windows. It checks for gaps, conflicting samples and flat signals.
2. The composer turns relative energy, spectral brightness, transients, pulse and trend into rhythm, harmonic motion and instrumental dynamics. A per-session seed and a rolling musical state shape each performance. Choose **Relaxing Ambient**, **Cinematic Symphony**, **Electronic Space Music**, **Greek Traditional**, or **Greek Bouzouki**.
3. The browser schedules individual notes with Web Audio, using a local multisampled FluidR3 GM bank for acoustic instruments and synthesized voices for electronic sounds. AudioWorklet conditions the output. The globe uses WebGL with a Canvas fallback.
4. Evidence exports include input records, UTC windows, SHA-256 hashes, extracted features and composer state. Import an export to reproduce its score. Browser audio rendering can vary by device.

### Seismic sources

**Greek Priority** prefers stations located in Greece. **Greece Only** limits the orchestra to Greek stations. **Global Orchestra** broadens the station selection. The interface labels recent, delayed, cached and historical inputs. The optional Python SeedLink relay shares incoming data and maintains a cache.

| Provider | Role |
| --- | --- |
| [NOA / EIDA](https://eida.gein.noa.gr/) | Greek archival snapshots and station data, including [HL](https://doi.org/10.7914/SN/HL) and [HT](https://doi.org/10.7914/SN/HT) |
| [EarthScope](https://service.earthscope.org/fdsnws/) | Greek and global FDSN snapshots, plus SeedLink streaming |
| [EPOS France](https://seismology.epos-france.fr/real-time-seedlink/) | Greek [Corinth Rift stations](https://doi.org/10.15778/RESIF.CL) |
| [GEOFON](https://doi.org/10.14470/TR560404) and [SCEDC](https://doi.org/10.7914/SN/CI) | Secondary FDSN snapshots |

See [data and verification](docs/DATA.md), [architecture](docs/ARCHITECTURE.md) and [field research](docs/FIELD-RESEARCH.el.md) for the full methods and provider credits.

## Install on cPanel

1. Use the [SEISMORADIO-2.0.2-cPanel.zip](https://github.com/dosgr/SEISMORADIO/releases/download/v2.0.2/SEISMORADIO-2.0.2-cPanel.zip) installation bundle.
2. Back up the existing installation and extract directly inside `seismoradio/` in cPanel File Manager.
3. Open `/seismoradio/` and `/seismoradio/en/` over HTTPS. For optional continuous server-side data collection, follow the Python 3.11+ SeedLink instructions in the [deployment guide](docs/DEPLOYMENT.md).

The static site requires no server build, database or Node.js runtime. See the [deployment guide](docs/DEPLOYMENT.md) for upgrades and [support settings](docs/SUPPORT.md) for the opt-in payment configuration.

## Verification and licenses

- **v2.0.2 checks:** see the [test report](docs/TESTS.md) and [comparative diversity results](docs/DIVERSITY-2.0.2.json).
- **Pending:** physical Android and iOS, battery and locked-screen playback, a real 24-hour listener run and production SeedLink continuity. [Test report](docs/TESTS.md)
- **Software:** [GNU AGPL v3](LICENSE). **Original documentation:** [CC BY-SA 4.0](docs/LICENSE-CONTENT).
- **Third-party materials:** [NOTICE](NOTICE.md) covers the SEISMO miniSEED decoder, the [FluidR3 GM sound bank](vendor/FluidR3-LICENSE.txt), NASA imagery, seismic provider data, and support assets. See also [asset credits](docs/ASSETS.md).

**Concept and creation: Lykourgos Kekempanos** · [Lyk.Gr](https://lyk.gr/)

With the assistance of GPT.

(ↄ) [Copyleft](https://en.wikipedia.org/wiki/Copyleft) 2026–2027

**Developed in Greece 🇬🇷 — Powered by the Earth 🌍**

[Atlas Earth · οδηγός](docs/ATLAS-EARTH-EL.md) · [Atlas Earth guide](docs/ATLAS-EARTH-EN.md)

[Αυτόνομη λειτουργία](docs/OFFLINE-EL.md) · [Offline use](docs/OFFLINE-EN.md)

## Earthquake observatory

Open **Earthquakes in Greece and Worldwide** before or during listening. The map uses a local vector basemap, EMSC in the Greek region and USGS worldwide. See [the observatory guide](docs/OBSERVATORY-EN.md) and [the Greek guide](docs/OBSERVATORY-EL.md).


## Citation / Βιβλιογραφική αναφορά

[![Zenodo Version DOI (v3.0.0-archive.1)](https://zenodo.org/badge/DOI/10.5281/zenodo.25023557.svg)](https://doi.org/10.5281/zenodo.25023557)
[![Zenodo Concept DOI (all versions)](https://zenodo.org/badge/DOI/10.5281/zenodo.24962075.svg)](https://doi.org/10.5281/zenodo.24962075)

Cite the DOI of the archived version you used. The [Version DOI](https://doi.org/10.5281/zenodo.25023557) identifies `v3.0.0-archive.1`. The [Concept DOI](https://doi.org/10.5281/zenodo.24962075) covers all archived versions. [Zenodo record](https://zenodo.org/records/25023557) · [CITATION.cff](CITATION.cff).

### Archival & Preservation / Αρχειοθέτηση

Versions ending in `-archive.1` are documented archival source variants with original neutral support icons. Each ZIP contains the original release, commit, and per-file checksums in `ARCHIVAL-VARIANT.md`.

Οι εκδόσεις με κατάληξη `-archive.1` είναι τεκμηριωμένα αρχειακά αντίγραφα με ουδέτερα γραφικά υποστήριξης. Το αρχικό release, το commit και τα αποτυπώματα ανά αρχείο περιγράφονται στο `ARCHIVAL-VARIANT.md`.

- [v1.0.0](https://github.com/dosgr/SEISMORADIO/releases/tag/v1.0.0) · [v1.0.0-archive.1 — 10.5281/zenodo.24962076](https://doi.org/10.5281/zenodo.24962076)
- [v2.0.1](https://github.com/dosgr/SEISMORADIO/releases/tag/v2.0.1) · [v2.0.1-archive.1 — 10.5281/zenodo.24962102](https://doi.org/10.5281/zenodo.24962102)
- [v2.0.2](https://github.com/dosgr/SEISMORADIO/releases/tag/v2.0.2) · [v2.0.2-archive.1 — 10.5281/zenodo.24962150](https://doi.org/10.5281/zenodo.24962150)
- [v3.0.0](https://github.com/dosgr/SEISMORADIO/releases/tag/v3.0.0) · [v3.0.0-archive.1 — 10.5281/zenodo.25023557](https://doi.org/10.5281/zenodo.25023557)

`v3.0.0-archive.1` is the documented archival source variant of the official GitHub release [v3.0.0](https://github.com/dosgr/SEISMORADIO/releases/tag/v3.0.0). It uses neutral support icons and omits payment destinations and their QR codes. The differences are documented in `ARCHIVAL-VARIANT.md`.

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
