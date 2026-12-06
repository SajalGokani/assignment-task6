const fs = require('fs');

const files = [
  'node_modules/expo-modules-core/android/build.gradle',
  'node_modules/react-native/ReactAndroid/build.gradle',
];

for (const file of files) {
  if (fs.existsSync(file)) {
    const content = fs.readFileSync(file, 'utf8');
    const updated = content.replace(
      /https:\/\/boostorg\.jfrog\.io\/artifactory\/main\/release\//g,
      'https://archives.boost.io/release/'
    );
    if (content !== updated) {
      fs.writeFileSync(file, updated, 'utf8');
      console.log(`Updated Boost URL in ${file}`);
    }
  }
}