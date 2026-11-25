# Panel & Plot

A no-build HTML5 comic-maker prototype. Generated stories and artwork captions are saved in the browser's IndexedDB database, with a local-storage fallback.

## Run it

The instant-story mode can run from a local HTML file. The optional AI mode loads Transformers.js and its model from the internet, so serve this folder over localhost or deploy it to a static HTTPS host:

```sh
python3 -m http.server 8000
```

Then open <http://localhost:8000>. To use AI without downloading a model, select **Instant random story** in the creator studio. VS Code users can also serve the folder with a static preview extension such as Live Server. The instant-story mode can be tried from `index.html` directly.

## Free local AI

The story writer uses the public `onnx-community/Qwen2.5-0.5B-Instruct` model through Transformers.js. It downloads quantized weights once (about 0.5 GB) and runs inference locally (WebGPU when available, otherwise WASM). If artwork is included, a second model, `Xenova/vit-gpt2-image-captioning`, captions the image locally (about 0.25 GB of quantized weights). Browser storage, device memory, and generation speed vary. The app asks before downloading the models; no inference API key or paid AI endpoint is used.

The runtime and model files are loaded from public CDNs/Hugging Face. The user's prompt and uploaded artwork are not sent to an inference API. Artwork is captioned by the local vision model and its palette is scanned in the browser; this caption is included in story generation and saved with the local story note. The project does not train models or generate bespoke raster illustrations.

## Current scope

- Random, unseeded layouts use the browser's cryptographic random-number generator.
- The local AI writes a story outline, panel captions, and dialogue; when artwork is provided, an optional local vision model describes it for the story.
- Comics are printable and can be saved as standalone HTML.
- Story summaries are kept in the local library and supplied as anti-repeat context. Exact repeated story summaries are rejected; similar stories are still possible, and this is not model training.
- Google/Apple login, Google Drive, cloud sync, production account security, and raster AI art generation are not configured. Those need OAuth credentials, services, and/or larger models.
