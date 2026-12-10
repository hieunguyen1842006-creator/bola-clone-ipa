#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p build/local-files-test
swiftc Sources/Core/Crypto.swift Sources/Core/LocalGameFiles.swift tests/LocalGameFiles/main.swift -o build/local-files-test/check
build/local-files-test/check "$@"
