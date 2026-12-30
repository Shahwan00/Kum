#!/usr/bin/env bash
# Requires JDK 17, Android SDK 36, zip, and a private PKCS12 signing key.
set -euo pipefail
cd "$(dirname "$0")/.."
export PATH="$JAVA_HOME/bin:$ANDROID_HOME/build-tools/36.0.0:$PATH"
jarfile="$ANDROID_HOME/platforms/android-36/android.jar"
: "${KUM_KEYSTORE:?Set KUM_KEYSTORE to an absolute path}" "${KUM_PASSWORD:?Set KUM_PASSWORD}"
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
mkdir -p "$work/assets" "$work/classes" "$work/dex"
cp *.js *.html *.css "$work/assets/"
rm -f "$work/assets/local-auth.js"
aapt2 compile --dir android/res -o "$work/res.zip"
aapt2 link -I "$jarfile" --manifest android/AndroidManifest.xml -A "$work/assets" -o "$work/base.apk" "$work/res.zip"
javac -encoding UTF-8 -source 8 -target 8 -classpath "$jarfile" -d "$work/classes" android/MainActivity.java
d8 --min-api 24 --lib "$jarfile" --output "$work/dex" "$work"/classes/com/akademiyaezidi/kum/*.class
zip -qj "$work/base.apk" "$work/dex/classes.dex"
zipalign -f 4 "$work/base.apk" "$work/aligned.apk"
apksigner sign --ks "$KUM_KEYSTORE" --ks-pass env:KUM_PASSWORD --ks-key-alias kum --out "$work/Kum.apk" "$work/aligned.apk"
apksigner verify --verbose --print-certs "$work/Kum.apk"
zipalign -c 4 "$work/Kum.apk"
cp "$work/Kum.apk" Kum-1.0.0.apk
