import * as fs from 'fs';
import * as path from 'path';

interface Extension {
  identifier: {
    id: string;
    uuid: string;
  };
  displayName: string;
  version: string;
  applicationScoped: boolean;
}

interface CodeProfile {
  name: string;
  settings: string;
  extensions: string;
  globalState: string;
}

/**
 * Extracts extension IDs from all .code-profile files in a directory
 * and generates installation commands
 */
function extractExtensions(dataDir: string): void {
  const profileFiles = fs
    .readdirSync(dataDir)
    .filter(file => file.endsWith('.code-profile'))
    .map(file => path.join(dataDir, file));

  if (profileFiles.length === 0) {
    console.log('No .code-profile files found in', dataDir);
    return;
  }

  console.log(`Found ${profileFiles.length} profile file(s)\n`);

  profileFiles.forEach(profileFile => {
    const fileName = path.basename(profileFile);
    console.log(`# Processing: ${fileName}`);
    console.log(`# ${'='.repeat(60)}`);

    try {
      const content = fs.readFileSync(profileFile, 'utf-8');
      const profile: CodeProfile = JSON.parse(content);

      // Parse the extensions JSON string
      const extensions: Extension[] = JSON.parse(profile.extensions);

      console.log(`# Profile: ${profile.name}`);
      console.log(`# Extensions found: ${extensions.length}\n`);

      // Generate installation commands for each extension
      extensions.forEach(ext => {
        console.log(`code --install-extension ${ext.identifier.id}`);
      });

      console.log(); // Empty line between profiles
    } catch (error) {
      console.error(`Error processing ${fileName}:`, error);
    }
  });
}

// Main execution
const dataDirectory = path.join(__dirname, '..', 'data');
extractExtensions(dataDirectory);
