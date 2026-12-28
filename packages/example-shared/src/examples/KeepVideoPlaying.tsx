import React, { useState } from 'react';
import { Platform, StyleSheet, Switch, Text, View } from 'react-native';

import WebView from 'react-native-webview';

const VIDEO_URL = 'https://samplelib.com/lib/preview/mp4/sample-30s.mp4';

const HTML = `
<!DOCTYPE html>
<html>
  <head>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <style>
      body { font-family: sans-serif; padding: 16px; margin: 0; }
      video { width: 100%; }
    </style>
  </head>
  <body>
    <video id="player" controls loop playsinline src="${VIDEO_URL}"></video>
    <p>Played: <span id="time">0</span>s</p>
    <script>
      const player = document.getElementById('player');
      const time = document.getElementById('time');
      let played = 0;
      let last = 0;
      player.addEventListener('timeupdate', () => {
        const delta = player.currentTime - last;
        if (delta > 0 && delta < 1) played += delta;
        last = player.currentTime;
        time.textContent = Math.floor(played);
      });
    </script>
  </body>
</html>
`;

const styles = StyleSheet.create({
  container: { flex: 1 },
  intro: { padding: 8, fontSize: 16, color: '#444' },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  toggleLabel: { fontWeight: '600' },
  webview: { height: 300, marginTop: 8 },
  notice: { padding: 24 },
  noticeText: { fontSize: 18, color: '#555' },
});

export default function KeepVideoPlayingExample() {
  const [keepVideoPlaying, setKeepVideoPlaying] = useState(true);

  if (Platform.OS !== 'android') {
    return (
      <View style={styles.notice}>
        <Text style={styles.noticeText}>
          {'The `keepVideoPlayingWhenHidden` prop is Android-only. Run this example on Android.'}
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.intro}>
        {
          'Tap play on the video, then put the app in the background or turn the screen off. With the switch on, the video should keep playing. With the switch off, the video should pause. This app has no foreground service, so Android can freeze it after about a minute in the background, which stops the video.'
        }
      </Text>
      <View style={styles.toggleRow}>
        <Text style={styles.toggleLabel}>{'keepVideoPlayingWhenHidden'}</Text>
        <Switch
          value={keepVideoPlaying}
          onValueChange={setKeepVideoPlaying}
        />
      </View>
      <WebView
        source={{ html: HTML }}
        keepVideoPlayingWhenHidden={keepVideoPlaying}
        style={styles.webview}
      />
    </View>
  );
}
