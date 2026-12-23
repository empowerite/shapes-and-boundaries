# List the recipes
default:
    @just --list

# Install what a build needs, and the browsers the page is tested in: Chromium, and WebKit, which is Safari's
setup:
    npm ci --include=dev
    npx playwright install chromium webkit

# Build the site into dist/ (needs the media from Git LFS)
build:
    python3 tools/build.py

# Build the pages alone, with no recordings and no live voice
pages:
    python3 tools/build.py --no-media

# Build, and serve the book at http://localhost:8000
serve port="8000": build
    python3 -m http.server --directory dist {{port}}

# Check the text, then the built page in a browser
test: pages
    python3 -m unittest discover -s tests
    npx playwright test

# Check every theorem in lean/ShapesAndBoundaries.lean, and what each one rests on
lean:
    mise exec lean@$(cat lean/version) -- python3 lean/check.py

# Set up the narrator, once: its Python packages and the voice model
narrator:
    uv venv --python 3.12 narration/.venv
    uv pip install --python narration/.venv/bin/python -r narration/requirements.txt
    mkdir -p narration/models
    curl -fL -o narration/models/kokoro-v1.0.onnx https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx
    curl -fL -o narration/models/voices-v1.0.bin https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin

# Record sections from narration/scripts, by id, and listen back to them
record +sections:
    narration/.venv/bin/python narration/speak.py {{sections}}
    narration/.venv/bin/python narration/finish.py {{sections}}
    python3 tools/stamp.py {{sections}}
    narration/.venv/bin/python narration/speak.py --phonemes
    narration/.venv/bin/python narration/check.py {{sections}}
