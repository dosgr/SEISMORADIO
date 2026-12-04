# SEISMORADIO — The Sound of Our Planet

**Version 2.0.1.** Five channels, including Greek Traditional and Greek Bouzouki. See the [cPanel instructions](INSTALL-cPanel.el.md) and [instrument credits](docs/INSTRUMENT-LICENSES.el.md).

**Infinite Music. One Planet.** SEISMORADIO turns verified seismic recordings into music composed in your browser. The seismic orchestra shows where the data came from and how each station contributes to what you hear.

[Listen in English](https://dos.gr/seismoradio/en/) · [Listen in Greek](https://dos.gr/seismoradio/) · [Ελληνική τεκμηρίωση](README.el.md) · [Release v2.0.1](https://github.com/dosgr/SEISMORADIO/releases/tag/v2.0.1)

![English SEISMORADIO dashboard in production, with the interactive globe, music controls and seismic stations](docs/screenshots/seismoradio-en.jpg)

## How it works

1. A JavaScript Web Worker decodes original miniSEED records, checks station identity and sample coverage, and computes features from verified 30-second windows. It checks for gaps, conflicting samples and flat signals.
2. The composer turns relative energy, spectral brightness, transients, pulse and trend into rhythm, harmonic motion and instrumental dynamics. A per-session seed and a rolling musical state shape each performance. Choose **Relaxing Ambient**, **Cinematic Symphony**, **Electronic Space Music**, **Greek Traditional**, or **Greek Bouzouki**. Each section retains its lead, theme and meter, with accompaniment that carries through the transitions.
3. The browser schedules individual notes with Web Audio, using bundled recordings, including clarinet and bouzouki, FluidR3 GM samples and synthesized voices. AudioWorklet conditions the output. The globe uses WebGL with a Canvas fallback.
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

1. Download the [full cPanel ZIP](https://github.com/dosgr/SEISMORADIO/releases/download/v2.0.1/SEISMORADIO-2.0.1-cPanel.zip).
2. Back up the existing installation. In cPanel File Manager, extract the archive inside the existing `seismoradio/` directory so that its `index.html` sits directly there. For a first installation, create that directory before extracting.
3. Open `/seismoradio/` and `/seismoradio/en/` over HTTPS. For optional continuous server-side data collection, follow the Python 3.11+ SeedLink instructions in the [deployment guide](docs/DEPLOYMENT.md).

The static site requires no server build, database or Node.js runtime. See the [deployment guide](docs/DEPLOYMENT.md) for upgrades and [support settings](docs/SUPPORT.md) for the opt-in payment configuration.

## Verification and licenses

- **v2.0.1 checks:** 20 automated tests, 24 hours of accelerated musical time per channel, and offline Chromium audio checks around transitions in all five channels. See the [technical results](docs/CONTINUITY-2.0.1.json).
- **Pending:** physical Android and iOS, battery and locked-screen playback, a real 24-hour listener run and production SeedLink continuity. [Test report](docs/TESTS.md)
- **Software:** [GNU AGPL v3](LICENSE). **Original documentation:** [CC BY-SA 4.0](docs/LICENSE-CONTENT).
- **Third-party materials:** [NOTICE](NOTICE.md) covers the SEISMO miniSEED decoder, the [FluidR3 GM sound bank](vendor/FluidR3-LICENSE.txt), NASA imagery, seismic provider data, and support assets. See also [asset credits](docs/ASSETS.md).

**Concept and creation: Lykourgos Kekempanos** · [Lyk.Gr](https://lyk.gr/)

With the assistance of GPT.

(ↄ) [Copyleft](https://en.wikipedia.org/wiki/Copyleft) 2026–2027

**Developed in Greece 🇬🇷 — Powered by the Earth 🌍**
